const $=s=>document.querySelector(s), view=$('canvas'), gl=view.getContext('webgl',{alpha:false}), reduced=matchMedia('(prefers-reduced-motion: reduce)')
const stops=[
 ['Departure','DEUTSCHE<br>BAHN','A journey through Germany by rail'],
 ['Berlin','BERLIN','Berlin Hauptbahnhof opened in 2006. Trains cross on two levels, with east–west tracks above the north–south line.'],
 ['Cologne','COLOGNE','The twin spires of Cologne Cathedral rise 157 metres above the city, right beside the main station.'],
 ['Frankfurt','FRANKFURT','On the high-speed line between Cologne and Frankfurt, ICE trains reach 300 km/h.'],
 ['Munich','MUNICH','Germany’s first regular ICE service began in 1991, connecting Hamburg and Munich via Frankfurt.']
]
let program,depth,shift
if(gl){
 program=gl.createProgram()
 function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(program,s)}
 shader(gl.VERTEX_SHADER,'attribute vec2 a;uniform float z,x;varying vec2 uv;void main(){uv=vec2(a.x,-a.y)*.5+.5;gl_Position=vec4(a.x*1.35+x,a.y,0.,z);}')
 shader(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 uv;uniform sampler2D img;void main(){gl_FragColor=texture2D(img,uv);}')
 gl.linkProgram(program);gl.useProgram(program);depth=gl.getUniformLocation(program,'z');shift=gl.getUniformLocation(program,'x')
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
 const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
}
let c,seed,layers=[],scene=-1,pos=0
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function rect(color,...r){c.fillStyle=color;c.fillRect(...r)}
function poly(color,...pts){c.fillStyle=color;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fill()}
function oval(color,x,y,w,h=w){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
function grad(y,h,...colors){let g=c.createLinearGradient(0,y,0,h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function layer(draw,speed){
 let t=document.createElement('canvas');t.width=Math.min(3200,Math.round(view.width*1.35));t.height=view.height;c=t.getContext('2d');c.scale(t.width/1944,t.height/900);c.translate(252,0);draw()
 if(gl){const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);for(let k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,t);t=tex}
 layers.push({t,speed})
}
function tree(x,y,h,color){rect(color,x-h*.016,y-h*.75,h*.032,h*.75);for(let j=0;j<7;j++){let w=h*(.06+j*.022),b=y-h*(.73-j*.11);poly(color,x-w,b,x,b-h*.27,x+w,b,x+w*.29,b-h*.03,x,b+h*.025,x-w*.4,b-h*.03)}}
function ridge(color,base,amp,trees){
 let points=[-260,920]
 for(let x=-260;x<1710;x+=5){let y=base+amp*(Math.sin(x*.006+scene)+.48*Math.sin(x*.013)+.2*Math.sin(x*.022))+rnd()*6;points.push(x,y);if(trees)tree(x,y+5,trees*(.3+rnd()),color)}
 poly(color,...points,1710,920)
}
function city(n){
 const ink='#426269'
 for(let i=0;i<58;i++){let x=730+rnd()*900,h=20+rnd()*85;rect('#88867a',x,520-h,48,h+60)}
 if(n===1){rect(ink,1106,155,5,320);poly(ink,1097,510,1108,211,1120,510);oval(ink,1108,268,26);rect(ink,1078,267,60,4);for(let i=0;i<7;i++)rect(ink,845+i*30,411,12,83);rect(ink,832,397,220,17);rect(ink,849,385,185,13)}
 if(n===2||n===4){for(let x of [1000,1110]){rect(ink,x,330,66,165);poly(ink,x-5,344,x+33,170,x+71,344);if(n===4){rect(ink,x,250,66,110);oval(ink,x+33,250,33,40)}for(let i=0;i<3;i++)rect('#d7a480',x+11+i*18,361,6,40)}poly(ink,1035,420,1125,313,1295,423,1295,500,1035,500)}
 if(n===3)for(let i=0;i<11;i++){let x=850+i*48,h=110+rnd()*195;rect(ink,x,500-h,46,h);rect(ink,x+22,460-h,3,44);for(let j=0;j<h-10;j+=10)rect('#81918d',x+4,506-h+j,37,2)}
}
function build(n){
 scene=n;seed=232+n;if(gl)layers.forEach(l=>gl.deleteTexture(l.t));layers=[]
 const mobile=innerWidth/innerHeight<1, ratio=innerHeight/innerWidth*1.6
 layer(()=>{
 rect(grad(0,600,['#f6ac79','#89c6d2','#eaa68d','#e69b74','#90becb'][n],'#ffe2ac','#fff0c7'),-260,0,1970,900)
 oval('#fff1bd',1090,mobile?382:298,(mobile?79:161)*ratio,mobile?79:161)
 for(let i=0;i<25;i++){let x=rnd()*1900-200,y=80+rnd()*330,w=50+rnd()*240;poly('#fff1c351',x,y,x+w*.36,y-4,x+w*.54,y-10,x+w*.76,y-6,x+w,y)}
 for(let i=0;i<7;i++){let x=(mobile?1050:800)+rnd()*180,y=(mobile?85:135)+rnd()*(mobile?46:112),w=7+rnd()*11;poly('#384647',x-w,y-5,x-3,y-3,x,y,x+w*.45,y-6,x+w,y-7,x,y+3)}
 },0)
 layer(()=>{
 if(!n||n===4){
 for(let [x,y,w] of [[670,402,380],[875,316,300],[1370,240,380],[1150,348,340],[1560,310,390]]){
 if(mobile)y+=110
 let pts=[x-w,610];for(let i=-1;i<=1;i+=.025)pts.push(x+w*i,y+Math.abs(i)*(600-y)+rnd()*15)
 poly('#b77960',...pts,x+w,610);poly('#eaa77a',x-w,610,x,y,x-w*.12,y+91,x-w*.06,y+74,x-w*.27,y+190,x-w*.23,y+173,x-w*.31,610)
 poly('#ffe3b2',x-w*.29,y+(600-y)*.31,x,y,x+w*.18,y+(600-y)*.21,x+w*.03,y+36,x+w*.045,y+62,x-w*.05,y+40,x-w*.19,y+85,x-w*.15,y+58)}
 }
 ridge('#b5856b',530,45,0);if(n){c.save();if(mobile){c.translate(0,272);c.scale(1,.54)}city(n);c.restore()}
 },.06)
 layer(()=>{ridge('#667c76',565,52,16);ridge('#365b5c',633,60,38);rect(grad(650,900,'#e9b781','#61908c'),-260,664,2000,240);for(let i=0;i<230;i++)rect('#ffe0a36b',rnd()*1800,667+rnd()*170,rnd()*90,2)},.14)
 layer(()=>{
 c.transform(1,-.046,0,1,0,706)
 for(let x=-300;x<1700;x+=221){
 c.fillStyle='#213e42';c.beginPath();c.moveTo(x,0);c.lineTo(x+222,0);c.lineTo(x+222,355);c.lineTo(x+191,355);c.lineTo(x+191,135);c.bezierCurveTo(x+191,6,x+23,6,x+23,135);c.lineTo(x+23,355);c.lineTo(x,355);c.fill()
 rect('#132f36',x,104,13,230);rect('#345153',x-11,90,39,14)}
 rect('#132f36',-280,-14,2000,26);rect('#c58b65',-280,4,2000,4);rect('#0f2a32',-280,-22,2000,6)
 for(let x=-280;x<1700;x+=17)rect('#102d33',x,-17,10,5)
 },.21)
 layer(()=>{c.transform(1,-.046,0,1,0,706);if(mobile){c.translate(1170,0);c.scale(1.7,.76);c.translate(-1170,0)}
 for(let x=936;x>-600;x-=307){
 rect('#122b35',x-305,-92,307,64);rect('#243b42',x-288,-35,252,13)
 rect(grad(-105,-32,'#fff9e7','#f7f5ea','#b8c5c6'),x-302,-103,299,70);rect('#e7232b',x-302,-56,299,8)
 rect('#1c3844',x-273,-87,243,25)
 for(let j=0;j<10;j++){rect('#41606a',x-270+j*24,-85,20,20);rect('#203946',x-269+j*24,-84,18,16)}
 rect('#84969b',x-25,-95,18,55);rect('#ecede6',x-24,-94,16,53);rect('#263e46',x-22,-86,12,23);rect('#e7232b',x-24,-56,16,8)}
 rect('#1a3039',934,-48,190,25)
 c.fillStyle=grad(-105,-29,'#fffdf2','#f6f4ea','#afbfc4');c.beginPath();c.moveTo(936,-103);c.lineTo(1077,-103);c.bezierCurveTo(1156,-103,1161,-76,1234,-58);c.bezierCurveTo(1287,-44,1278,-29,1234,-29);c.lineTo(936,-33);c.fill()
 poly('#17323e',1096,-100,1130,-96,1189,-73,1153,-73,1121,-81)
 poly('#ec1728',936,-56,1166,-56,1266,-42,1160,-48,936,-48)
 rect('#203945',950,-87,86,24);for(let i=1;i<4;i++)rect('#819398',950+21*i,-87,2,24)
 c.font='italic bold 26px Arial';c.fillStyle='#62747c';c.fillText('ICE',1048,-65);rect('#ee1926',1117,-78,18,13);c.fillStyle='white';c.font='bold 10px Arial';c.fillText('DB',1119,-68);oval('#fffce2',1243,-51,9,3)
 },-.31)
 layer(()=>{for(let x=-240;x<1710;x+=12){let h=Math.max(0,1-Math.abs(x-90)/395,1-Math.abs(x-1470)/372);tree(x,924,72+rnd()*55+h*(115+rnd()*148),'#11383b')}
 ridge('#092932',854,19,49);for(let x=-260;x<1700;x+=24){let h=Math.max(0,1-Math.abs(x+25)/440,1-Math.abs(x-1500)/400);tree(x,920,60+h*(155+rnd()*177),'#092932')}},.34)
}
function render(){
 let n=Math.round(pos),d=reduced.matches?0:pos-n
 if(n!==scene){
 build(n);$('h1').innerHTML=stops[n][1];$('p').textContent=stops[n][2];$('article').classList.toggle('stop',n>0);$('#place').textContent=stops[n][0];$('#line b').textContent='0'+(n+1);$('#next span').textContent=n===4?'Back to start':n?'Next stop':'Scroll to explore'
 }
 $('progress').value=pos+1
 const opacity=Math.min(1,(.5-Math.abs(d))*7)
 $('article').style.opacity=.22+.78*opacity;view.style.opacity=.65+.35*opacity
 $('article').style.transform='translateY('+(-d*65)+'px)'
 for(const {t,speed} of layers){
 const travel=Math.sin(d*Math.PI*2)*.34
 const z=1-travel*Math.abs(speed)*.48,x=-travel*speed
 if(gl){gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1f(depth,z);gl.uniform1f(shift,x);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 else view.getContext('2d').drawImage(t,view.width*(1+(x-1.35)/z)/2,view.height*(1-1/z)/2,view.width*1.35/z,view.height/z)
 }
}
function resize(){view.width=Math.min(2400,innerWidth*devicePixelRatio);view.height=Math.min(1800,innerHeight*devicePixelRatio);if(gl)gl.viewport(0,0,view.width,view.height);scene=-1;render()}
function go(i){scrollTo({top:(document.documentElement.scrollHeight-innerHeight)*i/4,behavior:reduced.matches?'instant':'smooth'})}
const dialog=$('dialog')
stops.forEach(([name],i)=>{let b=document.createElement('button');b.textContent='0'+(i+1)+'　'+name;b.onclick=()=>{dialog.close();go(i)};dialog.insertBefore(b,$('small'))})
$('#menu').onclick=()=>dialog.showModal()
$('#next').onclick=()=>go((scene+1)%5)
let audio
$('#audio').onclick=async()=>{
 if(!audio){
 audio=new AudioContext();let buffer=audio.createBuffer(1,audio.sampleRate*4,audio.sampleRate),data=buffer.getChannelData(0)
 for(let i=0;i<data.length;i++){let t=i/audio.sampleRate;data[i]=(Math.random()-.5)*(.19+.45*Math.exp(-32*(t%.5))+.32*Math.exp(-33*((t+.38)%.5)))}
 let src=audio.createBufferSource(),filter=audio.createBiquadFilter();filter.frequency.value=680;src.buffer=buffer;src.loop=true;src.connect(filter).connect(audio.destination);src.start()
 }
 let on=$('#audio').getAttribute('aria-pressed')==='false';await audio[on?'resume':'suspend']();$('#audio').setAttribute('aria-pressed',String(on));$('#audio span').textContent=on?'Sound on':'Sound off'
}
resize();addEventListener('resize',resize)
gsap.registerPlugin(ScrollTrigger)
const ride={distance:0}
gsap.to(ride,{distance:4,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:true},onUpdate(){pos=ride.distance;render()}})
