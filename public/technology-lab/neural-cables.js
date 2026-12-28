(() => {
  "use strict";

  const stage = document.querySelector(".neural-stage");
  if (!stage) return;

  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const mobileQuery = window.matchMedia?.("(max-width: 700px)");
  const coarse = window.matchMedia?.("(pointer: coarse)").matches;
  const canvas = document.createElement("canvas");
  canvas.className = "neural-cable-field";
  canvas.setAttribute("aria-hidden", "true");
  stage.insertBefore(canvas, stage.firstChild);

  const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
  if (!ctx) return;

  let width = 0, height = 0, dpr = 1, raf = 0, time = 0, last = performance.now();
  let cables = [], junctions = [], sparks = [];
  const TAU = Math.PI * 2;
  const rand = (a,b) => a + Math.random()*(b-a);
  const clamp = (n,a,b) => Math.max(a, Math.min(b,n));
  const lerp = (a,b,t) => a+(b-a)*t;

  function cubic(path, t) {
    const u = 1-t;
    return {
      x: u*u*u*path.sx + 3*u*u*t*path.c1x + 3*u*t*t*path.c2x + t*t*t*path.ex,
      y: u*u*u*path.sy + 3*u*u*t*path.c1y + 3*u*t*t*path.c2y + t*t*t*path.ey
    };
  }

  function makePath(sx, sy, ex, ey, bendScale, opts={}) {
    const dx = ex-sx, dy = ey-sy;
    const len = Math.max(Math.hypot(dx,dy),1);
    const nx = -dy/len, ny = dx/len;
    const bendA = rand(-bendScale,bendScale) * (opts.branch ? .55 : 1);
    const bendB = rand(-bendScale,bendScale) * (opts.branch ? .4 : .72);
    const c1 = { x: sx+dx*rand(.18,.40)+nx*bendA, y: sy+dy*rand(.18,.40)+ny*bendA };
    const c2 = { x: sx+dx*rand(.58,.82)-nx*bendB, y: sy+dy*rand(.58,.82)-ny*bendB };
    return {
      sx,sy,c1x:c1.x,c1y:c1.y,c2x:c2.x,c2y:c2.y,ex,ey,
      width: rand(opts.branch ? .28 : .42, opts.branch ? .72 : 1.2),
      alpha: rand(opts.branch ? .055 : .09, opts.branch ? .17 : .31),
      phase: rand(0,1), speed: rand(.11,.30),
      hue: Math.random()<.45 ? "white" : (Math.random()<.55 ? "violet" : "pink"),
      energy: Math.random()<.78,
      pulseSize: rand(1.4,4.8),
      seed: rand(0,10000),
      layer: opts.layer||0,
      route: opts.route||"main"
    };
  }

  function build() {
    const mobile = innerWidth < 700 || coarse || mobileQuery?.matches;
    const cx = width*.5, cy = height*.5;
    const coreR = Math.min(width,height)*.245;
    cables=[]; junctions=[]; sparks=[];

    // Main harness: many independent routes from the perimeter, intentionally irregular.
    const mainCount = mobile ? 34 : 62;
    for(let i=0;i<mainCount;i++){
      const edge = i%4;
      let sx,sy;
      if(edge===0){ sx=rand(-.04*width,.28*width); sy=rand(-20,height+20); }
      else if(edge===1){ sx=rand(.72*width,1.04*width); sy=rand(-20,height+20); }
      else if(edge===2){ sx=rand(-20,width+20); sy=rand(-.05*height,.26*height); }
      else { sx=rand(-20,width+20); sy=rand(.74*height,1.05*height); }
      const a=rand(0,TAU);
      const r=coreR*rand(.55,1.14);
      const ex=cx+Math.cos(a)*r, ey=cy+Math.sin(a)*r;
      const path=makePath(sx,sy,ex,ey,rand(70,155),{layer:i%3,route:"main"});
      cables.push(path);
      const p=cubic(path,rand(.26,.76));
      junctions.push({x:p.x,y:p.y,r:rand(1.1,2.2),phase:rand(0,TAU)});
    }

    // Dense branch network: branches leave the main wires, cross, and rejoin elsewhere.
    const branchCount = mobile ? 38 : 78;
    for(let i=0;i<branchCount;i++){
      const base = cables[Math.floor(Math.random()*Math.max(cables.length,1))];
      const t=rand(.16,.90);
      const p=cubic(base,t);
      const a=rand(0,TAU);
      const len=rand(mobile?20:26,mobile?82:138);
      const ex=p.x+Math.cos(a)*len, ey=p.y+Math.sin(a)*len;
      const branch=makePath(p.x,p.y,ex,ey,rand(22,70),{branch:true,layer:1+(i%3),route:"branch"});
      cables.push(branch);
      if(Math.random()<.62) junctions.push({x:p.x,y:p.y,r:rand(.8,1.55),phase:rand(0,TAU)});
    }

    // Very short service wires around the core for a tangled/mechanical feel.
    const microCount = mobile ? 24 : 52;
    for(let i=0;i<microCount;i++){
      const a=rand(0,TAU);
      const r1=coreR*rand(.96,1.44);
      const r2=r1*rand(.58,.88);
      const sx=cx+Math.cos(a)*r1, sy=cy+Math.sin(a)*r1;
      const ex=cx+Math.cos(a+rand(-.32,.32))*r2, ey=cy+Math.sin(a+rand(-.32,.32))*r2;
      cables.push(makePath(sx,sy,ex,ey,rand(12,42),{branch:true,layer:2,route:"micro"}));
    }

    const sparkCount = mobile ? 16 : 34;
    for(let i=0;i<sparkCount;i++) sparks.push({x:rand(0,width),y:rand(0,height),life:rand(.1,1),phase:rand(0,TAU)});
  }

  function resize(){
    width=Math.max(1,stage.clientWidth);
    height=Math.max(1,stage.clientHeight);
    const mobile=width<700 || coarse;
    dpr=Math.min(devicePixelRatio||1,mobile?1.0:1.18);
    canvas.width=Math.floor(width*dpr);
    canvas.height=Math.floor(height*dpr);
    canvas.style.width=width+'px'; canvas.style.height=height+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    build();
  }

  function stroke(path){
    let baseA=path.alpha;
    const col=path.hue==='white'
      ? `rgba(244,246,255,${baseA})`
      : path.hue==='violet'
        ? `rgba(168,106,255,${baseA*.9})`
        : `rgba(255,104,205,${baseA*.86})`;
    ctx.beginPath();
    ctx.moveTo(path.sx,path.sy);
    ctx.bezierCurveTo(path.c1x,path.c1y,path.c2x,path.c2y,path.ex,path.ey);
    ctx.strokeStyle=col;
    ctx.lineWidth=path.width;
    ctx.shadowBlur=path.energy?5:0;
    ctx.shadowColor=path.hue==='white'?'rgba(255,255,255,.25)':(path.hue==='pink'?'rgba(255,74,205,.28)':'rgba(146,76,255,.25)');
    ctx.stroke(); ctx.shadowBlur=0;

    if(path.energy){
      ctx.beginPath();
      ctx.moveTo(path.sx,path.sy);
      ctx.bezierCurveTo(path.c1x,path.c1y,path.c2x,path.c2y,path.ex,path.ey);
      ctx.setLineDash(path.route==='micro'?[3,9]:path.route==='branch'?[5,16]:[7,20]);
      ctx.lineDashOffset=-time*(10+path.speed*38);
      ctx.strokeStyle=path.hue==='white'?'rgba(255,255,255,.22)':(path.hue==='pink'?'rgba(255,155,224,.18)':'rgba(178,143,255,.16)');
      ctx.lineWidth=Math.max(.34,path.width*.58);
      ctx.stroke(); ctx.setLineDash([]);
    }
  }

  function pulse(path,index){
    if(reduce) return;
    const p=(path.phase + time*path.speed*.58 + index*.003)%1;
    const q=cubic(path,p);
    const q0=cubic(path,clamp(p-.035,0,1));
    const dx=q.x-q0.x, dy=q.y-q0.y, len=Math.max(Math.hypot(dx,dy),1);
    const white=path.hue==='white';
    const glow=white?'rgba(255,255,255,.95)':path.hue==='pink'?'rgba(255,146,220,.88)':'rgba(181,153,255,.86)';
    const head=ctx.createLinearGradient(q.x-dx/len*18,q.y-dy/len*18,q.x,q.y);
    head.addColorStop(0,'rgba(255,255,255,0)');
    head.addColorStop(.58,white?'rgba(255,255,255,.26)':path.hue==='pink'?'rgba(255,132,214,.34)':'rgba(157,115,255,.31)');
    head.addColorStop(1,glow);
    ctx.strokeStyle=head;
    ctx.lineWidth=path.width*2.05+.45;
    ctx.beginPath();
    ctx.moveTo(q.x-dx/len*10,q.y-dy/len*10); ctx.lineTo(q.x,q.y); ctx.stroke();
    ctx.beginPath(); ctx.arc(q.x,q.y,path.pulseSize*.37,0,TAU);
    ctx.fillStyle=glow; ctx.shadowBlur=9; ctx.shadowColor=glow; ctx.fill(); ctx.shadowBlur=0;
  }

  function drawJunctions(){
    for(const j of junctions){
      const p=.55+.28*Math.sin(time*2+j.phase);
      ctx.beginPath(); ctx.arc(j.x,j.y,j.r+1.4+p*1.6,0,TAU);
      ctx.fillStyle=`rgba(255,255,255,${.045+p*.05})`; ctx.fill();
      ctx.beginPath(); ctx.arc(j.x,j.y,j.r,0,TAU);
      ctx.fillStyle=`rgba(238,224,255,${.34+p*.32})`; ctx.fill();
    }
  }

  function drawSparks(){
    if(reduce) return;
    for(const s of sparks){
      s.life-=.007;
      if(s.life<=0){s.x=rand(0,width);s.y=rand(0,height);s.life=rand(.32,1);s.phase=rand(0,TAU);}
      const a=Math.sin(s.life*Math.PI)*.62;
      const j=Math.sin(time*11+s.phase)*2.5;
      ctx.beginPath(); ctx.moveTo(s.x-2,s.y-j); ctx.lineTo(s.x+rand(3,8),s.y+rand(-3,3));
      ctx.strokeStyle=`rgba(255,255,255,${a*.55})`; ctx.lineWidth=.65; ctx.shadowBlur=6; ctx.shadowColor='rgba(255,255,255,.65)'; ctx.stroke(); ctx.shadowBlur=0;
    }
  }

  function frame(now){
    const dt=Math.min((now-last)/1000,.04); last=now; time+=dt;
    ctx.clearRect(0,0,width,height);
    for(let i=0;i<cables.length;i++) stroke(cables[i]);
    drawJunctions();
    if(!reduce){ for(let i=0;i<cables.length;i++) if(cables[i].energy) pulse(cables[i],i); }
    drawSparks();
    raf=requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize',resize,{passive:true});
  window.addEventListener('orientationchange',resize,{passive:true});
  raf=requestAnimationFrame(frame);
  window.addEventListener('pagehide',()=>cancelAnimationFrame(raf),{once:true});
})();
