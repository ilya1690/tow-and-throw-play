import{S as V43Geom,U as V43Attr}from"./art-620ebf3bfa56706e5ed4bfece537d1e2fa.js";import{n as e,r as t}from"./wind-B1T-c9GT.js";import{X as n,c as r,d as i,r as a,s as o,t as s}from"./art-620ebf3bfa56706e5ed4bfece537d1e2fa.js";function c(o){let c=new s(24);for(let e=-16;e<=16;e++){let t=e*7;c.box(4609397,t,.02,-103,7,.08,18),c.box(a,t,.08,-102,3,.02,.28);for(let e of[-93,-110])c.disc(8519675,t,.15,e,.26,.23)}for(let e of[-1,1]){for(let t=0;t<5;t++)c.box(a,1.56*e,.36+t*.65,-41.24,.16,.28,.22),c.box(0xff5e23,1.56*e,.68+t*.65,-41.24,.16,.28,.22);c.box(r,102,2.4,-67+e*6.5,6.1,4.8,.33);for(let t=0;t<12;t++)c.disc(7405561,e*5.2,.12,-34+t*3,.16,.19)}c.box(4286643,99,5,-67,5,.37,13);for(let e=-5;e<=5;e++)c.box(i,101.5,5.08,-67+e,.36,.25,.35);c.box(r,0,3.8,-42,7,.91,1.3);for(let e=-1;e<=1;e++)c.box(6815649,e,3.82,-41.3,.53,.42,.18);let{runwayX:u,beltX:d,jetX:f,jetZ:p}=e,m=new n,h=new n,g=new n,_=new s,v=new s,y=new s;for(let e=0;e<19;e++){for(let t of[-1,1])c.box(5701600,u+t*1.1,.09,-11-e*3.25,2.77,.08,.28,0,t*.5);c.box(r,d,.08,16+3*e,6,.12,2.9),_.box(7837615,d,.18,16+3*e,5.9,.12,.19),e%3==0&&(_.box(e%2?i:0xe24329,d+2.35,.61,16+3*e,.91,.89,1.36,.1),_.box(a,d+2.35,.63,16+3*e,.93,.92,.19))}{for(let side of [-1,1]){v.box(0x345f72,side*.456,1.075,-2.16,.065,.35,.82);v.box(0x70c2ce,side*.455,1.11,-1.23,.061,.14,.39);v.box(0x57727b,side*1.91,.73,-.37,.60,.48,1.38,.12);v.box(0x263e49,side*1.91,.75,-1.065,.43,.29,.08);v.box(0xf8c24f,side*3.14,1.094,-.44,.22,.036,.97);}v.box(0xffbd3e,0,1.88,1.73,.207,.19,.68);}l(v,`plane`,7,8),v.build(h),h.rotation.y=Math.PI/2,h.scale.setScalar(1.7),h.position.set(f-12,1,p);for(let e of[-1,1]){c.box(1784153,f-12,1.44,p+e*7,8,2.9,.5),c.box(i,f-12,3,p+e*7,8,.35,.64);for(let t=0;t<6;t++)y.box(t%2?a:4385791,f-5+t,1+t*.16,p+e*(1.3+t*.33),.92,.17,.22)}{const surface=new V43Geom();surface.setAttribute("position",new V43Attr([-.5,0,-.5,-.5,0,.5,.5,0,.5,.5,0,-.5],3));surface.setAttribute("normal",new V43Attr([0,1,0,0,1,0,0,1,0,0,1,0],3));surface.setIndex([0,1,2,0,2,3]);function mark(b,ink,x,y,z,w,d){b.add(surface,ink,x,y,z,w,1,d);}{const asphaltWhite=0xd6e8df, faded=0xafc9c5;for(let dir of [-1,1]){for(let j of [-3,-2,-1,1,2,3])mark(c,asphaltWhite,dir*99,.124,-103+j*1.72,7.0,.72);for(let j of [-1,1])mark(c,faded,dir*61,.124,-103+j*4,5.2,.75);mark(c,4609397,dir*85,.115,-102,4.2,1.1);let digits=dir===-1?["abcdef","abfgcd"]:["abged","abc"];let segmentPos={a:[1.65,0,.39,1.91],d:[-1.65,0,.39,1.91],g:[0,0,.39,1.91],b:[.83,.8,1.42,.34],c:[-.83,.8,1.42,.34],e:[-.83,-.8,1.42,.34],f:[.83,-.8,1.42,.34]};for(let n=0;n<2;n++)for(let seg of digits[n]){let [a,b,w,d]=segmentPos[seg];mark(c,asphaltWhite,dir*85-dir*a,.125,-103-dir*((n-.5)*2.65+b),w,d)}}for(let j=-2;j<=2;j++){let z=-67+j*2.15;c.box(0x163950,96.43,5.22,z,.23,.82,1.94);c.box(0x7cc6ca,96.28,5.30,z,.08,.42,1.63)}c.box(0xf2bc62,96.27,4.83,-67,.09,.13,10.81);for(let z of [-71.5,-63.3]){c.box(0x385566,100.45,5.38,z,1.41,.4,1.91);for(let j of [-1,0,1])c.box(0x91abb3,100.45,5.60,z+j*.44,1.15,.058,.17)}for(let side of [-1,1]){c.box(0x385969,side*2.46,3.82,-41.26,1.40,.63,.17);for(let j=0;j<3;j++)c.box(0xf6be61,side*(1.93+j*.47),3.84,-41.15,.19,.48,.06)}}}{const outer47=new s();// All new geometry is authored at district build time outside the playable boundary.
// One static batch: no per-frame callbacks, physics shapes, alpha passes or textures.
const B=(c,x,y,z,w,h,d,yaw=0)=>outer47.box(c,x,y,z,w,h,d,0,yaw);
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
const S=(geom,c,x,base,z,w,h,d,turn=0)=>outer47.add(geom,c,x,base,z,w,h,d,turn);
// A low regional terminal, with sunward canopy, glazed waiting hall and jet bridges facing the apron.
{const x=-86,z=107.7,glass=0x497e8c; B(0xa5aaa0,x,.12,z,48,.26,16.3);
 B(0x7b9291,x,1.40,z,44.0,2.55,9.2);B(glass,x,2.06,z-4.64,44,.99,.15);
 for(let dx=-20;dx<=20;dx+=4){B(0xb6d5cb,x+dx,2.07,z-4.75,.15,1.23,.17);B(0x8bb8bc,x+dx+.81,2.30,z-4.74,1.14,.20,.055);}
 B(0xe0d4ae,x,2.93,z-.65,46.6,.36,10.8);S(bevel,0xb7c9c4,x,3.12,z,45.2,.65,9.7);
 for(const dx of [-16,-3,11]){B(0x4b6568,x+dx,.97,z-5.8,1.03,1.54,1.75);
 B(0xb0bec0,x+dx,1.84,z-6.75,2.20,1.02,4.30);
 B(0x4a747e,x+dx,1.92,z-8.98,1.64,.52,.21);B(0xe2a660,x+dx,.48,z-8.27,1.40,.56,1.03);}}
 // High-topped glass control cab on the west boundary; the small apron details do not cover the adjacent road.
{const x=-128.1,z=-55.2;B(0xc0bc9d,x,.18,z,9.8,.46,10.8);
 S(bevel,0xc0bda6,x,.4,z,4.5,5.5,4.1);B(0xe6a66f,x,2.1,z,4.25,.42,4.0);
 S(flared,0x81989b,x,5.9,z,4.18,1.12,3.81);
 S(bevel,0x365968,x,7.02,z,7.24,1.26,6.66);
 for(const side of [-1,1]){B(0x90ced0,x+side*3.47,7.64,z,.12,.43,4.98);B(0x8dc5cb,x,7.62,z+side*3.17,5.83,.41,.13)}
 B(0xd8d1ad,x,8.4,z,7.11,.25,6.49);B(0x596f78,x,9.10,z,.17,1.34,.17);B(0xdd9a64,x-.49,9.48,z,1.50,.24,.31);}
 // East perimeter aviation fuel depot with a bund, rimmed tanks and raised ochre delivery manifold.
 {const x=128.1,z=49.5;B(0x80939a,x,.13,z,13,.4,22.0);
 for(const dz of [-5.7,5.7]){D(0x6d8b8b,x,.66,z+dz,4.5,1.0);D(0xb8c3ad,x,2.08,z+dz,4.25,2.2);D(0xd68d58,x,1.49,z+dz,4.31,.27);D(0xe3dbc1,x,3.27,z+dz,4.33,.25);D(0x97aaa4,x,3.52,z+dz,3.43,.34);D(0x5b7980,x+.83,3.79,z+dz,.61,.20)}
 for(const dz of [-5.7,5.7]){B(0xb9a36c,x-4.59,.78,z+dz,1.75,.25,.25);B(0xb9a36c,x-5.42,.61,z+dz,.31,.52,.3)}
 B(0xc39d5b,x-5.44,.43,z,.29,.27,11.7);}
 // Flat, mown outer grass verge. Subtle crossed cutting patterns plus a low distant reed bank.
 for(let i=0;i<9;i++){let x=-111+i*27;S(bevel,i%2?0x819a79:0x8da487,x,-.011,116.5,26.8,.07,12,-.013);
 if(i>2)S(mound,0x7c937c,x,-.02,126+(i%2)*2,33+(i%3)*3,1.5+(i%3)*.65,12,(i%3-.8)*.04);}
// From the chase camera the roof is prominent. Sawtooth glass strips give the hall a readable silhouette.
{const x=-86,z=107.7;
 for(let i=0;i<4;i++){let bx=x-15+i*9.15;
 B(0x546f79,bx,3.95,z+.40,6.52,.49,3.25);
 S(bevel,0x68b5c5,bx,4.20,z+.4,6.54,.48,3.26);
 for(let dx of [-2.36,0,2.36]) B(0xe4ddbb,bx+dx,4.68,z+.40,.10,.08,2.68);
 }
 for(let dx of [-16,-3,11]){B(0x398994,x+dx,2.43,z-6.75,2.05,.14,4.08);B(0xe8a04f,x+dx,2.44,z-8.72,2.17,.16,.29)}
}
{let x=-128.1,z=-55.2;B(0x5b797d,x+.9,8.64,z+.8,1.73,.21,1.5);
 D(0xf6a456,x+.9,8.93,z+.8,.39,.45);
 for(let dx of [-2.4,0,2.4])for(let sign of [-1,1])B(0xdee2c7,x+dx,7.63,z+3.28*sign,.13,.86,.20);
 for(let dz of [-2,0,2])for(let sign of [-1,1])B(0xdee2c7,x+3.55*sign,7.63,z+dz,.17,.86,.16);
}
outer47.build(o);}_.build(m),y.build(g),o.add(m,h,g),o.userData.airport=e=>{m.position.z=-(e%60)/20,g.visible=t(e),g.position.x=e%22/7},c.build(o)}function l(e,t,n,s){if(t===`plane`){e.box(r,0,.4,0,.77,.78,s,.28),e.box(a,0,.88,0,.88,.86,s,.32),e.box(0xff473c,0,.91,-.44,n,.34,1.16,.16),e.box(a,0,.92,1.67,n*.53,.24,.68,.11),e.box(o,0,1.33,-1.12,.73,.31,1.23,.14),e.box(0xff473c,0,1.56,1.73,.19,1.13,.91,.08);for(let t of[-1,1])e.box(r,t*.78,.35,.04,.32,.7,.7,.12)}else if(t===`burger`){for(let[t,r]of[i,5579558,6410538,0xe7382c,i].entries())e.disc(r,0,.27+t*.32,0,n/2,.38);for(let t=0;t<13;t++)e.box(a,Math.sin(t*3)*.86,1.7,Math.cos(t*2)*.78,.17,.045,.07)}else if(t===`motor`){e.disc(r,0,.77,0,n/2,1.54),e.disc(7380428,0,1.57,0,.93,.12);for(let t=0;t<7;t++)e.box(r,0,1.66,0,1.67,.08,.14,0,t*Math.PI/7);e.disc(i,0,1.8,0,.34,.28)}else e.box(r,0,.57,0,n,1.14,s,.24),e.disc(0xff7844,0,1.65,0,.33,1.25),e.disc(a,0,2.42,0,n/2,.52),e.disc(4889548,0,2.73,0,n*.42,.14),e.disc(i,0,3.29,0,.24,1.13)}export{l as aircraft,c as runway};