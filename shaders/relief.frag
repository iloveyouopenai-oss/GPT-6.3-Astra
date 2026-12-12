in vec2 coord;
in vec3 vP;
in float fog;
out vec4 dst;
void main(){
 vec3 col=imageAt(coord);
 float y=coord.y,x=coord.x*asp;
 vec2 p=coord*ax;
 float d=length(p),l=lum(col);
 if(scene==1){
  float falls=fbm(vec2(x*35.+.8*no(p*6.),y*4.+t*3.2));
  float spindrift=fbm(p*vec2(11.,14.)+vec2(sign(x)*(-u*.8),t*.29));
  float air=pow(sat(spindrift+falls*.37-.226),3.0)*s(.11,.8,abs(x))*s(.47,.15,abs(y));
  float flick=.13*pow(sat(falls),2.)*s(.05,.13,abs(x));
  col*=.90+.14*beat+flick;
  col+=vec3(.76,.89,1.)*(air*.55+flick*.86*s(.09,.39,l));
  col+=straw*gauss((u-.765)/.056)*.3*exp(-4.*abs(x))*s(-.27,-.14,y);
  col+=vec3(.44,.71,.74)*s(.64,.91,u)*.09*spindrift;
 }else if(scene==2){
  col=pow(col,vec3(1.25))*1.06;
  col+=straw*(.063+.105*beat)*exp(-4.*d);
 }else if(scene==3){
  vec2 q=p+vec2(.003,-.026);
  float r=length(q);
  float a=atan(q.y,q.x);
  vec3 ray=normalize(vP);
  vec3 n=normalize(vec3(q*.844,-sqrt(max(.01,1.-dot(q,q)*.712))));
  vec3 v=reflect(ray,n);
  float shine=pow(max(.0,dot(v,normalize(vec3(.5-.6*u,.43,-1.)))),185.);
  float mir=gauss((v.y+.042-.11*v.x)*99.)*s(.9,.075,abs(v.x));
  col*=.84+.26*beat+.16*s(.45,.96,u);
  col+=.12*ice*gauss((r-.169)/.074)+straw*shine*.28;
  col+=ivory*mir*(.045+.085*beat);
  float m=gauss((r-(.139+.162*u*u))/.0011)*s(1.,.43,u)*(.6+.31*sin(a*60.+t*5.));
  col+=straw*.55*m;
  col+=.35*vec3(.45,.73,1.)*starfield(v.xy+12.,45.,t)*s(.19,.12,r);
 }else if(scene==5){
  float b=fbm(vec2(x*9.-t,y*13.-t*1.7));
  col=pow(col,vec3(1.24,1.17,1.22))*vec3(.88,.851,.89)*(.88+.18*b+.12*beat);
  col+=vec3(1.,.29,.041)*(.008+.16*pow(b,3.))*s(-.18,-.4,y);
  col+=col*vec3(.49,.42,.28)*gauss((u-.60)*21.);
 }else if(scene==6){
  float hit=s(.46,.82,u);
  col=col*mix(vec3(.62,.73,.92),vec3(1.06,1.08,1.04),hit);
  col+=col*exp(-4.*d)*(.61+beat*.35);
 }else if(scene==8){
  col=col*(.78+.18*beat+.24*u)+straw*.067*fbm(p*6.+t)*s(.09,.4,d);
  col*=.87+.19*cos(3.*atan(p.y,p.x)-t*2.);
 }
 dst=vec4(col,1.);
}
