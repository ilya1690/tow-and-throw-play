// Port facades only. Untouched buildings keep their original, depth-writing opaque material.
export function makeWallReveal(groups, Vector3, Mesh) {
  const driver = new Vector3(), cargo = new Vector3(), cargo2 = new Vector3(), cargo3 = new Vector3(), scratch = new Vector3();
  const invRadius = { value: 1 }, materials = new Map(), facades = [];
  const loads = [cargo, cargo2, cargo3];
  let clip;
  function variant(source) {
    if (materials.has(source)) return materials.get(source);
    const mat = source.clone();
    mat.transparent = true;
    // Only the colour of the reveal is translucent. The road scene (including
    // truck and all loads) is already in the opaque framebuffer. Writing real
    // depth prevents rear walls, roofs and merged window batches overwriting
    // the front layer as the camera moves. No additional pass or geometry.
    mat.depthWrite = source.depthWrite;
    mat.forceSinglePass = true;
    const hook = source.onBeforeCompile, key = source.customProgramCacheKey();
    mat.customProgramCacheKey = () => key + ':tow-wall-lip-pb04';
    mat.onBeforeCompile = function(shader, renderer) {
      hook.call(this, shader, renderer);
      Object.assign(shader.uniforms, {
        towDriver: {value: driver}, towCargo: {value: cargo}, towCargo2: {value: cargo2}, towCargo3: {value: cargo3}, towInvRadius: invRadius
      });
      // With normal alpha blending the center is faint glass, not a row of discarded pixels.
      shader.fragmentShader = 'uniform vec3 towDriver, towCargo, towCargo2, towCargo3;\nuniform float towInvRadius;\n' +
        shader.fragmentShader.replace('#include <opaque_fragment>', `
          vec3 here = gl_FragCoord.xyz;
          float d2 = 4.;
          if (here.z < towDriver.z) {
            vec2 d = (here.xy - towDriver.xy) * towInvRadius;
            d2 = min(d2, dot(d,d));
          }
          if (here.z < towCargo.z) {
            vec2 d = (here.xy - towCargo.xy) * towInvRadius;
            d2 = min(d2, dot(d,d));
          }
          if (here.z < towCargo2.z) {
            vec2 d = (here.xy - towCargo2.xy) * towInvRadius;
            d2 = min(d2, dot(d,d));
          }
          if (here.z < towCargo3.z) {
            vec2 d = (here.xy - towCargo3.xy) * towInvRadius;
            d2 = min(d2, dot(d,d));
          }
          // Subtle contour at the edge of the occlusion window only; do not
          // outline other buildings, the road, or material behind the subjects.
          float lip = smoothstep(.60,.71,d2)*(1.-smoothstep(.72,.86,d2));
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.39,.66,.70),lip*.25);
          diffuseColor.a *= mix(.14,1.,smoothstep(.26,1.,d2));
          #include <opaque_fragment>`);
    };
    materials.set(source, mat);
    return mat;
  }
  for (const root of groups) {
    const meshes = [], lo = new Vector3(Infinity,Infinity,Infinity),
      hi = new Vector3(-Infinity,-Infinity,-Infinity);
    root.updateWorldMatrix(true,true);
    root.traverse(mesh => {
      if (!(mesh instanceof Mesh)) return;
      const geom = mesh.geometry;
      if (!geom.boundingBox) geom.computeBoundingBox();
      const bounds = geom.boundingBox;
      if (!bounds || bounds.isEmpty()) return;
      const l = new Vector3(Infinity,Infinity,Infinity), h = new Vector3(-Infinity,-Infinity,-Infinity);
      for(let bits=0;bits<8;++bits) {
        scratch.set((bits&1?bounds.max:bounds.min).x,(bits&2?bounds.max:bounds.min).y,
                    (bits&4?bounds.max:bounds.min).z).applyMatrix4(mesh.matrixWorld);
        l.min(scratch); h.max(scratch);
      }
      lo.min(l); hi.max(h);
      const center = new Vector3().addVectors(l,h).multiplyScalar(.5);
      const m = mesh.material;
      meshes.push({mesh, center, extent:h.sub(center), active:false, original:m, faded:Array.isArray(m)?m.map(variant):variant(m)});
    });
    if(meshes.length) {
      const center = new Vector3().addVectors(lo,hi).multiplyScalar(.5);
      facades.push({meshes,center,extent:hi.clone().sub(center),active:false});
    }
  }
  function projectSubject(point,out,hw,hh) {
    out.set(point.x,point.y+.95,point.z).applyMatrix4(clip);
    out.set((1+out.x)*hw,(1+out.y)*hh,(1+out.z)*.5);
  }
  function overlaps(s,near,cx,cy,hx,hy,r2) {
    if(s.z<0 || s.z<near-1e-5) return false;
    const dx=Math.max(0,Math.abs(s.x-cx)-hx),dy=Math.max(0,Math.abs(s.y-cy)-hy);
    return dx*dx+dy*dy<=r2;
  }
  // Projection scales and visible subjects are refreshed in place each tick.
  let hw,hh,ax,bx,dx,ay,by,dy,az,bz,dz,radius2,count,ortho;
  function intersects(f) {
      const v=f.extent, p=scratch.copy(f.center).applyMatrix4(clip);
      const cx=(p.x+1)*hw, cy=(p.y+1)*hh;
      // Exact projected extents of the static world AABB for the game's orthographic camera.
      const hx=ax*v.x+bx*v.y+dx*v.z;
      const hy=ay*v.x+by*v.y+dy*v.z;
      const near=.5*(1+p.z-az*v.x-bz*v.y-dz*v.z);
      return !ortho || overlaps(driver,near,cx,cy,hx,hy,radius2) ||
        (count>0 && overlaps(cargo,near,cx,cy,hx,hy,radius2)) ||
        (count>1 && overlaps(cargo2,near,cx,cy,hx,hy,radius2)) ||
        (count>2 && overlaps(cargo3,near,cx,cy,hx,hy,radius2));
    }
  function update(cam,w,h,car,load) {
    if (!facades.length || w<=0 || h<=0) return;
    if (!clip) clip = cam.projectionMatrix.clone();
    clip.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
    const m=clip.elements; hw=w*.5; hh=h*.5; ortho=cam.isOrthographicCamera;
    const radius=Math.max(1,3.1*hh*Math.abs(cam.projectionMatrix.elements[5]));
    invRadius.value=1/radius;
    radius2=(radius+2)*(radius+2);
    projectSubject(car,driver,hw,hh);
    count=0;
    // The full simulation snapshot is passed by reference; do not filter/map per frame.
    if(Array.isArray(load)) {
      for(let i=0;i<load.length && count<loads.length;i++) {
        const pickup=load[i];
        if(pickup?.attached) projectSubject(pickup,loads[count++],hw,hh);
      }
    } else if(load) projectSubject(load,loads[count++],hw,hh);
    for(let i=count;i<loads.length;i++) loads[i].z=-1;
    ax=Math.abs(m[0])*hw,bx=Math.abs(m[4])*hw,dx=Math.abs(m[8])*hw,
          ay=Math.abs(m[1])*hh,by=Math.abs(m[5])*hh,dy=Math.abs(m[9])*hh,
          az=Math.abs(m[2]),bz=Math.abs(m[6]),dz=Math.abs(m[10]);
    for(const f of facades) {
      const active=intersects(f);
      if(!active&&!f.active) continue;
      for(const p of f.meshes) {
        const hit=active&&intersects(p);
        if(hit!==p.active) { p.mesh.material=hit?p.faded:p.original; p.active=hit; }
      }
      f.active=active;
    }
  }
  update.dispose=()=>{
    for(const f of facades) if(f.active) for(const p of f.meshes) p.mesh.material=p.original;
    materials.forEach(m=>m.dispose()); materials.clear(); facades.length=0;
  };
  return update;
}
