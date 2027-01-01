// Fixed-tick assist: the recorded road is traversed by the actual dynamic vehicle.
// No replay/rewind of a run, transforms, joints, cargo, integrity, wanted, or purse.
export class JamRecoveryPB08 {
  constructor(hitch,city) {
    this.h=hitch; this.city=city; this.hz=Math.round(1/hitch.world.timestep);
    this.special=Object.entries(city.nodes).filter(([id])=>/^(?:gate|exit|evacuation|donut|bus|light|safe|street-.+|tow47-load-.+|station|radar|motor|plane|arcade|dino|duck|burger)$/.test(id)).map(([,p])=>p);
    this.trail=[]; this.ok=false; this.lastYield=-Infinity; this.lastContact=-Infinity; this.reset();
  }
  reset() { this.anchor=null; this.start=-Infinity; this.offered=false; this.pending=false; this.drive=null; this.held=false; this.contactTick=-Infinity; }
  road(x,z) {
    const {roads,data}=this.city;
    if(!Number.isFinite(x)||!Number.isFinite(z)||z<=data.pier.shoreZ+this.h.radiusM||this.special.some(p=>Math.hypot(p.x-x,p.z-z)<6+this.h.radiusM)) return false;
    const ribbons=this.city.waterfrontLayout?.inland?.ribbons;
    if(ribbons?.some(({a,b,width})=>{
      const dx=b.x-a.x,dz=b.z-a.z,u=((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz);
      return u>=0&&u<=1&&Math.hypot(x-a.x-u*dx,z-a.z-u*dz)<width/2-.2;
    }))return true;
    return roads.some(r=>x>r.minX+.2&&x<r.maxX-.2&&z>r.minZ+.2&&z<r.maxZ-.2);
  }
  record(p) {
    let a=this.trail.at(-1),d=a?Math.hypot(p.x-a.x,p.z-a.z):0;
    if(a&&d>3)this.trail.length=0; // external relocation is not a drivable breadcrumb
    if(!a||d>=.40) {this.trail.push({x:p.x,z:p.z});if(this.trail.length>32)this.trail.shift();}
  }
  path(p) {
    const result=[];let a=p,len=0,nearest=-1,dist=Infinity;
    // A real impact may have already pushed us backwards along our trail. Do
    // not steer into the obstruction to revisit a newer breadcrumb.
    for(let i=this.trail.length-1;i>=Math.max(0,this.trail.length-16);i--){let t=this.trail[i],v=Math.hypot(p.x-t.x,p.z-t.z);if(v<dist){dist=v;nearest=i;}}
    if(nearest<0||dist>2.25)return null;
    for(let i=nearest;i>=0;i--) {
      const t=this.trail[i],d=Math.hypot(t.x-a.x,t.z-a.z);
      if(d<.15)continue;
      if(d>3||len+d>7)break;
      for(let j=1;j<=Math.ceil(d/.22);j++){
        let f=Math.min(1,j*.22/d);
        if(!this.road(a.x+(t.x-a.x)*f,a.z+(t.z-a.z)*f))return null;
      }
      result.push(t);len+=d;a=t;
      // Curving or doubling back can consume the path budget without clearing the
      // pinch. Prefer a route that makes real clearance on top of drivable length.
      if(len>=2.7&&Math.hypot(t.x-p.x,t.z-p.z)>=2.35)return result;
    } return len>=.8&&Math.hypot(a.x-p.x,a.z-p.z)>=.8?result:null;
  }
  confirmYield(p,tick) {
    // The existing bumper breakout can yield a blocked patrol before a player/
    // patrol manifold persists. Carry that *real* yield forward only while the
    // truck was pushing a collider on an eligible road; no time/contact guess.
    if(!this.eligible||p.contacts<1||this.drive||!this.road(p.x,p.z))return;
    this.credit={tick,x:p.x,z:p.z};
  }
  request() {if(!this.offered||this.drive||this.pending)return false;this.pending=true;return true;}
  tick(e,phase,p,frame,context,ground,contact,yieldCrew,autoBrake=false) {
    if(!ground||phase!=='Chase'&&phase!=='Recover'&&phase!=='Drive'||phase!==this.phase||context!==this.context||e<=this.lastTick){
      this.reset();this.credit=null;this.trail.length=0;this.lastContact=-Infinity;
    }
    
    this.eligible=!!ground&&(phase==='Chase'||phase==='Recover')&&!frame.brake&&Math.abs(frame.throttle)>.3;
    this.phase=phase;this.context=context;this.lastTick=e;
    if(!ground)return;
    const legal=this.road(p.x,p.z);
    if(!legal){this.credit=null;this.trail.length=0;this.reset();return;}
    if(p.contacts)this.lastContact=e;
    // During a patrol rebound the solver may drop the manifold for one or two
    // ticks while the truck is still in the pinch. It is not a new drivable
    // approach waypoint. Keep the known road until contact really has cleared.
    if(!this.drive&&e-this.lastContact>=Math.ceil(this.hz*.3)&&(!this.anchor||p.speedMS>1))this.record(p);
    if(this.drive){if(frame.brake||Math.abs(frame.steer)>.6||e>this.drive.until){this.reset();return;}this.pendingPose=p;return;}
    if(this.pending&&this.offered){
      this.pending=false;this.offered=false;this.credit=null;
      const path=this.path(p); 
      if(path){yieldCrew();this.drive={path,index:0,until:e+this.hz*3,stuck:0};this.pendingPose=p;}
      else this.reset();
      return;
    }
    const c=this.credit;
    if(c){
      const age=e-c.tick,moved=Math.hypot(p.x-c.x,p.z-c.z);
      // The shipping input controller momentarily brakes a held drive input
      // while an impact pushes the truck in the opposite direction. Keep an
      // existing credit through that transient, but never offer or drive on
      // an automatic brake, a real user brake, release, or changed phase.
      const holdingThroughRebound=autoBrake&&ground&&(phase==='Chase'||phase==='Recover')&&frame.brake&&frame.throttle===0;
      if(!this.eligible&&!holdingThroughRebound||age>4*this.hz||moved>2.2)this.credit=null;
      else if(this.eligible&&age>=1.15*this.hz&&p.contacts&&p.speedMS<.85&&this.path(p)){
        this.offered=true;this.anchor={x:p.x,z:p.z};this.start=e;this.held=true;return;
      }
    }
    if(!frame.brake&&Math.abs(frame.throttle)>.3&&p.speedMS<1.6&&phase!=='Drive'){
      if(p.contacts&&contact())this.contactTick=e;
      if(e-this.contactTick<=Math.round(this.hz*.24)||this.held){
        if(!this.anchor||Math.hypot(this.anchor.x-p.x,this.anchor.z-p.z)>.92){
          this.anchor={x:p.x,z:p.z};this.start=e;this.offered=false;this.held=false;
        }
        let elapsed=e-this.start;
        if(!this.held&&elapsed>=this.hz*.48&&e-this.lastYield>=this.hz*3){
          const movedPatrol=yieldCrew();this.lastYield=e;this.held=true;
          // Our own real bumper push can briefly move the truck out of this
          // contact manifold before it stalls against the adjoining wall.
          // The same bounded, throttle-only credit as a native breakout then
          // applies, but only if a patrol actually received that impulse.
          if(movedPatrol===true&&this.eligible&&!this.credit&&e-this.contactTick<=Math.round(this.hz*.24))
            this.credit={tick:e,x:p.x,z:p.z};
        }
        if(this.held&&elapsed>=this.hz*1.1&&this.path(p))this.offered=true;
        return;
      }
    }
    // Leave enough time to release the accelerator and tap the button. Never
    // grant assistance to a stationary player who did not first drive into a jam.
    if(this.offered&&!frame.brake&&p.speedMS<1.2&&e-this.start<4*this.hz)return;
    this.reset();
  }
  force() {if(this.drive&&this.pendingPose){this.steer(this.pendingPose);this.pendingPose=null;}}
  steer(p) {
    const d=this.drive,h=this.h,body=h.body,dt=1/this.hz;
    let goal=d.path[d.index];
    while(goal&&Math.hypot(goal.x-p.x,goal.z-p.z)<(d.index<d.path.length-1?.85:.23))goal=d.path[++d.index];
    if(!goal){this.reset();return;}
    let dx=goal.x-p.x,dz=goal.z-p.z,len=Math.hypot(dx,dz),v=body.linvel();
    const speed=Math.min(2.4,Math.max(.5,len*this.hz*.40)),ax=dx/len,az=dz/len;
    // At a shallow angle against a wall, try directions along its face. A
    // blocked corridor stays blocked; all candidates must point back toward
    // the breadcrumb and are checked with the actual rotated vehicle hull.
    const peek=Math.min(len,.25),shape=h.collider.shape,heading=body.rotation();let nx,nz;
    for(const angle of [0,.45,-.45,.9,-.9,1.3,-1.3]){
      const x=ax*Math.cos(angle)-az*Math.sin(angle),z=ax*Math.sin(angle)+az*Math.cos(angle);
      const to={x:p.x+x*peek,y:p.z+z*peek};if(!this.road(to.x,to.y))continue;
      let blocked=false;
      h.world.intersectionsWithShape(to,heading,shape,c=>{
        const before=c.contactCollider(h.collider,.02)?.distance,after=c.contactShape(shape,to,heading,.02)?.distance;
        if(before==null||after==null||after<before-.001)blocked=true;
        return !blocked;
      },undefined,undefined,h.collider,body,c=>!c.isSensor());
      if(!blocked){nx=x;nz=z;break;}
    }
    if(nx==null){if(++d.stuck>.6*this.hz)this.reset();return;}
    d.stuck=0;
    const mx=nx*speed-v.x,mz=nz*speed-v.y,scale=Math.min(1,11*dt/Math.max(.00001,Math.hypot(mx,mz)))*body.mass();
    body.applyImpulse({x:mx*scale,y:mz*scale},true);
  }
}
export function attachJamButtonPB08(panel,get,can,lang) {
  const b=document.createElement('button');b.type='button';b.hidden=true;b.className='jam-recovery-pb08';
  const ru=lang==='ru';b.textContent=ru?'Выехать из зажима · R':'Back out · R';b.setAttribute('aria-keyshortcuts','R');b.setAttribute('aria-label',ru?'Вернуться по безопасному пути, клавиша R':'Return along the safe path, shortcut R');panel.append(b);
  const act=()=>can()&&get()?.request();
  b.addEventListener('click',act);
  window.addEventListener('keydown',e=>{if(e.code!=='KeyR'||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target?.closest?.('input,textarea,select,[contenteditable=true]'))return;if(act()){e.preventDefault();}});
  return ()=>{const offer=!!get()?.offered;const hidden=!(offer&&can());if(b.hidden!==hidden)b.hidden=hidden;};
}
