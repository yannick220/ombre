/* Le livre imprimé, en volume : couverture, dos, tranche et feuilles souples. */
window.livre3d=function(o){
const T=THREE,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const R=new T.WebGLRenderer({canvas:o.canvas,antialias:true,alpha:true});T.ColorManagement.enabled=false;R.outputColorSpace=T.LinearSRGBColorSpace;R.setClearColor(0,0);R.shadowMap.enabled=!o.leger;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),cam=new T.PerspectiveCamera(32,1,1,40),w=2,h=2.838,e=.246;let W=0,H=0;
function taille(){const r=o.canvas.getBoundingClientRect();if(!r.width||r.width===W&&r.height===H)return;W=r.width;H=r.height;R.setPixelRatio(Math.min(devicePixelRatio||1,o.leger?1.6:2));R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
S.add(new T.HemisphereLight(0xffffff,0xe9e3d5,2.62));const L=new T.DirectionalLight(0xffffff,1.05);L.position.set(-3,4.5,7);L.castShadow=true;L.shadow.mapSize.set(1024,1024);const c=L.shadow.camera;c.left=c.bottom=-3.4;c.right=c.top=3.4;c.far=16;L.shadow.radius=6;L.shadow.bias=-.004;S.add(L);
const TL=new T.TextureLoader(new T.LoadingManager(()=>o.pret&&o.pret())),tx=f=>{const t=TL.load(f);t.anisotropy=8;return t},M=(x)=>new T.MeshLambertMaterial(x),PAP=0xfaf5e8;
const G=new T.Group();S.add(G);const add=(g,m,p,x,y,z)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q};
/* tranche : lignes de pages */
const li=document.createElement('canvas');li.width=64;li.height=4;{const x=li.getContext('2d');for(let i=0;i<64;i++){x.fillStyle=i%2?'#efe7d6':'#fdf9ef';x.fillRect(i,0,1,4)}}
const tr=(rx,ry,rot)=>{const t=new T.CanvasTexture(li);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.rotation=rot;return M({map:t})};
const bl=M({color:PAP}),bloc=add(new T.BoxGeometry(w-.05,h-.07,e-.08),[tr(1,14,0),bl,tr(14,1,Math.PI/2),tr(14,1,Math.PI/2),bl.clone(),bl],G,-.01,0,-.018);
{const t=bloc.material[0].map;t.repeat.set(1.6,1);bloc.material[2].map.rotation=bloc.material[3].map.rotation=Math.PI/2;bloc.material[2].map.repeat.set(1.6,1);bloc.material[3].map.repeat.set(1.6,1)}
const rc=tx('img/recto-2.webp'),vs=tx('img/verso.webp'),ds=tx('img/dos.webp'),B=x=>new T.MeshBasicMaterial(x),cr=B({color:0xfaf5f0});
add(new T.BoxGeometry(w,h,.022),[cr,cr,cr,cr,cr,B({map:vs})],G,0,0,-e/2);add(new T.BoxGeometry(.022,h,e+.02),[cr,B({map:ds}),cr,cr,cr,cr],G,-w/2,0,0);
const CO=new T.Group();CO.position.set(-w/2,0,e/2);G.add(CO);add(new T.BoxGeometry(w,h,.022),[cr,cr,cr,cr,B({map:rc}),B({color:0xf3ecdd})],CO,w/2,0,.004);
/* à la porte : une page de titre et des feuilles souples qui tournent */
const FE=[];if(o.porte){const lx=w-.09,ly=h-.1,pg=(titre,k)=>{const q=document.createElement('canvas');q.width=640;q.height=Math.round(640*ly/lx);const x=q.getContext('2d');x.fillStyle='#faf5f0';x.fillRect(0,0,q.width,q.height);x.fillStyle='#121f24';
  if(titre){x.textAlign='center';x.font='56px Crimson,Georgia,serif';['Dernier','méandre avant'].forEach((s,i)=>x.fillText(s,320,300+i*62));x.fillStyle='#d3143c';x.fillText('Kaietuk',320,424)}
  else{x.font='21px Crimson,Georgia,serif';const m=o.porte.split(/\s+/);let y=96,s='',i=k*37;while(y<q.height-80){const v=s+(s?' ':'')+m[i++%m.length];if(x.measureText(v).width>470){x.fillText(s,86,y);y+=28;s=m[(i-1)%m.length]}else s=v}}
  const t=new T.CanvasTexture(q);t.anisotropy=8;return t};
 const dos=pg(0,3);dos.wrapS=T.RepeatWrapping;const vi=B({color:0xfaf5f0});
 for(let i=0;i<7;i++){const g=new T.PlaneGeometry(lx,ly,14,1),a=new T.Mesh(g,B({map:i?pg(0,i):pg(1)})),b=new T.Mesh(g,B({color:0xf6f0e3,side:T.BackSide}));const u=new T.Group();u.add(a,b);u.position.set(-w/2+.02,0,.126+(7-i)*.004);G.add(u);FE.push({u,g,lx,z:u.position.z})}
 bloc.material[4]=vi}
const plie=(f,p)=>{const P=f.g.attributes.position,n=14,d=f.lx/n,te=p*2.72,cu=Math.sin(Math.PI*p)*1.25;let x=0,z=0;for(let i=0;i<=n;i++){P.setX(i,x);P.setX(i+n+1,x);P.setZ(i,z);P.setZ(i+n+1,z);const a=te-cu*(i/n-.35);x+=Math.cos(a)*d;z+=Math.sin(a)*d}P.needsUpdate=true;f.u.position.z=f.z+.075*p};
/* ombre au sol */
{const k=document.createElement('canvas');k.width=k.height=128;const x=k.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#121f2466');g.addColorStop(1,'#121f2400');x.fillStyle=g;x.fillRect(0,0,128,128);const m=new T.Mesh(new T.PlaneGeometry(3.5,1.4),new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=-1.86;S.add(m);var om=m}
/* il tourne, entier dans le cadre quel que soit l'écran */
return {fin(){R.dispose();R.forceContextLoss()},rendre(a,t,p){taille();if(!W)return;G.rotation.set(.05,a*Math.PI/180,Math.sin(t*.7)*.012);G.position.y=Math.sin(t*.9)*.035;const v=Math.tan(16*Math.PI/180);let zc=Math.max(2.02/v,1.36/v/(W/H)),cx=0,cy=-.12;
 if(p){const k=ss(.12,1,p.o);CO.rotation.y=-p.o*2.75;FE.forEach((f,i)=>plie(f,i===FE.length-1?0:cl((p.f*1.9-i*.15))**1.4));const q=ss(0,.9,p.o),pr=p.h/H;cam.setViewOffset(W,H,0,(H/2-p.y-p.h/2)*(1-q),W,H);zc=mix(Math.max(1.62/v/pr,1.22/v/(W/H)),Math.max(1.9/v,2.25/v/(W/H)),k);G.position.x=k*.98*(1-p.z);om.position.y=mix(-1.5,-1.7,q);om.scale.y=mix(.42,1,q);om.scale.x=1+k*.7;om.material.opacity=1-p.z;cam.position.set(p.z*0,mix(.2,.1,p.z),mix(zc,.62,p.z*p.z));cam.lookAt(0,mix(-.06,.1,p.z),0)}
 else{cam.position.set(0,.2,zc);cam.lookAt(cx,cy,0)}R.render(S,cam)}}};
