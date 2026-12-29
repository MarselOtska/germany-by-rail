// Unwrapped paint coordinates run from the rear of the cab to its tip,
// and from the roof centreline around the shoulder to the underbody.
export function livery(){
 const canvas=document.createElement('canvas')
 canvas.width=4096;canvas.height=1024
 const c=canvas.getContext('2d')
 c.scale(canvas.width/14.19,canvas.height/3)
 c.translate(12,0)
 const fill=(color,d)=>{c.fillStyle=color;c.fill(new Path2D(d))}
 const line=(color,w,d)=>{c.strokeStyle=color;c.lineWidth=w;c.stroke(new Path2D(d))}
 const gradient=(a,b,colors)=>{
  const g=c.createLinearGradient(0,a,0,b)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
 }
 fill(gradient(0,3,['#e7e9e9','#fffefa','#fffef9','#d5dddf','#85939a']),'M-12 0H2.2V3H-12Z')
 fill('#47555c','M-12 2.24H-1.6 Q.7 2.27 2.2 2.52V3H-12Z')
 line('#a1acac',.012,'M-12 2.20H-1.5 Q.8 2.25 2.2 2.48')
 // Stripe follows the changing circumference of the hood.
 fill('#eb0923','M-12 1.76H-2 Q-.5 1.75 .25 1.69 C1.2 1.62 1.87 1.55 2.2 1.49V1.57 Q1.6 1.75 .25 1.85 Q-.7 1.93 -2 1.93 H-12Z')
 fill('#11212f','M-1.92 1.19L-1.87 .91Q-1.78 .77 -1.55 .75L-1.10 .72L-.98 0H.34Q.35 .45 .17 .75Q.09 .88 -.09 .96L-.64 1.12Q-1.2 1.22 -1.8 1.24Q-1.94 1.25 -1.92 1.19')
 const glass=gradient(0,1.22,['#192f41','#416475','#244357','#102633'])
 fill(glass,'M-.91 0H.29Q.27 .49 .12 .71Q.04 .84 -.11 .89L-.55 .99L-.88 .74Z')
 fill(glass,'M-1.85 1.17L-1.81 .94Q-1.76 .84 -1.53 .82L-1.08 .80L-.77 1.05Q-1.31 1.17 -1.85 1.17')
 fill('#cadde04a','M-.83 .20L.21 .45L.18 .55L-.84 .34Z')
 line('#101e2b',.018,'M.06 .09L-.29 .56L-.63 .64M-.28 .36L-.30 .7')
 // Roof marker, recessed swept lamp housing and paired warm LED elements.
 fill('#172735','M-1.49 0H-1.18L-1.22 .095H-1.47Z')
 fill('#fffbd4','M-1.44 0H-1.26V.056H-1.44Z')
 fill('#25343b','M.83 1.06Q1.22 .92 1.69 .93Q1.88 .93 1.82 1.13Q1.78 1.25 1.60 1.26L1.16 1.19Z')
 fill('#647b85','M1.10 1.05Q1.48 .96 1.72 1.00L1.61 1.07Z')
 const lenses='M1.24 1.09Q1.32 1.045 1.52 1.04L1.50 1.18Q1.37 1.17 1.32 1.145ZM1.58 1.04L1.74 1.012Q1.81 1.09 1.71 1.175L1.57 1.19Z'
 line('#0a1823',.035,lenses)
 line('#9baeb3',.013,lenses)
 fill(gradient(1.02,1.18,['#263841','#83959d','#4b5a65','#19252a']),lenses)
 line('#b6c4ca',.007,'M1.16 1.16Q1.67 1.32 1.77 1.20')
 line('#fcfaf2',.005,'M1.02 1.026Q1.35 .942 1.67 .95')
 const leds=document.createElement('canvas')
 leds.width=2048;leds.height=512
 const glow=leds.getContext('2d')
 glow.scale(2048/14.19,512/3);glow.translate(12,0)
 glow.shadowColor='#ffe7ac';glow.shadowBlur=2;glow.fillStyle='#ffecd1'
 for(const [x,y] of [[1.36,1.11],[1.45,1.105],[1.61,1.11],[1.69,1.10]]){
   glow.beginPath();glow.ellipse(x,y,.022,.030,0,0,Math.PI*2);glow.fill()
   c.fillStyle='#19282f';c.beginPath();c.ellipse(x,y,.036,.055,0,0,Math.PI*2);c.fill()
   c.strokeStyle='#c2d4d7';c.lineWidth=.004;c.stroke()
   c.fillStyle='#fff5cd';c.beginPath();c.ellipse(x,y,.022,.031,0,0,Math.PI*2);c.fill()
 }
 line('#849197',.012,'M1.07 1.45Q1.91 1.36 2.19 1.25M1.07 1.45L1.14 1.57M1.15 1.79Q1.17 2.05 1.42 2.22L1.89 2.31')
 line('#afbabd',.014,'M-2.27 .78V1.72M-2.27 1.96V2.18M-2.27 .78L-1.99 .62H-1.16')
 return {canvas,leds}
}
