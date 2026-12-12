out vec3 norm,local,position;
out vec2 parameter;
flat out int band,idx;
const vec2 quad[6]=vec2[](vec2(0,0),vec2(1,0),vec2(1,1),vec2(0,0),vec2(1,1),vec2(0,1));
void main(){
 int i=gl_VertexID/6;
 vec2 uv=(vec2(i%480,i/480)+quad[gl_VertexID%6])/vec2(480.,18.);
 int k=gl_InstanceID/3;
 idx=k;
 band=gl_InstanceID%3;
 float n=float(k);
 float r=.363+.145*n;
 float ang=uv.x*TAU;
 float a=uv.y*TAU;
 float tm=(t-11.28);
 float z2=scene==9?1.:0.;
 float theta=tm*(1.563+.213*n)*((k%2==0)?1.:-1.)+n*.863;
 float tilt=.84+.35*sin(n*1.63+tm*2.74)+.09*cos(tm*2.+n);
 float b=n*.923+tm*(.74+.18*n)*(k%2==0?-1.:1.);
 if(k==5){tilt=.23*cos(tm*2.);b=tm*.57;}
 if(k==0)tilt=.37+.45*sin(1.8*tm);
 if(scene==9){
   tilt=mix(tilt,.17*cos(2.*n+tm),s(.12,.57,u));
   b-=1.12*u;
 }
 mat3 xfm=rz(b)*rx(tilt)*rz(theta);
 vec3 radial=vec3(cos(ang),sin(ang),0.);
 vec3 deep=vec3(0.,0.,1.);
 float off=band==0?0.:(band==1?1.:-1.);
 float thickness=band==0?.014+.001*n:.0048;
 float wide=band==0?.026+.0023*n:.0049;
 float stud=pow(max(.0,cos(ang*24.)),21.);
 float j=sin(a),g=cos(a);
 vec3 nrm=normalize(radial*g*wide+deep*j*thickness);
 if(band==0){
   g=sign(g)*pow(abs(g),.475);
   j=sign(j)*pow(abs(j),.475);
   nrm=normalize(radial*pow(abs(g),3.21)*sign(g)*wide+deep*sign(j)*pow(abs(j),3.21)*thickness);
 }
 float tube=r+off*.040+thickness*g;
 vec3 p=tube*radial+deep*(j*wide);
 if(band!=0)p+=off*.004*radial*cos(ang*48.)+.0045*sin(ang*48.)*deep;
 p=xfm*p;
 norm=xfm*nrm;
 local=p;
 float orbit=3.95-.83*(1.-s(0.,.78,u))-.32*s(.73,1.,u);
 if(scene==9)orbit=1.88-2.28*u+.14*sin(3.*u);
 p.z+=orbit;
 if(scene==9)p.z+=(n-2.5)*(.18+.20*u);
 position=p;
 parameter=uv;
 gl_Position=vec4(2.*p.xy/ax,.9994*p.z-.157,p.z);
}
