'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

// Diagonal Wash: a live shader from Nes Design (https://nesdesign.co/shaders/grain-002).
// It fills its parent: give the parent `relative overflow-hidden`, put this first and the content after it (`relative`).
// No dependencies. Pauses off screen and in hidden tabs, draws one still frame under prefers-reduced-motion,
// and keeps its CSS background where WebGL is unavailable.
// Licensed for use in your own projects under your Nes Design plan; do not resell or redistribute the file itself.

export type ShaderDiagonalWashPalette = [string, string, string, string];

export interface ShaderDiagonalWashParams {
  seed: number;
  angle: number;
  speed: number;
  bands: number;
  warp: number;
  gx: number;
  gy: number;
  reach: number;
  twin: number;
  grain: number;
  size: number;
}

export interface ShaderDiagonalWashProps {
  palette?: ShaderDiagonalWashPalette;
  params?: Partial<ShaderDiagonalWashParams>;
  radius?: number;
  hero?: number;
  className?: string;
}

export const DEFAULT_DIAGONAL_WASH_PALETTE: ShaderDiagonalWashPalette = [
  '#f0b8a6',
  '#e8cd98',
  '#ffe0c3',
  '#0012e0',
];

export const DEFAULT_DIAGONAL_WASH_PARAMS: ShaderDiagonalWashParams = {
  seed: 133,
  angle: 0.7,
  speed: 0.45,
  bands: 0.5,
  warp: 0.35,
  gx: 0.9,
  gy: 0.6,
  reach: 0.8,
  twin: 0.3,
  grain: 0.39,
  size: 1,
};

const VERT = 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }';

const FRAG = `precision highp float;
uniform vec4 uRect;
uniform vec3 uC0, uC1, uC2, uC3;
uniform float uTime, uRadius, uHero, uDpr;
uniform float u_seed;
uniform float u_angle;
uniform float u_speed;
uniform float u_bands;
uniform float u_warp;
uniform float u_gx;
uniform float u_gy;
uniform float u_reach;
uniform float u_twin;
uniform float u_grain;
uniform float u_size;
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<3;i++){v+=a*noise(p);p=p*2.03+13.7;a*=.5;}return v; }

vec3 colour(vec2 uv, vec2 p, float t, float seed){
  // Grain: one random value per pixel cell, cross-faded to the next set every second or so: it shimmers, it never swims.
  vec2 cell=floor(gl_FragCoord.xy/u_size);
  float step=floor(t*1.2);
  float g=mix(hash(cell+step*17.3),hash(cell+(step+1.)*17.3),smoothstep(0.,1.,fract(t*1.2)))-.5;
  float push=g*u_grain*.4; // the grain moves the blend, so transitions break up into grain
  float bend=(fbm(p*.7+vec2(seed,t*.04))-.5)*1.6*u_warp;
  float wash=.5+.5*sin((p.y*u_bands+bend+.2*sin(t*.3+seed))*3.1416+push*3.);
  vec2 c=vec2(u_gx,u_gy)+.12*vec2(sin(t*.25+seed),cos(t*.21+seed)); // the glows drift a little
  float near=exp(-dot(p-c,p-c)/(u_reach*u_reach))+push;
  float far=u_twin*exp(-dot(p+c,p+c)/(u_reach*u_reach))+push*u_twin;
  vec3 col=mix(uC0,uC1,wash);
  col=mix(col,uC2,clamp(near,0.,1.));
  col=mix(col,uC3,clamp(far,0.,1.));
  return col+g*u_grain*.14; // and a film of it over everything
}

void main(){
  vec2 uv=(gl_FragCoord.xy-uRect.xy)/uRect.zw;
  vec2 p=(uv-.5)*vec2(mix(uRect.z/uRect.w,2.5,uHero),1.)*1.;
  float angle=u_angle;
  float c=cos(angle), s=sin(angle); p=mat2(c,-s,s,c)*p;
  float t=uTime*u_speed;
  float seed=u_seed;
  vec3 col=colour(uv,p,t,seed);
  vec2 edge=abs((uv-.5)*uRect.zw)-uRect.zw*.5+uRadius;
  float alpha=uRadius<.5 ? 1. : 1.-smoothstep(-1.,1.,length(max(edge,0.))-uRadius);
  gl_FragColor=vec4(col,alpha);
}`;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  return [
    parseInt(full.slice(0, 2), 16) / 255,
    parseInt(full.slice(2, 4), 16) / 255,
    parseInt(full.slice(4, 6), 16) / 255,
  ];
}

export default function ShaderDiagonalWash({
  palette = DEFAULT_DIAGONAL_WASH_PALETTE,
  params,
  radius = 0,
  hero = 0,
  className,
}: ShaderDiagonalWashProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const requestDrawRef = useRef<(() => void) | null>(null);

  const [c0, c1, c2, c3] = palette;

  const mergedParams: ShaderDiagonalWashParams = {
    ...DEFAULT_DIAGONAL_WASH_PARAMS,
    ...params,
  };

  const configRef = useRef({
    palette,
    params: mergedParams,
    radius,
    hero,
  });

  configRef.current = {
    palette,
    params: mergedParams,
    radius,
    hero,
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Create canvas per mount so React 18 Strict Mode double-mount always gets a fresh WebGL context.
    const canvas = document.createElement('canvas');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    root.appendChild(canvas);
    root.dataset.live = '';

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
    });

    if (!gl) {
      return () => {
        delete root.dataset.live;
        if (canvas.parentNode === root) root.removeChild(canvas);
      };
    }

    const compileShader = (type: number, source: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERT);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();

    if (!vs || !fs || !program) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      if (program) gl.deleteProgram(program);
      return () => {
        delete root.dataset.live;
        if (canvas.parentNode === root) root.removeChild(canvas);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      };
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return () => {
        delete root.dataset.live;
        if (canvas.parentNode === root) root.removeChild(canvas);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      };
    }

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );

    const attr = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);

    const uniformLocations = new Map<string, WebGLUniformLocation | null>();
    const u = (name: string) => {
      if (!uniformLocations.has(name)) {
        uniformLocations.set(name, gl.getUniformLocation(program, name));
      }
      return uniformLocations.get(name) ?? null;
    };

    const syncUniforms = () => {
      const cfg = configRef.current;
      (
        Object.entries(cfg.params) as [keyof ShaderDiagonalWashParams, number][]
      ).forEach(([key, value]) => {
        gl.uniform1f(u('u_' + key), value);
      });
      cfg.palette.forEach((hex, i) => {
        gl.uniform3fv(u('uC' + i), hexToRgb(hex));
      });
      gl.uniform1f(u('uRadius'), cfg.radius);
      gl.uniform1f(u('uHero'), cfg.hero);
    };

    syncUniforms();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let time = reduced ? 3.7 : 0;
    let last = 0;
    let raf = 0;
    let visible = false;

    const draw = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      if (!reduced) {
        time += Math.min(0.05, (now - (last || now)) / 1000);
      }
      last = now;

      syncUniforms();
      gl.viewport(0, 0, w, h);
      gl.uniform4f(u('uRect'), 0, 0, w, h);
      gl.uniform1f(u('uTime'), time);
      gl.uniform1f(u('uDpr'), dpr);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    const request = () => {
      if (!raf && visible && !document.hidden) {
        raf = requestAnimationFrame(draw);
      }
    };

    requestDrawRef.current = request;

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    const sized = new ResizeObserver(request);
    seen.observe(root);
    sized.observe(root);
    document.addEventListener('visibilitychange', request);

    return () => {
      requestDrawRef.current = null;
      cancelAnimationFrame(raf);
      seen.disconnect();
      sized.disconnect();
      document.removeEventListener('visibilitychange', request);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      delete root.dataset.live;
      if (canvas.parentNode === root) {
        root.removeChild(canvas);
      }
    };
  }, []);

  // Re-render when props change (useful for live customization and reduced-motion mode).
  useEffect(() => {
    requestDrawRef.current?.();
  }, [
    c0,
    c1,
    c2,
    c3,
    mergedParams.seed,
    mergedParams.angle,
    mergedParams.speed,
    mergedParams.bands,
    mergedParams.warp,
    mergedParams.gx,
    mergedParams.gy,
    mergedParams.reach,
    mergedParams.twin,
    mergedParams.grain,
    mergedParams.size,
    radius,
    hero,
  ]);

  return (
    <div
      ref={rootRef}
      data-nd-gradient="grain-002-17wu4gf"
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 z-0 overflow-hidden',
        className
      )}
      style={{
        background: `radial-gradient(120% 90% at 20% 20%, ${c1}, transparent 60%), radial-gradient(100% 80% at 90% 90%, ${c2}, transparent 55%), ${c0}`,
      }}
    />
  );
}
