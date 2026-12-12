exec(compile(read('manuscript.py'),'manuscript.py','exec'))
meshcode={}
def drawmesh(tag,args,total,instances=1,mode=gl.TRIANGLES):
    if tag not in meshcode:
        p=ctx.program(vertex_shader=head+read(tag+'.vert'),fragment_shader=head+read(tag+'.frag'))
        put(p,ns=1,art=2,letters=3,prints=4)
        meshcode[tag]=(p,ctx.vertex_array(p,[]))
    p,g=meshcode[tag]
    put(p,**args)
    g.render(mode,vertices=total,instances=instances)
def addmode():
    ctx.enable(gl.BLEND)
    ctx.blend_func=(gl.ONE,gl.ONE)
def middle(sid,par):
    comp('vision',par)
    ctx.enable(gl.DEPTH_TEST)
    if sid in (1,2,3,5,6,8):
        drawmesh('relief',par,6*320*180)
    if sid==2:drawmesh('stairs',par,36,168*3)
    if sid==7:drawmesh('paper',par,14*20*6,289)
    if sid in (8,9):drawmesh('wheels',par,480*6*18,18)
    if sid not in (3,4):
        addmode()
        rf.depth_mask=False
        drawmesh('motes',par,6,[0,32500,4300,0,0,9000,14150,12800,6800,56000,0][sid])
        ctx.disable(gl.BLEND)
        rf.depth_mask=True
    ctx.disable(gl.DEPTH_TEST)
    addmode();comp('light',par)
    ctx.disable(gl.BLEND)
