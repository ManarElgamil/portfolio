// A linen curtain (WebGL) that opens onto the verses.
import { $, $$, calm, gsap, mix, pin, pointer, seen } from './kit'

export default function linen(nudge) {
  const cu = { o: calm ? 1 : 0 }
  let curtain = () => {}
  const cvs = $('#curtain'),
    g = cvs.getContext('webgl', { alpha: true, premultipliedAlpha: true })
  if (g && !calm) {
    const mk = (t, s) => {
        const o = g.createShader(t)
        g.shaderSource(o, s)
        g.compileShader(o)
        if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(o))
        return o
      },
      pr = g.createProgram()
    g.attachShader(
      pr,
      mk(
        g.VERTEX_SHADER,
        `attribute vec2 p;uniform float o,t,side,cx;varying float f,a,u,v;void main(){u=p.x;v=p.y;a=.35+o*1.1;float w=1.06*(1.-.9*o*(1.-.05*v));float air=sin(t*.9+v*3.+u*2.)*v*v*(.035+.05*o);float x=-1.+u*w;x+=air*u;float d=x*side-cx;x+=exp(-d*d*14.)*.09*v*side*sign(d)*(1.-o);f=u*44.+sin(v*2.4+t*.6)*.8+air*9.;float y=1.02-v*(2.0+.03*sin(f))*(1.-.0*o);gl_Position=vec4(x*side,y,0.,1.);}`
      )
    )
    g.attachShader(
      pr,
      mk(
        g.FRAGMENT_SHADER,
        `precision highp float;varying float f,a,u,v;void main(){float s=.5+.5*cos(f);s=mix(.72,s,min(1.,a));vec3 c=mix(vec3(.86,.70,.64),vec3(1.,.965,.92),s);float w=.985+.015*sin(gl_FragCoord.x*2.1)*sin(gl_FragCoord.y*2.1);float hem=smoothstep(.955,.96,v)*(1.-smoothstep(.963,.968,v));c=c*w-hem*.07;float al=.985;gl_FragColor=vec4(c*al,al);}`
      )
    )
    g.linkProgram(pr)
    g.useProgram(pr)
    const N = 150,
      M = 26,
      q = []
    for (let j = 0; j < M; j++)
      for (let i = 0; i < N; i++) {
        const a = [i / N, j / M],
          b = [(i + 1) / N, j / M],
          c = [i / N, (j + 1) / M],
          d = [(i + 1) / N, (j + 1) / M]
        q.push(...a, ...b, ...c, ...b, ...d, ...c)
      }
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer())
    g.bufferData(g.ARRAY_BUFFER, new Float32Array(q), g.STATIC_DRAW)
    const l = g.getAttribLocation(pr, 'p')
    g.enableVertexAttribArray(l)
    g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0)
    const u = {}
    ;['o', 't', 'side', 'cx'].forEach((k) => (u[k] = g.getUniformLocation(pr, k)))
    const fit = () => {
      const k = Math.min(1.5, devicePixelRatio)
      cvs.width = cvs.clientWidth * k
      cvs.height = cvs.clientHeight * k
      g.viewport(0, 0, cvs.width, cvs.height)
    }
    fit()
    addEventListener('resize', fit)
    curtain = (t) => {
      if (!seen.words) return
      g.clearColor(0, 0, 0, 0)
      g.clear(g.COLOR_BUFFER_BIT)
      g.uniform1f(u.o, cu.o)
      g.uniform1f(u.t, t % 1000)
      g.uniform1f(u.cx, pointer.sx * 2 - 1)
      for (const s of [1, -1]) {
        g.uniform1f(u.side, s)
        g.drawArrays(g.TRIANGLES, 0, q.length / 2)
      }
    }
    const tl = gsap.timeline()
    tl.to(cu, { o: 1, duration: 1, ease: 'power1.inOut' }).to({}, { duration: 0.35 })
    pin('#words', 1.2, tl)
  } else cvs.remove()
  $('#turn').addEventListener('click', () => {
    const l = $$('.leaf'),
      n = l.findIndex((x) => x.classList.contains('on'))
    l[n].classList.remove('on')
    l[(n + 1) % l.length].classList.add('on')
    nudge()
  })
  return curtain
}
