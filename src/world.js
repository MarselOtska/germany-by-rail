import {livery} from './livery.js'
import * as T from 'three'
import cab from './cab.json'
export function railway(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,220)
 const track=new T.Group(),train=new T.Group()
 scene.add(track);track.add(train)
 const sky=new T.HemisphereLight(0xfffaf0,0x879ca6,1.95),sun=new T.DirectionalLight(0xffecd4,2.1)
 sun.position.set(6,12,8);scene.add(sky,sun)
 scene.fog=new T.FogExp2(0xf6d8ad,.009)
 const cube=new T.BoxGeometry(),mats={}
 function mat(color){return mats[color]??=new T.MeshStandardMaterial({color,roughness:.48,metalness:.06,side:T.DoubleSide})}
 function put(parent,g,m,x=0,y=0,z=0){let obj=new T.Mesh(g,m);obj.position.set(x,y,z);parent.add(obj);return obj}
 function box(parent,color,x,y,z,w,h,d){let o=put(parent,cube,mat(color),x,y,z);o.scale.set(w,h,d);return o}
 function geometry(vertices,indices){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();return g}
 const white=0xf5f4e9,ink=0x102733,red=0xe7081c
 const shell=geometry(cab.vertices,cab.indices)
 shell.setAttribute('uv',new T.Float32BufferAttribute(cab.uv,2))
 const paint=new T.CanvasTexture(livery())
 paint.colorSpace=T.SRGBColorSpace
 paint.anisotropy=4
 put(train,shell,new T.MeshStandardMaterial({map:paint,roughness:.36,metalness:.04}))
 function decal(text,x,y,w,h,bg,fg){
 const c=document.createElement('canvas');c.width=320;c.height=144;let a=c.getContext('2d');a.fillStyle=bg;a.fillRect(0,0,320,144);a.fillStyle=fg;a.font=text==='ICE'?'italic 900 135px Arial':'900 135px Arial';a.textAlign='center';a.fillText(text,156,121,290)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 put(train,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}),x,y,.856)
 }
 decal('ICE',-3.21,1.43,1.51,.60,'transparent','#55626a');decal('DB',-1.82,1.28,.43,.28,'#ed1324','white')
 // Continue the cab shoulder and sill through every carriage.
 const coachVertices=[],coachIndices=[]
 const ring=cab.ringSize
 for(let i=0;i<ring;i++){
  const y=cab.vertices[i*3+1],z=cab.vertices[i*3+2],a=i*2,b=(i+1)%ring*2
  coachVertices.push(-6,y,z,6,y,z)
  coachIndices.push(a,b,b+1,a,b+1,a+1)
 }
 const coach=geometry(coachVertices,coachIndices)
 const buttonGeo=new T.CylinderGeometry(.047,.047,.015,12)
 const wheelGeo=new T.CylinderGeometry(.275,.275,1.63,24)
 const hubGeo=new T.CylinderGeometry(.159,.159,.035,20)
 const capGeo=new T.CylinderGeometry(.088,.088,.03,16)
 for(let j=0;j<7;j++){
 let x=-6-12.18*j
 if(j){
   put(train,coach,mat(white),x)
   box(train,red,x,.866,.841,12,.188,.014)
   box(train,ink,x+6.09,1.19,0,.28,1.92,1.5)
   if(j<3)for(let k=0;k<3;k++)box(train,0x40505a,x+6.025+k*.065,1.22,.765,.029,1.86,.04)
 }
 box(train,0x26373e,x,.28,0,11.8,.32,1.39)
 box(train,0x475358,x,.27,.754,6.38,.29,.12)
 if(j<3)for(let k=0;k<8;k++)box(train,0x1b2c35,x+1.9+k*.094,.27,.819,.043,.15,.01)
 let width=j?9.8:6.3,center=x+(j?0:-1.77)
 box(train,ink,center,1.48,.844,width,.57,.025)
 const panes=Math.round(width),pitch=width/panes
 for(let i=0;i<panes;i++){
   const u=center-width/2+pitch*(i+.5)
   box(train,i%3===0?0x2d4959:0x264558,u,1.49,.862,pitch-.10,.46,.014)
   if(j<3)box(train,0x527080,u,1.66,.872,pitch-.11,.048,.009)
 }
 for(let end of [-1,1]){
 if(j||end<0){let u=x+end*5.45;box(train,0xc0c9c7,u,1.25,.84,.78,1.68,.024);box(train,white,u,1.25,.86,.72,1.61,.02);box(train,ink,u,1.47,.878,.47,.61,.025);box(train,red,u,.866,.88,.77,.188,.02)
   if(j<3){
    put(train,buttonGeo,mat(0x39825c),u+.27,1.075,.89).rotation.x=Math.PI/2
    box(train,0x243b42,u,.409,.85,.77,.055,.09)
    decal(j>1?'2':'1',u-end*.62,1.95,.47,.27,'transparent','#263d49')
   }
  }
 const bogie=x+end*4.3
 box(train,0x132329,bogie,.26,.735,1.86,.24,.14)
 for(let side of [-.47,.47]){
   const axle=bogie+side
   const wheel=put(train,wheelGeo,mat(0x15232b),axle,.17,0)
   wheel.rotation.x=Math.PI/2
   if(j<3){
    put(train,hubGeo,mat(0x58676b),axle,.17,.827).rotation.x=Math.PI/2
    put(train,capGeo,mat(0x1c3039),axle,.17,.85).rotation.x=Math.PI/2
   }
 }
 if(j<3)box(train,0x344953,bogie,.19,.833,.65,.085,.043)
 }
 }
 // Steel ribs and glazed roof at the Berlin stop.
 const hall=new T.Group();scene.add(hall)
 const glass=new T.MeshStandardMaterial({color:0x9bd5dc,opacity:.16,transparent:true,side:T.DoubleSide,depthWrite:false})
 for(let z=-26;z<20;z+=6){
   for(let side of [-1,1]){
    const rib=box(hall,0x405a62,side*10,12,z,21,.14,.18)
    rib.rotation.z=-side*.23
    const pane=put(hall,cube,glass,side*10,12,z+3);pane.scale.set(21,.07,6);pane.rotation.z=rib.rotation.z
    if(side>0)box(hall,0x405a62,side*20,-1,z,.29,22,.32)
   }
 }
 for(let x=-20;x<=20;x+=2)box(hall,0x597781,x,14.3-Math.abs(x)*.23,-3,.075,.09,48)
 const shadow=put(track,new T.PlaneGeometry(88,2.1),new T.MeshBasicMaterial({color:0x06161f,transparent:true,opacity:.44}))
 shadow.rotation.x=-Math.PI/2
 const stone=0x40545a
 box(track,0x1b343b,0,-.43,0,176,.38,3)
 for(let z of [-.64,.64])box(track,0x283941,0,-.18,z,176,.15,.13)
 box(track,0xb38e6a,0,-.66,0,176,.1,3.04)
 const shape=new T.Shape()
 shape.moveTo(-4,-.7);shape.lineTo(4,-.7);shape.lineTo(4,-15);shape.lineTo(3.35,-15);shape.lineTo(3.35,-5)
 shape.bezierCurveTo(3.35,-.65,-3.35,-.65,-3.35,-5);shape.lineTo(-3.35,-15);shape.lineTo(-4,-15)
 const arch=new T.ExtrudeGeometry(shape,{depth:2.7,bevelEnabled:false})
 for(let i=-11;i<11;i++){put(track,arch,mat(stone),8*i,0,-1.35);box(track,0x293f47,8*i+4,-5,0,1.58,.3,2.89)}
 function resize(w,h){renderer.setPixelRatio(Math.min(1.7,devicePixelRatio));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
 return {resize,paint(n,t){
 const portrait=camera.aspect<1,phase=(t+.5),zoom=Math.sin(phase*Math.PI)*.9
 hall.visible=n===1;hall.position.y=portrait?.9:2.55
 track.visible=n!==4
 track.rotation.y=[-.43,-.14,-.27,-.63,0,-.52,-.72][n]-.11*Math.sin(t*3.14)
 track.position.y=portrait?-2.3:[-.75,-1.7,-1.9,-1.5,0,-1.1,-2][n]
 const distance=portrait?41:[32,30,37,29,33,40,47][n]
 camera.position.set(0,(portrait?6.8:[6.8,4,5,4,6,8,7][n])+1.2*Math.sin(t*4),distance-zoom*3)
 camera.lookAt(0,portrait?1.4:2.9,0)
 train.position.x=(portrait?2.45:Math.min(11,camera.aspect*5.4))+t*(portrait?9:16)+(n===6?Math.min(0,t)*18:0)
 shadow.position.set(train.position.x-43,-.228,-.21+t*.3)
 const light=[1,1,.96,.69,.76,1,.72][n]
 sky.intensity=1.95*light;sun.intensity=2.1*light
 sun.color.set(n===3?0xffba94:n===4?0xc1dbff:0xffead1)
 renderer.render(scene,camera)
 }}
}
