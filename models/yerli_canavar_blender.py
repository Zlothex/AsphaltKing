import bpy,math,json,base64,struct
import numpy as np
from mathutils import Vector
SRC='/mnt/user-data/uploads/15f6368e-Yerli_Canavar.glb'
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=SRC)
R={'govde':.42,'alt_etek':.2,'serit_arka':.06,'serit_kaput':.08,'serit_tavan':.06,'cita':.3,'izgara_krom':.4,'cam':.35,'kapi_sag':.12,'kapi_sol':.12,'tampon_arka':.5,'tampon_on':.5,'stop_cerceve':.35,'far_cerceve':.4,'teker_lastik':.32,'teker_jant':.55}
ob=[o for o in bpy.data.objects if o.type=='MESH']; base=lambda o:o.name.split('.')[0]
seen=set(); keep=[]
for o in ob:
    n=base(o); wheel=n.startswith('teker_')
    if wheel and (o.parent is None or o.parent.name!='Teker_ArkaSol'): keep.append((o,None)); continue
    keep.append((o,n))
done=set()
for o,n in keep:
    b=base(o)
    if b in done: continue
    done.add(b)
    if b in R:
        if o.data.users>1:
            me=o.data.copy(); us=[q for q in bpy.data.objects if q.type=='MESH' and q.data==o.data]; 
            for q in us: q.data=me
        me=o.data; tmp=bpy.data.objects.new('t',me.copy()); bpy.context.collection.objects.link(tmp); md=tmp.modifiers.new('d','DECIMATE'); md.ratio=R[b]; dg=bpy.context.evaluated_depsgraph_get(); nm=bpy.data.meshes.new_from_object(tmp.evaluated_get(dg)); 
        old=o.data
        for q in [q for q in bpy.data.objects if q.type=='MESH' and q.data==old]: q.data=nm
        bpy.data.objects.remove(tmp)
# hepsini dunyaya sabitle ve AO pisir
bpy.context.view_layer.update()
for o,_ in keep:
    m=o.matrix_world.copy(); o.data=o.data.copy(); o.parent=None; o.data.transform(m); o.matrix_world.identity()
    if m.determinant()<0: o.data.flip_normals()
    ca=o.data.color_attributes.new('AO','BYTE_COLOR','CORNER'); o.data.color_attributes.active_color=ca
sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=40; sc.world=bpy.data.worlds.new('w'); sc.world.light_settings.distance=.7; sc.render.bake.target='VERTEX_COLORS'
bpy.ops.mesh.primitive_plane_add(size=12); gp=bpy.context.object
for o,n in keep:
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    if n: bpy.ops.object.bake(type='AO')
bpy.data.objects.remove(gp)
key={};V=[];out=[];hdr=[];wc=None
wz=(.725,.315,-1.17) # sol arka teker merkezi (gltf)
for o,n in keep:
    if not n: continue
    me=o.data; ca=me.color_attributes['AO']; ao=np.zeros(len(me.loops)*4,np.float32); ca.data.foreach_get('color',ao); ao=ao.reshape(-1,4)[:,0]; uv=me.uv_layers.active; w=n.startswith('teker_')
    me.calc_loop_triangles(); nm=[c.vector for c in me.corner_normals]; mats=me.materials[0].name.split('.')[0]; groups={}
    for t in me.loop_triangles:
        side=''
        if n in('far_cam','stop','ayna','ayna_cam','far_cerceve'): side='R' if sum(me.vertices[i].co.x for i in t.vertices)<0 else 'L'  # gltf +x = sol
        groups.setdefault(side,[]).extend(t.loops)
    for sd,ls in groups.items():
        ids=[]
        for l in ls:
            c=me.vertices[me.loops[l].vertex_index].co; N=nm[l]; gx,gy,gz=c.x,c.z,-c.y; a,b,d=N.x,N.z,-N.y
            if w: x,y,z=gx-wz[0],gy-wz[1],gz-wz[2]; nn=(a,b,d)
            else: x,y,z=-gx,gy,-gz-2.0; nn=(-a,b,-d)
            u=uv.data[l].uv if uv else (0,0)
            q=(round(x*6000),round(y*6000),round(z*6000),*[round(max(-1,min(1,k))*127) for k in nn],min(255,round(min(1,ao[l])*31)*8+7),round(max(0,min(1,u[0]))*65535),round(max(0,min(1,u[1]))*65535))
            i=key.get(q)
            if i is None: i=key[q]=len(V); V.append(q)
            ids.append(i)
        out+=ids; hdr.append([n+sd,mats,len(ids),1 if w else 0])
A=np.array(V); print(len(A),len(out)//3,hdr)
wide=len(A)>65535
bt=A[:,:3].astype('<i2').tobytes()+A[:,3:6].astype('i1').tobytes()+A[:,6].astype('u1').tobytes(); bt+=b'\0'*(-len(bt)%2); bt+=A[:,7:9].astype('<u2').tobytes()
if wide: bt+=b'\0'*(-len(bt)%4)
bt+=np.array(out,'<u4' if wide else '<u2').tobytes()
f=open(SRC,'rb').read(); n0=struct.unpack('<I',f[12:16])[0]; j=json.loads(f[20:20+n0]); bn=f[28+n0:]; im={}
for m in j['materials']:
    t=m['pbrMetallicRoughness'].get('baseColorTexture')
    if t: I=j['images'][j['textures'][t['index']]['source']]; v=j['bufferViews'][I['bufferView']]; o=v.get('byteOffset',0); im[m['name']]='data:'+I['mimeType']+';base64,'+base64.b64encode(bn[o:o+v['byteLength']]).decode(); print(m['name'],I['mimeType'],v['byteLength'])
open('/home/claude/w/canavar_m.js','w').write('/* Yerli Canavar: Qulvaris Studios modeli, Blender ile sadelestirildi, AO pisirildi */window.AKCAN='+json.dumps(dict(n=len(A),w=int(wide),uv=1,g=hdr,im=im,b=base64.b64encode(bt).decode()))+';\n'); print(len(bt))
