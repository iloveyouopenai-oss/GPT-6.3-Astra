out vec2 coord;
out vec3 vP;
out float fog;
const vec2 corners[6]=vec2[](vec2(0,0),vec2(1,0),vec2(1,1),vec2(0,0),vec2(1,1),vec2(0,1));
void main(){
 int id=gl_VertexID/6;
 vec2 p=(vec2(id%320,id/320)+corners[gl_VertexID%6])/vec2(320.,180.)-.5;
 coord=p;
 vec2 q=p*ax;
 float r=length(q);
 vec3 cam=vec3(0.);
 vec3 delta=cam;
 float depth=15.,roll=0.;
 float zoom=1.;
 float x=abs(q.x);
 fog=0.;
 if(scene==1){
   float bank=s(.019,.6,x+max(0.,-.04-q.y)*.14);
   float floorMix=s(-.084,-.357,q.y);
   float floorDepth=.122+.38*max(0.,-q.y-.336);
   float nearWall=.036+.103*bank;
   float inverse=mix(nearWall,floorDepth,floorMix);
   depth=1./mix(inverse,.122,s(.165,.045,x)*s(-.108,-.208,q.y));
   float walk=.23+1.52*u+.47*u*u*u;
   cam=vec3(.027*sin(3.*u),-.256*walk,walk);
   delta=vec3(-.002*u,-.021*u,0.);
   zoom=1.017;
 }else if(scene==2){
   depth=1./(.004+.015*s(.1,.88,r)+.004*s(.1,.8,-q.y));
   cam=vec3(.0,u*.29,.56+8.*u);
   zoom=1.011;
 }else if(scene==3){
   depth=6.8-1.47*sqrt(max(.01,1.-r*r*.66));
   cam=vec3(.013*sin(u*5.),.024*sin(u*3.),.11+.74*u*u+.13*u);
   roll=.043-.12*u;
   zoom=1.087;
 }else if(scene==5){
   float city=s(-.075,-.39,q.y);
   float tw=s(.50,.29,x+.57*q.y)*s(.38,.30,q.y);
   depth=1./(.011+(.035+max(.0,-q.y)*.009)*tw+.078*city+.025*s(.28,.85,r));
   cam=vec3(.32*u,1.18*u,.0+.2*u+1.19*u*u);
   delta=vec3(.011*u,.018*u,0.);
   zoom=1.034;
 }else if(scene==6){
   depth=5.3+q.x*.74-q.y*.76;
   float v=1.-pow(max(0.,1.-u),2.);
   cam=vec3(.0,.0,.56*u+.62*u*u);
   vec2 mv=mix(vec2(-.18,-.157),vec2(-.003,.016),v);
   delta=vec3(mv+vec2(.0,-.004),.0);
   roll=.018-.048*(1.-v);
   zoom=1.38;
 }else if(scene==8){
   depth=7.6-1.58*s(.16,.85,r)+.22*cos(6.*atan(q.y,q.x))*s(.24,.5,r);
   cam=vec3(0.,0.,1.4*(1.-s(0.,.81,u))+.17+.48*s(.72,1.,u));
   roll=.073-.127*u;
   zoom=1.079;
 }
 vec3 pos=vec3(q,1.)*depth-cam;
 pos.xy=rot(roll)*pos.xy*zoom+delta.xy*pos.z;
 vP=pos;
 gl_Position=vec4(pos.xy*2./ax,.9994*pos.z-.157,pos.z);
}
