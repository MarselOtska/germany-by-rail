"""Regenerate the streamlined cab with blender -b --python src/train.py."""
import bpy, json, math, os

# Each section describes the roof, belly, half-width and corner curvature.
# The final sections roll under the coupler instead of ending in a flat cap.
profile = [
    (-12, 2.28, .22, .84, .43), (-2.25, 2.28, .22, .84, .43),
    (-1.88, 2.27, .22, .837, .45), (-1.48, 2.22, .22, .828, .48),
    (-1.08, 2.12, .23, .813, .53), (-.68, 1.97, .24, .797, .57),
    (-.18, 1.76, .25, .773, .61), (.28, 1.60, .27, .738, .64),
    (.78, 1.47, .29, .687, .68), (1.24, 1.36, .32, .613, .74),
    (1.60, 1.26, .36, .52, .79), (1.88, 1.15, .41, .40, .85),
    (2.05, 1.03, .48, .279, .91), (2.14, .92, .57, .17, .96),
    (2.18, .83, .65, .081, 1), (2.19, .748, .738, .005, 1)
]
points, faces, uv = [], [], []
count = 80
for i, (x, roof, base, width, exponent) in enumerate(profile):
    # Sample each half by arc length so painted details survive the shoulder.
    samples, lengths = [], [0.]
    for k in range(513):
        a = k * math.pi / 512
        y = math.copysign(abs(math.cos(a)) ** exponent, math.cos(a))
        pt = ((roof+base+(roof-base)*y)/2, width*math.sin(a)**exponent)
        if samples:
            lengths.append(lengths[-1]+math.dist(samples[-1], pt))
        samples.append(pt)
    for j in range(count):
        v = min(j,count-j)*2/count
        target = v*lengths[-1]
        k = next(k for k in range(1,len(lengths)) if lengths[k]>=target)
        f = (target-lengths[k-1])/(lengths[k]-lengths[k-1])
        y,z = [a+(b-a)*f for a,b in zip(samples[k-1],samples[k])]
        points.append((x,y,z if j<=count//2 else -z))
        uv.extend([(x+12)/14.19,1-v])
        if i:
            a = (i-1)*count+j
            b = (i-1)*count+(j+1)%count
            faces.append((a,b,b+count,a+count))
faces.extend([tuple(reversed(range(count))),tuple(range(len(points)-count,len(points)))])
mesh=bpy.data.meshes.new("ICE cab")
mesh.from_pydata(points,[],faces)
mesh.update()
mesh.calc_loop_triangles()
with open(os.path.join(os.path.dirname(__file__),'cab.json'),'w') as f:
    json.dump(dict(ringSize=count,vertices=[round(x,5) for v in mesh.vertices for x in v.co],
                   indices=[x for t in mesh.loop_triangles for x in t.vertices],
                   uv=[round(v,6) for v in uv]),f,separators=(',',':'))
