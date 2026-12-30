import bpy,bmesh,math,struct,base64,sys
import numpy as np
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
L,W=4.3,1.68; H2=W/2; R=.315; XR,XF=.93,3.42; Y0=.2; YB=.86; RB,CB=.78,3.22; RT0,RT1=1.32,2.42; HT=1.4
MAT={}
def mat(n,c,ro=.5,me=0,em=None):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=ro; b.inputs['Metallic'].default_value=me
    if em: b.inputs['Emission Color'].default_value=(*em,1); b.inputs['Emission Strength'].default_value=1
    MAT[n]=m
mat('boya',(.5,.04,.03),.3,.25); mat('cam',(.01,.015,.02),.05); mat('siyah',(.012,.012,.013),.7); mat('krom',(.8,.82,.84),.12,1); mat('stop',(.45,.005,.005),.15,0,(1,.05,.02)); mat('sinyal',(.8,.25,0),.2,0,(1,.35,0)); mat('far',(.95,.95,.9),.08,0,(1,.95,.8)); mat('plaka',(.9,.9,.85),.5); mat('geri',(.85,.85,.85),.15); mat('dos',(.12,.09,.06),.9)
def sm(a,b,x): t=max(0,min(1,(x-a)/(b-a))); return t*t*(3-2*t)
def end(d,r): return 1 if d>=r else math.sqrt(max(0,1-(1-d/r)**2))
def top(z):
    y=YB-.0+(-.025)*(1-sm(RB*.3,RB,z)) if z<RB else YB if z<CB else YB-.115*((z-CB)/(L-CB))**1.2
    return y-.05*(1-end(z,.09))-.06*(1-end(L-z,.14))
def hw(z): return H2*(1-.045*(1-end(z,.32))-.06*(1-end(L-z,.5)))
def wd(z,y):
    sh=top(z)-.06; k=(y-Y0)/(sh-Y0); h=hw(z)
    crease=.010*math.exp(-((k-.8)/.045)**2)
    return h*(.955+.045*math.sin(math.pi*min(1,max(0,k*.92+.14)))-.022*sm(.86,1,k))+crease-.012*sm(.36,.40,k)*(1-sm(.42,.46,k))
def obj(n,vs,fs,m,smooth=True):
    me=bpy.data.meshes.new(n); me.from_pydata(vs,[],fs); me.materials.append(MAT[m]); me.update(); o=bpy.data.objects.new(n,me); bpy.context.collection.objects.link(o)
    if n!='govde':
        d=sum(p.area*p.normal.dot(p.center-Vector((0,min(3.0,max(1.2,p.center.y)),.6))) for p in me.polygons)
        if d<0: me.flip_normals()
    for p in me.polygons: p.use_smooth=smooth
    return o
def active(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
# --- govde
Z=sorted(set([0,.012,.03,.06,.1]+[L-a for a in (0,.012,.03,.06,.1,.15)]+[i/70*L for i in range(1,70)]))
vs=[];fs=[];n=0
for z in Z:
    t=top(z); lo=Y0+.05*(1-end(z,.12))+.05*(1-end(L-z,.12)); sh=t-.06; r=[]
    for i in range(21): y=lo+(sh-lo)*i/20; r.append((wd(z,y),y))
    x1=wd(z,sh)
    for i in range(1,6): a=i/5*math.pi/2; r.append((x1-.075*(1-math.cos(a)),sh+.052*math.sin(a)))
    xe,ye=r[-1]
    for i in range(1,7): u=i/6; r.append((xe*(1-u),ye+.012*math.sin(u*1.57)))
    a=r+[(-x,y) for x,y in r[:-1][::-1]]; n=len(a); vs+=[(x,z,y) for x,y in a]
for j in range(len(Z)-1):
    for i in range(n):
        k=(i+1)%n; a=j*n; b=a+n; fs.append((a+i,a+k,b+k,b+i))
fs.append(tuple(range(n))[::-1]); fs.append(tuple((len(Z)-1)*n+i for i in range(n)))
body=obj('govde',vs,fs,'boya')
active(body); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
def cyl(z,r,x0,x1,m='siyah',seg=48,y=R,name='c'):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=abs(x1-x0),vertices=seg,location=((x0+x1)/2,z,y),rotation=(0,math.pi/2,0)); o=bpy.context.object; o.data.materials.append(MAT[m]); o.name=name; return o
for z in (XR,XF):
    for s in (-1,1):
        c=cyl(z,R+.05,s*.56,s*1.1); md=body.modifiers.new('b','BOOLEAN'); md.object=c; md.operation='DIFFERENCE'; md.solver='EXACT'; active(body); bpy.ops.object.modifier_apply(modifier='b'); bpy.data.objects.remove(c)
# ic yuzler siyah
for p in body.data.polygons:
    pass
body.data.materials.append(MAT['siyah'])
for p in body.data.polygons:
    c=p.center
    for z in (XR,XF):
        d=math.hypot(c.y-z,c.z-R)
        if d<R+.052 and abs(c.x)<wd(c.y,max(c.z,Y0))-.004: p.material_index=1
# --- kabin
def roof(z):
    if z<RT0: u=(z-RB)/(RT0-RB); return YB-.01+(HT-YB)*(math.sin(max(0,min(1,u))*math.pi/2)**.93)*.995
    if z<RT1: return HT+.012*math.sin((z-RT0)/(RT1-RT0)*math.pi)
    u=(CB-z)/(CB-RT1); return YB-.01+(HT-YB)*(math.sin(max(0,min(1,u))*math.pi/2)**.95)
def hb(z): return .765-.03*(1-end(z-RB+.05,.6))-.035*(1-end(CB-z+.05,.7))
def side(z,y): return hb(z)-(y-YB)*.33-.05*max(0,y-YB)**2
def warp(x,z):  # cam kavisi
    k=(x/.7)**2; return .1*k*(1-sm(RB,RT0+.1,z))-.13*k*sm(RT1-.1,CB,z)
ZZ=[RB+(CB-RB)*(.5-.5*math.cos(i/64*math.pi)) for i in range(65)]
vs=[];fs=[]
for z in ZZ:
    t=roof(z); h=max(.0,t-YB+.01); rr=min(.07,h*.6); r=[]
    for i in range(13): y=YB-.01+(h-rr)*i/12; r.append((side(z,y),y))
    x1,y1=r[-1]
    for i in range(1,7): a=i/6*math.pi/2; r.append((x1-.1*(1-math.cos(a)),y1+rr*math.sin(a)))
    xe,ye=r[-1]
    for i in range(1,9): u=i/8; r.append((xe*(1-u),ye+.022*math.sin(u*1.57)*min(1,h/.3)))
    a=r+[(-x,y) for x,y in r[:-1][::-1]]; n=len(a); vs+=[(x,z+warp(x,z),y) for x,y in a]
for j in range(len(ZZ)-1):
    for i in range(n-1): a=j*n; b=a+n; fs.append((a+i,b+i,b+i+1,a+i+1))
cab=obj('kabin',vs,fs,'boya')
# --- yuzeye oturan yamalar
def rnd_poly(P,r,k=6):
    o=[];N=len(P)
    for i in range(N):
        a,b,c=[np.array(P[(i+d)%N],float) for d in(-1,0,1)]; la,lc=np.linalg.norm(a-b),np.linalg.norm(c-b); q=min(r,la*.45,lc*.45); p0=b+(a-b)/la*q; p1=b+(c-b)/lc*q
        for t in np.linspace(0,1,k): o.append((1-t)**2*p0+2*t*(1-t)*b+t*t*p1)
    D=[]
    for i in range(len(o)):
        a,b=o[i],o[(i+1)%len(o)]; m=max(1,int(np.linalg.norm(b-a)/.07)); D+=[a+(b-a)*j/m for j in range(m)]
    return D
def patch(P,f,m,r=.04,rings=6,name='y'):
    D=rnd_poly(P,r); c=np.mean(D,0); vs=[];fs=[];N=len(D)
    for k in range(rings): vs+=[f(*(c+(p-c)*(1-k/rings))) for p in D]
    vs.append(f(*c))
    for k in range(rings-1):
        for i in range(N): a=k*N;b=a+N;j=(i+1)%N; fs.append((a+i,a+j,b+j,b+i))
    a=(rings-1)*N; fs+=[(a+i,a+(i+1)%N,len(vs)-1) for i in range(N)]
    return obj(name,vs,fs,m)
def grow(P,g):
    c=np.mean(P,0); o=[];N=len(P)
    for i in range(N):
        a,b,d=[np.array(P[(i+k)%N],float) for k in(-1,0,1)]; e1=(b-a)/np.linalg.norm(b-a); e2=(d-b)/np.linalg.norm(d-b); n1=np.array([e1[1],-e1[0]]); n2=np.array([e2[1],-e2[0]]); 
        if np.dot(n1,b-c)<0: n1=-n1
        if np.dot(n2,b-c)<0: n2=-n2
        m=n1+n2; o.append(b+m/np.dot(m,m)*2*g)
    return o
def sidef(s,off): return lambda z,y:(s*(side(z,y)+off),z+warp(side(z,y),z),y+off*.3)
WN=[[(1.02,.905),(1.36,1.31),(1.5,1.325),(1.5,.905)],[(1.545,.905),(1.545,1.327),(2.08,1.327),(2.08,.905)],[(2.125,.905),(2.125,1.327),(2.45,1.312),(2.98,.93),(2.98,.905)]]
for s in(-1,1):
    for P in WN: patch(grow(P,.02),sidef(s,.003),'krom',.05); patch(grow(P,.012),sidef(s,.005),'siyah',.05); patch(P,sidef(s,.008),'cam',.045)
def slope(z0,z1,sg,off):
    def f(x,u):
        z=z0+(z1-z0)*u; e=.004; ny=(roof(z+e)-roof(z-e))/(2*e); l=math.hypot(1,ny); y=roof(z)+.022*math.sin((1-min(1,abs(x)/.62))*1.57)
        return (x,z+warp(x,z)-off*ny/l,y+off/l)
    return f
def sl(z0,z1,wb,wt,sg):
    P=[(-wb,.1),(wb,.1),(wt,.93),(-wt,.93)]; f=lambda o:slope(z0,z1,sg,o)
    def sc(P,g): return [(x*(1+g),.515+(u-.515)*(1+g*1.3)) for x,u in P]
    patch(sc(P,.05),f(.004),'krom',.06,8); patch(sc(P,.035),f(.0065),'siyah',.06,8); patch(P,f(.01),'cam',.06,8)
sl(RB,RT0,.61,.5,1); sl(CB,RT1,.625,.505,-1)
# --- panel cizgileri
def line(pts,w=.0055,off=.0025,m='siyah'):
    for s in(-1,1):
        vs=[];fs=[];N=len(pts)
        for i,(z,y) in enumerate(pts):
            a=pts[max(0,i-1)];b=pts[min(N-1,i+1)];dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy)
            for q in(-1,1): Z1=z-dy/l*w*q;Y1=y+dx/l*w*q; vs.append((s*(wd(Z1,Y1)+off),Z1,Y1))
        for i in range(N-1): fs.append((2*i,2*i+1,2*i+3,2*i+2))
        obj('cizgi',vs,fs,m)
seg=lambda a,b,n=14:[(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n) for i in range(n+1)]
line(seg((2.1,.30),(2.1,.8))); line(seg((3.0,.32),(3.02,.8))); line(seg((1.32,.62),(1.36,.8))+[]); line(seg((1.28,.33),(1.32,.62))); line(seg((1.3,.32),(3.0,.32),30))
line(seg((1.35,.505),(3.0,.505),30),.014,.008,'siyah'); line(seg((1.35,.522),(3.0,.522),30),.0035,.0115,'krom'); line(seg((.1,.505),(.54,.505)),.014,.008); line(seg((3.82,.5),(4.18,.5)),.014,.008)
def box(c,d,m,bev=.008,rot=None,name='kutu'):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c); o=bpy.context.object; o.scale=d; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(MAT[m]); o.name=name
    if rot: o.rotation_euler=rot
    if bev: b=o.modifiers.new('v','BEVEL'); b.width=min(bev,min(d)*.45); b.segments=3; bpy.ops.object.modifier_apply(modifier='v')
    for p in o.data.polygons: p.use_smooth=True
    return o
for s in(-1,1):
    for z in(1.5,2.28): box((s*(wd(z,.735)+.012),z,.735),(.026,.15,.03),'krom',.01); box((s*(wd(z,.735)+.002),z,.735),(.01,.17,.05),'siyah',.004)
    box((s*(side(2.86,.95)+.09),2.84,.965),(.17,.085,.115),'boya',.035); box((s*(side(2.86,.95)+.09),2.795,.965),(.14,.012,.09),'krom',.004); box((s*(side(2.86,.93)+.02),2.86,.93),(.08,.05,.03),'siyah',.01)
    box((s*(wd(3.87,.63)+.002),3.88,.62),(.016,.1,.042),'sinyal',.008)
    # arka lamba
    x0=.555; box((s*x0,-.004,.665),(.42,.05,.175),'krom',.014); 
    for dx,w,m in((.13,.13,'sinyal'),(-.0,.12,'stop'),(-.125,.11,'geri')): box((s*(x0+dx),-.022,.665),(w,.04,.15),m,.01)
    for k in range(5): box((s*x0,-.044,.61+k*.027),(.385,.004,.004),'siyah',0)
    # on far
    box((s*.545,L-.012,.63),(.4,.05,.175),'krom',.014); box((s*.52,L+.008,.63),(.33,.04,.15),'far',.018); box((s*.735,L-.02,.63),(.075,.055,.15),'sinyal',.012)
    for z,sg in((-.075,1),(L+.075,-1)): 
        box((s*.8,z+sg*.17,.4),(.075,.34,.11),'siyah',.025)
        for x in(.38,): box((s*x,z-sg*.05,.4),(.05,.05,.17),'siyah',.015)
for z,sg in((-.075,-1),(L+.075,1)): box((0,z,.4),(1.66,.12,.12),'siyah',.03); box((0,z+sg*.058,.435),(1.62,.014,.022),'krom',.005)
box((0,-.002,.665),(.66,.03,.17),'siyah',.01); box((0,-.02,.62),(.52,.02,.115),'plaka',.004); box((0,-.03,.712),(.36,.03,.022),'krom',.006); box((0,-.01,.795),(.13,.02,.02),'krom',.006)
box((0,L-.012,.63),(.68,.03,.165),'siyah',.012); 
for k in range(6): box((0,L+.006,.567+k*.0255),(.665,.014,.007),'krom',.002)
box((0,L+.02,.63),(.09,.012,.09),'krom',.01); box((0,L+.14,.4),(.5,.012,.11),'plaka',.003); box((0,L-.06,.29),(1.4,.12,.12),'siyah',.03); box((0,.06,.29),(1.4,.12,.12),'siyah',.03)
box((0,L/2,.2),(1.4,3.9,.1),'siyah',.03)
# bagaj ve kaput cizgisi, silecek, egzoz, anten
def deck(pts,w=.005):
    vs=[];fs=[];N=len(pts)
    for i,(x,z) in enumerate(pts):
        a=pts[max(0,i-1)];b=pts[min(N-1,i+1)];dx,dz=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dz)
        for q in(-1,1): X=x-dz/l*w*q;Z1=z+dx/l*w*q; xe=wd(Z1,top(Z1)-.06)-.075; vs.append((X,Z1,top(Z1)-.008+.012*math.sin(max(0,1-abs(X)/xe)*1.57)+.003))
    obj('ustcizgi',vs,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(N-1)],'siyah')
for s in(-1,1): deck(seg((s*.66,.05),(s*.66,.7))); deck(seg((s*.68,3.3),(s*.64,4.24),20))
deck(seg((-.66,.045),(.66,.045)))
for x in(-.42,.12):
    bpy.ops.mesh.primitive_cylinder_add(radius=.007,depth=.46,location=(x+.21,CB+.02-.09,YB+.06),rotation=(math.radians(-8),math.radians(80),0)); o=bpy.context.object; o.data.materials.append(MAT['siyah'])
bpy.ops.mesh.primitive_cylinder_add(radius=.028,depth=.2,vertices=20,location=(.46,-.02,.235),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(MAT['krom'])
bpy.ops.mesh.primitive_cylinder_add(radius=.004,depth=.62,vertices=6,location=(-.7,3.3,1.12),rotation=(math.radians(-18),0,0)); bpy.context.object.data.materials.append(MAT['krom'])
# tekerlekler
for z in(XR,XF):
    for s in(-1,1):
        x=s*.735
        bpy.ops.mesh.primitive_torus_add(major_radius=R-.062,minor_radius=.075,major_segments=48,minor_segments=14,location=(x,z,R),rotation=(0,math.pi/2,0)); o=bpy.context.object; o.scale=(1,1,1.05); o.data.materials.append(MAT['siyah']); [setattr(p,'use_smooth',True) for p in o.data.polygons]
        cyl(z,R-.1,x-.05,x+.05,'krom',40); cyl(z,R-.125,x+s*.02,x+s*.058,'siyah',40); cyl(z,R-.14,x+s*.03,x+s*.066,'krom',40); cyl(z,.055,x,x+s*.085,'krom',24)
        for k in range(8): a=k/8*2*math.pi; cyl(z+math.cos(a)*.118,.021,x+s*.05,x+s*.0675,'siyah',14,R+math.sin(a)*.118)
# birlestir
bpy.ops.object.select_all(action='SELECT'); bpy.context.view_layer.objects.active=body; bpy.ops.object.convert(target='MESH'); bpy.ops.object.join(); o=bpy.context.object
bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
for p in o.data.polygons: p.use_smooth=True
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.quads_convert_to_tris(); bpy.ops.object.mode_set(mode='OBJECT')
bpy.ops.object.shade_smooth_by_angle(angle=math.radians(38)); 
for m in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
# AO pisirme: kose renklerine
ca=o.data.color_attributes.new('AO','BYTE_COLOR','CORNER'); o.data.color_attributes.active_color=ca
sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=48; sc.cycles.device='CPU'; 
if not sc.world: sc.world=bpy.data.worlds.new('w')
sc.world.light_settings.distance=.7; sc.render.bake.target='VERTEX_COLORS'
bpy.ops.mesh.primitive_plane_add(size=12,location=(0,2,0)); gp=bpy.context.object; active(o)
bpy.ops.object.bake(type='AO'); bpy.data.objects.remove(gp)
me=o.data; ao=np.zeros(len(me.loops)*4,np.float32); ca.data.foreach_get('color',ao); ao=ao.reshape(-1,4)[:,0]; print('AO',ao.min(),ao.mean(),ao.max(),'tris',len(me.polygons))
# disa aktar
active(o); o.name='Sedan84'; bpy.ops.export_scene.gltf(filepath='/home/claude/w/bl/Sedan84.glb',use_selection=True,export_format='GLB'); bpy.ops.wm.save_as_mainfile(filepath='/home/claude/w/bl/Sedan84.blend',compress=True)
nm=np.array([l for c in me.corner_normals for l in c.vector]).reshape(-1,3); names=[m.name for m in me.materials]; G={}
for p in me.polygons:
    G.setdefault(names[p.material_index],[]).extend(p.loop_indices)
out=[];hdr=[]; key={};Vv=[]
for k,ls in G.items():
    ids=[]
    for l in ls:
        v=me.vertices[me.loops[l].vertex_index].co; q=(round(v.x*6000),round(v.z*6000),round(-v.y*6000),round(nm[l][0]*127),round(nm[l][2]*127),round(-nm[l][1]*127),round(min(1,ao[l])*255/4)*4 if ao[l]<1 else 255)
        q=q[:6]+(min(255,q[6]),); i=key.get(q)
        if i is None: i=key[q]=len(Vv); Vv.append(q)
        ids.append(i)
    out.append(ids); hdr.append([k,len(ids)])
A=np.array(Vv); print(len(A),'verts',hdr)
assert len(A)<65536
b=A[:,:3].astype('<i2').tobytes()+A[:,3:6].astype('i1').tobytes()+A[:,6].astype('u1').tobytes(); b+=b'\0'*(-len(b)%2); b+=np.concatenate([np.array(x,'<u2') for x in out]).tobytes()
import json
open('/home/claude/w/sedan_m.js','w').write('/* Sedan 84: Blender ile modellendi, AO pisirildi. Qulvaris Studios */window.AKSED='+json.dumps(dict(n=len(A),g=hdr,b=base64.b64encode(b).decode()))+';\n'); print(len(b))
