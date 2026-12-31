/*dyno39*/import{a as e,g as t,t as n}from"./three.module-b6cb73f2f61fc8-72f3db5430919e92d3c0.js";import{An as r,Dt as i,E as a,F as o,Gn as s,M as c,Mn as l,Nt as u,On as d,Q as f,S as p,U as m,Wn as h,X as g,a as _,b as v,ct as y,dt as b,f as x,ht as S,lt as C,mt as w,n as T,rt as E,tt as D,ut as O,wn as ee,wt as k,x as A,xt as te,y as j,z as ne}from"./art-620ebf3bfa56706e5ed4bfece537d1e2fa.js";var M=new a(0x193847),N=new a(0x285868),P=new a(0x448394),F=new a(0xc0d9ce),I=new a(0x233746),L=new a(0xffbd42),R=new s,z=new s,B=new s(0,1,0);function re(e,t,n,r){let i=[[-e/2+r,-t/2],[e/2-r,-t/2],[e/2,-t/2+r],[e/2,t/2-r],[e/2-r,t/2],[-e/2+r,t/2],[-e/2,t/2-r],[-e/2,-t/2+r]],a=[],o=(e,t,n)=>a.push(...e,...t,...n);for(let e=0;e<8;e++){let[t,r]=i[e],[a,s]=i[(e+1)%8];o([0,n,0],[a,n,s],[t,n,r]),o([t,0,r],[t,n,r],[a,n,s]),o([t,0,r],[a,n,s],[a,0,s])}let s=new p;return s.setAttribute(`position`,new m(a,3)),s.computeVertexNormals(),s}function ie(){let e=new Uint8Array(9216);for(let t=0;t<48;t++)for(let n=0;n<48;n++){let r=((2*n+1)/48-1)**2+((2*t+1)/48-1)**2,i=4*(t*48+n);e[i]=8,e[i+1]=15,e[i+2]=20,e[i+3]=Math.round(151*Math.max(0,1-r)**1.85)}let t=new o(e,48,48,u);return t.minFilter=t.magFilter=E,t.needsUpdate=!0,t}function ae(){let e=new g,t=new g,n=new g,r=new g,a=new g,o=[],s=[];e.add(t,n),t.add(a),n.add(r);let l=new v,u=new c(1,1,1,8),d=new i,f=new Map;function h(e){let t=f.get(e);return t||(t=new w({color:e,specular:e===I?1317148:e===F?7371906:3753549,shininess:e===F?54:e===L?36:20}),f.set(e,t),s.push(t)),t}function _(e,t){let n=new Map;t((e,t,r,i,a,o=1,s=1,c=1)=>{let l=n.get(t);l||(l={pos:[],norm:[]},n.set(t,l));let u=e.getAttribute(`position`),d=e.getAttribute(`normal`),f=e.index;for(let e=0;e<(f?.count??u.count);e++){let t=f?.getX(e)??e;R.fromBufferAttribute(u,t),z.fromBufferAttribute(d,t).set(z.x/o,z.y/s,z.z/c).normalize(),l.pos.push(R.x*o+r,R.y*s+i,R.z*c+a),l.norm.push(z.x,z.y,z.z)}});for(let[t,r]of n){let n=new p;n.setAttribute(`position`,new m(r.pos,3)),n.setAttribute(`normal`,new m(r.norm,3)),n.computeBoundingSphere(),e.add(new O(n,h(t))),o.push(n)}}function y(e,t,n,r){let i=re(e,t,n,r);return o.push(i),i}_(t,e=>{e(y(3.35,1.82,.15,.22),M,0,-.25,0),e(y(3.47,1.94,.07,.22),N,0,-.13,0),e(y(3.49,1.96,.06,.22),P,0,-.06,0);for(let t of[-1.46,1.46])for(let n of[-.67,.67])e(u,I,t,.002,n,.082,.009,.082),e(u,F,t,.009,n,.043,.012,.043);e(l,L,-.88,-.093,-.973,.6,.048,.009),e(l,L,0,-.074,-.979,1.04,.018,.012),e(l,F,-1.23,-.093,-.973,.045,.026,.008);for(let t=0;t<13;t++)e(l,t%4==0?F:N,-.66+t*.108,.004,-.85,.012,.007,t%4==0?.12:.062)}),_(a,e=>{for(let t of[-.8,.8])e(l,N,t,.5,.13,.26,1,.43),e(l,I,t,.982,.13,.35,.036,.49)}),_(n,e=>{e(y(3.27,5.63,.18,.3),M,0,-.34,0),e(y(3.3,5.65,.055,.3),N,0,-.16,0);for(let t of[-1.4,1.4]){e(l,P,t,-.093,0,.114,.037,4.87);for(let n of[-2.27,2.27])e(u,F,t,-.065,n,.054,.019,.054)}}),_(r,e=>{for(let t of[-1,1]){let n=t*.96;e(y(.62,4.86,.13,.1),N,n,-.1,0),e(y(.61,4.85,.025,.1),P,n,.03,0),e(l,L,n+t*.3,-.037,-1.55,.018,.046,1.33);for(let t of[-2.18,-2.03,2.03,2.18])e(l,I,n,.061,t,.47,.012,.043)}});let x=[];for(let e of[-.99,.99])for(let t of[-1,1]){let r=new O(l,h(t===1?F:P));x.push({mesh:r,x:e+t*.055,sign:t}),n.add(r)}let S=ie(),C=new b({map:S,transparent:!0,opacity:.85,depthWrite:!1}),T=new k(1,1),E=new O(T,C);E.rotation.x=-Math.PI/2,E.position.y=.016,t.add(E);let D=new O(T,C);return D.rotation.x=-Math.PI/2,D.position.y=-.093,D.scale.set(3.6,5.1,1),n.add(D),{root:e,bench:t,garage:n,setup(e,n){let r=n.min.y-.055;t.position.y=r,a.visible=e===`winch`,a.scale.y=Math.max(.02,-.48-r),E.scale.set(Math.min(3.38,(n.max.x-n.min.x)*1.25+.12),Math.min(1.86,(n.max.z-n.min.z)*1.26+.2),1)},pose(e,i,a){if(t.visible=!e,n.visible=e,r.position.y=i,E.visible=D.visible=a,e)for(let{mesh:e,x:t,sign:n}of x){let r=.16+i;R.set(0,r,n*1.82);let a=R.length();e.quaternion.copy(d.setFromUnitVectors(B,R.multiplyScalar(1/a))),e.scale.set(.075,a,.095),e.position.set(t,-.19+r/2,0)}},dispose(){for(let e of[l,u,T,...o])e.dispose();for(let e of s)e.dispose();C.dispose(),S.dispose(),f.clear()}}}var V={engine:[-1.34,-.77,-.56,1.22,.67,.56],winch:[-1.33,-.93,-.63,1.32,.46,.53],cable:[-1.6,-.45,-.12,1.63,.66,.12],control:[-.78,-.75,-.5,.78,.77,.52],bumper:[-1.46,-.36,-.51,1.46,.33,.77]};function oe(e){let[t,n,r,i,a,o]=V[e];return new j(new s(t,n,r),new s(i,a,o))}var H=new s,U=new s,W=new s,G=new s,K=new s;function se(e,t,n,r,i,a){let o=r/i;n[0].getCenter(W),U.copy(t).normalize().multiplyScalar(15).add(W),e.position.copy(U),e.lookAt(W),e.updateMatrixWorld(),G.setFromMatrixColumn(e.matrixWorld,0),K.setFromMatrixColumn(e.matrixWorld,1);let s=1/0,c=-1/0,l=1/0,u=-1/0;for(let e of n)if(!e.isEmpty())for(let t=0;t<8;t++){H.set(t&1?e.max.x:e.min.x,t&2?e.max.y:e.min.y,t&4?e.max.z:e.min.z).sub(W);let n=H.dot(G),r=H.dot(K);s=Math.min(s,n),c=Math.max(c,n),l=Math.min(l,r),u=Math.max(u,r)}let d=Math.min(a?.13:.15,Math.max(.085,18/i)),f=Math.max((c-s)/(.91*o),(u-l)/(.955-d),.75),p=(c+s)*.5,m=(u+l)*.5+(.045-d)*f*.5;e.left=p-f*o*.5,e.right=p+f*o*.5,e.top=m+f*.5,e.bottom=m-f*.5,e.updateProjectionMatrix()}var q={cast:0x214659,iron:0x1a303d,paint:0x008e91,edge:0x508a98,oil:0x253d50,steel:0xb6ccd2,chrome:0xf5eddb,alloy:0x7396a9,black:0x101e2a,rubber:0x233349,tread:0x364c63,copper:0xd35d39,orange:0xffa435,brass:0xffc655,red:0xe75a40},J=2*Math.PI,Y=new s(0,1,0),X=new s;function ce(){let e=new Set,t=new Map,n=t=>(e.add(t),t),i=n(new v),a=n(new c(1,1,1,16)),o=n(new c(1,1,1,6)),u=new Map;function f(e){let n=t.get(e);if(n)return n;let r=e===q.chrome||e===q.steel,i=r||e===q.copper||e===q.alloy||e===q.brass,a=e===q.tread||e===q.rubber||e===q.black;return n=new S({color:e,roughness:a?.91:r?.25:i?.39:.57,metalness:a?.01:r?.48:i?.34:.16}),t.set(e,n),n}function m(e,t,n,r=0,i=0,a=0,o=1,s=1,c=1){let l=new O(t,f(n));return e.add(l),l.position.set(r,i,a),l.scale.set(o,s,c),l}let _=(e,t,n,r,a,o,s,c)=>m(e,i,t,n,r,a,o,s,c),b=(e,t)=>(t===`x`&&(e.rotation.z=-Math.PI/2),t===`z`&&(e.rotation.x=Math.PI/2),e),x=(e,t,n,r,i,o,s,c=`y`)=>b(m(e,a,t,n,r,i,o,s,o),c),C=(e,t,n,r,i,a=.048,s=.034,c=`z`)=>b(m(e,o,t,n,r,i,a,s,a),c),w=(e,t=0,n=0,r=0)=>{let i=new g;return e.add(i),i.position.set(t,n,r),i},T=(e,t,n)=>{X.subVectors(n,t),e.position.copy(t).lerp(n,.5),e.scale.y=X.length(),e.quaternion.setFromUnitVectors(Y,X.normalize())};function E(e){for(let t of[...e.children])t instanceof g&&E(t);let t=new Map;for(let n of e.children)if(n instanceof O&&!n.userData.free){let e=t.get(n.material)??[];e.push(n),t.set(n.material,e)}let r=new s,i=new y;for(let[a,o]of t){if(o.length<2)continue;let t=[],s=[],c=[];for(let n of o){n.updateMatrix(),i.getNormalMatrix(n.matrix);let a=n.geometry.getAttribute(`position`),o=n.geometry.getAttribute(`normal`),l=n.geometry.getIndex(),u=t.length/3;for(let e=0;e<a.count;e++)r.fromBufferAttribute(a,e).applyMatrix4(n.matrix),t.push(r.x,r.y,r.z),r.fromBufferAttribute(o,e).applyNormalMatrix(i),s.push(r.x,r.y,r.z);if(l)for(let e=0;e<l.count;e++)c.push(u+l.getX(e));else for(let e=0;e<a.count;e++)c.push(u+e);e.remove(n)}let l=new p;l.setAttribute(`position`,new A(new Float32Array(t),3)),l.setAttribute(`normal`,new A(new Float32Array(s),3)),l.setIndex(c),e.add(new O(n(l),a))}}return{box:_,pin:x,bolt:C,ring:function(e,t,r,i,a,o,s,c=`z`,d=22){let f=[o,s,d].join(`:`),p=u.get(f);p||(p=n(new l(o,s,6,d)),u.set(f,p));let h=m(e,p,t,r,i,a);return c===`x`&&(h.rotation.y=Math.PI/2),c===`y`&&(h.rotation.x=Math.PI/2),h},lathe:function(e,t,r,i,a=0,o=0,s=0,c=20){return b(m(e,n(new D(r.map(e=>new h(...e)),c)),t,a,o,s),i)},group:w,bar:(e,t,n,r,i)=>{let o=m(e,a,t,0,0,0,i,1,i);return T(o,n,r),o},rod:T,plate:function(e,t,r,i,a=0,o=0,s=0){let c=r.map(e=>new h(...e));d.isClockWise(c)&&c.reverse();let l=[],u=[],f=c.length;for(let e of c)u.push(e.x,e.y,-i/2);for(let e of c)u.push(e.x,e.y,i/2);let g=d.triangulateShape(c,[]);for(let e=0;e<f;e++){let t=(e+1)%f;l.push(e,t,t+f,e,t+f,e+f)}for(let[e,t,n]of g)l.push(n,t,e,e+f,t+f,n+f);let _=new p;_.setAttribute(`position`,new A(new Float32Array(u),3)),_.setIndex(l);let v=_.toNonIndexed();return _.dispose(),v.computeVertexNormals(),m(e,n(v),t,a,o,s)},path:function(e,t,r,i,a=6){let o=[],c=[],l=new s,u=new s,d=new s,f=new s,h=[];for(let e=0;e<r.length;e++){l.subVectors(r[Math.min(e+1,r.length-1)],r[Math.max(0,e-1)]).normalize(),e===0&&u.copy(Math.abs(l.y)<.85?Y:new s(0,0,1)),u.addScaledVector(l,-u.dot(l)).normalize(),d.crossVectors(l,u).normalize();for(let t=0;t<a;t++){let n=t*J/a;f.copy(u).multiplyScalar(Math.cos(n)).addScaledVector(d,Math.sin(n));let s=r[e];o.push(s.x+i*f.x,s.y+i*f.y,s.z+i*f.z),h.push(f.x,f.y,f.z);let l=e*a+t,p=e*a+(t+1)%a;e<r.length-1&&c.push(l,p,p+a,l,p+a,l+a)}}let g=new p;return g.setAttribute(`position`,new A(new Float32Array(o),3)),g.setAttribute(`normal`,new A(new Float32Array(h),3)),g.setIndex(c),m(e,n(g),t)},batch:E,free:e=>(e.userData.free=!0,e),geo:n,solid:m,bound:(e,t)=>{e.geometry.boundingSphere=new r(new s,t)},dispose(){for(let t of e)t.dispose();for(let e of t.values())e.dispose()}}}var Z=(e,t,n)=>new s(e,t,n);function le(){let e=ce(),{box:t,pin:n,lathe:r,ring:i,plate:a,group:o,bar:s,path:c,bolt:l,rod:u,free:d}=e,f=new Map;function m(f){let m=new g;if(f===`engine`){a(m,q.iron,[[-1.11,-.54],[-.91,-.76],[.9,-.76],[1.13,-.54],[1.13,-.39],[-1.11,-.39]],.88),t(m,q.orange,0,-.415,0,2.38,.043,1.02),t(m,q.cast,0,-.31,0,2.25,.17,.94);let e=a(m,q.paint,[[-1.11,-.32],[-1.11,.34],[-.95,.49],[-.46,.49],[-.34,.4],[.36,.4],[.47,.49],[.94,.49],[1.1,.36],[1.1,-.32]],.14,0,0,.37);e.name=`Enamel casting · sectioned rear wall`;for(let e of[-.98,-.33,.33,.98])t(m,q.edge,e,-.58,-.448,.095,.16,.03),l(m,q.steel,e,-.3,-.483,.045);for(let e of[-1,1])t(m,q.paint,e*1.03,-.2,0,.19,.3,.81),t(m,q.iron,e*.95,-.7,0,.36,.11,1.1);for(let e of[-.63,-.54])t(m,q.oil,0,e,-.45,1.59,.036,.038);l(m,q.brass,.71,-.63,-.478,.055),n(m,q.alloy,0,.47,.35,.052,1.98,`x`);let s=o(m,-1.16,-.17,0);r(s,q.iron,[[0,-.11],[.38,-.11],[.43,-.07],[.43,.05],[.37,.1],[0,.1]],`x`,0,0,0,20),i(s,q.steel,-.114,0,0,.33,.03,`x`,18),n(s,q.copper,-.13,0,0,.14,.08,`x`);for(let e=0;e<6;e++){let t=e*J/6;l(s,q.alloy,-.12,.235*Math.cos(t),.235*Math.sin(t),.039,.034,`x`)}for(let i of[-.78,-.59,-.4,.4,.59,.78]){let a=t(m,q.paint,i,-.548,-.47,.07,.245,.052);a.rotation.z=Math.sign(i)*.27}i(s,q.orange,-.148,0,0,.271,.029,`x`,18),n(m,q.steel,0,-.15,0,.086,2.42,`x`);let f=[-.7,0,.7].map((e,i)=>{let a=o(m,e,-.13,0);n(a,q.cast,-.12,.072,0,.18,.08,`x`),n(a,q.steel,.12,.072,0,.18,.07,`x`),n(a,q.copper,0,.175,0,.078,.26,`x`);let s=o(m,e);r(s,q.chrome,[[.13,-.14],[.225,-.13],[.249,-.075],[.249,-.01]],`y`,0,0,0,16),r(s,q.iron,[[.249,-.01],[.249,.016]],`y`,0,0,0,16),r(s,q.chrome,[[.249,.016],[.249,.047]],`y`,0,0,0,16),r(s,q.iron,[[.249,.047],[.249,.073]],`y`,0,0,0,16),r(s,q.chrome,[[.249,.073],[.249,.097],[.238,.124],[0,.124]],`y`,0,0,0,16),n(s,q.alloy,0,-.083,-.207,.058,.081,`z`);let u=d(t(m,q.copper,0,0,0,.106,1,.088)),f=o(m);n(f,q.chrome,0,0,0,.068,.18,`x`);let p=o(m,e,0,.16);c(p,q.edge,Array.from({length:9},(e,t)=>Z(.292*Math.cos(t*Math.PI/8),.37,.27*Math.sin(t*Math.PI/8))),.035,5);for(let e of[-.01,.12,.23])t(p,q.paint,0,e,.19,.53,.065,.09);return l(m,q.brass,e-.257,.31,.22,.042,.093,`y`),{piston:s,link:u,axle:f,journal:a,x:e,i}}),p=Z(0,0,0),h=Z(0,0,0);return{root:m,run:e=>{s.rotation.x=e*J;for(let{piston:t,link:n,axle:r,journal:i,x:a,i:o}of f){let s=J*(e+o/3),c=.175*Math.sin(s),l=-.13+.175*Math.cos(s),d=l+Math.sqrt(.49*.49-c*c);i.rotation.x=s,t.position.y=d,r.position.set(a,l,c),u(n,p.set(a,l,c),h.set(a,d-.073,0))}}}}if(f===`winch`){t(m,q.cast,0,-.46,.04,2.62,.12,.95);for(let e of[-1,1]){t(m,q.oil,e*.88,-.36,0,.35,.11,.93);let n=a(m,q.paint,[[-.39,-.35],[-.38,.06],[-.23,.29],[.08,.4],[.31,.27],[.4,-.35]],.115);n.rotation.y=Math.PI/2,n.position.set(e*.78,-.01,0);for(let t of[-.31,.31])l(m,q.steel,e*.88,-.286,t,.051,.035,`y`)}r(m,q.cast,[[0,-.27],[.25,-.27],[.31,-.2],[.31,.14],[.25,.21],[0,.21]],`x`,-1.05,0,0,18);for(let e=0;e<7;e++){let n=e*J/7;t(m,q.alloy,-1.11,.303*Math.cos(n),.303*Math.sin(n),.29,.032,.042).rotation.x=n}r(m,q.edge,[[0,-.17],[.24,-.17],[.34,-.1],[.34,.1],[.285,.16],[0,.16]],`x`,1.03,0,0),l(m,q.brass,1.215,0,0,.13,.06,`x`);let e=o(m);n(e,q.oil,0,0,0,.247,1.32,`x`);for(let t of[-.68,.68])r(e,q.copper,[[.1,-.065],[.4,-.065],[.447,-.025],[.447,.032],[.401,.06],[.1,.06]],`x`,t),i(e,q.brass,t+Math.sign(t)*.062,0,0,.355,.02,`x`,18);c(e,q.steel,Array.from({length:82},(e,t)=>{let n=t/81*J*8.15;return Z(-.61+1.22*t/81,.311*Math.cos(n),.311*Math.sin(n))}),.055,5);for(let e of[-1,1])a(m,q.iron,[[-.12,-.3],[-.095,.2],[.095,.2],[.12,-.3]],.15).position.set(e*.52,-.13,-.4);t(m,q.orange,0,-.347,-.491,1.02,.049,.043),t(m,q.orange,-.36,-.35,-.502,.11,.08,.047),t(m,q.orange,.36,-.35,-.502,.11,.08,.047),n(m,q.chrome,0,-.065,-.49,.072,1.02,`x`),n(m,q.alloy,0,-.313,-.48,.06,1.02,`x`);let u=d(n(m,q.steel,.32,0,-.55,.032,1)),f=o(m,.32,0,-.55);return n(f,q.chrome,0,-.035,0,.068,.13),c(f,q.orange,[Z(0,-.055,0),Z(-.063,-.11,0),Z(-.092,-.2,0),Z(-.056,-.27,0),Z(.028,-.286,0),Z(.102,-.242,0),Z(.122,-.169,0)],.046,7),s(f,q.steel,Z(.009,-.094,0),Z(.103,-.187,0),.016),{root:m,run:t=>{let n=.13+.33*(1+Math.cos(t*J))/2;e.rotation.x=.4+2.7*Math.sin(t*J-Math.PI/2),u.scale.y=n,u.position.y=-.12-n/2,f.position.y=-.12-n}}}if(f===`cable`){let t=[-1,1].map(e=>{let t=o(m);r(t,q.alloy,[[.064,-.17],[.1,-.13],[.1,.1],[.068,.17]],`x`,e*.015);for(let r of[-.08,.015,.083])n(t,r===.015?q.orange:q.chrome,e*r,0,0,.104,.025,`x`);if(e<0){let e=[Z(-.12,-.008,0),Z(-.24,-.105,0),Z(-.365,-.16,0),Z(-.464,-.105,0),Z(-.5,0,0),Z(-.464,.105,0),Z(-.365,.16,0),Z(-.24,.105,0),Z(-.12,.008,0)];c(t,q.steel,e,.044,7),c(t,q.oil,e.slice(1,-1).map(e=>Z(e.x,.69*e.y,e.z+.033)),.025,5)}else{n(t,q.iron,.164,0,0,.084,.085,`x`);let e=[Z(.205,-.105,0),Z(.307,-.158,0),Z(.417,-.148,0),Z(.49,-.085,0),Z(.512,0,0),Z(.49,.085,0),Z(.417,.148,0),Z(.307,.158,0),Z(.205,.105,0)];c(t,q.orange,e,.056,8),n(t,q.chrome,.206,0,0,.049,.29),l(t,q.brass,.206,.16,0,.08,.064,`y`)}return t}),i=[q.steel,q.orange,q.chrome].map((t,n)=>{let r=new p,i=new Float32Array(645),a=new Float32Array(i.length),o=[],s=[],c=[],l=[],u=[];for(let e=0;e<=42;e++){let t=J*(5*e/42+n/3);for(let n=0;n<5;n++){let r=t+n*J/5,i=Math.cos(r),a=Math.sin(r);s.push(.044*Math.cos(t)+.045*i),c.push(.044*Math.sin(t)+.045*a),l.push(i),u.push(a);let d=e*5+n,f=e*5+(n+1)%5;e<42&&o.push(d,f,f+5,d,f+5,d+5)}}let f=new A(i,3),h=new A(a,3);r.setAttribute(`position`,f),r.setAttribute(`normal`,h),r.setIndex(o);let g=d(e.solid(m,e.geo(r),t));return e.bound(g,1.8),{pos:f,norm:h,xyz:i,ns:a,offY:s,offZ:c,nY:l,nZ:u}});function a(e){let n=(1-Math.cos(e*J))/2,r=.88+.16*n,a=.51-.46*n;for(let e=0;e<=42;e++){let t=e/42,n=(2*t-1)*r,o=.16-4*a*t*(1-t),s=2*a*(2*t-1)/r,c=1/Math.hypot(1,s),l=-s*c;for(let{xyz:t,ns:r,offY:a,offZ:s,nY:u,nZ:d}of i)for(let i=0;i<5;i++){let f=e*5+i,p=f*3;t[p]=n+a[f]*l,t[p+1]=o+a[f]*c,t[p+2]=s[f],r[p]=l*u[f],r[p+1]=c*u[f],r[p+2]=d[f]}}for(let{pos:e,norm:t}of i)e.needsUpdate=!0,t.needsUpdate=!0;for(let e=0;e<2;e++){let n=e?1:-1;t[e].position.set(n*r,.16,0),t[e].rotation.z=n*Math.atan2(2*a,r)}}return a(0),{root:m,run:a}}if(f===`control`){let e=o(m),u=o(e);r(u,q.rubber,[[.405,-.245],[.52,-.274],[.63,-.25],[.695,-.16],[.716,-.086],[.716,.095],[.686,.174],[.615,.229],[.415,.24],[.405,-.245]],`z`,0,0,0,24);for(let e of[-.251,.225])i(u,q.tread,0,0,e,.508,.014,`z`,24);for(let e=0;e<16;e++)for(let n of[-1,1]){let r=J*(e+(n<0?.31:0))/16,i=t(u,q.tread,.701*Math.cos(r),.701*Math.sin(r),n*.094,.054,.167,.174);i.rotation.z=r,i.rotateX(n*.36)}r(u,q.steel,[[.31,-.23],[.386,-.292],[.438,-.296],[.457,-.273],[.457,-.216],[.426,-.207],[.418,.191],[.39,.191],[.39,-.215],[.31,-.23]],`z`,0,0,0,20),n(u,q.oil,0,0,-.076,.35,.055,`z`);for(let e=0;e<5;e++){let t=e*J/5,n=a(u,q.alloy,[[-.067,.096],[.046,.102],[.128,.301],[.097,.389],[.053,.397],[.036,.27],[-.029,.365],[-.082,.364],[-.07,.223]],.055,0,0,-.257);n.rotation.z=t,l(u,q.chrome,.143*Math.sin(t),.143*Math.cos(t),-.307,.027,.039)}i(u,q.brass,0,0,-.282,.464,.014,`z`,24);for(let e=0;e<4;e++){let r=e*J/4;for(let i of[-.035,.035]){let a=r+i;t(u,q.edge,.57*Math.cos(a),.57*Math.sin(a),-.265,.083,.016,.018).rotation.z=a}}n(u,q.cast,0,0,-.254,.157,.09,`z`),n(u,q.brass,0,0,-.313,.084,.044,`z`),a(e,q.orange,[[.205,.15],[.242,-.08],[.336,-.115],[.398,.039],[.361,.182],[.304,.219]],.127,0,0,-.131);let d=o(m,.19,-.24,.34);d.rotation.z=-.29,n(d,q.cast,0,.27,0,.101,.54),n(d,q.chrome,0,.7,0,.061,.41);for(let e of[.4,.92])n(d,q.alloy,0,e,0,.161,.047);return c(d,q.copper,Array.from({length:42},(e,t)=>{let n=J*t/41*3.4;return Z(.126*Math.cos(n),.42+.476*t/41,.126*Math.sin(n))}),.027,5),l(d,q.steel,0,.975,0,.092,.071,`y`),s(m,q.paint,Z(.05,-.27,.25),Z(.63,-.44,.41),.076),{root:m,run:t=>{e.rotation.y=.42*Math.sin(t*J),u.rotation.z=-t*J}}}let h=o(m);a(h,q.paint,[[-1.28,.136],[-1.09,.287],[-.5,.318],[-.42,.235],[.42,.235],[.5,.318],[1.09,.287],[1.28,.136],[1.2,-.111],[.78,-.232],[.54,-.227],[.442,-.131],[-.442,-.131],[-.54,-.227],[-.78,-.232],[-1.2,-.111]],.272,0,0,-.06),a(h,q.cast,[[-.54,.18],[.54,.18],[.487,-.041],[-.487,-.041]],.036,0,0,-.211);for(let e of[-.004,.061,.123])t(h,q.alloy,0,e,-.235,.84-(.12-e)*.7,.022,.021);for(let e of[-1,1]){let r=o(h,e*1.1,.06,0);r.rotation.y=e*.48,t(r,q.cast,e*.12,.008,0,.32,.294,.4),a(h,q.oil,[[-.174,.17],[.174,.17],[.19,-.053],[.103,-.147],[-.164,-.111]],.1,e*.827,-.002,-.224);for(let t of[-.1,.1])l(h,q.chrome,e*.824+t,.111,-.291,.042,.034);let g=t(h,q.brass,e*1.013,.16,-.212,.163,.042,.032);g.rotation.z=-e*.2;let i=o(h,e*.803,-.105,-.3);i.rotation.x=-.3,c(i,q.orange,[Z(-.067,.02,0),Z(-.115,-.094,0),Z(-.092,-.18,0),Z(-.038,-.213,0),Z(.052,-.213,0),Z(.108,-.163,0),Z(.112,-.093,0),Z(.067,.02,0)],.034,6),n(i,q.chrome,0,0,0,.043,.19,`x`),t(h,q.steel,e*.876,.264,-.161,.36,.027,.031)}let _=[-.65,.65].map(e=>(t(m,q.cast,e,.02,.56,.342,.3,.39),n(m,q.alloy,e,.02,.4,.138,.18,`z`),d(n(m,q.chrome,e,.02,.24,.09,1,`z`))));return{root:m,run:e=>{let t=(.5-.5*Math.cos(e*J))**3;h.position.z=.3*t-.15;for(let e of _){let t=h.position.z+.06;e.scale.y=.48-t,e.position.z=(.48+t)/2}}}}return{mechanism:function(t){let n=f.get(t);return n||(n=m(t),e.batch(n.root),f.set(t,n)),n.run(0),n},serviceCar:function(e){let r=new g,i=e===`heavy`?5663074:0xe98e43;t(r,q.cast,0,.5,0,2.18,.32,4.14),t(r,i,0,.92,0,2.2,.46,4.03),t(r,i,0,1.32,-1.32,2.12,.27,1.17),t(r,3493720,0,1.49,-.13,1.94,.76,1.39),t(r,i,0,1.9,-.15,2.08,.14,1.57),t(r,q.iron,0,1.14,1.38,1.71,.16,1.13);for(let e of[-1,1]){t(r,q.chrome,e*.72,.95,-2.05,.44,.17,.08);for(let t of[-1.34,1.34])n(r,q.rubber,e*1.06,.54,t,.49,.39,`x`),n(r,q.steel,e*1.27,.54,t,.24,.03,`x`)}return e!==`pickup`&&t(r,q.orange,0,1.41,1.25,1.1,.37,1.15),r},box:t,dispose(){f.clear(),e.dispose()}}}function ue(e){let t=e.getContext(`2d`),n=new C,r=new C,i=new s,o=new a,c=[];return(a,s,l,u)=>{if(t){(e.width!==l||e.height!==u)&&(e.width=l,e.height=u),t.clearRect(0,0,l,u),a.updateMatrixWorld(),s.updateMatrixWorld(),r.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),c.length=0,a.traverseVisible(e=>{if(!(e instanceof O))return;let t=e.geometry.getAttribute(`position`),a=e.geometry.getIndex(),s=a?.count??t.count;n.multiplyMatrices(r,e.matrixWorld);let d=new Float32Array(t.count*3);for(let e=0;e<t.count;e++)i.fromBufferAttribute(t,e).applyMatrix4(n),d[e*3]=(i.x+1)*l/2,d[e*3+1]=(1-i.y)*u/2,d[e*3+2]=i.z;let f=e.material.color;for(let e=0;e<s;e+=3){let t=3*(a?.getX(e)??e),n=3*(a?.getX(e+1)??e+1),r=3*(a?.getX(e+2)??e+2),i=d[n]-d[t],s=d[n+1]-d[t+1],l=d[r]-d[t],p=d[r+1]-d[t+1];if(i*p-s*l>=-.015)continue;let m=(d[n+2]-d[t+2])*u*5,h=(d[r+2]-d[t+2])*u*5,g=s*h-m*p,_=m*l-i*h,v=i*p-s*l,y=Math.max(.43,Math.min(1.25,.78+(-g*.45-_*.7-v*.18)/(Math.hypot(g,_,v)||1)));c.push([(d[t+2]+d[n+2]+d[r+2])/3,`#`+o.copy(f).multiplyScalar(y).getHexString(),d[t],d[t+1],d[n],d[n+1],d[r],d[r+1]])}}),c.sort((e,t)=>t[0]-e[0]),t.lineWidth=.48;for(let[,e,n,r,i,a,o,s]of c)t.fillStyle=e,t.strokeStyle=e,t.beginPath(),t.moveTo(n,r),t.lineTo(i,a),t.lineTo(o,s),t.closePath(),t.fill(),t.stroke()}}}var de={engine:t(`Ход поршней`,`Piston stroke`),winch:t(`Подъём крюка`,`Hook travel`),cable:t(`Натяжение троса`,`Cable tension`),control:t(`Угол поворота`,`Steering angle`),bumper:t(`Ход демпферов`,`Damper travel`)},et={engine:[0,1.52,-1.54],winch:[0,1.44,1.46],cable:[0,1.46,1.48],control:[1.28,.55,-1.4],bumper:[0,.69,-2.36]},tt={engine:[0,2.62,-.13],winch:[0,2.25,1.02],cable:[0,2.22,1.03],control:[2.13,.14,-.38],bumper:[0,.3,-2.09]},nt=e=>Math.max(0,Math.min(1,e)),Q=e=>{let t=nt(e);return t*t*(3-2*t)};// Pull the framing from the socket to the completed vehicle. The moving mechanism
// remains a separate fit bound, so long bumper/winch approaches stay in frame.
function pa07InstallFrame(box,anchor,lift,phase){
 const reveal=Q((phase-.48)/.48),x=anchor.x,y=anchor.y+lift,z=anchor.z;
 const near=[x-.94,y-.75,z-1.10,x+.94,y+.80,z+1.10];
 for(let i=0;i<6;i++){const side=i<3?box.min:box.max,key=['x','y','z'][i%3];
 side[key]=near[i]+(side[key]-near[i])*reveal}
}
function rt(e){let t=Q(e/.21),n=Q((e-.15)/.48),r=Q((e-.7)/.22);return{lift:.48*t*(1-r),away:1-n,seated:e>=.64}}function it(r,i,a=`engine`){let o=new ee,c=new te(-1,1,1,-1,.1,55),l=new g,u=le(),d=ae();o.add(l,d.root,new f(0xf6fff5,0x899fac,1.72));let p=new ne(0xffe6c6,2.45);p.position.set(-3.6,6,-4.8),o.add(p);let m=new ne(0xbdeeff,1.65);m.position.set(3.2,2.7,3.8),o.add(m);let h=matchMedia(`(prefers-reduced-motion: reduce)`),v=new ResizeObserver(()=>at(!0)),y,b,S,C=document.createElement(`span`);C.className=`wb-plate`;const skip=document.createElement('button');skip.className='wb-skip';skip.type='button';skip.textContent=t('Пропустить','Skip');skip.hidden=true;
        skip.onclick=()=>{if(M==='install'&&F<B){F=B;$();r.closest('dialog')?.querySelector('.wb-close')?.focus({preventScroll:true})}};let w=a,E=u.mechanism(w),D,k=!1,A={},M=`bench`,N=0,P=0,F=0,I=0,L=!1,R=!1,z=3150,B=1320,re=new s,ie=new s,V=new s,H=new j,U=new j,W=new j,G=new j,K=new j,q=[H,U],J=[W,H],Y=oe(w);d.setup(w,Y);function X(e){G.makeEmpty(),e.updateMatrixWorld(!0),e.traverseVisible(e=>{if(!(e instanceof O))return;let t=e.geometry;t.boundingBox||t.computeBoundingBox(),t.boundingBox&&G.union(K.copy(t.boundingBox).applyMatrix4(e.matrixWorld))}),G.union(K.set(new s(-1.34,-.13,-2.54),new s(1.34,1.95,2.54)))}l.add(E.root),v.observe(r);function ce(){D&&(o.remove(D),k&&T(D),D=void 0,k=!1)}function Z(){if(D)return D;if(b)try{D=x(),k=!0,D.userData.select(i),D.userData.respray(e())}catch{ce()}return D??=u.serviceCar(i),o.add(D),X(D),D}function Q(e){e.preventDefault(),ce(),y.removeEventListener(`webglcontextlost`,Q),b?.dispose(),b=void 0,it(!1),at(!0)}function it(e){if(y=document.createElement(`canvas`),y.className=`wb-machine`,y.setAttribute(`aria-hidden`,`true`),e)try{let e=y.getContext(`webgl2`,{alpha:!0,antialias:!0,powerPreference:`low-power`});e&&(b=new n({canvas:y,context:e,alpha:!0,antialias:!0}))}catch{}b?(b.setClearColor(0,0),b.setPixelRatio(1),y.addEventListener(`webglcontextlost`,Q)):(y=document.createElement(`canvas`),y.className=`wb-machine`,S=ue(y)),y.dataset.renderer=b?`webgl`:`software`,r.replaceChildren(y,C),r.parentElement?.querySelector(".wb-title")?.append(skip)}function at(e=!1){if(L||document.hidden||!r.isConnected)return;let n=Math.round(r.clientWidth),i=Math.round(r.clientHeight);if(!n||!i)return;let a=M===`install`,s=nt(F/(a?B:z)),u=w===`winch`||w===`cable`;r.dataset.scene=a?`install`:`bench`,r.dataset.part=w,l.visible=!0;let f=rt(s);skip.hidden=!a||s>=1||h.matches;
        const pulse=a&&!h.matches?Math.sin(Math.PI*nt((s-.55)/.22))**2:0;
        p.intensity=2.45+.85*pulse;m.intensity=1.65+.32*pulse;
        if(d.pose(a,f.lift,!!b),a){let r=Z();r.visible=!0,r.position.y=f.lift,(f.seated!==R||e)&&(R=f.seated,k&&_(r,{...A,[w]:R?I:A[w]??0})),re.set(...et[w]),ie.set(...tt[w]),l.position.copy(re).addScaledVector(ie,f.away),l.position.y+=f.lift,l.scale.setScalar((w===`control`?.71:w===`bumper`?.89:.63)*(1+.18*f.away)),l.rotation.set(0,w===`control`?Math.PI/2:0,0),l.visible=!f.seated||!k,V.set(5.2,2.82+.45*f.away,u?5.15:-5.15),W.copy(G),W.max.y+=f.lift,l.updateMatrix(),H.copy(Y).applyMatrix4(l.matrix),
        pa07InstallFrame(W,re,f.lift,s),se(c,V,J,n,i,!0),C.textContent=f.seated?t(`Установлено`,`Fitted`)+` · `+I:t(`Установка`,`Fitting`)}else D&&(D.visible=!1),l.scale.setScalar(1),l.position.set(0,0,0),l.rotation.set(0,.042*Math.sin(s*Math.PI)-.05,0),E.run(h.matches?.13:s*1.5+.09),V.set(w===`engine`?-2.32:w===`cable`?.88:1.82,w===`cable`?1.24:1.92,-4.85),l.updateMatrix(),H.copy(Y).applyMatrix4(l.matrix),U.min.set(Math.max(-1.27,Y.min.x-.16),d.bench.position.y-.2,-.77),U.max.set(Math.min(1.27,Y.max.x+.16),d.bench.position.y,.72),se(c,V,q,n,i,!1),C.textContent=de[w];if(b){let e=Math.min(devicePixelRatio||1,1.4),t=Math.round(n*e),r=Math.round(i*e);(y.width!==t||y.height!==r)&&b.setSize(t,r,!1),b.render(o,c)}else S?.(o,c,n,i)}function ot(){N&&cancelAnimationFrame(N),N=0,P=0}function st(e){if(N=0,L||document.hidden||!r.isConnected)return;P||=e;let t=Math.max(0,e-P),n=b?1e3/30:1e3/18,i=M===`install`?B:z;t>=n&&(F=Math.min(i,F+t),P=e,at()),F<i&&!h.matches&&(N=requestAnimationFrame(st))}function $(){ot();if(document.hidden&&M===`install`)F=B;L||document.hidden||(h.matches&&(F=M===`install`?B:0),at(!0),!h.matches&&F<(M===`install`?B:z)&&(N=requestAnimationFrame(st)))}function ct(e){w!==e&&(l.remove(E.root),w=e,E=u.mechanism(w),Y=oe(w),l.add(E.root),d.setup(w,Y))}return it(!0),document.addEventListener(`visibilitychange`,$),h.addEventListener(`change`,$),{select:function(e){ot(),ct(e),M=`bench`,F=0,$()},install(e,t,n){ot(),ct(e),M=`install`,A={...n},I=t,F=0,R=!1,$()},dispose(){L=!0,skip.remove(),ot(),v.disconnect(),document.removeEventListener(`visibilitychange`,$),h.removeEventListener(`change`,$),y.removeEventListener(`webglcontextlost`,Q),ce(),d.dispose(),u.dispose(),b?.dispose(),b?.forceContextLoss(),r.replaceChildren()}}}export{it as benchBay,nt as clamp,rt as installPose};
/* Local, short-lived acquisition scene. Real rig/gear builders from the tuning workbench above. */
function makeUnlockPieces40(car){
  const rig=new g,groups=Array.from({length:6},()=>new g),geos=[],base=new s;
  rig.add(...groups);car.updateMatrixWorld(true);
  try{car.traverseVisible(mesh=>{
    if(!mesh.isMesh)return;
    const geo=mesh.geometry,pos=geo.attributes.position,idx=geo.index,count=pos.count,N=idx?idx.count:count;
    const ids=new Uint32Array(count),coords=new Map(),bounds=new Map(),bins=Array.from({length:6},()=>[]);
    for(let i=0;i<count;i++)ids[i]=i;
    function root(i){while(ids[i]!==i){ids[i]=ids[ids[i]];i=ids[i]}return i}
    function join(i,k){ids[root(i)]=root(k)}
    function ix(i){return idx?idx.getX(i):i}
    for(let i=0;i<count;i++){const key=Math.round(pos.getX(i)*2048)+','+Math.round(pos.getY(i)*2048)+','+Math.round(pos.getZ(i)*2048),k=coords.get(key);if(k!==undefined)join(i,k);else coords.set(key,i)}
    for(let i=0;i<N;i+=3){join(ix(i),ix(i+1));join(ix(i),ix(i+2))}
    const wheel=geo.getAttribute('wheelStation');
    for(let i=0;i<count;i++){
      const k=root(i);let a=bounds.get(k);if(!a){a=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity,0,0];bounds.set(k,a)}
      base.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);
      a[0]=Math.min(a[0],base.x);a[1]=Math.min(a[1],base.y);a[2]=Math.min(a[2],base.z);a[3]=Math.max(a[3],base.x);a[4]=Math.max(a[4],base.y);a[5]=Math.max(a[5],base.z);a[6]+=wheel&&wheel.getX(i)>0?1:0;a[7]++;
    }
    const parts=new Map;
    for(const [k,a] of bounds){
      let X=(a[0]+a[3])/2,Y=(a[1]+a[4])/2,Z=(a[2]+a[5])/2;
      parts.set(k,Math.abs(X)>.76&&Y<1.09&&(a[6]>a[7]*.4||Math.abs(Z)>.75)?(X<0?1:2):Y>1.3&&Z<.44?3:Z>.42&&Y>.95?4:Y>=.83?5:0);
    }
    for(let i=0;i<N;i+=3){const a=ix(i);bins[parts.get(root(a))].push(a,ix(i+1),ix(i+2))}
    for(let i=0;i<6;i++)if(bins[i].length){
      const clone=new p;geos.push(clone);for(const [k,v] of Object.entries(geo.attributes))clone.setAttribute(k,v);
      clone.setIndex(bins[i]);clone.boundingSphere=geo.boundingSphere;
      const obj=new O(clone,mesh.material);obj.matrix.copy(mesh.matrixWorld);obj.matrixAutoUpdate=false;groups[i].add(obj);
    }
  })}catch(err){for(const geo of geos)geo.dispose();throw err}
  const phases=[[0,.22],[.12,.47],[.16,.5],[.32,.68],[.4,.74],[.21,.56]],from=[[0,-.38,0],[-1.85,.22,.15],[1.85,.22,.15],[0,2.4,-.17],[0,1.26,1.42],[0,1.34,-.2]];
  return {root:rig,groups,pose(t){for(let i=0;i<6;i++){
    const [a,b]=phases[i],u=nt((t-a)/(b-a)),k=1-Q(u),snap=.035*Math.sin((u-.78)/.22*Math.PI)*(u>.78&&u<1?1:0),p=from[i];
    const flank=i===1?-1:i===2?1:0,wing=i===3||i===4;
    groups[i].position.set(k*p[0],k*p[1]+(flank?.42:wing?.20:0)*Math.sin(Math.PI*u)-snap,k*p[2]+flank*.35*Math.sin(Math.PI*u));
    groups[i].rotation.set(flank?-.25*k:0,wing?.13*k*(i===3?-1:1):0,flank*.19*k);
    groups[i].visible=i===0||t>=a*.68;
  }},dispose(){for(const geo of geos)geo.dispose()}};
}
// Single detached transparent receipt surface; keep this renderer separate
// from the opaque live garage and race. Never synchronously force context
// loss on routine receipt dismissal.
let receiptRenderer126=null;
function takeReceipt126(canvas){
 const old=receiptRenderer126;receiptRenderer126=null;
 if(old){
  if(old.domElement===canvas&&!old.getContext().isContextLost()){
   old.resetState();old.setRenderTarget(null);old.setScissorTest(false);return old;
  }
  old.dispose();
 }
 const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
 if(!context||context.isContextLost())return null;
 return new n({canvas,context,alpha:true,antialias:true});
}
function storeReceipt126(renderer){
 renderer.renderLists.dispose();
 if(!receiptRenderer126&&!renderer.getContext().isContextLost())receiptRenderer126=renderer;
 else renderer.dispose();
}
window.addEventListener('pagehide',()=>{
 const old=receiptRenderer126;receiptRenderer126=null;old?.dispose();
});
function createUnlockStage40(canvas,info) {
  let renderer,actual,assembly,tools,stand,subject;
  function dispose(retain=true){assembly?.dispose();assembly=null;if(actual){T(actual);actual=null}tools?.dispose();tools=null;stand?.dispose();stand=null;if(renderer){const old=renderer;renderer=null;if(retain)storeReceipt126(old);else old.dispose()}}
  try{
    renderer=takeReceipt126(canvas);if(!renderer)return null;renderer.setClearColor(0,0);renderer.setPixelRatio(1);
    const scene=new ee,cam=new te(-1,1,1,-1,.1,65),shell=new g,rig=new g,deck=new g;
    scene.add(shell,new f(0xfff1d8,0x89b6ce,1.85));shell.add(rig,deck);stand=ce();
    const key=new ne(0xffdec0,2.8),fill=new ne(0x9beaff,2);key.position.set(-4,6,-5);fill.position.set(3,3,4);scene.add(key,fill);
    const car=info.kind==='car';let floor,slot,box,feed,mech;
    if(car){actual=x();actual.userData.select(info.id);actual.userData.respray(e());_(actual,info.levels||{});assembly=makeUnlockPieces40(actual);subject=assembly.root;
      box=new j,auxBounds(actual,box);floor=box.min.y-.06;
    }else{tools=le();mech=tools.mechanism(info.gear);subject=mech.root;box=oe(info.gear);floor=box.min.y-.12}
    rig.add(subject);const diam=car?3.05:1.76;
    stand.pin(deck,0x183644,0,floor-.13,0,diam,.20,'y');stand.pin(deck,0x287784,0,floor-.235,0,diam*.96,.05,'y');
    const strip=car?.29:.16;for(let i=0;i<24;i++){let phi=i*Math.PI/12;const mark=stand.box(deck,i%6===0?0xffb640:0x5ca7a9,Math.sin(phi)*diam*.89,floor-.021,Math.cos(phi)*diam*.89,strip*(i%6===0?1.4:.75),.014,.042);mark.rotation.y=phi}
    stand.batch(deck);
    const jaws=[];
    // Sliding assembly rails: guide each side in, then withdraw for the hero pose.
    for(const side of [-1,1]){const jaw=new g;shell.add(jaw);jaws.push(jaw);const len=car?.61:.29,edge=diam*(car?.68:.64);
      stand.box(jaw,0x263e48,side*edge,floor+.015,0,len,.085,diam*.85);
      for(const z of [-1,0,1])stand.box(jaw,car?0xffbe55:0x73eed1,side*(edge-len*.38),floor+.068,z*diam*.27,len*.19,.043,diam*.13);
      stand.batch(jaw)}
        // Real geometry in the same scene as the six vehicle assemblies. Four
    // service lights unfold around the platform; no shadows, extra lights,
    // extra contexts or textures. Geometry is batched and disposed by stand.
    const lamps30=[];
    if(car){
      for(const side of [-1,1])for(const end of [-1,1]){
        const mast=new g;deck.add(mast);mast.position.set(side*diam*.70,floor-.05,end*diam*.43);
        stand.box(mast,0x203342,0,.14,0,.18,.32,.50);
        stand.box(mast,0xffcb71,0,.31,0,.14,.030,.42);
        stand.box(mast,0x85e2df,side*.098,.18,0,.018,.065,.37);
        stand.batch(mast);lamps30.push(mast);
      }
    }
    function wake30(t,E){
      for(let n=0;n<lamps30.length;n++){
        const lift=.12+.88*E(.48+.050*n,.65+.050*n);
        lamps30[n].scale.y=lift;
      }
    }
    // All four bursts share materials with the existing service kit and each
    // batch contains at most sixteen narrow emissive fragments. They have no
    // physics, allocations, transparency, or additional render pass.
    const bursts30=[],track30=[],sweep30=new g,ignite30={value:0};
    if(car){
      const hot=0xffd18c,cool=0x9defff;
      // Use the authored finish attribute on the genuine car lenses; never
      // approximate headlights with extra boxes floating in front of the cab.
      const lensMaterials=new Set();
      actual.traverse(mesh=>{
        if(!mesh.isMesh||!mesh.geometry.getAttribute('finishNormal'))return;
        const mat=mesh.material;if(lensMaterials.has(mat))return;lensMaterials.add(mat);
        const prior=mat.onBeforeCompile,priorKey=mat.customProgramCacheKey.bind(mat);
        mat.customProgramCacheKey=()=>priorKey()+':unlocked-lens';
        mat.onBeforeCompile=function(shader,renderer){
          prior.call(this,shader,renderer);
          if(!shader.fragmentShader.includes('serviceCoat'))return;
          shader.uniforms.revealIgnition30=ignite30;
          shader.fragmentShader='uniform float revealIgnition30;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
            float lens30=1.0-step(0.010,abs(serviceCoat-115.0/127.0));
            outgoingLight += lens30*revealIgnition30*(outgoingLight*.34+vec3(.32,.23,.11));
            #include <opaque_fragment>`);
        };
      });
      const shine=(root,colors)=>root.traverse(mesh=>{
        if(mesh.isMesh&&colors.includes(mesh.material.color?.getHex())){mesh.material.emissive?.set(mesh.material.color);mesh.material.emissiveIntensity=.9}
      });
      // Twin energized rails on both sides of the actual platform.
      for(let side of [-1,1])for(let n=0;n<6;n++){
        const segment=new g;deck.add(segment);segment.position.set(side*diam*.70,floor-.007,diam*(n-2.5)*.23);
        stand.box(segment,cool,0,0,0,.026,.016,diam*.18);track30.push(segment);
      }
      const shots=[[-diam*.29,floor+.46,-diam*.30,.41],[diam*.29,floor+.46,diam*.31,.49],[0,floor+1.22,-diam*.12,.67],[0,floor+.13,0,.79]];
      for(let n=0;n<shots.length;n++){
        const [x,y,z,start]=shots[n],burst=new g;shell.add(burst);burst.position.set(x,y,z);
        const segments= n===3?16:10;
        for(let i=0;i<segments;i++){
          const a=Math.PI*2*i/segments+.38*n,r=.27+.08*(i%3);
          const piece=stand.box(burst,i%4===0?cool:hot,Math.sin(a)*r,.07*((i%4)-1.5),Math.cos(a)*r,.038,.052,.34+.06*(i%3));
          piece.rotation.y=a;
        }
        stand.batch(burst);shine(burst,[hot,cool]);burst.visible=false;bursts30.push({root:burst,start,n});
      }
      shell.add(sweep30);sweep30.position.y=floor+.045;
      for(let n=0;n<5;n++)stand.box(sweep30,hot,0,0,(n-2)*.09,diam*1.65,.018,.034);
      stand.batch(sweep30);shine(sweep30,[hot,cool]);shine(deck,[hot,cool]);sweep30.visible=false;
    }
    function energize30(t,E){
      ignite30.value=E(.73,.85);
      for(let i=0;i<track30.length;i++)track30[i].visible=t>.10+(i%6)*.025;
      for(const effect of bursts30){
        const dt=(t-effect.start)/.12,group=effect.root;
        group.visible=dt>=0&&dt<1;if(!group.visible)continue;
        // A single short burst at each physical contact, never a strobe.
        const expand=1+dt*(effect.n===3?5:3);
        group.scale.set(expand,Math.max(.06,1-dt),expand);
      }
      sweep30.visible=t>.20&&t<.62;
      if(sweep30.visible){sweep30.position.z=diam*(-.68+1.36*E(.20,.62));sweep30.scale.x=.55+.45*Math.sin(Math.PI*E(.20,.62))}
    }
    // V8: a working body shop, not a second UI layer. Two articulated welders
    // and a travelling overhead spreader share the existing geometry pool.
    const factory8=[],lift8=new g,pool8=[],sig8=new g;
    let ambient8;
    if(car){
      ambient8=scene.children.find(o=>o.isHemisphereLight);
      const graphite=0x20323e,steel=0x75939d,enamel=0xd88a32,light=0x9defff;
      // Build the bay around the real vehicle dimensions. Columns and bridges
      // stand behind the car; no HUD framing or fake copy of an awarded car.
      const building=new g;shell.add(building);
      for(const x of [-4.25,4.25]){
        stand.box(building,graphite,x,floor+1.72,3.8,.22,3.45,.42);
        stand.box(building,steel,x,floor+2.80,3.55,.09,1.1,.07);
        stand.box(building,light,x,floor+1.86,3.57,.045,2.1,.04);
      }
      stand.box(building,graphite,0,floor+3.46,3.8,8.75,.28,.40);
      for(let x=-3.6;x<=3.601;x+=.80){
        const strut=stand.box(building,steel,x,floor+3.23,3.77,.06,.55,.09);strut.rotation.z=.64;
      }
      stand.box(building,light,0,floor+3.41,3.57,6.65,.048,.045);
      // Full-height return walls close the sightline at every camera azimuth:
      // the stage must read as a continuous pit, not a slab in empty space.
      stand.box(building,0x243b48,0,floor+3.46,6.18,30,7.46,.28);
      stand.box(building,0x1d3441,-7.46,floor+3.46,-2.8,.28,7.46,18);
      stand.box(building,0x122934,0,floor+.09,5.99,30,.67,.15);
      stand.box(building,0x122934,-7.25,floor+.09,-2.8,.15,.67,18);
      for(let bx=-12;bx<=12;bx+=3){
        stand.box(building,0x192f3b,bx,floor+2.38,5.98,.12,4.76,.17);
        stand.box(building,0x406575,bx+1.24,floor+2.56,6.00,2.1,.033,.036);
      }
      for(const wx of [-5.0,0,5.0]){
        stand.box(building,graphite,wx,floor+3.13,5.80,2.49,.18,.23);
        stand.box(building,wx===0?0xffcb71:light,wx,floor+3.05,5.66,2.16,.038,.045);
      }
      stand.batch(building);
      // Three-stripe floor stencil and broad side rails, not a flat floating button.
      const ground=new g;shell.add(ground);
      const slab8=stand.box(ground,0x263e49,0,floor-.31,0,48,.11,38);
      // World-locked concrete panel joints and a broad warm follow spot;
      // distance fade and derivative AA keep the floor quiet on phones.
      slab8.material.customProgramCacheKey=()=>'acquisition-pit-concrete-v8';
      slab8.material.onBeforeCompile=shader=>{
        shader.vertexShader='varying vec3 pitWorld8;\n'+shader.vertexShader.replace('#include <project_vertex>',`
          #include <project_vertex>
          pitWorld8=(modelMatrix*vec4(transformed,1.)).xyz;`);
        shader.fragmentShader='varying vec3 pitWorld8;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
          vec2 uv8=pitWorld8.xz/vec2(2.80,2.15);
          vec2 seam8=abs(fract(uv8+.5)-.5)/max(fwidth(uv8),vec2(.0001));
          float joints8=1.-smoothstep(.2,1.4,min(seam8.x,seam8.y));
          float poolFloor8=exp(-dot(pitWorld8.xz*vec2(.22,.28),pitWorld8.xz*vec2(.22,.28)));
          outgoingLight*=mix(.72,1.03,poolFloor8)*(1.-.22*joints8);
          outgoingLight+=poolFloor8*vec3(.039,.024,.009);
          #include <opaque_fragment>`);
      };
      for(const side of [-1,1]){
        stand.box(ground,0x132b35,side*4.5,floor-.245,-.04,.34,.018,10);
        stand.box(ground,steel,side*4.5,floor-.23,-.04,.055,.014,10);
        for(let j=0;j<4;j++){const h=stand.box(ground,enamel,side*3.48,floor-.245,-2.8+j*.33,.56,.018,.13);h.rotation.y=side*.45}
      }
      stand.batch(ground);
      for(let k=0;k<2;k++){
        const side=k?1:-1,base=new g,shoulder=new g,elbow=new g,wrist=new g;
        shell.add(base);base.position.set(side*3.6,floor-.23,k?.91:-.62);base.add(shoulder);shoulder.position.y=.49;
        stand.box(base,graphite,0,.16,0,.79,.32,.72);stand.pin(base,steel,0,.38,0,.29,.15,'y');
        shoulder.add(elbow);elbow.position.y=1.16;elbow.add(wrist);wrist.position.y=.94;
        for(const [j,len] of [[shoulder,1.16],[elbow,.94]]){
          stand.box(j,enamel,0,len*.52,0,.18,len,.29);
          stand.box(j,graphite,side*.12,len*.5,0,.075,len*.82,.23);
          stand.pin(j,graphite,0,0,0,.23,.43,'z');stand.pin(j,steel,0,0,-.224,.12,.028,'z');
        }
        stand.box(wrist,graphite,0,.13,0,.18,.38,.2);
        stand.pin(wrist,steel,0,.34,0,.062,.17,'y');
        stand.pin(wrist,light,0,.45,0,.035,.075,'y');
        stand.batch(base);factory8.push({base,shoulder,elbow,wrist,side});
      }
      // The spreader sits on the suspended cabin, releases it and exits above frame.
      shell.add(lift8);
      stand.box(lift8,enamel,0,.16,0,1.81,.16,.20);
      for(const side of [-1,1]){
        stand.box(lift8,graphite,side*.82,-.008,0,.135,.38,.22);
        stand.box(lift8,steel,side*.78,-.20,0,.20,.07,.22);
        stand.box(lift8,steel,side*.58,2.74,0,.036,5.08,.036);
      }
      stand.batch(lift8);
      // Ignition: soft floor pools are actual world-space meshes. A single
      // procedural 32x64 luminance mask serves both lenses. No bloom pass.
      const data8=new Uint8Array(32*64*4);
      for(let y=0;y<64;y++)for(let x=0;x<32;x++){
        const n=(x/31-.5)*2,u=1-y/63;
        const alpha=Math.pow(Math.max(0,1-Math.abs(n)/(.18+.82*(1-u))),1.25)*Math.pow(u,.7)*Math.min(1,(1-u)*7);
        const j=(y*32+x)*4;data8[j]=255;data8[j+1]=222;data8[j+2]=151;data8[j+3]=Math.round(155*alpha);
      }
      const tex=stand.geo(new o(data8,32,64,u));tex.minFilter=tex.magFilter=E;tex.needsUpdate=true;
      const shape=stand.geo(new k(1,1)),mat=stand.geo(new b({color:0xffe6be,map:tex,transparent:true,opacity:.77,depthWrite:false}));
      for(const side of [-1,1]){
        const cone=new O(shape,mat);shell.add(cone);cone.rotation.x=-Math.PI/2;cone.rotation.z=-side*.065;cone.position.set(side*.76,floor-.244,box.min.z-1.42);cone.scale.set(1.09,2.86,1);pool8.push(cone);
      }
      // A restrained illuminated plinth edge and true contact-shadow ellipse.
      deck.add(sig8);sig8.position.y=floor-.094;
      stand.ring(sig8,0xffcb71,0,0,0,diam*.999,.025,'y',64);
      const shadow=stand.geo(ie()),shadowMat=stand.geo(new b({color:0x151f29,map:shadow,opacity:.68,transparent:true,depthWrite:false}));
      const shade=new O(shape,shadowMat);deck.add(shade);shade.rotation.x=-Math.PI/2;shade.position.y=floor-.008;shade.scale.set(3.2,4.6,1);
    }
    function stagecraft8(t,E){
      const lock=E(.49,.60)-E(.64,.77),power=E(.69,.86);
      if(ambient8)ambient8.intensity=.16+1.10*E(.13,.33)+.45*power;
      for(let k=0;k<factory8.length;k++){
        const {base,side,shoulder,elbow,wrist}=factory8[k],advance=E(.12+.025*k,.43+.025*k)-E(.61+.02*k,.83+.02*k);
        base.position.x=side*(3.46-.64*advance+1.75*E(.72,.94));base.visible=t<.95;
        shoulder.rotation.z=side*(.29+.70*advance);
        elbow.rotation.z=side*(-1.33+2.13*advance);
        wrist.rotation.z=side*(1.55-.42*advance+.075*Math.sin(Math.PI*lock));
      }
      const cab=assembly.groups[3];
      lift8.visible=t>.12&&t<.84;
      lift8.position.set(cab.position.x,cab.position.y+box.max.y*.94+.22+3.25*E(.59,.83),-.38+cab.position.z);
      sig8.visible=t>=.72;sig8.scale.setScalar(.985+.015*power);
      for(const b of pool8)b.visible=t>.72;
      if(pool8.length)pool8[0].material.opacity=.77*power;
    }

    const dir=new s,ref=new j().copy(box);ref.min.y=floor-.23;
    const startCam=car?1.48:.9,endCam=car?.57:.27,look=car?1.83:1.48;
    function auxBounds(obj,bounds){bounds.makeEmpty();const b=new j;obj.updateMatrixWorld(true);obj.traverseVisible(m=>{if(m.isMesh){m.geometry.boundingBox||m.geometry.computeBoundingBox();bounds.union(b.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld))}})}
    function draw(progress){
      const t=nt(progress),spin=Q(t),phase=car?Q((t-.05)/.93):Q(t/.85);
      const E=(a,b)=>{let x=nt((t-a)/(b-a));return x*x*(3-2*x)}, engage=E(.04,.31),unclamp=E(car?.70:.58,car?.92:.88);
      const bolt=E(.61,.76)-E(.76,.91);
      if(car){assembly.pose(t);rig.rotation.y=-.22*(1-phase);rig.position.y=.13*(1-E(.50,.73))-.105*(E(.69,.745)-E(.745,.825))+.030*(E(.745,.825)-E(.825,.90))}
      else{mech.run(.10+E(.12,.79)*.71);rig.position.y=.56*(1-E(.05,.71))+.10*Math.sin(Math.PI*E(.18,.79));
        rig.rotation.set(.16*(1-phase),-.98*(1-phase),-.09*(1-phase))}
      for(let i=0;i<2;i++)jaws[i].position.x=(i?1:-1)*diam*(.31*(1-engage)+.34*unclamp);
      key.intensity=2.45+.35*E(.12,.64)+.37*bolt;fill.intensity=1.38+.62*E(.10,.82);
      deck.rotation.y=.055*(1-spin);const a=car?1.69-.09*E(0,.13)-1.08*E(.14,.36)+.33*E(.39,.66)-.71*E(.67,.83)+.39*E(.83,.99):startCam+(endCam-startCam)*phase;
      if(car){wake30(t,E);energize30(t,E);stagecraft8(t,E);key.position.set(-5+10*E(.13,.45)-4*E(.64,.89),4.6,-4.7);key.intensity=.22+3.18*E(.13,.35)+.55*bolt;fill.position.set(-3+6*E(.29,.64),2.3,4);fill.intensity=1.45+.84*E(.60,.88);}
      dir.set(Math.sin(a)*4.4,car?1.05+2.13*E(.13,.36)-2.11*E(.62,.85)+.43*E(.86,.99):look+.63*(1-phase),-Math.cos(a)*4.4);
      const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),d=car?Math.min(devicePixelRatio||1,1.35,Math.sqrt((matchMedia('(pointer:coarse)').matches?720000:1800000)/(w*h))):Math.min(devicePixelRatio||1,1.3);
      if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d))renderer.setSize(Math.round(w*d),Math.round(h*d),false);
      ref.copy(box);ref.min.y=floor-.23;ref.min.x-=car?.19:.16;ref.max.x+=car?.19:.16;ref.max.y+=(car?.82:.25)*(1-phase)+.06;
      se(cam,dir,[ref],w,h,true);cam.zoom=car?.79-.105*E(.12,.29)+.080*E(.45,.61)+.300*E(.72,.96):.80+.08*spin+.024*bolt;cam.updateProjectionMatrix();renderer.render(scene,cam);
    }
    return {draw,dispose};
  }catch(err){dispose();throw err}
}
export {createUnlockStage40};
