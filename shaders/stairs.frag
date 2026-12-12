in vec3 obj,pt;
in vec2 st;
flat in int face,part;
in float flight;
out vec4 dst;
void main(){
 vec2 q=face==2?obj.xz:obj.xy;
 vec2 uv=pt.xy/pt.z;
 float d=length(uv-vec2(0.,.043));
 float w=fbm(q*5.9+obj.y);
 float v=fbm(q*22.8+11.+w);
 float veins=s(.1,.023,abs(w-.5+.26*(v-.5)));
 vec3 marble=vec3(.745,.698,.617)*(.54+.36*w+.19*v-.21*veins);
 vec3 facec=marble*(face==2?1.2:.30+.16*st.y);
 float x=abs(st.x);
 float dim=1.-.35*s(.9,1.,x);
 float edge=s(.898,.987,st.y);
 float gold=s(.009,.003,abs(x-.924))+s(.009,.004,abs(x-.958));
 if(face==2){
   edge=s(-.92,-.99,st.y);
   facec*=dim;
   facec+=straw*(.11+.58*exp(-2.*abs(obj.x)))*v;
   gold+=s(.002,.0003,abs(x-.887));
 }else{
   facec*=.72+.22*s(-.67,.949,st.y);
   gold+=s(.035,.017,abs(st.y-.6));
 }
 if(part>0){facec*=.55;gold=0.;edge+=.7*s(.74,1.,x);}
 vec3 c=mix(facec,straw*(.69+.58*w),min(1.,gold+edge));
 float fog=1.-exp(-pow(max(pt.z,0.)*.053,1.35));
 float cloud=fbm(obj.xz*.42-vec2(.0,t*.37));
 fog=sat(fog+flight*.91+.54*cloud*s(.68,1.15,x));
 vec3 air=vec3(1.,.821,.528)+ivory*.32*exp(-7.*d);
 vec3 sky=pow(imageAt(uv/ax),vec3(1.25))*1.06;
 c=mix(c,air,fog);
 c=mix(c,sky,s(14.,35.,pt.z));
 c+=straw*.18*exp(-abs(uv.x)*6.)*s(28.,14.,pt.z);
 dst=vec4(c,1.);
}
