in vec2 tex;
out vec4 dst;
void main(){
 vec2 p=(tex-.5)*ax;
 float r=length(p);
 vec3 c=vec3(0.);
 if(scene==1){
   float hit=gauss((t-4.236)/.068);
   c+=flare(p-vec2(-.003,.201-.32*u),.094+.033*beat+.41*hit,.218);
   c+=straw*hit*(.18+exp(-r*4.)*.5);
 }else if(scene==2){
   c+=flare(p-vec2(0.,.043),.32+.17*beat+.37*s(.72,1.,u),.15);
 }else if(scene==3){
   c+=flare(p-vec2(-.006,.018),.223+.11*beat+.15*s(.55,1.,u),.104);
 }else if(scene==5){
   c+=flare(p-vec2(0.,.318),.10+beat*.075,.16)*vec3(1.,.525,.22);
 }else if(scene==6){
   float a=s(.42,.87,u);
   vec2 q=p-vec2(.006,.025+.104*(1.-a));
   c+=flare(q,.14+.22*a+.34*gauss((u-.84)*11.)+.15*beat,.14+.13*a);
   c+=ivory*seal(q,.029+.021*beat);
   c+=.18*straw*line(length(q)-.46*max(.0,u-.68),.00067)*s(.68,.73,u);
 }else if(scene==7){
   c+=flare(p,.36+.22*beat+.14*u,.237);
 }else if(scene==8){
   c+=flare(p,.156+.062*beat+.076*u,.091);
   c+=seal(p,.05)*ivory;
 }else if(scene==9){
   c+=flare(p,.27+u*u*.76+.094*beat,.075+.33*u);
   c+=ivory*seal(p,.041+.12*pow(u,4.));
 }
 dst=vec4(c,0.);
}
