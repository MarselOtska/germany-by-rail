import * as T from 'three'

// One texture for all nearby panes, so the skyline continues across mullions.
export function glazing(){
 const sheet=document.createElement('canvas')
 sheet.width=1536;sheet.height=128
 const ctx=sheet.getContext('2d')
 const map=new T.CanvasTexture(sheet)
 map.colorSpace=T.SRGBColorSpace
 const material=new T.MeshBasicMaterial({map})
 function pane(parent,x,width){
  const g=new T.PlaneGeometry(width,.46)
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setX(i,(x+36+(uv.getX(i)-.5)*width)/36)
  const obj=new T.Mesh(g,material);obj.position.set(x,1.49,.869);parent.add(obj)
 }
 function update(n,t,intro,land){
  const dusk=n===3||n===6
  const g=ctx.createLinearGradient(0,0,0,128)
  g.addColorStop(0,dusk?'#ffbf74':'#759097');g.addColorStop(1,dusk?'#a56542':'#263f4c')
  ctx.fillStyle=g;ctx.fillRect(0,0,1536,128)
  for(let i=0;i<39;i++){
   const x=i*40+14
   ctx.fillStyle='#192e39';ctx.fillRect(x-14,79,23,50)
   if(i%5===1||i%7===2)continue
   ctx.fillStyle=dusk?'#272c34':'#172e3b'
   ctx.beginPath();ctx.ellipse(x,54+(i%3)*6,6,14,0,0,7);ctx.fill()
   ctx.beginPath();ctx.ellipse(x-1,107,13,35,0,0,7);ctx.fill()
  }
  ctx.globalAlpha=dusk?.28:.59
  const shift=((t*590+intro*310)%1536+1536)%1536
  for(let i=-1;i<=0;i++)ctx.drawImage(land,0,land.height*.18,land.width,land.height*.52,shift+i*1536,0,1536,128)
  ctx.globalAlpha=1
  ctx.fillStyle=dusk?'#10213648':'#0a2e47a1';ctx.fillRect(0,0,1536,128)
  ctx.fillStyle=dusk?'#ffe1a6':'#b4d6e249';ctx.fillRect(0,9,1536,5)
  ctx.fillStyle='#ffffff18'
  for(let x=-280+shift%215;x<1600;x+=215){
   ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+38,0);ctx.lineTo(x+16,128);ctx.lineTo(x-22,128);ctx.fill()
  }
  map.needsUpdate=true
 }
 return {pane,update}
}
