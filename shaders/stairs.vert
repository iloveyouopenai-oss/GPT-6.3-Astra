out vec3 obj,pt;
out vec2 st;
flat out int face,part;
out float flight;
const vec2 quad[6]=vec2[](vec2(-1,-1),vec2(1,-1),vec2(1,1),vec2(-1,-1),vec2(1,1),vec2(-1,1));
void main(){
 float i=float(gl_InstanceID/3);
 part=gl_InstanceID%3;
 face=gl_VertexID/6;
 vec2 q=quad[gl_VertexID%6];
 st=q;
 float j=(face%2==0)?1.:-1.;
 vec3 v=face<2?vec3(q,j):(face<4?vec3(q.x,j,q.y):vec3(j,q));
 float drive=5.0+12.*u+5.0*pow(u,2.);
 float dy=i-drive;
 float w=1.54+.028*hash(i+3.);
 float jitter=hash(1.32*i+7.);
 vec3 p=vec3(0.,dy*.267,dy*.62);
 float rise=pow(s(15.,46.,dy),2.)*(-1.42+jitter*.32);
 flight=s(15.,48.,dy);
 float phase=hash(i*.5+3.);
 if(part==0){
  p+=v*vec3(w,.126,.304);
 }else{
  p+=vec3((part==1?-1.:1.)*(w+.103),.078,0.)+v*vec3(.09,.19,.30);
 }
 p.y-=rise;
 p.x+=rise*.28*(jitter-.5);
 obj=p+vec3(0.,drive*.267,drive*.62);
 p.y-=1.96+.12*sin(u*3.8);
 p.x+=.046*cos(u*4.);
 p.yz=rot(atan(.267/.62)-.043)*p.yz;
 p.xy=rot(-.029+.038*u)*p.xy;
 pt=p;
 gl_Position=vec4(2.*p.xy/ax,.9994*p.z-.157,p.z);
}
