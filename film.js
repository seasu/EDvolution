(()=>{"use strict";
const c=document.querySelector("#film"),x=c.getContext("2d"),play=document.querySelector("#play"),seek=document.querySelector("#seek"),clock=document.querySelector("#clock"),caption=document.querySelector("#caption"),aud=document.querySelector("#audience"),exp=document.querySelector("#export");
const W=1280,H=720,D=90;let t=0,running=false,last=0,rec=null,recording=false;
const variants={
vision:["每個人，都能開始創造","從一所學校，到整個社會","每個人，都是無限可能的起點。"],
investor:["下一個學習經濟","從付費試辦，到可複製的服務","邀請合作夥伴共同驗證教育成效與商業模式。"],
teacher:["每位教師都是創作者","從備課需求，到自主教材","邀請教師共同設計、測試與分享學習體驗。"],
family:["從玩家，到創作者","從想像，到自己的作品","讓孩子在成人引導下安全探索、創造與驗證。"],
enterprise:["讓每位員工具備 AI 協作能力","從工作問題，到自主解決方案","邀請企業驗證實際任務中的能力遷移。"],
public:["新世代學習型城市","從校園，到社區與終身學習","邀請公共教育夥伴共同進行透明、可衡量的試辦。"],
impact:["不讓任何人被 AI 時代遺落","從資源可及，到能力可及","邀請公益夥伴共同縮小 AI 能力落差。"]};
const scenes=[
{a:0,b:12,k:"01 / A NEW BEGINNING",h:"每個時代，都有新的起點。",s:"從文字到網路，工具不斷擴大人的可能。",kind:0},
{a:12,b:25,k:"02 / BARRIERS",h:"技術門檻，不該成為終點。",s:"有人想讓數學變有趣，有人想創造遊戲，有人想改善工作。",kind:1},
{a:25,b:38,k:"03 / HUMAN × AI",h:"讓 AI 成為能力的延伸。",s:"AI 不是替我們思考，而是讓我們有更多方法實現想法。",kind:2},
{a:38,b:55,k:"04 / CREATE",h:"從使用者，走向創造者。",s:"授人以魚，不如授人以漁。讓能力可以持續演進。",kind:3},
{a:55,b:75,k:"05 / EVOLVE",h:"從一所學校，到整個社會",s:"家庭、企業、社區與個人學習，都是教育演進的實踐場域。",kind:4},
{a:75,b:90,k:"06 / THE NEXT STEP",h:"每個人，都能開始創造",s:"每個人，都是無限可能的起點。",kind:5}];
function text(str,px,py,size,color="#f5f2e8",weight=600,align="center"){x.font=weight+" "+size+"px system-ui, sans-serif";x.fillStyle=color;x.textAlign=align;x.textBaseline="middle";x.fillText(str,px,py,W-120)}
function circle(px,py,r,color){x.beginPath();x.arc(px,py,r,0,Math.PI*2);x.fillStyle=color;x.fill()}
function line(ax,ay,bx,by,col,width=2){x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.strokeStyle=col;x.lineWidth=width;x.stroke()}
function rounded(px,py,w,h,r,fill,stroke){x.beginPath();x.roundRect(px,py,w,h,r);x.fillStyle=fill;x.fill();if(stroke){x.strokeStyle=stroke;x.stroke()}}
function person(px,py,k=1){circle(px,py-48*k,22*k,"#efc77d");x.strokeStyle="#efc77d";x.lineWidth=5*k;x.beginPath();x.moveTo(px-37*k,py+28*k);x.quadraticCurveTo(px-35*k,py-16*k,px,py-16*k);x.quadraticCurveTo(px+35*k,py-16*k,px+37*k,py+28*k);x.stroke()}
function draw(time){let v=variants[aud.value]||variants.vision;let s=scenes.find(z=>time<z.b)||scenes[5],p=Math.max(0,Math.min(1,(time-s.a)/(s.b-s.a)));let h=s.kind===4?v[1]:s.kind===5?v[0]:s.h,sub=s.kind===5?v[2]:s.s;
let bg=x.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#080e19");bg.addColorStop(.6,"#14243a");bg.addColorStop(1,"#0b1425");x.fillStyle=bg;x.fillRect(0,0,W,H);
for(let i=0;i<95;i++){let px=(i*173.31+Math.sin(time*.18+i)*30)%W,py=(i*91.73+Math.cos(time*.21+i)*22)%H;circle(px,py,1+i%3*.35,"rgba(239,199,125,"+(.08+(i%5)*.025)+")")}
x.save();x.globalAlpha=Math.min(1,p*8+.15);text(s.k,640,56,19,"#efc77d",700);text(h,640,122,43);
let cy=337;
if(s.kind===0){let labels=["文字","印刷","電力","網路","AI"];for(let i=0;i<labels.length;i++){let px=160+i*240;let a=Math.max(.1,Math.min(1,p*7-i));x.save();x.globalAlpha=a;circle(px,cy,44,"#efc77d15");circle(px,cy,7,"#efc77d");text(labels[i],px,cy+85,26);if(i<4)line(px+12,cy,px+228,cy,"#efc77d55");x.restore()}let px=160+960*p;circle(px,cy,15,"#efc77d40");circle(px,cy,5,"#fff1ce")}
if(s.kind===1){["教師","孩子","成人"].forEach((z,i)=>{let px=315+i*325;rounded(px-105,cy-95,210,190,15,"#ffffff08","#ffffff25");person(px,cy+10,1);text(z,px,cy+65,24);line(px+115,cy-55,px+115,cy+55,"#efc77d55",3)})}
if(s.kind===2){person(400,cy+25,1.5);circle(880,cy,75,"#efc77d15");circle(880,cy,50,"#efc77d30");text("AI",880,cy,40,"#efc77d");line(475,cy,805,cy,"#efc77d88",3);for(let i=0;i<8;i++)circle(475+330*((time*.23+i/8)%1),cy,4,"#efc77d");text("人類意圖",400,cy+100,24);text("協作能力",880,cy+100,24)}
if(s.kind===3){["思考","協作","創造","驗證","演進"].forEach((z,i)=>{let px=160+i*240;let a=Math.min(1,Math.max(.12,p*6-i*.7));x.save();x.globalAlpha=a;rounded(px-87,cy-55,174,110,14,"#efc77d12","#efc77d70");text(z,px,cy,28);if(i<4)line(px+90,cy,px+145,cy,"#efc77d");x.restore()})}
if(s.kind===4){["學校","家庭","企業","社區","個人"].forEach((z,i)=>{let a=-Math.PI/2+i*Math.PI*2/5;let px=640+185*Math.cos(a),py=cy+125*Math.sin(a);line(640,cy,px,py,"#efc77d60");circle(px,py,42,"#27384c");text(z,px,py,23)});circle(640,cy,58,"#efc77d");text("AI 賦能",640,cy,24,"#0b1220",700)}
if(s.kind===5){let glow=x.createRadialGradient(640,cy,0,640,cy,240);glow.addColorStop(0,"#efc77d38");glow.addColorStop(1,"#efc77d00");x.fillStyle=glow;x.fillRect(350,110,580,460);text("每個人，都是無限可能的起點。",640,cy-10,52,"#efc77d",750);text("讓每個人具備創造自己未來的能力。",640,cy+65,28)}
rounded(60,565,1160,92,12,"#080e19db");text(sub,640,610,30,"#f5f2e8",500);x.restore();x.fillStyle="#ffffff18";x.fillRect(60,684,1160,3);x.fillStyle="#efc77d";x.fillRect(60,684,1160*time/D,3);caption.textContent=sub;seek.value=time;clock.textContent=fmt(time)+" / 1:30";}
function fmt(n){n=Math.floor(n);return Math.floor(n/60)+":"+String(n%60).padStart(2,"0")}
function tick(now){if(running){if(last)t=Math.min(D,t+(now-last)/1000);last=now;draw(t);if(t>=D){running=false;last=0;play.textContent="▶ 重播";if(rec&&rec.state==="recording")rec.stop();}}requestAnimationFrame(tick)}
play.onclick=()=>{if(recording)return;if(t>=D)t=0;running=!running;last=0;play.textContent=running?"Ⅱ 暫停":"▶ 播放";draw(t)};
seek.oninput=()=>{if(recording)return;t=Number(seek.value);last=0;draw(t)};
aud.onchange=()=>{t=0;last=0;draw(t)};
document.querySelector("#full").onclick=()=>{let el=document.querySelector(".film");if(el.requestFullscreen)el.requestFullscreen().catch(()=>{});else if(el.webkitRequestFullscreen)el.webkitRequestFullscreen()};
exp.onclick=()=>{if(recording)return;if(!c.captureStream||!window.MediaRecorder){alert("此瀏覽器不支援影片匯出，請使用桌面 Chrome 或 Edge。");return}let mime=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(m=>MediaRecorder.isTypeSupported(m));if(!mime){alert("此瀏覽器不支援 WebM 匯出。");return}const chunks=[];let stream=c.captureStream(30);try{rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:3500000})}catch(e){stream.getTracks().forEach(z=>z.stop());alert("無法啟動錄製。");return}recording=true;aud.disabled=seek.disabled=play.disabled=exp.disabled=true;exp.textContent="錄製中…";t=0;last=0;draw(0);rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};rec.onstop=()=>{let url=URL.createObjectURL(new Blob(chunks,{type:mime}));let a=document.createElement("a");a.href=url;a.download="human-learning-"+aud.value+".webm";a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);stream.getTracks().forEach(z=>z.stop());recording=false;aud.disabled=seek.disabled=play.disabled=exp.disabled=false;exp.textContent="匯出影片";};rec.onerror=()=>{running=false;if(rec.state!=="inactive")rec.stop();};rec.start();running=true;play.textContent="Ⅱ 播放中";};
draw(0);requestAnimationFrame(tick);
})();