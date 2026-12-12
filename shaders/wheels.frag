in vec3 norm,local,position;
in vec2 parameter;
flat in int band,idx;
out vec4 dst;
void main(){
 float a=parameter.x*TAU;
 float v=sin(TAU*parameter.y);
 float side=cos(TAU*parameter.y);
 vec3 n=normalize(norm);
 vec3 eye=normalize(-position);
 vec3 mirror=reflect(-eye,n);
 float spec=pow(abs(mirror.x*.72+mirror.y*.693),13.)+.36*pow(max(0.,mirror.y),6.);
 float sharp=pow(abs(dot(mirror,normalize(vec3(.68,.56,.53)))),33.);
 float back=pow(sat(dot(mirror,normalize(-local))),6.);
 float edge=pow(1.-sat(dot(eye,n)),4.);
 float width=length(local)*.05;
 float fine=.88+.22*no(parameter*vec2(1325.,68.));
 vec3 c=vec3(.32,.174,.047)*(.4+sat(dot(n,normalize(vec3(.7,1.,.34)))));
 c+=vec3(.89,.606,.251)*(.21+.42*abs(mirror.z)+.4*back+spec+.5*edge);
 c+=ivory*(sharp+spec*.4+back*.84);
 if(band==0){
  float g=mix(side,v,s(.89,.72,abs(v)));
  float scales=s(.68,.9,cos(240.*a))*s(.15,.52,abs(g));
  scales+=s(.91,.98,cos(48.*a))*s(.02,.35,abs(g));
  c*=1.-sat(scales)*.59;
  vec2 q=vec2((fract(parameter.x*24.+.5)-.5)*4.3,g*2.4);
  float rim=abs(q.y)+sq(q.x*.95);
  float orb=length(q);
  c*=.88+.17*sin(4.*g);
  c=mix(c,vec3(.122,.050,.018),s(1.,.77,rim));
  c=mix(c,straw*(.71+sharp+spec*.31),s(.79,.56,orb));
  c=mix(c,vec3(.101,.073,.031),s(.49,.33,orb));
  c+=ivory*gauss(length(q-vec2(-.09,.23))*7.);
  c+=straw*.44*gauss((rim-1.)*8.);
 }else c*=1.02;
 c*=fine*(.7+.12*sin(a*4.+parameter.y*TAU));
 dst=vec4(c,1.);
}
