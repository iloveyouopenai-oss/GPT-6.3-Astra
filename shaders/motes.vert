out vec2 rel;
out vec3 col;
flat out float tail;
const vec2 Q[6]=vec2[](vec2(-1,-1),vec2(1,-1),vec2(1,1),vec2(-1,-1),vec2(1,1),vec2(-1,1));
void main(){
 int i=gl_InstanceID;
 float id=float(i);
 float a=hash(id+313.);
 float b=hash(id*1.39+62.3);
 float c=hash(id*2.72+90.1);
 float d=hash(id*1.74+61.);
 float f=hash(id*1.22+111.3);
 float j=hash(id*.88+19.8);
 float k=hash(id*.157+32.7);
 float lt=a*2.-1.;
 float dir=lt<0.?-1.:1.;
 float tt=u;
 vec2 vv=vec2(0.);
 vec2 vel=vec2(0.,1.);
 float z=1.;
 float life=1.;
 float lum=1.;
 float scale=.0011;
 tail=1.;
 col=ivory;
 if(scene==1){
  float e=fract(b+tt*(.71+.56*k));
  life=s(0.,.13,e)*s(1.,.68,e);
  float dist=.09+abs(lt)*.79;
  z=3.+j*7.-u*1.6;
  if(i<19800){
    float y=.56*pow(dist,.55)-.132+ .395*(d-.5);
    float x=dist*dir+dir*(e*(f-.58)*.234+.024*sin(e*7.+k*17.));
    vv=vec2(x,y+.41*e*(c+.31)-.97*e*e);
    vel=vec2((f-.58)*.24*dir,.42*(c+.31)-1.94*e);
  }else{
    float x=dir*(dist+e*(f-.64)*.31);
    float y=-.309+.08*(d-.5)+(.19+.43*k)*e-.61*e*e;
    vel=vec2((f-.64)*dir*.31,.19+.43*k-1.22*e);
    vv=vec2(x,y);
  }
  vv*=(z+u*1.6)/z;
  vv.y+=u*.038;
  col=mix(ice,ivory,pow(1.-abs(lt),1.25));
  lum=(.102+.83*pow(j,4.))*(.44+.57*sq(sin(t*8.+f*61.)));
  scale=(.0028+.0056*pow(f,3.))/z;
  tail=1.+3.1*length(vel);
 }else if(scene==2){
  float e=fract(a-u*.86);
  z=.82+e*11.;
  vv=vec2((b-.5)*6.+.28*sin(u+f*88.),(c-.5)*4.4+.83*u)/z;
  scale=(.0021+.009*d*d*d)/z;
  life=s(.0,.15,e)*s(1.,.78,e);
  vel=normalize(vv);
  tail=1.+length(vv)*5.;
  lum=.15+.8*k*k;
  col=straw;
 }else if(scene==5){
  float e=fract(b+u*(.41+j*.38));
  z=1.+f*12.;
  life=s(.0,.24,e)*s(1.,.58,e);
  vv=vec2(lt+.086*sin(e*4.+13.*c)+.052*e,-.52-.21*d+e*(.42+1.07*k));
  vel=vec2(.15*cos(e*4.+13.*c),1.);
  scale=(.0015+.008*pow(f,.52)*j)/z;
  tail=2.+b*3.;
  lum=.15+.83*pow(d,3.);
  col=vec3(1.,.55,.17);
  if(i<114){
   float x=abs(lt)*.82+.19;
   vv=vec2(x*dir+.27*(e-.5),.78-1.9*e);
   tail=28.+35.*d;
   scale=.0012+.00175*k;
   lum=.2+.67*j;
   vel=vec2(.27,-1.9);
   col=straw;
  }
 }else if(scene==6){
  float arrive=s(.42,.87,u);
  vec2 tip=vec2(.006,.025+.104*(1.-arrive));
  float ang=TAU*f;
  z=.54+7.*k;
  if(i<9200){
   float age=(u-.615)-j*.33;
   float r=age*(.42+1.71*c)*(1.-age*.48);
   life=s(.0,.06,age)*s(.43,.13,age);
   vel=vec2(cos(ang),sin(ang));
   vv=tip+vel*r+vec2(-.04,.25)*age;
   scale=(.00063+.0028*d)/sqrt(z);
   tail=1.4+3.2*b;
   lum=(.17+.66*a*a)*(.1+.84*c);
   col=straw;
  }else{
   float e=fract(u*.551+a);
   float r=(.15+.97*k)*e;
   life=s(0.,.18,e)*s(1.,.62,e);
   float theta=ang+.32*t;
   vv=tip+vec2(cos(theta),sin(theta))*r;
   scale=(.002+.007*d*d)/z;
   tail=1.;
   lum=(.12+.63*k)*(.31+.58*sq(sin(t*4.+b*8.)));
   col=mix(ice,straw,k);
  }
 }else if(scene==7||scene==8){
   float speed=scene==7?.84:.27;
   float e=fract(a-speed*u);
   z=.56+7.*e;
   float theta=b*TAU+1.48*e+u*1.06;
   float radius=.31+1.94*c;
   vec2 v=vec2(cos(theta),sin(theta));
   vv=v*radius/z;
   if(scene==8)vv*=(.74+.08*sin(theta*3.+2.3*u));
   vel=v;
   tail=scene==7?1.+5.7*length(vv):1.2;
   life=s(0.,.093,e)*s(1.,.79,e);
   lum=(.13+.72*f*f)*(.525+.45*sin(t*5.+d*9.));
   scale=(.0019+.0041*k*k)/z;
   col=mix(straw,ivory,c);
 }else{
   float e=fract(a-.41*u-.78*u*u);
   float theta=b*TAU+.4*t+1.6*e+.79*u*u;
   float radius=.31+2.48*pow(c,1.32);
   z=.82+e*15.;
   vec2 v=vec2(cos(theta),sin(theta));
   vv=radius*v/z;
   vel=normalize(v+vec2(v.y,-v.x)*(.07+e*.19));
   tail=1.+(.094+u*u*2.)*length(vv)*(9.+33.*d);
   life=s(.0,.086,e)*s(1.,.74,e);
   lum=(.118+.86*f*f)*(.576+.419*sin(t*4.+d*9.))*(.51+.77*u);
   scale=min(.005,(.00181+.0071*k*k)/z);
   col=mix(vec3(.51,.757,.96),straw,s(.1,.86,u+.63*j));
 }
 float size=max(scale,.99/h);
 col*=lum*life*scale/size;
 rel=Q[gl_VertexID%6];
 vec2 q=rel*vec2(2.3,1.4+tail)*size;
 vec2 w=normalize(vel+vec2(.0001));
 vv+=mat2(w.y,-w.x,w.x,w.y)*q;
 gl_Position=vec4(2.*vv*z/ax,.9994*z-.157,z);
}
