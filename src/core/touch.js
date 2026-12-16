// Floating drag joystick; coordinates are CSS pixels, independent of canvas scale.
const touch={id:null,x:0,y:0,dx:0,dy:0};
function clearTouch(){touch.id=null;touch.dx=touch.dy=0}
function bindTouch(canvas){
canvas.addEventListener('pointerdown',e=>{if(state!=='play'||touch.id!==null||e.button!==0)return;e.preventDefault();touch.id=e.pointerId;touch.x=e.clientX;touch.y=e.clientY;touch.dx=touch.dy=0;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(e.pointerId!==touch.id)return;let x=e.clientX-touch.x,y=e.clientY-touch.y,d=Math.hypot(x,y);if(d>48){touch.x=e.clientX-x/d*48;touch.y=e.clientY-y/d*48;x*=48/d;y*=48/d;d=48}let speed=clamp((d-5)/30,0,1);touch.dx=d?x/d*speed:0;touch.dy=d?y/d*speed:0});
for(let event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{if(e.pointerId===touch.id)clearTouch()});
addEventListener('blur',clearTouch);document.addEventListener('visibilitychange',clearTouch);
}
function drawTouch(g,canvas){if(touch.id===null||state!=='play')return;let r=canvas.getBoundingClientRect(),sx=canvas.width/r.width,sy=canvas.height/r.height;g.save();g.scale(sx,sy);g.translate(touch.x-r.left,touch.y-r.top);g.globalAlpha=.45;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(0,0,36,0,Math.PI*2);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(touch.dx*27,touch.dy*27,11,0,Math.PI*2);g.fill();g.restore()}
