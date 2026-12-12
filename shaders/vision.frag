in vec2 tex;
out vec4 dst;
vec3 geometry(vec2 p){
 float scale=.978+.123*u;
 vec2 g=p/scale;
 float r=length(g);
 float a=atan(g.y,g.x)+PI;
 float paper=fbm(p*52.)*.09+no(p*352.)*.041+fbm(p*6.)*.081+no(p*853.)*.042;
 vec3 bone=vec3(.879,.823,.677)*(paper+.842);
 vec3 ink=vec3(.089,.052,.022);
 float lines=0.,gold=0.;
 for(int i=0;i<8;i++){
   float j=float(i);
   float b=a+u*(.5+.25*j)*((i%2==0)?1.:-1.)+.36*j;
   float w=.108+j*(.059+.009*sin(u*2.+j));
   float k=mod(j,2.)*2.+1.;
   lines+=line(r-w,.00051)*(i==6?.5:1.);
   lines+=.45*line(r-w+.005,.00042);
   float ra=12.+floor(j*.5)*6.;
   float arc=fract(b*ra/TAU+.5)-.5;
   float edge=r*cos(arc*TAU/ra);
   float ticks=abs(fract(10.*arc+.5)-.5);
   float d=r*TAU/ra;
   float tlen=mix(.009,.023,s(.063,.02,abs(arc)));
   lines+=line(ticks*d*.1,.00051)*s(tlen,tlen-.001,abs(r-w+.005));
   lines+=line(edge-w*.875,.00038)*.62;
   float rr=length(vec2(edge-w+.026,arc*d));
   if(i%2==0)gold+=line(rr-.0048,.0008)+s(.0024,.001,rr);
   else lines+=s(.0029,.0018,rr);
 }
 for(int j=0;j<14;j++){
  float theta=(float(j)*TAU/14.)+u*.57;
  vec2 q=rot(theta)*g;
  lines+=.76*line(length(q-vec2(.228,0.))-.227,.00051);
  lines+=.56*line(q.y,.0004)*s(.0,.05,q.x)*s(.768,.645,q.x);
  gold+=line(length(q-vec2(.24,0.))-.289,.00073);
 }
 float ang=a-.52*u;
 vec2 sol=vec2(abs(g.x)-.687,g.y);
 float circle=length(sol);
 float theta=atan(sol.y,sol.x);
 float az=theta+.47*u;
 lines+=line(circle-.125,.00077)+line(circle-.133,.00043);
 lines+=line(circle-.106,.00049);
 gold+=line(circle-.113,.00083)*s(.29,.67,cos(theta*72.));
 if(g.x<0.){
   float k=abs(fract(az*32./TAU+.5)-.5);
   float span=.083+.016*cos(az*16.);
   float outer=s(span,span-.048,circle);
   lines+=s(.013+outer*.154,.0,k)*outer*s(.034,.04,circle);
   gold+=line(circle-.037,.0016)+line(circle-.031,.0006);
   gold+=s(.027,.024,circle)*s(.0,.62,sin(sol.y*1340.));
 }else{
   float lunar=length(sol+vec2(-.026,.014));
   lines+=line(circle-.068,.00097);
   float eclipse=s(.068,.066,circle)*s(.071,.073,lunar);
   lines+=eclipse*.73;
   lines+=s(.068,.067,circle)*s(.12,.4,cos(1112.*(sol.y+.2*sol.x)))*.62;
   gold+=seal(sol-vec2(.039,-.006),.019);
 }
 for(int i=0;i<6;i++){
   vec2 m=vec2(abs(g.x)-.687, abs(g.y)-.216-.039*float(i));
   float d=length(m);
   lines+=line(d-.012,.00057);
   lines+=s(.01,.0085,d)*s(.0,.008,sign(g.x*g.y)*m.x+.0035*(float(i)-2.5));
   lines+=.48*line(m.y,.0004)*s(.018,.021,abs(m.x))*s(.13-.018*float(i),.061,abs(m.x));
 }
 lines+=.49*line(abs(g.x)-.687,.00041)*s(.13,.18,abs(g.y));
 lines+=.54*line(abs(g.x)-.814,.0004);
 lines+=line(g.y,.00046)*s(.109,.126,circle)+line(g.x,.00046);
 lines+=.34*line(g.y-.311,.00044)+.34*line(g.y+.311,.00044);
 float lid=abs(g.y)+pow(abs(g.x),1.67)*.78;
 lines+=line(lid-.145,.001);
 gold+=.91*line(lid-.159,.00084);
 float pupil=.072+.013*sin(t*3.);
 vec3 c=mix(bone,ink,sat(lines)*(.82+.15*no(p*1532.)));
 c=mix(c,vec3(.646,.254,.087),sat(gold)*.96);
 c=mix(c,ink,s(pupil+.001,pupil-.001,r));
 c+=seal(g,.041)*vec3(1.,.812,.41);
 return c;
}
void main(){
 vec2 p=(tex-.5)*ax;
 vec3 c=vec3(.006,.009,.016);
 if(scene==4)c=geometry(p);
 if(scene==7||scene==9){
  float r=length(p);
  float a=atan(p.y,p.x);
  float v=fbm(vec2(1.4*log(r+.022)-u*1.5,3.*abs(a)+r*.5-u*.45));
  float b=fbm(p*3.4+vec2(v,-v)-u*.4);
  vec3 cold=vec3(.088,.194,.266);
  if(scene==9)cold=mix(cold,vec3(.52,.185,.04),u);
  c+=pow(b+.34*v,3.)*cold;
  c+=starfield(rot(.114*u)*p+11.,104.,t)*(.28+.56*b)*ice;
  c+=.34*ivory*starfield(p*1.32,229.,t);
  c+=vec3(.39,.197,.065)*exp(-r*4.)*(.39+v);
 }
 dst=vec4(c,1.);
}
