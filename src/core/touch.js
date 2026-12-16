// Dedicated DOM joystick: native touch and mouse, independent of canvas.
const touch={id:null,dx:0,dy:0};
let stick,knob;
function clearTouch(){touch.id=null;touch.dx=touch.dy=0;if(stick)stick.classList.remove('pressed');if(knob)knob.style.transform='translate(-50%,-50%)'}
function bindTouch(){
stick=document.getElementById('joystick');knob=document.getElementById('stick-knob');
function prevent(e){if(e.cancelable)e.preventDefault()}
function move(x,y){stick.classList.add('pressed');const r=stick.getBoundingClientRect(),a=x-r.left-r.width/2,b=y-r.top-r.height/2,d=Math.hypot(a,b),radius=r.width*.34,speed=clamp((d-4)/(radius-4),0,1);touch.dx=d?a/d*speed:0;touch.dy=d?b/d*speed:0;knob.style.transform='translate(-50%,-50%) translate('+touch.dx*radius+'px,'+touch.dy*radius+'px)'}
stick.addEventListener('touchstart',e=>{prevent(e);if(state!=='play')return;let a=e.changedTouches[0];if(typeof touch.id==='number')clearTouch();if(touch.id!==null)return;touch.id='t'+a.identifier;move(a.clientX,a.clientY)},{passive:false});
document.addEventListener('touchmove',e=>{if(state!=='play'||touch.id===null)return;let a=Array.from(e.touches).find(a=>'t'+a.identifier===touch.id);if(a){prevent(e);move(a.clientX,a.clientY)}},{passive:false});
for(const event of ['touchend','touchcancel'])document.addEventListener(event,e=>{if(Array.from(e.changedTouches).some(a=>'t'+a.identifier===touch.id)){prevent(e);clearTouch()}},{passive:false});
stick.addEventListener('pointerdown',e=>{if(e.button!==0||state!=='play'||touch.id!==null)return;prevent(e);touch.id=e.pointerId;stick.setPointerCapture(e.pointerId);move(e.clientX,e.clientY)});
stick.addEventListener('pointermove',e=>{if(e.pointerId===touch.id)move(e.clientX,e.clientY)});
for(const event of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(event,e=>{if(e.pointerId===touch.id)clearTouch()});
addEventListener('blur',clearTouch);document.addEventListener('visibilitychange',clearTouch);
}
function drawTouch(){} // Joystick is rendered by HTML/CSS.
