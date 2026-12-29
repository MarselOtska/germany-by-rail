import {passage} from './tunnel.js'
import {railway} from './world.js'
import {art} from './art.js'
const $=s=>document.querySelector(s), motion=matchMedia('(prefers-reduced-motion: reduce)')
const stops=[
 ['Departure','ZUGREISE','Germany, one journey at a time.'],
 ['Berlin','BERLIN','At Berlin Hauptbahnhof, east–west trains cross above the north–south tracks. The station opened in 2006.'],
 ['Cologne','COLOGNE','Look for the cathedral beside the station. Its twin spires rise 157 metres above Cologne.'],
 ['Frankfurt','FRANKFURT','Between Cologne and Frankfurt, ICE trains reach 300 km/h.'],
 ['Black Forest','BLACK FOREST','The Black Forest Railway winds through 39 tunnels between Offenburg and Singen.'],
 ['Bavarian Alps','BAVARIA','At 2,962 metres, the Zugspitze is Germany’s highest peak. A cogwheel railway climbs to the plateau below.'],
 ['Terminus','ANKUNFT','End of the line. An independent tribute to travel by rail.']
]
let scene=-1,pos=0,world,ctx,gain,pan,filter,speed=0,last=0
const tunnelView=passage($("#tunnel canvas"))
const landscape=art($('#land'),$('#woods'))
try{world=railway($('#world'))}catch(error){console.warn('Opening illustrated fallback',error);location.replace('classic.html')}
function draw(){
 const n=Math.round(pos),t=motion.matches?0:pos-n
 if(scene!==n){
 scene=n;landscape.build(n)
 $('article').classList.toggle('stop',!!n);$('main').classList.toggle('light',[3,4,6].includes(n))
 $('h1').innerHTML=stops[n][1]+'<span>.</span>';$('p').textContent=stops[n][2]
 if(n&&!motion.matches)$('h1').animate([{transform:'rotateX(-72deg)',opacity:0},{transform:'rotateX(0deg)',opacity:1}],{duration:380,easing:'ease-out'})
 document.body.dataset.stop=n
 $('#eyebrow').textContent=n?(n===6?'Zugreise　/　Credits':'Stop　0'+n+'　/　'+['','Berlin Hbf','Köln Hbf','Frankfurt Hbf','Schwarzwald','Bavarian Alps'][n]):''
 $('#next span').textContent=n===6?'Ride again':n?'Next stop':'Scroll to depart'
 $('.progress b').textContent='0'+(n+1)
 $('#card').hidden=n!==6
 document.querySelectorAll('section button').forEach((b,i)=>b.setAttribute('aria-current',String(i===n)))
 }
 landscape.paint(t);world?.paint(n,t)
 const tunnel=Math.max(0,Math.min(1,(Math.abs(t)-.36)/.12))
 $('#tunnel').style.opacity=tunnel
 if(tunnel>0){tunnelView(pos);$('#tunnel strong').textContent=stops[Math.ceil(pos)][0]}
 $('main').classList.toggle('inside',tunnel>.5)
 $('#card').style.visibility=tunnel>.1?'hidden':'visible'
 $('#glass').style.opacity=n===4?1-tunnel:0
 $('article').style.transform='translateX('+(-t*55)+'px)'
 $('#track i').style.transform='scaleX('+((pos+1)/7)+')'
 if(ctx){const now=ctx.currentTime;filter.frequency.cancelScheduledValues(now);gain.gain.setTargetAtTime(.42+Math.abs(t)*1.3,now,.16);speed=Math.min(1,Math.abs(pos-last)*75);pan.pan.setTargetAtTime(t*1.6,now,.08);filter.frequency.setTargetAtTime(420+speed*860-tunnel*240,now,.08);filter.frequency.setTargetAtTime(420-tunnel*240,now+.12,.25);last=pos}
}
function resize(){scene=-1;landscape.resize(innerWidth,innerHeight);world?.resize(innerWidth,innerHeight);draw()}
function go(i){scrollTo({top:(document.documentElement.scrollHeight-innerHeight)*i/6,behavior:motion.matches?'instant':'smooth'})}
stops.forEach(([name],i)=>{const b=document.createElement('button');b.innerHTML='<i></i>0'+(i+1)+'　'+name;b.onclick=()=>{$('#route').close();go(i)};$('section').append(b)})
for(let b of document.querySelectorAll('.close'))b.onclick=()=>b.parentElement.close()
$('#ticket').onclick=()=>$('#pass').showModal()
$('#board').onclick=()=>{$('#pass').close();go(1)}
$('#menu').onclick=()=>$('#route').showModal()
$('#next').onclick=()=>go((scene+1)%7)
$('#audio').onclick=async()=>{
 if(!ctx){
 ctx=new AudioContext();gain=ctx.createGain();pan=ctx.createStereoPanner();filter=ctx.createBiquadFilter();filter.frequency.value=420
 const buf=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate),data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++){let t=i/ctx.sampleRate;data[i]=(Math.random()-.5)*(.21+.62*Math.exp(-32*(t%.5))+.42*Math.exp(-32*((t+.38)%.5)))}
 const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;src.connect(filter).connect(pan).connect(gain).connect(ctx.destination);src.start()
 }
 const on=$('#audio').getAttribute('aria-pressed')==='false'
 await ctx[on?'resume':'suspend']();$('#audio').setAttribute('aria-pressed',String(on));$('#audio span').textContent=on?'Sound on':'Sound off'
}
$('#card').onclick=()=>{
 draw();let a=document.createElement('canvas');a.width=$('#land').width;a.height=$('#land').height
 const g=a.getContext('2d');for(const selector of ['#land','#world','#woods'])g.drawImage($(selector),0,0,a.width,a.height)
 g.fillStyle='#ffefd6';g.font='700 '+Math.min(a.width*.17,a.height*.2)+'px Display';g.fillText('ZUGREISE.',a.width*.06,a.height*.33)
 g.font=a.width*.027+'px DM';g.fillText('Berlin  —  Bavarian Alps',a.width*.065,a.height*.4)
 $('#card').href=a.toDataURL()
}
const grain=document.createElement('canvas');grain.width=grain.height=180
const g=grain.getContext('2d'),noise=g.createImageData(180,180)
for(let i=0;i<noise.data.length;i+=4){noise.data.fill(Math.random()*255,i,i+3);noise.data[i+3]=255}
g.putImageData(noise,0,0);$('#grain').style.backgroundImage='url('+grain.toDataURL()+')'
resize();addEventListener('resize',resize);motion.addEventListener('change',draw)
gsap.registerPlugin(ScrollTrigger)
const ride={distance:0}
gsap.to(ride,{distance:6,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:true},onUpdate(){pos=ride.distance;draw()}})
