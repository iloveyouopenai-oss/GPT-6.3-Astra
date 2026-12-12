#version 430
in vec2 tex;
out vec4 dst;
uniform sampler2D raw;
void main(){
 vec3 x=texture(raw,tex).rgb;
 x=max(vec3(0.),min(vec3(2.5),x)-.53);
 dst=vec4(x*x,1.);
}
