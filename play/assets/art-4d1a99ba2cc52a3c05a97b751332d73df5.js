import{S as V43Geom,U as V43Attr}from"./art-620ebf3bfa56701354151c8ba11091c296.js";import{X as e,c as t,d as n,r,s as i,t as a}from"./art-620ebf3bfa56701354151c8ba11091c296.js";function o(o){let s=new a(24),c=new e,l=new a;for(let e of[-110,110,0]){for(let t=-6;t<=6;t++)s.box(8802621,e+t,.04,37,.55,.09,4);for(let t of[36,38])s.box(0xc3cfce,e,.11,t,13,.1,.18);for(let n of[-1,1])s.box(t,e+n*5.7,1.23,33,.24,2.4,.24),s.disc(e<0?2490268:0xffa021,e+n*5.7,2.46,33,.44,.49),e&&s.box(0xffc634,e+n*5.7,.75,37,.35,1.2,12);e&&s.box(6518930,e,.023,37,11.5,.04,12)}for(let e of[-1,0,1]){let a=e*5.3;l.box(t,a,.81,0,5.25,1.46,3.1,.12),l.box(e===1?n:0xd9412b,a,1.92,0,5.04,1.75,3,.18),l.box(i,a,2.77,0,4.6,.41,2.65);for(let e of[-1,0,1])l.box(r,a+e,3,0,.24,.1,2.43)}{const sidePanel=new V43Geom();sidePanel.setAttribute("position",new V43Attr([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));sidePanel.setAttribute("normal",new V43Attr([0,0,1,0,0,1,0,0,1,0,0,1],3));sidePanel.setIndex([0,1,2,0,2,3]);function panel(color,x,y,z,w,h,side){l.add(sidePanel,color,x,y,side*z,w,h,1,side===1?0:Math.PI);}for(let k=-1;k<=1;k++){let x=k*5.3;for(let side of [-1,1]){panel(0xefd2a1,x,1.52,1.547,4.75,.16,side);for(let j of [-1,1]){l.box(0x233640,x+j*1.52,.47,side*1.48,1.34,.66,.23);panel(0x7b8b8b,x+j*1.52,.49,1.603,.76,.14,side)}if(k===1){panel(0x24414f,x+1.32,2.13,1.519,1.09,.75,side);for(let j=0;j<4;j++)panel(0x793d2b,x-1.6+j*.4,2.06,1.519,.19,.64,side)}else for(let j of [-1.62,-.54,.54,1.62])panel(0x2d515e,x+j,2.12,1.519,.78,.70,side)}}for(let side of [-1,1]){l.box(0x294959,7.835,2.2,side*.67,.095,.66,.98);l.box(0xffecb9,7.89,1.12,side*.82,.20,.27,.39)}}l.build(c),o.add(c);let u=c.clone();u.name=`shuttle`,u.rotation.y=Math.PI,o.add(u);for(let t=0;t<2;t++){let n=new e,i=new a;for(let e=0;e<12;e++)i.box(e%2?r:0xff3635,e*.84+.42,0,0,.84,.27,.25);i.build(n),n.position.set(t*110-5,1.2,41),n.name=`crossing`+t,o.add(n)}for(let e=-3;e<=3;e++)s.disc(r,96,2.33,55+e*2,.54,4.66);s.box(t,95.3,4.77,55,3,.74,15),s.box(n,95.3,5.2,55,3.6,.32,16);for(let e of[-1,1])s.box(6745599,104.4,1.18,55+e*1.35,.17,2.32,.19);for(let e=-8;e<=8;e++){s.box(7234432,e*12,.08,-103,11.95,.15,18);for(let t of[-106,-102])s.box(r,e*12,.19,t,12,.1,.24)}{const surface=new V43Geom();surface.setAttribute("position",new V43Attr([-.5,0,-.5,-.5,0,.5,.5,0,.5,.5,0,-.5],3));surface.setAttribute("normal",new V43Attr([0,1,0,0,1,0,0,1,0,0,1,0],3));surface.setIndex([0,1,2,0,2,3]);function mark(b,ink,x,y,z,w,d){b.add(surface,ink,x,y,z,w,1,d);}{for(let x of [-110,0,110]){for(let side of [-1,1]){let px=x+side*5.7;s.box(0x415968,px,1.57,33,.88,.84,.48);s.box(0xffd48c,px,1.68,32.73,.65,.14,.10);s.box(0x8db6bc,px,1.39,32.73,.38,.09,.10);mark(s,0xdac6a0,x+side*3,.143,31,4,.27);mark(s,0xdac6a0,x+side*3,.143,43,4,.27)}}for(let edge of [-1,1]) {let z=55+edge*6.32;s.box(0x23576b,95.3,4.78,z,2.69,.49,.87);s.box(0xe4c679,95.3,4.81,z+edge*.45,1.9,.13,.06);}for(let i=-3;i<=3;i++)s.box(0x928879,95.3,5.4,55+i*2.15,3.55,.09,.12);for(let sleeper=-32;sleeper<=32;sleeper++){let x=sleeper*3;mark(s,sleeper%4===0?0x846a59:0x584e4c,x,.184,-104,.58,5.7)}}}{const outer47=new a();// All new geometry is authored at district build time outside the playable boundary.
// One static batch: no per-frame callbacks, physics shapes, alpha passes or textures.
const B=(c,x,y,z,w,h,d,yaw=0)=>outer47.box(c,x,y,z>90?z+23:z,w,h,d,0,yaw);
const D=(c,x,y,z,rx,h,rz=rx)=>outer47.disc(c,x,y,z,rx,h,rz);
// Square taper with separately lit bevel faces. Unit profile runs upward from y=0 to 1.
function taper(top) {
 const g=new V43Geom(), pp=[],ind=[];
 const pt=(i,h)=>[[-1,-1],[-1,1],[1,1],[1,-1]][i].map(v=>v*(h?top:1)*.5);
 const V=(i,h)=>{const a=pt(i,h);return [a[0],h,a[1]]};
 for(let i=0;i<4;i++){const j=(i+1)%4,k=pp.length/3;pp.push(...V(i,0),...V(j,0),...V(j,1),...V(i,1));ind.push(k,k+1,k+2,k,k+2,k+3)}
 const k=pp.length/3;for(let i=0;i<4;i++)pp.push(...V(i,1));ind.push(k,k+1,k+2,k,k+2,k+3);g.setIndex(ind);g.setAttribute("position",new V43Attr(pp,3));g.computeVertexNormals();return g;
}
const bevel=taper(.82), flared=taper(1.7), mound=taper(.25);
const S=(geom,c,x,base,z,w,h,d,turn=0)=>outer47.add(geom,c,x,base,z>90?z+23:z,w,h,d,turn);
// South sorting siding: sunken ballast, timber sleepers, loaded ore hoppers and signal box.
const bed=0x5b5751, dust=0x877661, rail=0xb3ada0, wood=0x624b3c;
B(bed,-65,.00,103,112,.24,10.4); B(0x95836e,-92,.065,96+2.7,46,.18,.7);
for(let x=-118;x< -11;x+=2.8)B(wood,x,.17,103,.51,.19,4.35);
for(const dz of [-1.52,1.52])B(rail,-65,.33,103+dz,111,.17,.19);
for(let j=0;j<3;j++){const x=-105+j*12.3, z=103,oxide=[0x9b5438,0x54796d,0xa65e3b][j];
 B(0x383c3d,x,.69,z,9.3,.55,3.55);
 for(const dx of [-3.35,3.35])for(const side of [-1,1]){B(0x333c40,x+dx,.51,z+side*1.65,1.85,.56,.45);B(0xb1946f,x+dx,.53,z+side*1.89,.52,.19,.04)}
 S(flared,oxide,x,.92,z,6.52,1.32,2.52);
 for(const side of [-1,1]){B(0xddab76,x,2.24,z+side*2.15,11.11,.15,.13);B(0xe4c598,x-2.8,1.94,z+side*1.98,1.0,.19,.05)}
 for(const dx of [-2.5,1.89]) S(mound,j===1?0x766147:0x43484a,x+dx,2.13,z,4.65,.71,3.71,dx*.026);
}
// Brick signal cabin, historically distinctive overhanging clerestory running along the tracks.
{const x=-152.3,z=81;B(0x6f584a,x,.13,z,9.5,.4,15);B(0xa36747,x,1.36,z,6.0,2.7,9.2);
 B(0xd0ad7e,x,2.89,z,7.15,.37,11.0);B(0x41656a,x,3.69,z,6.85,1.39,10.6);
 for(let i=-2;i<=2;i++){B(0x9cbfc0,x+3.455,3.75,z+i*1.92,.1,1,1.56);B(0x58808a,x+3.516,3.59,z+i*1.92,.035,.10,1.56)}
 S(bevel,0x45675e,x,4.38,z,7.95,1.13,11.69);B(0xddd0ac,x+3.64,4.36,z,.2,.1,11.4);}
for(const x of [-201,-207]){B(bed,x,.1,-38,3.7,.32,30);for(const dz of [-10.2,0,10.2])
 for(const dx of [-.98,.98]){B(0x594e43,x+dx,.47,-38+dz,.47,.72,8.7);B(0x8e7967,x+dx,.92,-38+dz,.60,.21,8.7)}}
// Far embankment: staggered silhouettes and a sun-bleached band of ballast in the cut.
for(const [x,z,w,d,h] of [[-105,115,31,9,2.8],[-76,117,39,11,3.7],[-46,115,28,8,2.1],[-17,117,32,12,4],[12,116,22,10,3.4],[36,116,31,8,2.6],[69,116,47,10,3.4],[105,115,30,9,2.8]]){
 S(mound,0x7d7159,x,.05,z,w,h,d,.025*Math.sin(x));S(mound,0x748069,x,h*.62,z,w*.63,h*.6,d*.64)}
// A weathered signal box has an iron ridge, a terracotta chimney and a miner's covered stair.
{let x=-152.3,z=81;
 B(0x293f3c,x,5.55,z,.21,.17,9.3);
 for(let dz of [-3.6,-1.8,0,1.8,3.6]){B(0x53766b,x,5.53,z+dz,6.42,.09,.08)}
 B(0x976543,x-1.6,5.73,z+3.1,.64,.78,.72);B(0x4b433b,x-1.6,6.15,z+3.1,.78,.15,.87);
 for(let dx of [-2.4,-.79,.79,2.4])B(0x77a4a3,x+dx,3.74,z+5.33,1.32,.93,.1);
 for(let i=0;i<7;i++){let y=.21+i*.28,zz=z+10-i*.65;B(0xb49571,x+1.5,y,zz,2.1,.18,.72);for(let dx of [.37,2.61])B(0x5c6358,x+dx,y+.41,zz,.1,.79,.11)}
 B(0x354b46,x+1.5,2.14,z+5.6,2.45,.24,1.54);
}
for(let j=0;j<3;j++){const x=-105+j*12.3;
 for(let dx of [-3.8,0,3.8])for(let sign of [-1,1]){B(0x765844,x+dx,1.8,103+2.01*sign,.14,.67,.16)}
}
outer47.build(o);}return s.build(o),c}function s(e,i,a,o){if(i===`duck`){e.disc(t,0,.31,0,a/2,.57,o/2),e.disc(n,0,.9275,0,a/2,.665,o/2),e.disc(n,0,1.61,-.3,.73,.96),e.box(0xff6e1d,0,1.47,-1.03,.82,.22,.52,.09);for(let n of[-1,1])e.disc(t,n*.54,1.77,-.7,.13,.28)}else if(i===`arcade`)e.box(t,0,1.4,0,a,2.8,o,.15),e.box(0xbe4bed,0,1.72,.29,a+.03,1.62,1.22,.16),e.box(1765867,0,2.81,0,1.21,.1,1.4),e.disc(n,0,2.91,0,.33,.15);else if(i===`dino`){e.box(t,0,.28,0,a,.56,o,.22),e.box(r,0,1.55,0,.27,.39,o-.45);for(let t=-3;t<=0;t++){let n=1.38-Math.abs(t)*.19;e.box(r,0,1.68,t*.52,n*2,.29,.26,.1);for(let i of[-1,1])e.box(r,i*n,1.26,t*.52,.24,1,.26,.09)}e.box(r,0,2,-2.62,1.53,1.56,1.45,.31);for(let n of[-1,1])e.disc(t,n*.42,2.78,-2.65,.23,.09)}else{e.box(t,0,1,0,a,2,o),e.box(3562722,0,1.9,0,a,1.29,o),e.box(r,0,2.67,0,a,.24,o);for(let t of[-1,1])e.box(t===1?0xff3939:2523642,t*.63,3,0,1.2,.46,.72,.1)}}export{o as depot,s as exhibit};