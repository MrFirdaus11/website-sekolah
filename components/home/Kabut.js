'use client'

import { useEffect, useRef } from 'react'

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FRAG = `precision highp float;
uniform vec2 R;uniform float T,S;uniform vec3 C;
float acak(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float halus(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(acak(i),acak(i+vec2(1,0)),f.x),mix(acak(i+vec2(0,1)),acak(i+vec2(1,1)),f.x),f.y);}
float lapis(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<4;i++){v+=a*halus(p);p=m*p+5.3;a*=.5;}return v;}
void main(){vec2 u=gl_FragCoord.xy/R;vec2 p=vec2(u.x*R.x/R.y,u.y)*2.1;float t=T*.045;
float w=lapis(p*.9+vec2(t,-t*.5));float d=lapis(p*1.25+w*1.5+vec2(-t*1.3,t*.25));
float tinggi=mix(.30,1.02,S);float y=u.y+(d-.5)*mix(.42,.6,S);
float a=1.-smoothstep(-.02,tinggi,y);a=pow(a,mix(1.5,.75,S));
a=clamp(a*(.62+d*.8),0.,1.);vec3 c=min(C*(.985+.05*d),1.);gl_FragColor=vec4(c*a,a);}`

// Kabut di kaki gedung. `naik` (0–1) menebalkan kabut saat gedung berganti jam.
export default function Kabut({ kendali }) {
  const kanvas = useRef(null)

  useEffect(() => {
    const el = kanvas.current
    const gl = el.getContext('webgl', { premultipliedAlpha: true, antialias: false })
    if (!gl) return
    const buat = (jenis, isi) => {
      const s = gl.createShader(jenis)
      gl.shaderSource(s, isi)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()
    gl.attachShader(prog, buat(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, buat(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const p = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(p)
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
    const U = Object.fromEntries(['R', 'T', 'S', 'C'].map((n) => [n, gl.getUniformLocation(prog, n)]))

    const diam = matchMedia('(prefers-reduced-motion: reduce)').matches
    let id = 0
    let tampak = true
    const ukur = () => {
      const k = Math.min(1, (innerWidth < 700 ? 420 : 820) / el.clientWidth)
      el.width = Math.max(1, Math.round(el.clientWidth * k))
      el.height = Math.max(1, Math.round(el.clientHeight * k))
      gl.viewport(0, 0, el.width, el.height)
      gambar(performance.now())
    }
    const gambar = (now) => {
      const { naik, warna } = kendali.current
      gl.uniform2f(U.R, el.width, el.height)
      gl.uniform1f(U.T, (diam ? 40000 : now + 40000) / 1000)
      gl.uniform1f(U.S, naik)
      gl.uniform3f(U.C, ...warna)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const putar = (now) => {
      gambar(now)
      id = tampak ? requestAnimationFrame(putar) : 0
    }
    const ro = new ResizeObserver(ukur)
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => {
      tampak = e.isIntersecting
      if (tampak && !id) id = requestAnimationFrame(putar)
    })
    io.observe(el)
    el.classList.add('is-hidup')
    return () => {
      cancelAnimationFrame(id)
      ro.disconnect()
      io.disconnect()
    }
  }, [kendali])

  return <canvas ref={kanvas} className="kabut" aria-hidden="true" />
}
