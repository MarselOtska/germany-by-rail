const colors=[
 ['#e9b18b','#ffedc5','#f8c58f','#d46c40','#a96b51','#626f65','#294f50'],
 ['#99c9d2','#ffefd2','#f9d1ac','#fff4d0','#bb9075','#687e82','#345468'],
 ['#f1ae93','#ffeac7','#f4ac78','#fff4ce','#be7762','#826c65','#395762'],
 ['#193452','#586c92','#f1956c','#ffbe82','#775976','#495373','#273955'],
 ['#183e47','#487274','#a8b7a5','#dde6cf','#587b75','#34605a','#193f40'],
 ['#8cc6da','#e1efed','#ffe0b0','#fff2c9','#8397a1','#557e87','#28515b'],
 ['#6b4256','#cd705d','#ffbf75','#ffe6a4','#914c50','#543e51','#242d42']]
export function art(land,woods){
 let W,H,scale,seed,c,painting,front,mobile
 function rnd(){return (seed=seed*16807%2147483647)/2147483647}
 function rect(col,...r){c.fillStyle=col;c.fillRect(...r)}
 function path(col,...p){c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fillStyle=col;c.fill()}
 function stroke(col,w,...p){c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 function oval(col,x,y,w,h=w){c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fillStyle=col;c.fill()}
 function pine(x,y,h,col){
 rect(col,x-h*.011,y-h*.8,h*.022,h*.8)
 for(let i=0;i<11;i++){let b=y-h*(.84-i*.077),w=h*(.04+i*.012)*(.75+rnd()*.44)
 path(col,x,b-h*.16,x-w*.57,b-h*.046,x-w,b,x-w*.45,b-h*.008,x-w*.64,b+h*.025,x,b-h*.003,x+w*.89,b+h*.02,x+w*.57,b-h*.024,x+w,b)}
 }
 function surface(){let a=document.createElement('canvas');a.width=(W+400)*scale;a.height=900*scale;c=a.getContext('2d');c.scale(scale,scale);c.translate(200,0);return a}
 function mountain(x,y,w,col,snow){
 let points=[],step=w/90
 for(let i=-90;i<=90;i++){
 const u=i/90,h=y+(640-y)*Math.abs(u)+Math.sin(i*.42)*6+Math.sin(i*.18)*12+rnd()*7
 points.push([x+i*step,h])
 }
 path(col,...points.flat(),x+w,712,x-w,712)
 for(let i=1;i<178;i+=3){let [a,b]=points[i], [d,e]=points[i+3]
 path(i<90?'#ffcd8b75':'#343b5129',a,b,d,e,a-w*(.02+rnd()*.19),b+40+rnd()*150)}
 if(snow){let cap=points.slice(62,117);path('#fff0d6',...cap.flat(),...cap.slice().reverse().flatMap(([a,b])=>[a-w*.036,b+rnd()*46+5]))}
 }
 function landmark(n,col){
 const x=W*.76,y=565,s=mobile?.58:1
 c.save();c.translate(x,y);c.scale(s,s)
 rect(col,-560,-5,1150,265)
 for(let i=0;i<62;i++){let a=rnd()*1100-550,h=24+rnd()*91;rect(col,a,-h,38,h+18);path(col,a,-h,a+19,-h-12,a+38,-h)}
 if(n===1){
 rect(col,108,-412,4,375);path(col,96,-45,110,-370,124,-45);oval(col,110,-293,28);rect(col,78,-294,64,4)
 for(let j=0;j<20;j++){let a=-420+j*28,b=-143-Math.sin(j/19*Math.PI)*73;rect('#7196a1',a,b,28,-b);rect('#345666',a,b,4,-b);stroke('#d5e7db',2,a,b+4,a+24,b+30)}
 rect(col,-426,-155,572,8);rect(col,-426,-91,572,9)
 }else if(n===2){
 for(let a of [-120,-22]){
 path(col,a,0,a,-214,a+9,-235,a+35,-433,a+60,-235,a+70,-214,a+70,0)
 for(let j=0;j<5;j++){let k=a+j*16;path(col,k,-191,k+4,-283,k+8,-191);rect('#f6b985',k+1,-188,4,52)}
 }
 path(col,-100,-115,40,-244,198,-136,198,0,-100,0)
 for(let j=0;j<7;j++)rect('#d29a75',39+j*21,-129,7,48)
 }else if(n===3){
 for(let j=0;j<13;j++){let a=-320+j*50,h=115+rnd()*242;rect(col,a,-h,48,h);rect(col,a+24,-h-36,2,36);for(let b=-h+10;b<0;b+=10)for(let k=4;k<44;k+=8)rect(rnd()<.42?'#ffc579':'#536380',a+k,b,4,4)}
 }
 c.restore()
 }
 function build(n){
 seed=314+n;painting=surface()
 const [a,b,d,sun,far,mid,near]=colors[n]
 const gradient=c.createLinearGradient(0,0,0,620)
 gradient.addColorStop(0,a);gradient.addColorStop(.59,b);gradient.addColorStop(1,d)
 rect(gradient,-205,0,W+410,900)
 const sx=W*(n===6?.69:.79),sy=mobile?416:285
 oval(sun,sx,sy,mobile?81:132)
 for(let j=0;j<43;j++){
 let x=rnd()*(W+360)-180,y=64+rnd()*390,w=35+rnd()*230
 path('#fff6de42',x,y,x+w*.27,y-4,x+w*.37,y-3,x+w*.54,y-10,x+w*.72,y-4,x+w,y)
 }
 for(let i=0;i<9;i++){
 let x=W*(mobile?.47:.59)+rnd()*W*(mobile?.31:.14),y=(mobile?318:114)+rnd()*(mobile?63:86),w=(6+rnd()*12)*(mobile?.61:1)
 path(n===3?'#ffe9cb':'#254350',x-w,y-5,x-w*.4,y-4,x,y,x+w*.35,y-6,x+w,y-8,x+w*.41,y-4,x,y+3)
 }
 const offset=mobile?124:0
 if([0,5,6].includes(n)){
 for(let [x,y,w] of [[.28,477,.27],[.48,418,.22],[.61,354,.24],[.73,398,.21],[.92,228,.26],[1.08,300,.24]])mountain(x*W,y+offset,w*W,far,true)
 }else if(n!==4)landmark(n,near)
 for(let j=0;j<3;j++){
 let col=[mid,near,n===4?'#0c3535':'#1c4245'][j],p=[-210,870]
 for(let x=-210;x<=W+213;x+=4){
 let y=555+j*66+Math.sin(x*.006+n+j*2)*48+Math.sin(x*.015+j)*13+rnd()*7+(mobile?57:0)
 if(n>0&&n<4)y+=36
 p.push(x,y);if(j||n===4)pine(x,y+5,(n===4?110:22)*(.32+rnd()),col)
 }
 path(col,...p,W+220,900)
 }
 rect(n===3?'#56546a':d,-205,702,W+410,210)
 for(let i=0;i<620;i++)rect(i%2?'#ffefd862':'#21435424',rnd()*(W+400)-200,702+rnd()*198,6+rnd()*115,1+rnd()*3)
 if(n===4){
 rect('#1a393c',-210,658,W+430,260)
 for(let x=-210;x<W+202;x+=14)pine(x,781,115+rnd()*247,'#123236')
 }
 front=surface()
 if(n===4)for(let x=-205;x<W+204;x+=65)pine(x,918,245+rnd()*231,'#0a272c')
 for(let j=0;j<2;j++){
 let col=j?'#071f28':'#12363b'
 for(let x=-206;x<W+202;x+=9){
 let edge=Math.max(0,1-Math.min(x,W-x)/(W*.22)),h=(60+edge*(mobile?175:235))*(.55+rnd()*.72)
 pine(x,917,h,col)
 }}
 let shade=c.createLinearGradient(0,730,0,885);shade.addColorStop(0,'#061b2300');shade.addColorStop(1,'#061b23ef');rect(shade,-210,730,W+420,180)
 }
 return {resize(w,h){W=w/h*900;mobile=w<h;scale=Math.min(2,devicePixelRatio*h/900);for(let canvas of [land,woods]){canvas.width=W*scale;canvas.height=900*scale}},build,paint(t){
 for(let [canvas,img,dx] of [[land,painting,44],[woods,front,295]]){
 let ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,(-200-t*dx)*scale,0)
 }
 }}
}
