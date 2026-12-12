#version 430
uniform float t,u,h,beat,ba;
uniform int scene;
uniform sampler2D ns,art,letters,prints;
const float asp=1.777777778, PI=3.14159265, TAU=6.28318531;
const vec3 straw=vec3(1.,.785,.50), ice=vec3(.5,.765,1.), ivory=vec3(1.,.927,.767);
const vec2 ax=vec2(asp,1);
float sat(float a){return clamp(a,0.,1.);}
float s(float a,float b,float x){float z=sat((x-a)/(b-a));return z*z*(3.-2.*z);}
float sq(float a){return a*a;}
float gauss(float a){return exp(-a*a);}
float hash(float n){vec3 q=fract(n*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
float hash2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 hash22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
mat2 rot(float a){float c=cos(a),b=sin(a);return mat2(c,b,-b,c);}
mat3 rx(float a){float c=cos(a),b=sin(a);return mat3(1.,0.,0.,0.,c,b,0.,-b,c);}
mat3 ry(float a){float c=cos(a),b=sin(a);return mat3(c,0.,-b,0.,1.,0.,b,0.,c);}
mat3 rz(float a){float c=cos(a),b=sin(a);return mat3(c,b,0.,-b,c,0.,0.,0.,1.);}
float no(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(ns,(i+f+.5)/512.,0.).r;}
float fbm(vec2 p){
 mat2 m=mat2(1.60,1.25,-1.25,1.60);
 float z=.0,k=.515;
 for(int i=0;i<6;i++){z+=k*no(p);p=m*p+21.13;k*=.5;}
 return z;
}
float lum(vec3 c){return dot(c,vec3(.26,.63,.11));}
float line(float x,float d){return s(d+.68/h,d-.55/h,abs(x));}
float lobe(vec2 p,float w,float l){
 return exp(-abs(p.x)/(w+.00005)-abs(p.y)/l)*1.25 + .25*exp(-abs(p.x)/(4.*w)-abs(p.y)/l*.79);
}
vec3 flare(vec2 p,float a,float b){
 float d=length(p);
 float bl=1.3*exp(-d*39.)+.33*exp(-d*8.)+.017/(d+.011);
 vec2 q=rot(.785398)*p;
 float r=lobe(p,.00075,b)+.7*lobe(p.yx,.0008,.55*b)+.24*(lobe(q,.00065,.29*b)+lobe(q.yx,.00065,.29*b));
 return a*(straw*bl+ivory*(r+4.*gauss(d/.006)));
}
float starfield(vec2 p,float count,float tm){
 p*=count;
 vec2 g=floor(p),v=fract(p)-.5;
 vec2 r=hash22(g);
 v-=(r-.5)*.86;
 float j=hash2(g+35.2);
 float w=(.011+pow(r.x,13.)*.03);
 float m=max(count*.55/h,w);
 return s(.48,1.,j)*(.72+.25*sin(tm*(.5+r.y)+TAU*j))*(gauss(length(v)/m)*w/m+.12*exp(-length(v)*13.));
}
float seal(vec2 p,float r){
 vec2 q=abs(p)/r;
 vec2 m=abs(rot(.7854)*p)/r;
 float a=min(q.x*6.6+q.y*.72,q.y*6.6+q.x*1.09);
 float b=min(m.x,m.y)*7.56+max(m.x,m.y)*1.69;
 float z=length(q);
 float body=s(1.+2./(r*h),1.-2./(r*h),min(a,b));
 return body*s(.051,.094,z);
}
vec3 imageAt(vec2 uv){return texture(art,uv*vec2(1.,-1.)+.5).rgb;}
