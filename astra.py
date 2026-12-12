"""ASTRA | A short film. Render preview frames or a complete video."""
from pathlib import Path
import argparse, time, sys, subprocess, math, shutil
import moderngl as gl
import numpy as np
from PIL import Image,ImageFont,ImageDraw
ROOT=Path(__file__).resolve().parent
ART=ROOT/"assets"/"art"
FONTS=ROOT/"assets"/"fonts"
SHADERS=ROOT/"shaders"
P=argparse.ArgumentParser()
P.add_argument('--width',type=int,default=1280)
P.add_argument('--frames',type=float,nargs='+')
P.add_argument('--out',default='proof')
P.add_argument('--fps',type=int,default=50)
P.add_argument('--start',type=float,default=0.)
P.add_argument('--end',type=float,default=18.58)
P.add_argument('--samples',type=int,default=1)
P.add_argument('--quality',type=int,default=18)
P.add_argument('--audio', type=Path, help='Optional local audio you are authorized to use; default is silent')
P.add_argument('--chinese-font', type=Path, help='Optional Noto Serif SC/CJK font file')
P.add_argument('--chinese-index', type=int, default=0, help='Face index for a TTC font collection')
P.add_argument('--backend', choices=['default','egl'], default='default')
P.add_argument('--encoder', choices=['libx264','h264_nvenc'], default='libx264')
opt=P.parse_args()
W,H=opt.width,opt.width*9//16
FPS=opt.fps
if W<32 or W%2 or H%2 or FPS<1 or opt.samples<1:
    P.error('Choose a width of at least 32 with even width and height, positive FPS, and at least one sample')
if not 0<=opt.start<opt.end<=18.58 or round((opt.end-opt.start)*FPS)<1:
    P.error('Video range must be within 0–18.58 seconds and include at least one frame')
if opt.frames and not all(0<=t<=18.58 for t in opt.frames):
    P.error('Frame times must be within 0–18.58 seconds')
if opt.audio and not opt.audio.is_file():
    P.error('The specified audio file does not exist')
if opt.chinese_font and not opt.chinese_font.is_file():
    P.error('The specified Chinese font file does not exist')
if (opt.audio or not opt.frames) and not shutil.which('ffmpeg'):
    P.error('FFmpeg was not found on PATH')
Path(opt.out).parent.mkdir(parents=True, exist_ok=True)
ctx=gl.create_standalone_context(require=430, **({'backend':'egl'} if opt.backend=='egl' else {}))
print(ctx.info['GL_RENDERER'],W,H,flush=True)
read=lambda name: ((ROOT if name.endswith('.py') else SHADERS)/name).read_text(encoding='utf-8')
head=read('common.glsl')
qv=read('quad.vert')
def put(prog,**items):
    for k,v in items.items():
        if k in prog:prog[k].value=v
def shader(name):
    x=read(name+'.frag')
    pr=ctx.program(vertex_shader=qv,fragment_shader=x if x.startswith('#version') else head+x)
    put(pr,raw=0,ns=1,art=2,letters=3,prints=4,glow=5)
    return pr,ctx.vertex_array(pr,[])
def buffertex(size,n=4,fp='f2'):
    a=ctx.texture(size,n,dtype=fp)
    a.repeat_x=a.repeat_y=False
    return a
def loadtex(im,mono=False):
    im=im.convert('L' if mono else 'RGB')
    x=ctx.texture(im.size,1 if mono else 3,im.tobytes(),alignment=1)
    x.build_mipmaps()
    x.repeat_x=x.repeat_y=False
    x.filter=gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR
    return x
def typeart():
    measures=(4096,2304)
    def words(content,font,size,y,gap,weight,index=0):
        f=ImageFont.truetype(str(font),size,index=index)
        if weight:
            try: f.set_variation_by_axes([weight])
            except OSError: pass  # Static system fonts do not expose variation axes.
        mask=Image.new('L',measures)
        pen=ImageDraw.Draw(mask)
        widths=[f.getlength(x) for x in content]
        total=sum(widths)+(len(widths)-1)*gap
        bb=f.getbbox(content)
        top=round((.5-y)*measures[1]-(bb[3]+bb[1])*.5)
        x=(measures[0]-total)*.5
        for index,(letter,width) in enumerate(zip(content,widths)):
            offset=[-9,17,37,15,9][index] if content=='ASTRA' else 0
            pen.text((round(x+offset),top),letter,font=f,fill=255)
            x+=gap+width
        return mask
    a=(words('要有光',opt.chinese_font,123,.105,91,425,opt.chinese_index)
       if opt.chinese_font else words('LET THERE BE LIGHT',FONTS/'Cinzel.ttf',95,.105,26,425))
    b=words('ASTRA',FONTS/'Cinzel.ttf',373,.066,69,446)
    c=words('GPT 6.3',FONTS/'Cinzel.ttf',96,.208,23,548)
    return loadtex(Image.merge('RGB',(a,b,c)))
noise=ctx.texture((512,512),1,np.random.default_rng(81612).integers(0,256,(512,512),np.uint8).tobytes())
noise.filter=gl.LINEAR,gl.LINEAR
titles=typeart()
rb=buffertex((W,H))
depth=ctx.depth_renderbuffer((W,H))
rf=ctx.framebuffer([rb],depth)
bb=buffertex((W//2,H//2))
bf=ctx.framebuffer([bb])
dst=buffertex((W,H),4,'f1')
df=ctx.framebuffer([dst])
acc=buffertex((W,H))
af=ctx.framebuffer([acc])
finish,draw_finish=shader('finish')
glow,draw_glow=shader('glow')
sumpr=ctx.program(vertex_shader=qv,fragment_shader="""#version 430
in vec2 tex;out vec4 f;uniform sampler2D raw;uniform float weight;void main(){f=texture(raw,tex)*weight;}""")
draw_sum=ctx.vertex_array(sumpr,[])
def waveform():
    sr=48000
    track=subprocess.check_output(['ffmpeg','-v','error','-i',opt.audio,'-vn','-t','18.58','-ar',str(sr),'-ac','2','-f','s16le','-'])
    dat=np.frombuffer(track,'<i2').reshape(-1,2).mean(axis=1)/32768
    if len(dat)<2288:
        dat=np.pad(dat,(0,2288-len(dat)))
    window=np.lib.stride_tricks.sliding_window_view(dat,2048)[::240]
    A=abs(np.fft.rfft(np.hanning(2048)*window))
    env=np.mean(np.log(1+A[:,5:140]*1.5),axis=1)
    flux=np.maximum(0,np.diff(np.log(1+A[:,:390]*3),axis=0)).mean(axis=1)
    bit=np.zeros(len(flux))
    for i in range(1,len(flux)):
        bit[i]=max(bit[i-1]*.962,min(1.,max(flux[i]-.043,0.)/.168))
    return lambda t:(float(bit[int(np.clip((t-.02)*sr/240,0,len(bit)-1))]),float(np.clip(env[int(np.clip((t-.02)*200,0,len(bit)-1))]*.41,0,1)))
audio=waveform() if opt.audio else lambda t: (0.,0.)
cuts=[0,2.72,4.68,6.32,7.24,8.08,9.28,10.12,11.28,12.28,13.48,18.58]
keys=['','exodus','clouds','iris','','babel','hand','','wings','','']
arts={}
progs={}
def comp(name,par):
    if name not in progs:progs[name]=shader(name)
    p,g=progs[name]
    put(p,**par)
    g.render(vertices=3)
def frame(t):
    sid=int(np.clip(np.searchsorted(cuts,t,side='right')-1,0,10))
    dt=t-cuts[sid]
    u=dt/(cuts[sid+1]-cuts[sid])
    b,a=audio(t)
    args=dict(scene=sid,u=u,t=t,h=H,beat=b,ba=a,salt=24.)
    noise.use(1)
    titles.use(3)
    k=keys[sid]
    if k:
        if k not in arts:arts[k]=loadtex(Image.open(ART/(k+'.png')))
        arts[k].use(2)
    rf.use()
    ctx.disable(gl.DEPTH_TEST|gl.BLEND|gl.CULL_FACE)
    rf.clear(0,0,0,1,depth=1)
    if sid in (0,10):
        comp('ocean',args)
    else:
        middle(sid,args)
    return args
def finish_it(args,r):
    ctx.disable(gl.BLEND|gl.DEPTH_TEST)
    r.use(0)
    bf.use()
    draw_glow.render(vertices=3)
    bb.build_mipmaps()
    bb.use(5)
    df.use()
    put(finish,**args)
    draw_finish.render(vertices=3)
    return df.read(components=3,alignment=1)
def render(t):
    if opt.samples==1:return finish_it(frame(t),rb)
    shot=min(10,int(np.searchsorted(cuts,t,side='right'))-1)
    motion=[.59,.38,.39,.43,.43,.46,.4,.32,.42,.39,.55][shot]
    count=max(1, round(opt.samples*[.33,.58,1.34,.5,.71,.72,.9,1.95,1.52,1.5,.33][shot]))
    af.use();af.clear()
    for j in range(count):
        args=frame(t+((j+.5)/count)*motion/FPS)
        af.use()
        rb.use(0)
        ctx.disable(gl.DEPTH_TEST)
        ctx.enable(gl.BLEND)
        ctx.blend_func=(gl.ONE,gl.ONE)
        put(sumpr,weight=1./count)
        draw_sum.render(vertices=3)
    return finish_it(args,acc)
exec(compile(read('acts.py'),'acts.py','exec'))
start=time.time()
if opt.frames:
    for t in opt.frames:
        pic=render(t)
        path=opt.out+f'_{round(t*100):04}.jpg'
        Image.frombytes('RGB',(W,H),pic).save(path,quality=96,subsampling=0)
        print(path,round(time.time()-start,2),flush=True)
    sys.exit()
ff=['ffmpeg','-v','warning','-nostdin','-y','-f','rawvideo',
    '-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-']
if opt.audio:
    ff+=['-ss',str(opt.start),'-i',str(opt.audio),'-map','0:v:0','-map','1:a:0',
         '-af','apad','-c:a','aac','-b:a','192k','-shortest']
else:
    ff+=['-map','0:v:0','-an']
ff+=['-map_metadata','-1','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
     '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
     '-c:v',opt.encoder,'-g',str(FPS*3)]
if opt.encoder=='h264_nvenc':
    ff+=['-preset','p6','-tune','hq','-rc','vbr','-b:v','0','-cq',str(opt.quality),
         '-spatial-aq','1','-aq-strength','7','-bf','3']
else:
    ff+=['-preset','medium','-crf',str(opt.quality)]
ff+=['-movflags','+faststart','-metadata','title=GPT 6.3 Astra | Let there be light',
     '-metadata','comment=Unofficial concept film.',opt.out+'.mp4']
enc=subprocess.Popen(ff,stdin=subprocess.PIPE,bufsize=2**23)
count=round((opt.end-opt.start)*FPS)
try:
    for i in range(count):
        t=opt.start+i/FPS
        enc.stdin.write(render(t))
        if i%50==0:print(i,count,round(time.time()-start,2),flush=True)
finally:
    enc.stdin.close()
    if enc.wait()!=0:raise RuntimeError('FFmpeg returned error')
print('Done',round(time.time()-start,2))
