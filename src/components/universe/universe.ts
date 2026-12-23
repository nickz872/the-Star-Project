// The original GLSL source remains byte-for-byte identical to js/shader.js.
// This typed browser adapter retains the original timing, pixel cap and fallback.
import { VS, FS } from "./shader";

export type Origin = { x: number; y: number };
export type PlayOptions = { reverse?: boolean; commit: () => void; origin?: Origin; signal?: AbortSignal };
type Uniforms = Record<"Z"|"uH"|"uA"|"uC"|"uK"|"uDc"|"uP"|"uT"|"uD", WebGLUniformLocation | null>;
const ease = (x: number) => x*x*(3-2*x);
const clamp = (x: number) => Math.max(0, Math.min(1, x));

export function createUniverse(canvas: HTMLCanvasElement, fallback: HTMLElement) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let gl: WebGLRenderingContext | null = null;
  let uniforms: Uniforms | null = null;
  let program: WebGLProgram | null = null;
  let buffer: WebGLBuffer | null = null;
  let textures: WebGLTexture[] = [];
  let lost = false;
  const endpointColors = [[6,7,20,255],[13,16,36,255]];
  function release() {
    if (gl && !lost) {
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
      textures.forEach(texture => gl?.deleteTexture(texture));
    }
    program=null; buffer=null; textures=[]; uniforms=null;
  }
  function setup() {
    release();
    try {
      const ctx = canvas.getContext("webgl",{alpha:false,antialias:false,powerPreference:"high-performance"});
      if (!ctx || ctx.isContextLost()) { gl=null; return; }
      gl=ctx;
      const compile = (type: number, source: string) => {
        const shader=ctx.createShader(type);
        if(!shader) throw new Error("Unable to allocate shader");
        ctx.shaderSource(shader,source);ctx.compileShader(shader);
        if(!ctx.getShaderParameter(shader,ctx.COMPILE_STATUS)){
          const info=ctx.getShaderInfoLog(shader);ctx.deleteShader(shader);throw new Error(info??"Shader compilation failed");
        }
        return shader;
      };
      program=ctx.createProgram();if(!program) throw new Error("Unable to allocate program");
      const vs=compile(ctx.VERTEX_SHADER,VS),fs=compile(ctx.FRAGMENT_SHADER,FS);
      ctx.attachShader(program,vs);ctx.attachShader(program,fs);ctx.linkProgram(program);
      ctx.deleteShader(vs);ctx.deleteShader(fs);
      if(!ctx.getProgramParameter(program,ctx.LINK_STATUS))throw new Error(ctx.getProgramInfoLog(program)??"Link failed");
      ctx.useProgram(program);
      buffer=ctx.createBuffer();if(!buffer)throw new Error("Unable to allocate buffer");
      ctx.bindBuffer(ctx.ARRAY_BUFFER,buffer);
      ctx.bufferData(ctx.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),ctx.STATIC_DRAW);
      const attr=ctx.getAttribLocation(program,"a");ctx.enableVertexAttribArray(attr);ctx.vertexAttribPointer(attr,2,ctx.FLOAT,false,0,0);
      const linkedProgram=program;
      const names=["Z","uH","uA","uC","uK","uDc","uP","uT","uD"] as const;
      uniforms=Object.fromEntries(names.map(name=>[name,ctx.getUniformLocation(linkedProgram,name)])) as Uniforms;
      endpointColors.forEach((color,i)=>{
        const texture=ctx.createTexture();if(!texture)throw new Error("Unable to allocate texture");
        textures.push(texture);ctx.activeTexture(ctx.TEXTURE0+i);ctx.bindTexture(ctx.TEXTURE_2D,texture);
        for(const [p,v] of [[ctx.TEXTURE_WRAP_S,ctx.CLAMP_TO_EDGE],[ctx.TEXTURE_WRAP_T,ctx.CLAMP_TO_EDGE],[ctx.TEXTURE_MIN_FILTER,ctx.LINEAR],[ctx.TEXTURE_MAG_FILTER,ctx.LINEAR]])ctx.texParameteri(ctx.TEXTURE_2D,p,v);
        ctx.texImage2D(ctx.TEXTURE_2D,0,ctx.RGBA,1,1,0,ctx.RGBA,ctx.UNSIGNED_BYTE,new Uint8Array(color));
      });
      ctx.uniform1i(uniforms.uH,0);ctx.uniform1i(uniforms.uA,1);ctx.uniform3f(uniforms.uK,.22,.43,.96);ctx.uniform1f(uniforms.uD,1);
    } catch {release();gl=null;}
  }
  const onLost=(e:Event)=>{e.preventDefault();lost=true;};
  const onRestored=()=>{lost=false;gl=null;uniforms=null;program=null;buffer=null;textures=[];setup();};
  canvas.addEventListener("webglcontextlost",onLost);
  canvas.addEventListener("webglcontextrestored",onRestored);
  setup();

  async function play({reverse=false,commit,origin,signal}:PlayOptions) {
    let committed=false;
    const commitOnce=()=>{if(!committed&&!signal?.aborted){committed=true;commit();}};
    if(signal?.aborted)return;
    if(reduce.matches){commitOnce();return;}
    async function playFallback(){
      if(signal?.aborted)return;
      if(reduce.matches||typeof fallback.animate!=="function"){commitOnce();return;}
      fallback.hidden=false;document.body.classList.add("transitioning");
      let timer:ReturnType<typeof setTimeout>|undefined;
      let animation:Animation|undefined;
      const stop=()=>animation?.cancel();
      const stopForMotion=()=>{if(reduce.matches)stop();};
      try {
        animation=fallback.animate([{opacity:0,offset:0},{opacity:1,offset:.33},{opacity:1,offset:.65},{opacity:0,offset:1}],{duration:1500,easing:"ease-in-out"});
        reduce.addEventListener?.("change",stopForMotion);signal?.addEventListener("abort",stop,{once:true});
        timer=setTimeout(commitOnce,750);
        await animation.finished.catch(()=>{});
      } finally {
        clearTimeout(timer);commitOnce();reduce.removeEventListener?.("change",stopForMotion);signal?.removeEventListener("abort",stop);
        fallback.hidden=true;document.body.classList.remove("transitioning");
      }
    }
    const ctx=gl,u=uniforms;
    if(!ctx||!u||lost){await playFallback();return;}
    const activeCtx:WebGLRenderingContext=ctx,activeUniforms:Uniforms=u;
    const duration=reverse?3200:4200;
    canvas.hidden=false;document.body.classList.add("transitioning");
    try {
      const w=Math.max(canvas.clientWidth,1),h=Math.max(canvas.clientHeight,1);
      const ratio=Math.min(devicePixelRatio||1,1.5,1400/Math.max(w,h));
      canvas.width=Math.max(1,Math.round(w*ratio));canvas.height=Math.max(1,Math.round(h*ratio));
      const long=Math.max(w,h),z:[number,number]=[844*w/long,844*h/long];
      const x=origin?(origin.x/innerWidth)*z[0]:z[0]/2,y=origin?(origin.y/innerHeight)*z[1]:z[1]/2;
      ctx.uniform2f(u.Z,...z);ctx.uniform2f(u.uC,x,y);ctx.uniform2f(u.uDc,z[0]/2,z[1]/2);
      const start=performance.now();
      await new Promise<void>((resolve,reject)=>{
        let raf=0;
        const stop=()=>{cancelAnimationFrame(raf);signal?.removeEventListener("abort",stop);resolve();};
        signal?.addEventListener("abort",stop,{once:true});
        function frame(now:number){
          try{
            if(signal?.aborted||lost||reduce.matches){stop();return;}
            const t=clamp((now-start)/duration);
            if(t>=.53)commitOnce();
            activeCtx.viewport(0,0,canvas.width,canvas.height);
            activeCtx.uniform1f(activeUniforms.uP,reverse?1-t:t);activeCtx.uniform1f(activeUniforms.uT,(now-start)/1000);
            activeCtx.drawArrays(activeCtx.TRIANGLES,0,3);
            canvas.style.opacity=String(ease(clamp(t/.13))*ease(clamp((1-t)/.13)));
            if(t<1)raf=requestAnimationFrame(frame);else stop();
          }catch(e){signal?.removeEventListener("abort",stop);reject(e);}
        }
        raf=requestAnimationFrame(frame);
      });
    } catch {
      lost=true;
    } finally {
      canvas.style.opacity="0";canvas.hidden=true;document.body.classList.remove("transitioning");
    }
    if(lost&&!committed&&!signal?.aborted){await playFallback();return;}
    commitOnce();
  }

  return {play, dispose(){
    canvas.removeEventListener("webglcontextlost",onLost);canvas.removeEventListener("webglcontextrestored",onRestored);
    release();
  }};
}
