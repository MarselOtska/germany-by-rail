"""Regenerate the streamlined cab with blender -b --python src/train.py."""
import bpy, json, math, os
rings = [(-12,1,1),(-1.9,1,1),(-1.45,.99,.99),(-1,.965,.94),(-.55,.93,.84),(0,.88,.71),(.6,.81,.62),(1.05,.72,.56),(1.45,.58,.50),(1.68,.37,.45),(1.78,.08,.40)]
points=[]
faces=[]
for i,(x,w,h) in enumerate(rings):
    for j in range(32):
        a=j*math.tau/32
        def curve(v): return math.copysign(abs(v)**.49,v)
        points.append((x,.22+(1+curve(math.sin(a)))*1.03*h+(1-h)*.41,.84*w*curve(math.cos(a))))
        if i:
            k=(j+1)%32
            faces.append(((i-1)*32+j,(i-1)*32+k,i*32+k,i*32+j))
faces.extend([tuple(reversed(range(32))),tuple(range(len(points)-32,len(points)))])
mesh=bpy.data.meshes.new("ICE cab")
mesh.from_pydata(points,[],faces)
mesh.update()
mesh.calc_loop_triangles()
with open(os.path.join(os.path.dirname(__file__),'cab.json'),'w') as f:
    json.dump(dict(vertices=[round(x,5) for v in mesh.vertices for x in v.co],indices=[x for t in mesh.loop_triangles for x in t.vertices]),f)
