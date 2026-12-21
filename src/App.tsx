import {useEffect,useRef,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'motion/react';
import {ArrowDown,ArrowUpRight,Code2,Cpu,Layers3,Menu,X,Zap,Globe2} from 'lucide-react';

const projects=[
{name:'NOIR AUTO HAUS',type:'AUTOMOTIVE SHOWROOM',url:'https://noir-auto-haus.fadysgb2016.workers.dev',num:'01',desc:'A premium online car showroom.'},
{name:'DOCTOR SARAH',type:'REAL CLIENT PROJECT',url:'https://doctor-sarah-eosin.vercel.app',num:'02',desc:'A real exam platform for SAT, EST, and ACT.'},
{name:'DAWAMI',type:'WEB APPLICATION',url:'https://dawami-woad.vercel.app/',num:'03',desc:'A simple workspace for managing teams.'},
{name:'ZYRON',type:'DIGITAL PRODUCT',url:'https://zyron-mauve.vercel.app',num:'04',desc:'A smarter way to plan business decisions.'},
{name:'MONEY TRACKER',type:'FINANCE APPLICATION',url:'https://money-tracker-henna-chi.vercel.app',num:'05',desc:'Track spending, income, and savings.'},
{name:'VANTERA ERP',type:'ENTERPRISE SOFTWARE',url:'https://vantera-erp-eight.vercel.app',num:'06',desc:'One workspace for essential business operations.'},
{name:'MAT3AMI',type:'RESTAURANT WEBSITE',url:'https://mat3ami-one.vercel.app',num:'07',desc:'A modern restaurant website and menu experience.'},
{name:'TASKLY',type:'PRODUCTIVITY APP',url:'https://taskly-pi-lovat.vercel.app',num:'08',desc:'Keep everyday tasks clear and organized.'}
];
const projectCovers:Record<string,string>={
'NOIR AUTO HAUS':'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85',
'DOCTOR SARAH':'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=85',
'DAWAMI':'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85',
'ZYRON':'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85',
'MONEY TRACKER':'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=85',
'VANTERA ERP':'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
'MAT3AMI':'https://images.squarespace-cdn.com/content/v1/6074c8b9fbc2a82002fa7ad2/1618962390465-R4E9EJE243DRHOBXG4XJ/Pound%2BOriginal.jpg',
'TASKLY':'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1400&q=85'
};
const spaceImages={
nebula:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=2400&q=90',
earth:'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=2200&q=85',
stars:'https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&w=2200&q=85'
};
const nav=['Home','About','Work','Capabilities','Contact'];
type CubeParticle={x:number;y:number;z:number;size:number;seed:number};
function makeCubeParticles(count:number):CubeParticle[]{
 const result:CubeParticle[]=[];
 for(let i=0;i<count;i++){
  const face=i%6,u=((i*73)%997)/997,v=((i*191+37)%991)/991;
  const spread=142,a=(u-.5)*spread,b=(v-.5)*spread;
  let x=0,y=0,z=0;
  if(face===0){x=a;y=b;z=spread/2}
  if(face===1){x=a;y=b;z=-spread/2}
  if(face===2){x=spread/2;y=a;z=b}
  if(face===3){x=-spread/2;y=a;z=b}
  if(face===4){x=a;y=spread/2;z=b}
  if(face===5){x=a;y=-spread/2;z=b}
  result.push({x,y,z,size:1.1+((i*17)%10)/10,seed:((i*131)%1009)/1009});
 }
 return result;
}
const cubeParticles=makeCubeParticles(720);
function ParticleAssembly(){
 const stageRef=useRef<HTMLDivElement|null>(null);
 const canvasRef=useRef<HTMLCanvasElement|null>(null);
 useEffect(()=>{
  const stage=stageRef.current,canvas=canvasRef.current;
  const ctx=canvas?.getContext('2d',{alpha:true});
  if(!stage||!canvas||!ctx)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf=0,width=0,height=0,dpr=1,visible=false,scrollProgress=0,lastFrame=0;
  const clamp=(v:number)=>Math.max(0,Math.min(1,v));
  const smooth=(a:number,b:number,v:number)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
  const resize=()=>{
   const rect=stage.getBoundingClientRect();
   width=rect.width;height=rect.height;dpr=Math.min(window.devicePixelRatio||1,2);
   canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
   canvas.style.width=width+'px';canvas.style.height=height+'px';
   ctx.setTransform(dpr,0,0,dpr,0,0);
  };
  const updateProgress=()=>{
   const rect=stage.getBoundingClientRect();
   const vh=window.innerHeight||800;
   // The full assembly/dispersal is tied to the user's scroll through this scene.
   scrollProgress=clamp((vh*.78-rect.top)/(rect.height+vh*.72));
  };
  const draw=()=>{
   raf=0;
   const now=performance.now();
   if(!reduced&&visible&&now-lastFrame<1000/30){raf=requestAnimationFrame(draw);return;}
   lastFrame=now;
   const progress=reduced ? .55 : scrollProgress;
   const assemble=smooth(.08,.43,progress);
   const disperse=smooth(.68,.98,progress);
   const integrity=assemble*(1-disperse);
   const time=performance.now()*.00016;
   ctx.clearRect(0,0,width,height);
   const scale=Math.min(width/390,height/300,1.25);
   const cx=width*.5,cy=height*.48,cos=Math.cos(time),sin=Math.sin(time);
   const projected=cubeParticles.map((p,i)=>{
    const rx=p.x*cos-p.z*sin,rz=p.x*sin+p.z*cos;
    const isoX=(rx-rz)*.72,isoY=(rx+rz)*.34-p.y*.88;
    const scatterAngle=p.seed*Math.PI*2,scatterRadius=70+(1-p.seed)*150;
    const sx=Math.cos(scatterAngle)*scatterRadius+Math.sin(i*1.7)*30;
    const sy=Math.sin(scatterAngle)*scatterRadius*.72+Math.cos(i*.91)*28;
    const driftX=Math.cos(scatterAngle+time*1.25)*(22+80*p.seed);
    const driftY=Math.sin(scatterAngle+time*1.05)*(16+65*p.seed);
    const x=cx+(sx*(1-assemble)+isoX*assemble+driftX*disperse)*scale;
    const y=cy+(sy*(1-assemble)+isoY*assemble+driftY*disperse)*scale;
    const pulse=.78+.22*Math.sin(time*5+i*.13);
    return {x,y,r:p.size*scale*(.65+assemble*.55),alpha:(.18+integrity*.78)*pulse,depth:(rx+rz)*.002};
   }).sort((a,b)=>a.depth-b.depth);
   const glow=ctx.createRadialGradient(cx,cy,4,cx,cy,Math.min(width,height)*.43);
   glow.addColorStop(0,'rgba(80,145,205,'+(integrity*.19)+')');
   glow.addColorStop(.55,'rgba(45,91,151,'+(integrity*.08)+')');
   glow.addColorStop(1,'rgba(4,9,18,0)');
   ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
   for(const p of projected){
    ctx.globalAlpha=p.alpha;ctx.fillStyle=p.depth>.08?'#d8efff':'#8dbce6';
    ctx.shadowColor='#76baff';ctx.shadowBlur=assemble>.25?7:3;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
   }
   ctx.shadowBlur=0;ctx.globalAlpha=1;
   if(integrity>.35){
    ctx.strokeStyle='rgba(142,196,239,'+(integrity*.18)+')';ctx.lineWidth=.7;
    const corners=[[-71,-71,-71],[71,-71,-71],[71,71,-71],[-71,71,-71],[-71,-71,71],[71,-71,71],[71,71,71],[-71,71,71]];
    const edges=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    const points=corners.map(([x,y,z])=>{const rx=x*cos-z*sin,rz=x*sin+z*cos;return [cx+(rx-rz)*.72*scale,cy+((rx+rz)*.34-y*.88)*scale]});
    ctx.beginPath();for(const [a,b] of edges){ctx.moveTo(points[a][0],points[a][1]);ctx.lineTo(points[b][0],points[b][1]);}ctx.stroke();
   }
   ctx.globalAlpha=1;
   if(!reduced&&visible)raf=requestAnimationFrame(draw);
  };
  const onScroll=()=>{
   updateProgress();
   if(visible&&!raf)raf=requestAnimationFrame(draw);
  };
  const observer=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;
   if(visible){updateProgress();if(!reduced&&!raf)raf=requestAnimationFrame(draw);else draw()}
   else{cancelAnimationFrame(raf);raf=0}
  },{threshold:0,rootMargin:'80px 0px 80px 0px'});
  resize();updateProgress();observer.observe(stage);
  window.addEventListener('scroll',onScroll,{passive:true});
  const onResize=()=>{resize();updateProgress();if(visible){if(reduced)draw();else if(!raf)raf=requestAnimationFrame(draw)}};
  window.addEventListener('resize',onResize);
  return()=>{
   cancelAnimationFrame(raf);observer.disconnect();
   window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onResize);
  };
 },[]);
 return <div ref={stageRef} className="particle-stage" aria-hidden="true"><canvas ref={canvasRef} className="particle-canvas"/></div>;
}

function ProjectParticleReveal(){
 const hostRef=useRef<HTMLDivElement|null>(null);
 const canvasRef=useRef<HTMLCanvasElement|null>(null);
 useEffect(()=>{
  const host=hostRef.current,canvas=canvasRef.current,ctx=canvas?.getContext('2d');
  if(!host||!canvas||!ctx)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){host.style.backgroundColor='transparent';return}
  let width=0,height=0,dpr=1,raf=0,visible=false;
  const clamp=(v:number)=>Math.max(0,Math.min(1,v));
  const ease=(a:number,b:number,v:number)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
  const particles=Array.from({length:460},(_,i)=>{
   const seed=Math.sin(i*127.1+19.7)*43758.5453;
   const rand=(n:number)=>{const x=Math.sin(i*78.233+n*37.719+seed)*43758.5453;return x-Math.floor(x)};
   return {tx:rand(1),ty:rand(2),sx:rand(3),sy:rand(4),size:.65+rand(5)*1.55,phase:rand(6)*Math.PI*2};
  });
  const resize=()=>{
   const r=host.getBoundingClientRect();width=r.width;height=r.height;dpr=Math.min(window.devicePixelRatio||1,2);
   canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
   canvas.style.width=width+'px';canvas.style.height=height+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
  };
  const render=()=>{
   raf=0;
   const rect=host.getBoundingClientRect(),vh=window.innerHeight||800;
   const progress=clamp((vh*.88-rect.top)/(vh*.66));
   const assemble=ease(.02,.67,progress);
   const reveal=ease(.56,.94,progress);
   host.style.backgroundColor='rgba(4,10,18,'+(1-reveal)+')';
   ctx.clearRect(0,0,width,height);
   const pad=Math.max(8,Math.min(width,height)*.035);
   const glow=ctx.createRadialGradient(width/2,height/2,2,width/2,height/2,Math.min(width,height)*.7);
   glow.addColorStop(0,'rgba(88,158,225,'+((1-reveal)*.16)+')');
   glow.addColorStop(1,'rgba(4,10,18,0)');
   ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
   for(let i=0;i<particles.length;i++){
    const p=particles[i];
    const tx=pad+p.tx*(width-pad*2),ty=pad+p.ty*(height-pad*2);
    const angle=p.phase+i*.31,spread=Math.max(width,height)*(.38+p.sx*.72);
    const sx=width*.5+Math.cos(angle)*spread;
    const sy=height*.5+Math.sin(angle)*spread*.72+(p.sy-.5)*height*.5;
    const x=sx+(tx-sx)*assemble,y=sy+(ty-sy)*assemble;
    const alpha=(1-reveal)*(.2+.8*assemble);
    if(alpha<=.01)continue;
    ctx.globalAlpha=alpha;ctx.fillStyle=i%7===0?'#f0f8ff':'#91c9f4';
    ctx.shadowColor='#78bfff';ctx.shadowBlur=assemble>.45?6:2;
    ctx.beginPath();ctx.arc(x,y,p.size*(.55+assemble*.45),0,Math.PI*2);ctx.fill();
   }
   ctx.shadowBlur=0;ctx.globalAlpha=1;
   if(visible&&progress<.999)raf=requestAnimationFrame(render);
  };
  const schedule=()=>{if(visible&&!raf)raf=requestAnimationFrame(render)};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible){resize();schedule()}else{cancelAnimationFrame(raf);raf=0}},{threshold:0,rootMargin:'100px 0px 100px 0px'});
  const onResize=()=>{resize();schedule()};
  observer.observe(host);resize();
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',onResize);
  schedule();
  return()=>{cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',onResize)};
 },[]);
 return <div ref={hostRef} className="project-particle-reveal" aria-hidden="true"><canvas ref={canvasRef}/></div>;
}

function Loader({done}:{done:()=>void}) {
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(done);
  doneRef.current = done;

  useEffect(() => {
    const startedAt = performance.now();
    const progressTimer = window.setInterval(() => {
      const next = Math.min(100, Math.round(((performance.now() - startedAt) / 4000) * 100));
      setProgress(next);
      if (next >= 100) window.clearInterval(progressTimer);
    }, 30);
    const finishTimer = window.setTimeout(() => doneRef.current(), 4000);
    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  return (
    <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
      <div className="loader-content">
        <div className="loader-core" aria-hidden="true">
          <div className="core-aura" />
          <div className="core-orbit core-orbit-one" />
          <div className="core-orbit core-orbit-two" />
          <div className="core-orbit core-orbit-three" />
          <div className="core-sphere"><span /></div>
          <div className="core-particles">{Array.from({length:72},(_,i)=>{const angle=(i/72)*Math.PI*2+(i%5)*0.035;const ring=i%3;const radius=105+ring*42+((i*19)%27);return <i key={i} style={{"--dx":`${Math.cos(angle)*radius}px`,"--dy":`${Math.sin(angle)*radius}px`,"--delay":`${(i%12)*0.025}s`,"--size":`${1.7+(i%4)*0.55}px`} as React.CSSProperties}/>})}</div>
        </div>
        <div className="loader-name">ANDRO FADY</div>
        <div className="loader-track">
          <motion.div className="loader-fill" animate={{ width: progress + "%" }} transition={{ ease: "linear", duration: 0.08 }} />
        </div>
        <div className="loader-meta">
          <span>ENTERING THE DIGITAL UNIVERSE</span>
          <span>{String(progress).padStart(2, "0")}%</span>
        </div>
      </div>
    </motion.div>
  );
}
function Reveal({children,className='',delay=0}:{children:React.ReactNode,className?:string,delay?:number}){const reduced=useReducedMotion();return <motion.div className={className} initial={reduced?false:{opacity:0,y:42,filter:'blur(8px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.16}} transition={{duration:reduced?0:.85,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>}
function SpaceBackdrop(){return <div className="space-backdrop" aria-hidden="true"><div className="space-image"/><div className="space-vignette"/><div className="star-dust"/><div className="ambient-particles">{Array.from({length:22},(_,i)=>{const x=(i*47+13)%100;const y=(i*31+9)%100;const dx=((i*17)%41)-20;const dy=-12-((i*13)%34);const duration=12+(i%7)*2;const delay=-(i%11)*1.7;const size=2+(i%3);return <i key={i} style={{left:x+"%",top:y+"%","--dx":dx+"px","--dy":dy+"px","--duration":duration+"s","--delay":delay+"s",width:size+"px",height:size+"px"} as React.CSSProperties}/>})}</div></div>}

function ProjectDeck({reduced}:{reduced:boolean}){
 const [order,setOrder]=useState(projects);
 const [completed,setCompleted]=useState<typeof projects>([]);
 const [explored,setExplored]=useState(0);
 const [entered,setEntered]=useState(false);
 const [dismissDirection,setDismissDirection]=useState<1|-1|null>(null);
 const stageRef=useRef<HTMLDivElement|null>(null);
 const didDrag=useRef(false);
 const pointerStart=useRef<{id:number; x:number; y:number}|null>(null);
 const [dragX,setDragX]=useState(0);
 const handlePointerDown=(event:React.PointerEvent<HTMLDivElement>)=>{
  if(event.pointerType==="mouse")return;
  if(dismissDirection)return;
  pointerStart.current={id:event.pointerId,x:event.clientX,y:event.clientY};
  didDrag.current=false;
  event.currentTarget.setPointerCapture(event.pointerId);
 };
 const handlePointerMove=(event:React.PointerEvent<HTMLDivElement>)=>{
  const start=pointerStart.current;
  if(!start||start.id===-1||start.id!==event.pointerId)return;
  const dx=event.clientX-start.x;
  if(Math.abs(dx)>5) didDrag.current=true;
  if(didDrag.current)setDragX(dx);
 };
 const handlePointerUp=(event:React.PointerEvent<HTMLDivElement>)=>{
  const start=pointerStart.current;
  if(!start||start.id===-1||start.id!==event.pointerId)return;
  const dx=event.clientX-start.x;
  pointerStart.current=null;
  if(Math.abs(dx)>=65){
   didDrag.current=true;
   setDismissDirection(dx<0?-1:1);
  }else{
   setDragX(0);
   // Keep the click suppressed if the pointer actually moved, even when the swipe
   // was too short to dismiss the card.
   didDrag.current=Math.abs(dx)>5;
  }
 };
 const handlePointerCancel=()=>{
  pointerStart.current=null;
  setDragX(0);
  didDrag.current=false;
 };
 const handleMouseDown=(event:React.MouseEvent<HTMLDivElement>)=>{
  if(event.button!==0||dismissDirection)return;
  // Keep the left mouse button held while the card follows the pointer.
  event.preventDefault();
  pointerStart.current={id:-1,x:event.clientX,y:event.clientY};
  didDrag.current=false;
 };
 useEffect(()=>{
  const move=(event:MouseEvent)=>{
   const start=pointerStart.current;
   if(!start||start.id!==-1)return;
   const dx=event.clientX-start.x;
   if(Math.abs(dx)>4)didDrag.current=true;
   // Follow the mouse with a restrained, slightly eased movement.
   if(didDrag.current)setDragX(Math.max(-220,Math.min(220,dx*.72)));
  };
  const up=(event:MouseEvent)=>{
   const start=pointerStart.current;
   if(!start||start.id!==-1)return;
   const dx=event.clientX-start.x;
   pointerStart.current=null;
   if(Math.abs(dx)>=65){
    didDrag.current=true;
    setDismissDirection(dx<0?-1:1);
   }else{
    setDragX(0);
    didDrag.current=Math.abs(dx)>5;
   }
  };
  window.addEventListener("mousemove",move);
  window.addEventListener("mouseup",up);
  return()=>{
   window.removeEventListener("mousemove",move);
   window.removeEventListener("mouseup",up);
  };
 },[]);

 useEffect(()=>{
  const stage=stageRef.current;
  if(!stage)return;
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){setEntered(true);observer.disconnect();}
  },{threshold:.12,rootMargin:"0px 0px -5% 0px"});
  observer.observe(stage);
  return()=>observer.disconnect();
 },[]);
 const finishDismiss=()=>{
  if(!dismissDirection||!order.length)return;
  const finished=order[0];
  setCompleted(current=>[...current,finished]);
  setOrder(current=>current.slice(1));
  setExplored(current=>Math.min(8,current+1));
  setDismissDirection(null);
  didDrag.current=false;
  setDragX(0);
 };
 const onKeyDown=(event:React.KeyboardEvent<HTMLAnchorElement>)=>{
  if(event.key==="ArrowLeft"||event.key==="ArrowRight"){
   event.preventDefault();
   setDismissDirection(event.key==="ArrowLeft"?-1:1);
  }
 };
 return <div className="project-deck" aria-label="Swipeable project portfolio">
  <div className="project-deck-stage" ref={stageRef}>
   {order.map((p,i)=>{
    const isTop=i===0;
    const cardTransition=dismissDirection&&isTop?{duration:.48,ease:[.22,1,.36,1] as const}:{type:"spring" as const,stiffness:280,damping:28,delay:entered&&!reduced?i*.075:0};
    return <motion.div key={p.name} className="project-deck-card"
     style={{zIndex:order.length-i,pointerEvents:isTop?"auto":"none"}}
     onMouseDown={isTop?handleMouseDown:undefined}
     onPointerDown={isTop?handlePointerDown:undefined}
     onPointerMove={isTop?handlePointerMove:undefined}
     onPointerUp={isTop?handlePointerUp:undefined}
     onPointerCancel={isTop?handlePointerCancel:undefined}
     animate={isTop&&dismissDirection
      ?{x:dismissDirection*Math.max(1000,window.innerWidth),y:620,opacity:0,rotate:dismissDirection*18,scale:.94}
      :{x:isTop?dragX:0,y:entered?-i*17:75+i*4,scale:entered?1-i*.016:.94,opacity:entered?1:0,rotate:isTop?dragX*.022:(i%2===0?.35:-.35)}}
     transition={isTop&&dragX!==0?{duration:.045,ease:"linear"}:cardTransition}
     onAnimationComplete={isTop&&dismissDirection?finishDismiss:undefined}
     whileHover={isTop&&!dismissDirection?{y:-5}:undefined}
     onClickCapture={(event)=>{if(didDrag.current){event.preventDefault();event.stopPropagation();didDrag.current=false;}}}>
     <a href={p.url} target="_blank" rel="noreferrer" className="project-card project-deck-link"
      onKeyDown={isTop?onKeyDown:undefined}
      aria-label={p.name+" — open project website. Drag left or right to move it to the completed stack."}>
      <div className="project-image-wrap">
       {p.name==="MONEY TRACKER"?<img className="money-tracker-shot" src="/money-tracker-preview.svg" alt="Money Tracker homepage preview" loading="lazy" />:p.name==="MAT3AMI"?<img className="mat3ami-shot" src={projectCovers[p.name]} alt="Mat3ami restaurant food and menu preview" loading="lazy" />:isTop?<iframe className="project-live-frame" src={p.url} title={p.name+" live homepage preview"} loading="lazy" tabIndex={-1} referrerPolicy="no-referrer" />:null}
       <div className="project-image-fallback" style={{backgroundImage:"url("+projectCovers[p.name]+")"}}/>
       {isTop&&<ProjectParticleReveal/>}
       <div className="project-image-overlay"/>
       <span className="project-number">{p.num}</span><span className="project-open"><ArrowUpRight size={21}/></span>
       <span className="project-image-label">LIVE EXPERIENCE / {p.num}</span>
      </div>
      <div className="project-info"><div><span>{p.type}</span><h3>{p.name}</h3><p>{p.desc}</p></div><ArrowUpRight className="project-arrow" size={19}/></div>
     </a>
    </motion.div>;
   })}
   {order.length===0&&<div className="project-deck-finished"><span>08 / 08</span><strong>ALL PROJECTS EXPLORED</strong><p>You've reached the end of the collection.</p><button type="button" onClick={()=>{setOrder(projects);setCompleted([]);setExplored(0);}}>REPLAY THE DECK ↺</button></div>}
  </div>
  <div className="project-deck-controls">
   <span className="project-deck-count">{String(explored).padStart(2,"0")} <i>/</i> 08 EXPLORED</span>
   <span className="project-deck-hint">DRAG OR SWIPE LEFT / RIGHT <span>↔</span></span>
  </div>
  {completed.length>0&&<div className="project-deck-completed" aria-label="Projects already explored">
   <div className="project-deck-completed-heading"><span className="project-deck-completed-label">EXPLORED PROJECTS</span><span>SCROLL TO SEE MORE ↔</span></div>
   <div className="project-deck-completed-list">
    {completed.map(p=><a key={p.name} className="project-deck-completed-card" href={p.url} target="_blank" rel="noreferrer">
     <div className="project-deck-completed-image">
      {p.name==="MONEY TRACKER"?<img className="money-tracker-shot" src="/money-tracker-preview.svg" alt="Money Tracker homepage preview" loading="lazy"/>:p.name==="MAT3AMI"?<img className="mat3ami-shot" src={projectCovers[p.name]} alt="Mat3ami project preview" loading="lazy"/>:<iframe className="project-live-frame" src={p.url} title={p.name+" live homepage preview"} loading="lazy" tabIndex={-1} referrerPolicy="no-referrer"/>}
      <span>{p.num}</span><ArrowUpRight size={16}/>
     </div>
     <div className="project-deck-completed-info"><strong>{p.name}</strong><small>{p.type}</small><p>{p.desc}</p></div>
    </a>)}
   </div>
  </div>}
 </div>;
}

export default function App(){const[loaded,setLoaded]=useState(false),[active,setActive]=useState('Home'),[menu,setMenu]=useState(false),[contactOpen,setContactOpen]=useState(false);const reduced=useReducedMotion();const go=(id:string)=>{document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});setActive(id);setMenu(false)};useEffect(()=>{const els=nav.map(n=>document.getElementById(n.toLowerCase())).filter(Boolean) as HTMLElement[];const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActive(nav.find(n=>n.toLowerCase()===e.target.id)||'Home')}),{rootMargin:'-35% 0px -55% 0px'});els.forEach(e=>ob.observe(e));return()=>ob.disconnect()},[loaded]);return <main className={loaded?'site-ready':'site-loading'}><AnimatePresence>{!loaded&&<Loader done={()=>setLoaded(true)}/>}</AnimatePresence><SpaceBackdrop/><header className="topbar"><button className="wordmark" onClick={()=>go('Home')}>AF<span>®</span></button><nav className={menu?'nav-links open':'nav-links'}>{nav.map(n=><button key={n} className={active===n?'nav-link active':'nav-link'} onClick={()=>go(n)}>{n}</button>)}</nav><button className="nav-cta" onClick={()=>go('Contact')}>LET'S TALK <ArrowUpRight size={14}/></button><button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
<section className="hero section-shell" id="home"><div className="hero-copy"><motion.div className="eyebrow" initial={{opacity:0,x:-20}} animate={loaded?{opacity:1,x:0}:{}} transition={{delay:.2}}><span className="status-dot"/> INDEPENDENT DEVELOPER <span className="eyebrow-line"/></motion.div><motion.h1 initial={{opacity:0,y:55,filter:'blur(10px)'}} animate={loaded?{opacity:1,y:0,filter:'blur(0px)'}:{}} transition={{duration:1.1,delay:.35,ease:[.22,1,.36,1]}}>Ideas into<br/><em>digital reality.</em></motion.h1><motion.p className="hero-description" initial={{opacity:0,y:20}} animate={loaded?{opacity:1,y:0}:{}} transition={{delay:.65,duration:.8}}>I'm <strong>Andro Fady</strong>, a full stack developer creating modern websites and useful digital products.</motion.p><motion.div className="hero-actions" initial={{opacity:0,y:20}} animate={loaded?{opacity:1,y:0}:{}} transition={{delay:.8}}><button className="primary-button" onClick={()=>go('Work')}>EXPLORE MY WORK <ArrowUpRight size={16}/></button><button className="text-button" onClick={()=>go('Contact')}>GET IN TOUCH ↗</button></motion.div><div className="hero-footnote"><span>BASED IN EGYPT</span><span>SCROLL TO EXPLORE <ArrowDown size={12}/></span></div></div><motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={loaded?{opacity:1,scale:1}:{}} transition={{duration:1.5,delay:.25}}><div className="planet-scene" aria-label="A blue and silver planet floating in space"><div className="planet-halo"/><div className="planet-orbit"><i/></div><div className="planet-sphere"><span/></div><div className="planet-moon-orbit"><i/></div></div></motion.div><div className="hero-index">01 <span>/ 05</span></div></section>
<section className="about section-shell" id="about"><div className="section-kicker"><span>01 — THE APPROACH</span><span>ABOUT</span></div><div className="about-grid"><Reveal><h2>Technology is the tool.<br/><em>Impact is the point.</em></h2></Reveal><Reveal delay={.12}><div className="about-copy"><p>I build clear, fast, and reliable digital products — from polished websites to connected applications.</p><p>I use AI to work faster, while keeping every final decision human-led.</p><button className="inline-link" onClick={()=>go('Capabilities')}>HOW I WORK <ArrowUpRight size={15}/></button></div></Reveal></div><div className="standout-block"><div className="standout-heading"><span>WHAT SETS ME APART</span></div><div className="standout-list"><Reveal><article className="standout-item"><span className="standout-number">01</span><div><small>FROM CONCEPT TO LAUNCH</small><h3>IDEAS INTO <em>REAL PRODUCTS.</em></h3></div></article></Reveal><Reveal delay={.08}><article className="standout-item"><span className="standout-number">02</span><div><small>END-TO-END BUILDING</small><h3>FULL STACK <em>DEVELOPMENT.</em></h3></div></article></Reveal><Reveal delay={.16}><article className="standout-item"><span className="standout-number">03</span><div><small>MODERN WORKFLOW</small><h3>AI-ASSISTED. <em>HUMAN-LED.</em></h3></div></article></Reveal><Reveal delay={.24}><article className="standout-item"><span className="standout-number">04</span><div><small>REAL-WORLD EXPERIENCE</small><h3>LIVE <em>PROJECTS.</em></h3></div></article></Reveal></div></div></section>
<ParticleAssembly/>
<section className="work section-shell" id="work"><div className="section-kicker"><span>02 — SELECTED PROJECTS</span><span>THE WORK</span></div><div className="work-heading"><Reveal><h2>A few things<br/><em>I've brought to life.</em></h2></Reveal><Reveal delay={.12}><p>Selected projects. Open any one to explore.</p></Reveal></div><Reveal><ProjectDeck reduced={!!reduced}/></Reveal><div className="work-bottom"><span>08 PROJECTS / 08 LIVE LINKS</span><span>MORE WORLDS TO BUILD <b>✳</b></span></div></section>
<section className="interlude"><div className="interlude-image" style={{backgroundImage:'url('+spaceImages.earth+')'}}/><div className="interlude-shade"/><Reveal className="interlude-copy"><span>THE SPACE BETWEEN AN IDEA AND REALITY</span><h2>Think beyond<br/><em>the expected.</em></h2><p>Curiosity starts it. Craft makes it real.</p></Reveal><div className="interlude-mark">AF / 02</div></section>
<section className="capabilities section-shell" id="capabilities"><div className="section-kicker"><span>03 — WHAT I BRING</span><span>CAPABILITIES</span></div><div className="capability-intro"><Reveal><h2>From first thought<br/>to <em>finished product.</em></h2></Reveal><Reveal delay={.12}><p>From concept to launch, with focus on the details.</p></Reveal></div><div className="capability-grid"><Reveal><article><div className="cap-icon"><Code2/></div><span>01 / DEVELOPMENT</span><h3>Full Stack Thinking</h3><p>Websites, apps, and integrations.</p></article></Reveal><Reveal delay={.08}><article><div className="cap-icon"><Layers3/></div><span>02 / EXPERIENCE</span><h3>Interface & Interaction</h3><p>Responsive, intuitive user experiences.</p></article></Reveal><Reveal delay={.16}><article><div className="cap-icon"><Cpu/></div><span>03 / WORKFLOW</span><h3>AI-Assisted Building</h3><p>AI-assisted workflows with quality control.</p></article></Reveal><Reveal delay={.24}><article><div className="cap-icon"><Zap/></div><span>04 / EXECUTION</span><h3>Fast, Careful Delivery</h3><p>Practical steps. Working results.</p></article></Reveal></div><div className="tool-line"><span>WORKING PRINCIPLES</span><div>CLARITY <i>✳</i> CRAFT <i>✳</i> ITERATION <i>✳</i> PERFORMANCE <i>✳</i> CURIOSITY</div></div></section>
<section className="contact section-shell" id="contact"><div className="section-kicker"><span>04 — START A CONVERSATION</span><span>CONTACT</span></div><div className="contact-launch"><button className="primary-button contact-launch-button" onClick={()=>setContactOpen(true)}>CONTACT <ArrowUpRight size={16}/></button></div><AnimatePresence>{contactOpen&&<motion.div className="contact-modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setContactOpen(false)}><motion.div className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title" initial={{opacity:0,y:24,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:16,scale:.98}} transition={{duration:.25}} onClick={e=>e.stopPropagation()}><button className="contact-modal-close" aria-label="Close contact form" onClick={()=>setContactOpen(false)}><X size={20}/></button><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2 id="contact-modal-title">Let's make<br/><em>it happen.</em></h2><p>Share your details and a short description. Your message will open in WhatsApp.</p><form className="contact-form" onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);const name=String(data.get("name")||"").trim();const phone=String(data.get("phone")||"").trim();const description=String(data.get("description")||"").trim();const message=["Hello Andro!","","Name: "+name,"Phone: "+phone,"Project description: "+description].join("\n");window.open("https://wa.me/201515015335?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");}}><label>Your name<input name="name" type="text" placeholder="Enter your name" required /></label><label>Phone number<input name="phone" type="tel" placeholder="Your phone number" required /></label><label>Project description<textarea name="description" rows={4} placeholder="Tell me what you have in mind..." required /></label><button className="primary-button mail-button" type="submit">SEND VIA WHATSAPP <ArrowUpRight size={16}/></button></form></motion.div></motion.div>}</AnimatePresence></section>
<footer className="footer section-shell"><div className="footer-universe"><div className="footer-nebula" style={{backgroundImage:'url('+spaceImages.stars+')'}}/><div className="footer-signature">ANDRO FADY<span>®</span></div><p>THE NEXT IDEA STARTS HERE.</p><button onClick={()=>go('Home')} className="back-top">BACK TO TOP ↑</button></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ANDRO FADY. ALL RIGHTS RESERVED.</span><span>DESIGNED WITH INTENT. BUILT WITH CURIOSITY.</span><span><Globe2 size={13}/> EGYPT</span></div></footer></main>}
