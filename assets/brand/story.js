// Brand story: standalone progressive enhancement; no tracking, no user data.
const stage=document.querySelector('#story-stage'), canvas=document.querySelector('#story-canvas'), caption=document.querySelector('#story-caption'), play=document.querySelector('#story-play'), seek=document.querySelector('#story-seek'), clock=document.querySelector('#story-clock');
const D=40, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const scenes=[{a:0,b:8,title:'授人以魚',line:'一條魚，能解決今天的需要。'},{a:8,b:16,title:'但明天呢？',line:'如果只等待答案，就必須再次等待。'},{a:16,b:25,title:'不如授人以漁',line:'傳授方法，陪伴練習，讓能力留在自己身上。'},{a:25,b:34,title:'從依賴，到自主',line:'學會思考、探索、使用工具與驗證成果。'},{a:34,b:40,title:'以漁',line:'不只給答案，更給能力。'}];
let time=0, running=!reduced, visible=true,last=0,frame=0,draw3D=null;
const fallback=document.querySelector('#story-fallback'), title=document.querySelector('#story-title');
function paint(){const i=scenes.findIndex(s=>time<s.b),idx=i<0?4:i,s=scenes[idx],p=Math.max(0,Math.min(1,(time-s.a)/(s.b-s.a))); title.textContent=s.title;caption.textContent=s.line;stage.dataset.scene=String(idx);seek.value=time;clock.textContent=Math.floor(time)+' / '+D+' 秒';if(draw3D)try{draw3D(idx,p,time)}catch(e){draw3D=null;canvas.hidden=true;fallback.hidden=false}}
function state(){play.textContent=running?'暫停動畫':time>=D?'重播故事':'播放故事';play.setAttribute('aria-pressed',String(running))}
function loop(now){frame=0;if(!visible||document.hidden||!running)return;if(last)time=Math.min(D,time+Math.min(.1,(now-last)/1000));last=now;paint();if(time>=D){running=false;state();return}frame=requestAnimationFrame(loop)}
function wake(){last=0;if(!frame&&running&&visible&&!document.hidden)frame=requestAnimationFrame(loop)}
play.onclick=()=>{if(time>=D)time=0;running=!running;paint();state();wake()};
seek.oninput=()=>{time=Number(seek.value);paint();if(time>=D){running=false;state()}wake()};
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden&&frame){cancelAnimationFrame(frame);frame=0}wake()});
if('IntersectionObserver'in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(!visible&&frame){cancelAnimationFrame(frame);frame=0}wake()},{threshold:.05}).observe(stage);
paint();state();wake();
if(!reduced)import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js').then(T=>{
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor(0x0b2028);renderer.outputColorSpace=T.SRGBColorSpace;
const scene=new T.Scene();scene.fog=new T.FogExp2(0x0b2028,.032);const camera=new T.PerspectiveCamera(43,1,.1,100);scene.add(new T.HemisphereLight(0xffecd0,0x24434d,2.1));const sun=new T.DirectionalLight(0xffcf80,2.6);sun.position.set(-5,9,4);scene.add(sun);
const mat=(c)=>new T.MeshStandardMaterial({color:c,roughness:.72});const gold=mat(0xe9c88b),ivory=mat(0xf5f2e8),teal=mat(0x71c6bf),dark=mat(0x183d48),wood=mat(0x806345);
function mesh(g,m,parent,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o}
function limb(a,b,r,m,parent){const v=new T.Vector3(...b).sub(new T.Vector3(...a)),o=mesh(new T.CylinderGeometry(r,r,v.length(),8),m,parent);o.position.copy(new T.Vector3(...a).addScaledVector(v,.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}
function person(m){const g=new T.Group();scene.add(g);mesh(new T.SphereGeometry(.32,16,12),ivory,g,0,2.05,0);mesh(new T.CylinderGeometry(.32,.46,1.05,12),m,g,0,1.3,0);limb([-.18,.85,0],[-.24,.08,.08],.12,m,g);limb([.18,.85,0],[.24,.08,.08],.12,m,g);const arm=new T.Group();arm.position.set(.27,1.62,0);g.add(arm);limb([0,0,0],[.65,-.15,.16],.1,m,arm);mesh(new T.SphereGeometry(.12,12,8),ivory,arm,.65,-.15,.16);limb([-.27,1.62,0],[-.46,1.05,.02],.1,m,g);return {g,arm}}
const mentor=person(wood),learner=person(teal);
function fish(){const g=new T.Group();mesh(new T.SphereGeometry(1,20,12),gold,g).scale.set(.42,.18,.13);const tail=mesh(new T.ConeGeometry(.22,.34,3),gold,g,-.48);tail.rotation.z=-Math.PI/2;mesh(new T.SphereGeometry(.025,8,8),dark,g,.27,.045,.11);return g}
const gift=fish();scene.add(gift);const catchFish=fish();scene.add(catchFish);
const rod=new T.Group();learner.arm.add(rod);rod.position.set(.65,-.15,.16);limb([0,0,0],[1.7,1.2,0],.045,wood,rod);const lineGeo=new T.BufferGeometry().setFromPoints([new T.Vector3(1.7,1.2,0),new T.Vector3(2.1,-1.6,0)]);rod.add(new T.Line(lineGeo,new T.LineBasicMaterial({color:0xf5f2e8})));
const shore=mesh(new T.BoxGeometry(12,.45,4),dark,scene,0,-.25,1.1);const waterGeo=new T.PlaneGeometry(70,70,52,52);waterGeo.rotateX(-Math.PI/2);const sea=mesh(waterGeo,new T.MeshStandardMaterial({color:0x195261,roughness:.48,metalness:.18,flatShading:true}),scene,0,-.42,-18);const pos=waterGeo.attributes.position;
for(let j=0;j<8;j++){const m=mesh(new T.ConeGeometry(3+j%3,2.5+j%4,5),mat(0x25434c),scene,-20+j*5.7,0,-24-j%2*5);m.rotation.y=j*.8}
const orb=mesh(new T.SphereGeometry(2.1,24,16),new T.MeshBasicMaterial({color:0xe9c88b}),scene,1,8,-38);
const ripples=[];for(let j=0;j<5;j++){const r=mesh(new T.TorusGeometry(.5+j*.37,.015,5,64),new T.MeshBasicMaterial({color:0x71c6bf,transparent:true,opacity:.55}),scene,2,-.19,-2);r.rotation.x=-Math.PI/2;ripples.push(r)}
function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();paint()}
draw3D=(i,p,t)=>{const ease=p*p*(3-2*p);mentor.g.visible=i<3;mentor.g.position.set(-2,0,.25);mentor.g.rotation.y=-.15;learner.g.position.set(i===3?-.5+ease*.5:.1,0,.2);learner.g.rotation.y=i>=2?-.25:0;mentor.arm.rotation.z=i===0?.28:-.3;learner.arm.rotation.z=i>=2?.4+Math.sin(t*1.3)*.13:.05;gift.visible=i===0;gift.position.set(-1.25+ease*1.7,1.45,.55);gift.rotation.y=.25;rod.visible=i>=2&&i<4;catchFish.visible=i===3&&p>.48;catchFish.position.set(2.5,.2+Math.max(0,p-.48)*2,-1.7);catchFish.rotation.z=Math.sin(t*5)*.25;learner.g.visible=i<4;ripples.forEach((r,j)=>{r.visible=i>=2;r.scale.setScalar(1+.12*Math.sin(t*2-j));r.material.opacity=.3+.18*Math.sin(t*2-j)});for(let k=0;k<pos.count;k++){const a=pos.getX(k),b=pos.getZ(k);pos.setY(k,.12*Math.sin(a*.7+t*1.3)+.08*Math.cos(b*.6-t))}pos.needsUpdate=true;waterGeo.computeVertexNormals();const narrow=camera.aspect<1.2;camera.position.set((i===0?-1.3:0)+Math.sin(t*.13)*.65,narrow?4.8:3.5,i===4?12:narrow?11:8.8);camera.lookAt(0,1,-1);renderer.render(scene,camera)};
canvas.hidden=false;fallback.hidden=true;new ResizeObserver(resize).observe(stage);canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();draw3D=null;canvas.hidden=true;fallback.hidden=false});resize();
}).catch(()=>{canvas.hidden=true;fallback.hidden=false});
