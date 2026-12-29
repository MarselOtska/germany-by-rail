export function weather(canvas,reduced){
 const c=canvas.getContext('2d')
 let frame=0,last=-100,scene=0
 function paint(ms){
  if(!reduced.matches&&!document.hidden)frame=requestAnimationFrame(paint)
  if(ms-last<42&&ms)return
  last=ms
  const w=canvas.width,h=canvas.height,s=ms/1000
  c.clearRect(0,0,w,h)
  const mobile=w<h
  for(let i=0;i<8;i++){
   const x=((.58+i*.117+s*.006)%1.5-.25)*w,y=(.13+(i*43%30)*.01)*h
   c.fillStyle='#fffae518';c.beginPath();c.ellipse(x,y,h*.13,h*.004,0,0,7);c.fill()
  }
  for(let i=0;i<7;i++){
   const x=w*((mobile?.49:.59)+i*(mobile?.046:.022)+.045*Math.sin(s*.13))
   const y=h*((mobile?.412:.164)+(mobile?.017:.033)*Math.sin(i*1.72+s*.17))
   const a=h*(mobile?.008:.012)*(1+i%3*.17),lift=a*(.34+.42*Math.sin(s*3+i*1.7))
   c.strokeStyle=[3,4,6].includes(scene)?'#ffefcbc9':'#19353fda';c.lineWidth=Math.max(.95,a*.125)
   c.beginPath();c.moveTo(x-a,y-lift);c.quadraticCurveTo(x-a*.33,y-a*.48,x,y);c.quadraticCurveTo(x+a*.35,y-a*.5,x+a,y-lift);c.stroke()
  }
  if(scene===4){
   for(let i=0;i<126;i++){
    const r=1+i%5*.69,x=(i*369.41%w),y=(i*131.76+s*r*2.7)%h
    c.fillStyle='#e2f5ee32';c.strokeStyle='#11283460';c.lineWidth=.85
    c.beginPath();c.ellipse(x,y,r*.68,r*1.25,0,0,7);c.fill();c.stroke()
    c.fillStyle='#ffffff98';c.fillRect(x-r*.32,y-r*.6,1.15,1.25)
   }
  }
 }
 function resume(){cancelAnimationFrame(frame);paint(0)}
 document.addEventListener('visibilitychange',resume);reduced.addEventListener('change',resume)
 return {resize(){canvas.width=innerWidth;canvas.height=innerHeight;resume()},set(n){scene=n;if(reduced.matches)resume()}}
}
