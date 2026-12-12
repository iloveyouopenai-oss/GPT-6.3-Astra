in vec2 page;
in vec3 pcam;
in float variant,gate;
out vec4 dst;
void main(){
 vec3 normal=normalize(cross(dFdx(pcam),dFdy(pcam)));
 vec2 q=page-.5;
 vec2 g=q*vec2(.715,1.);
 vec3 light=normalize(vec3(.0,.0,15.)-pcam);
 float bright=abs(dot(light,normal))*.51+.118+.61*pow(sat(1.-length(pcam.xy)*.31),2.);
 float r=length(g),a=atan(g.y,g.x);
 float w=max(.001,fwidth(r));
 vec2 b=abs(q);
 float rect=max(b.x,b.y);
 float rim=s(w+.003,.001,abs(rect-.439))+.56*s(w+.002,.0007,abs(rect-.447));
 float v=fbm(vec2(page.x,page.y*.45)*27.+12.*variant);
 float map=step(variant,.49);
 float l=texture(prints,vec2((page.x+map)*.5,1.-page.y)).r;
 if(map>.5){
   vec2 m=g-vec2(0.,.071);
   float d=length(m);
   float k=floor(4.+3.*variant);
   float ink=0.;
   for(int i=0;i<6;i++){
      vec2 j=rot(float(i)*PI/6.)*m;
      ink+=s(.0028+w,.0001,abs(length(j-vec2(.103,0.))-.103));
      ink+=s(.0028+w,.0001,abs(length(j+vec2(.103,0.))-.103));
   }
   ink+=s(.003,.0,abs(d-.212))+s(.002,.0,abs(d-.231));
   ink+=seal(m,.055);
   ink+=s(.217,.214,d)*s(.93,.96,sin(atan(m.y,m.x)*96.))*s(.198,.21,d);
   l+=ink*s(.02,.002,w)*.62;
 }
 vec3 c=mix(vec3(.82,.787,.68),vec3(1.,.876,.635),v);
 c=mix(c,vec3(.227,.126,.051),sat(l+rim*.42));
 c*=bright*1.19;
 c+=vec3(.41,.32,.186)*s(.48,.5,rect)+straw*.21*pow(sat(dot(normal,light)),9.);
 c=mix(c,vec3(.257,.207,.116),s(12.,24.,pcam.z));
 dst=vec4(c*(.39+.61*gate),1.);
}
