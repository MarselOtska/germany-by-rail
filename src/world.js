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
 put(train,geometry(cab.vertices,cab.indices),mat(white))
 function panel(rows,color){
 const v=[],idx=[]
 rows.forEach(([x,low,high,z,z2=z],i)=>{v.push(x,low,z,x,high,z2);let j=i*2;if(i)idx.push(j-2,j,j+1,j-2,j+1,j-1)})
 put(train,geometry(v,idx),mat(color))
 }
 panel([[-12,.78,.96,.848],[-1.9,.78,.96,.848],[-1,.78,.96,.82],[0,.78,.96,.749],[.6,.78,.96,.69],[1.05,.78,.94,.612],[1.45,.78,.89,.494],[1.68,.78,.85,.32],[1.79,.78,.81,.07]],red)
 panel([[-1.52,1.66,2.12,.84,.766],[-1,1.63,2.04,.824,.75],[-.55,1.59,1.91,.775,.697],[0,1.52,1.75,.71,.593],[.48,1.49,1.58,.57,.44]],ink)
 for(let sign of [1,-1])panel([[-1.3,2.24,2.08,0,.76*sign],[-1,2.19,2.04,0,.75*sign],[-.55,2.03,1.91,0,.697*sign],[0,1.82,1.75,0,.593*sign],[.48,1.66,1.58,0,.44*sign]],ink)
 function decal(text,x,y,w,h,bg,fg){
 const c=document.createElement('canvas');c.width=320;c.height=144;let a=c.getContext('2d');a.fillStyle=bg;a.fillRect(0,0,320,144);a.fillStyle=fg;a.font='italic 900 135px Arial';a.textAlign='center';a.fillText(text,156,121,290)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 put(train,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}),x,y,.856)
 }
 decal('ICE',-3,1.43,1.56,.63,'transparent','#55626a');decal('DB',-1.91,1.28,.45,.28,'#ed1324','white')
 for(let j=0;j<7;j++){
 let x=-6-12.18*j
 if(j){box(train,white,x,1.25,0,12,2.04,1.67);box(train,red,x,.87,0,12,.18,1.7);box(train,ink,x+6.09,1.19,0,.18,1.88,1.48)}
 box(train,0x26373e,x,.28,0,11.8,.4,1.48);box(train,0x475358,x,.27,.831,11.7,.32,.07)
 let width=j?9.8:6.3,center=x+(j?0:-1.77)
 box(train,ink,center,1.48,.844,width,.57,.025)
 for(let i=0;i<Math.floor(width);i++)box(train,0x264558,center-width/2+.56+i,1.49,.862,.88,.46,.014)
 for(let end of [-1,1]){
 if(j||end<0){let u=x+end*5.45;box(train,0xc0c9c7,u,1.25,.84,.78,1.68,.024);box(train,white,u,1.25,.86,.72,1.61,.02);box(train,ink,u,1.47,.878,.47,.61,.025);box(train,red,u,.87,.88,.77,.18,.02)}
 for(let side of [-.47,.47]){let wheel=put(train,new T.CylinderGeometry(.28,.28,1.64,16),mat(0x132229),x+end*4.3+side,.19,0);wheel.rotation.x=Math.PI/2}
 }
 }
 for(let z of [-.34,.34]){let lamp=put(train,new T.SphereGeometry(.115,10,8),new T.MeshBasicMaterial({color:0xfff8d4}),1.56,1.01,z);lamp.scale.set(1.45,.55,1)}
 // Steel ribs and glazed roof at the Berlin stop.
 const hall=new T.Group();scene.add(hall)
 const glass=new T.MeshStandardMaterial({color:0x9bd5dc,opacity:.16,transparent:true,side:T.DoubleSide,depthWrite:false})
 for(let z=-26;z<20;z+=6){
   for(let side of [-1,1]){
    const rib=box(hall,0x405a62,side*10,12,z,21,.14,.18)
    rib.rotation.z=-side*.23
    const pane=put(hall,cube,glass,side*10,12,z+3);pane.scale.set(21,.07,6);pane.rotation.z=rib.rotation.z
    if(side>0)box(hall,0x405a62,side*20,3,z,.29,14,.32)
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
