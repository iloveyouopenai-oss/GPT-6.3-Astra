in vec2 tex;
out vec4 dst;
float age,mv,skyPower,fire,glint,night,impact,arrival,horizon;
vec2 sun;
bool intro;
vec3 firmament(vec2 p){
 float l=length(p-sun),ht=max(p.y-horizon,0.);
 vec2 q=rot(-.38)*(p-vec2(.1,.11));
 float mist=fbm(q*vec2(4.,8.)+vec2(13.,4.7)+age*.012);
 float bank=fbm(q*vec2(2.45,6.0)+vec2(27.2,4.7)+2.2*mist);
 float neb=pow(sat(bank*.94+.35*mist),4.)*exp(-4.*abs(q.y-.02));
 vec3 c=vec3(.012,.021,.041)+vec3(.036,.084,.146)*(.45+mist)*exp(-2.9*ht);
 c+=neb*(.28*ice+vec3(.35,.16,.09)*s(-.25,.6,p.x));
 c+=pow(mist,2.)*exp(-ht*6.)*vec3(.15,.17,.19);
 float stars=starfield(p+31.,59.,age)+starfield(p*1.17+23.,115.,age)*.55+starfield(p*.82,291.,age)*.46;
 c+=stars*(.87+neb*3.)*mix(ice,ivory,mist)*s(.008,.184,ht);
 c+=vec3(.86,.45,.205)*skyPower*exp(-4.1*abs(p.x))*exp(-ht*9.2)*(.37+bank);
 c+=straw*exp(-ht*66.)*skyPower*(.04+.49*exp(-abs(p.x)*4.));
 return c;
}
vec3 waves(vec2 p,float tim,float dist){
 float w=.042,omega=1.17,freq=1.45;
 vec3 v=vec3(0.);
 vec2 d=vec2(.54,.84);
 for(int i=0;i<16;i++){
   float ph=dot(p,d)*freq+tim*omega+float(i)*6.8754;
   float a=sin(ph);
   float b=cos(ph);
   float k=exp(a-1.);
   float v1=(1.-s(4.,65.,freq*dist/h));
   v+=w*v1*vec3(k-.45,freq*b*k*d);
   p-=.65*d*w*k*b;
   d=mat2(-.785902,.618352,-.618352,-.785902)*d;
   w*=.637; freq*=1.469; omega*=1.195;
 }
 return v;
}
vec3 sea(vec2 p){
 float ww=1.16;
 vec3 rd=normalize(vec3(p.x,p.y-horizon,ww));
 vec3 ro=vec3(.0,.47,mv);
 float D=-ro.y/rd.y;
 vec3 pos=ro+rd*D;
 float a=age;
 float z=waves(pos.xz,a,D).x;
 if(D<50.){D=(z-ro.y)/rd.y;pos=ro+D*rd;}
 vec3 n=waves(pos.xz,a,D);
 float radius=length(pos.xz-vec2(0.,5.4));
 float tick=intro?t-.11:t-13.41;
 float r=radius-(.11+tick*1.66);
 float rip=cos(r*12.)*exp(-abs(r)*1.62)*.125*s(-.05,.5,tick);
 vec2 st=n.yz+rip*normalize(pos.xz-vec2(0.,5.4));
 vec3 norm=normalize(vec3(-.67*st.x,1.,-st.y));
 vec3 rr=reflect(rd,norm);
 vec2 axy=rr.xy/max(rr.z,.1)*ww;
 axy.y=abs(axy.y);
 vec3 sky=vec3(.044,.093,.148)*(1.4+n.x*5.);
 float hz=exp(-6.8*axy.y);
 sky+=vec3(.097,.135,.17)*hz;
 sky+=vec3(.4,.233,.121)*skyPower*exp(-4.*abs(axy.x))*hz;
 vec3 c=mix(vec3(.005,.016,.03),sky,.23+.73*pow(1.-abs(dot(rd,norm)),4.7));
 float width=.018+.18*abs(p.y-horizon)+.002*min(D,20.);
 float l=abs(axy.x)*.95;
 float j=skyPower*.15+fire;
 float yy=abs(axy.y-(sun.y-horizon));
 float z1=sat(1.+n.x*4.);
 float streak=gauss(l/width)*exp(-4.4*yy);
 c+=j*streak*(.28+2.1*gauss(l/(width*.33))*exp(-4.*yy))*vec3(1.,.717,.406)*z1;
 c+=straw*.34*j*exp(-l*8.-3.5*yy);
 c+=vec3(.41,.67,.85)*gauss((axy.y-.12)*19.)*(.18+.97*s(13.,.0,D))*exp(-1.8*length(p));
 c*=.75+min(D,12.)*.025;
 return mix(c,vec3(.14,.175,.204)+vec3(.74,.45,.21)*skyPower*exp(-abs(p.x)*4.),s(46.,160.,D));
}
vec3 gild(vec2 p){
 float w=fbm(p*vec2(19.,121.));
 float m=gauss((p.x+.7-.5*(t-13.51)-p.y*.7)/.107);
 float j=sat(.76+.2*cos(41.*p.y)+.16*w-.14);
 return mix(vec3(.78,.522,.248),vec3(1.,.972,.881),j)*(.98+.44*m+.14*w);
}
vec3 words(vec2 p,vec3 c){
 vec2 g=p;
 float sc=intro?1.+.047*t:1.+.013*(t-13.48);
 vec2 a=g/sc;
 vec2 tc=a/ax*vec2(1.,-1.)+.5;
 float b;
 vec3 pal=gild(a);
 if(intro){
  b=texture(letters,tc).r;
  b*=s(.35,.99,t-g.x*1.83)*s(2.66,2.31,t+g.x*.47);
 }else{
  vec3 masks=texture(letters,tc).rgb;
  b=masks.g*s(13.455,13.57,t)*s(16.74,16.42,t)+masks.b*s(13.50,13.88,t)*s(16.65,16.31,t);
  float k=s(16.52,16.93,t)*s(18.49,18.12,t);
  vec2 q=p-vec2(0.,.090);
  float r=.071+.004*beat;
  float mark=seal(q,r);
  float dist=length(q);
  mark+=.93*line(dist-.046,.00085);
  mark+=.86*line(dist-.064,.00045)*s(.4,.8,cos(4.*atan(q.y,q.x)+1.9*(t-16.85)));
  b+=k*min(mark,1.);
  c+=flare(q,.06*k*(1.+beat),.05);
 }
 return mix(c,pal*1.045,b);
}
void main(){
 vec2 p=(tex-.5)*ax;
 intro=scene==0;
 age=intro?t:t-18.58;
 horizon=-.185;
 arrival=intro?s(.06,.62,t):s(18.54,17.82,t);
 impact=intro?s(2.08,2.76,t):0.;
 skyPower=(.128+.64*arrival+1.42*impact)*(1.+.075*beat);
 mv=age*.24+impact*.46;
 night=.75;
 sun=vec2(0.,horizon+.011+arrival*.043+impact*.122);
 fire=.048+(.22+.025*ba+.058*beat)*arrival+impact*.49;
 vec3 c;
 if(p.y>horizon)c=firmament(p);
 else c=sea(p);
 float k=age;
 vec2 ds=p-sun;
 vec3 bloom=flare(ds,fire,.089+impact*.29+beat*.021);
 c+=bloom*mix(.25,1.,s(-.02,.0,p.y-horizon));
 c+=straw*gauss(ds.y*493.)*exp(-abs(p.x)*5.)*fire*.76;
 if(intro){
  float onset=.80*(1.-s(.07,.31,t));
  c+=flare(ds-vec2(0.,onset),.195*s(.58,.27,t),.084);
  c+=straw*(.14+.45*arrival)*lobe(vec2(p.x,ds.y-.27),.00059,.26)*s(-.02,.07,ds.y)*s(.66,.07,t);
  c+=straw*impact*impact*lobe(vec2(p.x,ds.y-.15),.0025,.34)*s(-.025,.01,p.y-horizon);
 }
 c=words(p,c);
 dst=vec4(c,1.);
}
