// The sky of the first scene, and the window light behind the verses (WebGL).
import { $, calm, clamp, mix, pointer, seen, small, sun } from './kit'
import plain from './plain'
import { sky } from './sky'

export default function light() {
  const cv = $('#light'),
    gl = cv.getContext('webgl', { antialias: false, alpha: false })
  let U = {}
  let spare = null // the plain sky, while WebGL is missing
  function build() {
    U = {}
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
      sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}')
    )
    gl.attachShader(
      P,
      sh(
        gl.FRAGMENT_SHADER,
        `precision highp float;varying vec2 v;uniform float asp,t,room,day;uniform vec2 sun,cur;uniform float rise,sr,moon;uniform vec3 C[7],glow;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fog(vec2 p){return n(p)*.55+n(p*2.1+5.)*.3+n(p*4.3+9.)*.15;}
 vec3 c3(float r,float g,float b){return vec3(r,g,b)/255.;}
 vec3 sky(vec2 s){float y=v.y-sun.y;vec3 c=mix(C[0],C[1],smoothstep(0.,.32,y));c=mix(c,C[2],smoothstep(.2,.95,y));
  float f=fog(vec2(s.x*1.1+t*.015+y*1.7,y*3.4+s.x*.5));c=mix(c,C[3],smoothstep(.45,.85,f)*.45*smoothstep(-.02,.2,y));
  vec2 d=s-vec2((sun.x-.5)*asp,sun.y-.5+rise);float r=length(d);c+=glow*exp(-r*3.1);c=mix(c,vec3(1.,.93,.78),exp(-r*r*46.)*.75);float up=smoothstep(-.001,.003,y);c=mix(c,C[4],smoothstep(sr+.002,sr-.002,r)*.62*up);
  vec2 m=s-vec2(.36*asp,moon);c=mix(c,vec3(1.,.97,.93),step(.01,moon)*.85*smoothstep(.042,.039,length(m))*smoothstep(.037,.041,length(m+vec2(.018,-.008))));
  vec3 w=mix(C[5],C[6],smoothstep(0.,-.45,y));float g=.5+.25*sin(y*190.+sin(s.x*9.+t*.4)*1.6+t*.5)+.25*sin(y*83.-s.x*5.+t*.3);w+=vec3(.12,.08,.02)*exp(-d.x*d.x*14.)*smoothstep(.45,.9,g)*1.3*smoothstep(-.5,0.,y);return mix(w,c,up);}
 vec3 wall(vec2 s){float a=.34-day*.14+(cur.x-.5)*.07;vec2 q=vec2(s.x+s.y*a+.05+(cur.x-.5)*.09,s.y+s.x*.2-.14+day*.3+(cur.y-.5)*.05);float e=.03+.012*sin(t*.3),w=0.;for(int i=0;i<4;i++){float x=-1.02+float(i)*.46;w+=smoothstep(x-e,x+e,q.x)*(1.-smoothstep(x+.4-e,x+.4+e,q.x));}
  float k=fract(q.y/.35);w*=1.-.92*(1.-smoothstep(.0,.13,min(k,1.-k)));w*=.86+.14*smoothstep(.3,.7,fog(s*2.+t*.05));vec3 sd=mix(c3(218.,189.,170.),c3(228.,208.,188.),day),lt=mix(c3(250.,226.,200.),c3(255.,243.,224.),day);return mix(sd,lt,clamp(w,0.,1.)*.92+.06)*(.985+.03*fog(s*140.));}
 void main(){vec2 s=(v-.5)*vec2(asp,1.);vec3 c=mix(sky(s),wall(s),room);gl_FragColor=vec4(c+(h(v*811.+fract(t))-.5)*.008,1.);}`
      )
    )
    gl.linkProgram(P)
    gl.useProgram(P)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.bindAttribLocation(P, 0, 'p')
    const loc = gl.getAttribLocation(P, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    for (const k of ['asp', 't', 'room', 'day', 'sun', 'cur', 'rise', 'sr', 'moon', 'C', 'glow'])
      U[k] = gl.getUniformLocation(P, k)
    gl.uniform3fv(
      U.C,
      sky.colours.flatMap((c) => c.split(',').map((v) => v / 255))
    )
    gl.uniform3fv(U.glow, sky.glow)
    gl.uniform1f(U.moon, sky.moon || 0)
  }
  const goPlain = () => {
    spare ??= plain(cv)
    cv.style.visibility = 'hidden'
  }
  if (gl) build()
  else goPlain()
  // A browser can take the graphics chip away at any time, and sometimes gives it back.
  cv.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    goPlain()
  })
  cv.addEventListener('webglcontextrestored', () => {
    build()
    size()
    spare?.remove()
    spare = null
    cv.style.visibility = ''
  })

  function draw(t) {
    if (!(seen.top || seen.ayah || seen.words)) return
    if (spare) return spare.draw()
    const H = innerHeight,
      W = innerWidth
    gl.uniform1f(U.asp, W / H)
    gl.uniform1f(U.t, calm ? 0 : t % 1000)
    gl.uniform1f(U.room, seen.top ? 0 : 1)
    gl.uniform1f(U.day, seen.words ? 0.75 : 0.35)
    gl.uniform2f(U.sun, sky.x, 0.32)
    gl.uniform1f(U.rise, sun.rise)
    gl.uniform1f(U.sr, (small() ? 0.12 : 0.17) * sky.size)
    gl.uniform2f(U.cur, pointer.sx, pointer.sy)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  function size() {
    const k = Math.min(1, 1100 / Math.max(innerWidth, innerHeight))
    cv.width = innerWidth * k
    cv.height = innerHeight * k
    gl?.viewport(0, 0, cv.width, cv.height)
  }
  addEventListener('resize', size)
  size()
  return draw
}
