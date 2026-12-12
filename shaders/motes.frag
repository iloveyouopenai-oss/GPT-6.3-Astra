in vec2 rel;
in vec3 col;
flat in float tail;
out vec4 dst;
void main(){
 float y=rel.y*(1.+1.4/tail);
 vec2 q=vec2(rel.x*2.3,y);
 float a=exp(-dot(q,q)*2.6);
 a+=.18*exp(-dot(q,q)*.53);
 dst=vec4(col*a,0.);
}
