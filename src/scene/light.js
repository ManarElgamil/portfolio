// Sunrise over water on the home page, turning into window light on a warm wall.
import { sunR } from './drawings'
import { calm, clamp, smoothstep } from './util'
export function createLight(cv) {
  const gl = cv.getContext('webgl', { antialias: false, alpha: false })
  const U = {}
  let room = 0,
    hz = 0.3
  if (gl) {
    const sh = (t, s) => {
        const o = gl.createShader(t)
        gl.shaderSource(o, s)
        gl.compileShader(o)
        if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o))
        return o
      },
      P = gl.createProgram()
    gl.attachShader(
      P,
      sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}'),
    )
    gl.attachShader(
      P,
      sh(
        gl.FRAGMENT_SHADER,
        `precision highp float;varying vec2 v;uniform float asp,t,room,day;uniform vec2 sun,cur;uniform float rise,sr;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fog(vec2 p){return n(p)*.55+n(p*2.1+5.)*.3+n(p*4.3+9.)*.15;}
 vec3 c3(float r,float g,float b){return vec3(r,g,b)/255.;}
 vec3 sky(vec2 s){float y=v.y-sun.y;vec3 lo=c3(255.,226.,190.),md=c3(250.,206.,186.),hi=mix(c3(222.,205.,222.),c3(214.,226.,234.),day);vec3 c=mix(lo,md,smoothstep(0.,.32,y));c=mix(c,hi,smoothstep(.2,.95,y));
  float f=fog(vec2(s.x*1.1+t*.015+y*1.7,y*3.4+s.x*.5));c=mix(c,c3(255.,240.,222.),smoothstep(.45,.85,f)*.45*smoothstep(-.02,.2,y));
  vec2 d=s-vec2((sun.x-.5)*asp,sun.y-.5+rise);float r=length(d);c+=vec3(.34,.17,.02)*exp(-r*3.1);c=mix(c,vec3(1.,.93,.78),exp(-r*r*46.)*.75);float up=smoothstep(-.001,.003,y);c=mix(c,c3(255.,214.,146.),smoothstep(sr+.002,sr-.002,r)*.62*up);
  vec3 w=mix(c3(244.,205.,184.),c3(246.,226.,206.),smoothstep(0.,-.45,y));float g=.5+.25*sin(y*190.+sin(s.x*9.+t*.4)*1.6+t*.5)+.25*sin(y*83.-s.x*5.+t*.3);w+=vec3(.12,.08,.02)*exp(-d.x*d.x*14.)*smoothstep(.45,.9,g)*1.3*smoothstep(-.5,0.,y);return mix(w,c,up);}
 vec3 wall(vec2 s){float a=.34-day*.14+(cur.x-.5)*.07;vec2 q=vec2(s.x+s.y*a+.05+(cur.x-.5)*.09,s.y+s.x*.2-.14+day*.3+(cur.y-.5)*.05);float e=.03+.012*sin(t*.3),w=0.;for(int i=0;i<4;i++){float x=-1.02+float(i)*.46;w+=smoothstep(x-e,x+e,q.x)*(1.-smoothstep(x+.4-e,x+.4+e,q.x));}
  float k=fract(q.y/.35);w*=1.-.92*(1.-smoothstep(.0,.13,min(k,1.-k)));w*=.86+.14*smoothstep(.3,.7,fog(s*2.+t*.05));vec3 sd=mix(c3(218.,189.,170.),c3(228.,208.,188.),day),lt=mix(c3(250.,226.,200.),c3(255.,243.,224.),day);return mix(sd,lt,clamp(w,0.,1.)*.92+.06)*(.985+.03*fog(s*140.));}
 void main(){vec2 s=(v-.5)*vec2(asp,1.);vec3 c=mix(sky(s),wall(s),room);gl_FragColor=vec4(c+(h(v*811.+fract(t))-.5)*.008,1.);}`,
      ),
    )
    gl.linkProgram(P)
    gl.useProgram(P)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(P, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    for (const k of ['asp', 't', 'room', 'day', 'sun', 'cur', 'rise', 'sr']) U[k] = gl.getUniformLocation(P, k)
  }
  function paint(t, dt, { sx, sy }, home) {
    if (!gl) return
    const H = innerHeight,
      W = innerWidth,
      y = scrollY,
      p = y / Math.max(1, document.body.scrollHeight - H),
      sun = home && document.querySelector('[data-m=sun]')?.getBoundingClientRect(),
      inn = !home
    if (sun) hz = 1 - (sun.top + sun.height / 2) / H
    const want = inn ? 1 : smoothstep(0.45, 1, y / H)
    room = calm() || t < 0.2 ? want : room + (want - room) * (1 - Math.exp(-dt * 4))
    gl.uniform1f(U.asp, W / H)
    gl.uniform1f(U.t, calm() ? 0 : t % 1000)
    gl.uniform1f(U.room, room)
    gl.uniform1f(U.day, smoothstep(0.08, 0.95, p))
    gl.uniform2f(U.sun, 0.5, hz)
    gl.uniform1f(U.rise, calm() ? 0 : -0.09 * Math.pow(1 - clamp(t / 4), 3))
    gl.uniform1f(U.sr, (sunR() - 7) / H)
    gl.uniform2f(U.cur, sx, sy)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  function size() {
    const k = Math.min(1, 1100 / Math.max(innerWidth, innerHeight))
    cv.width = innerWidth * k
    cv.height = innerHeight * k
    gl?.viewport(0, 0, cv.width, cv.height)
  }
  return { paint, size }
}
