// Polar coordinates convert the tunnel wall into repeating ribs and strip lights.
export function passage(canvas){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false})
 if(!gl)return ()=>{}
 const program=gl.createProgram()
 function attach(type,source){
  const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader)
 }
 attach(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')
 attach(gl.FRAGMENT_SHADER,`
 precision highp float;
 uniform vec2 size;
 uniform float travel;
 void main(){
  vec2 p=(gl_FragCoord.xy-size*.5)/size.y;
  float r=max(length(p),.002);
  float a=atan(p.y,p.x);
  float z=.39/r+travel*17.;
  float rib=pow(abs(cos(z*3.14159)),14.);
  float light=pow(abs(cos(a*3.)),130.)*smoothstep(.42,.52,fract(z*.25));
  float streak=pow(abs(cos(a*15.)),55.);
  vec3 wall=vec3(.024,.087,.11)+vec3(.04,.085,.095)*(rib+.34*streak);
  wall+=vec3(1.,.51,.19)*light*.82;
  wall*=smoothstep(.075,.35,r);
  wall+=vec3(1.,.72,.38)*exp(-r*22.);
  gl_FragColor=vec4(wall,1.);
 }`)
 gl.linkProgram(program);gl.useProgram(program)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const p=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0)
 const size=gl.getUniformLocation(program,'size'),travel=gl.getUniformLocation(program,'travel')
 return pos=>{
  if(canvas.width!==innerWidth||canvas.height!==innerHeight){canvas.width=innerWidth;canvas.height=innerHeight;gl.viewport(0,0,innerWidth,innerHeight)}
  gl.uniform2f(size,innerWidth,innerHeight);gl.uniform1f(travel,pos);gl.drawArrays(gl.TRIANGLES,0,3)
 }
}
