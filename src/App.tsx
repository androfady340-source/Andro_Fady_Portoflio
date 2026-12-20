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
const particleVertices = [[0,-76],[66,-38],[66,38],[0,76],[-66,38],[-66,-38],[24,-58],[90,-20],[90,56],[24,94],[-42,56],[-42,-20]];
const particleEdges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[6,7],[7,8],[8,9],[9,10],[10,11],[11,6],[0,6],[1,7],[2,8],[3,9],[4,10],[5,11]];
const assemblyParticles = particleEdges.flatMap(([a,b],edge)=>Array.from({length:3},(_,step)=>{const t=(step+1)/4,va=particleVertices[a],vb=particleVertices[b];return {x:va[0]+(vb[0]-va[0])*t,y:va[1]+(vb[1]-va[1])*t,id:edge*3+step};}));
function ParticleAssembly(){
 const stageRef=useRef<HTMLDivElement|null>(null);
 const [started,setStarted]=useState(false);
 useEffect(()=>{
  const node=stageRef.current;
  if(!node)return;
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){setStarted(true);observer.disconnect();}
  },{threshold:.25,rootMargin:"-28% 0px -28% 0px"});
  observer.observe(node);
  return ()=>observer.disconnect();
 },[]);
 return <div ref={stageRef} className={`particle-stage ${started?'is-assembling':''}`} aria-hidden="true">
  <div className="particle-stage-glow"/><div className="particle-geometry">
   {assemblyParticles.map(p=><i key={p.id} style={{left:`calc(50% + ${p.x}px)`,top:`calc(50% + ${p.y}px)`,'--sx':`${((p.id*37)%230)-115}px`,'--sy':`${((p.id*61)%190)-95}px`,'--ex':`${((p.id*43)%260)-130}px`,'--ey':`${((p.id*29)%210)-105}px`,'--delay':`${(p.id%9)*.035}s`,'--size':`${p.id%7===0?5:p.id%3===0?4:3}px`} as any}/>)}
   <span className="particle-core"/></div><div className="particle-floor-line"/>
 </div>;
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

function ProjectJourney(){
 const journeyRef=useRef<HTMLElement|null>(null);
 const [activeIndex,setActiveIndex]=useState(0);
 useEffect(()=>{
  let frame=0;
  const update=()=>{
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    const node=journeyRef.current;
    if(!node)return;
    const rect=node.getBoundingClientRect();
    const travel=Math.max(1,node.offsetHeight-window.innerHeight);
    const progress=Math.min(1,Math.max(0,-rect.top/travel));
    setActiveIndex(Math.min(projects.length-1,Math.floor(progress*projects.length)));
   });
  };
  update();
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)};
 },[]);
 const p=projects[activeIndex];
 const dots=Array.from({length:108},(_,i)=>{const edge=i%12;const t=Math.floor(i/12)/8;const v=[[0,-72],[62,-36],[62,36],[0,72],[-62,36],[-62,-36],[23,-54],[85,-18],[85,54],[23,90],[-39,54],[-39,-18]][edge];return {id:i,x:v[0]+(i%3-1)*2,y:v[1]+(i%4-1.5)*2,delay:(i%18)*.018};});
 return <section className="project-journey" ref={journeyRef} aria-label="Selected projects showcase" style={{'--journey-count':projects.length} as React.CSSProperties}>
  <div className="journey-sticky">
   <div className="journey-topline"><span>SCROLL TO TRAVEL BETWEEN PROJECTS</span><span>{p.num} / 08</span></div>
   <div className="journey-universe">
    <div className="journey-aura"/>
    <div className="assembly-cube" key={'cube-'+activeIndex}>
     {dots.map(d=><i key={d.id} style={{left:'calc(50% + '+d.x+'px)',top:'calc(50% + '+d.y+'px)','--particle-delay':d.delay+'s'} as React.CSSProperties}/>)}
     <span className="cube-edge cube-edge-a"/><span className="cube-edge cube-edge-b"/><span className="cube-edge cube-edge-c"/>
    </div>
    <div className="portal-rig" key={'portal-'+activeIndex}>
     <div className="portal-outer"/><div className="portal-metal"/><div className="portal-inner"/>
     <div className="portal-aperture">
      {p.name==='MONEY TRACKER'?<img src="/money-tracker-preview.svg" alt="Money Tracker live preview"/>:p.name==='MAT3AMI'?<img src={projectCovers[p.name]} alt="Mat3ami project preview"/>:<iframe src={p.url} title={p.name+' live preview'} loading="lazy" tabIndex={-1} referrerPolicy="no-referrer"/>}
     </div>
     <span className="portal-light portal-light-left"/><span className="portal-light portal-light-right"/>
    </div>
    <div className="journey-floor"/>
   </div>
   <div className="journey-project-meta" key={'meta-'+activeIndex}>
    <div><span>{p.num} / {p.type}</span><h3>{p.name}</h3><p>{p.desc}</p></div>
    <a href={p.url} target="_blank" rel="noreferrer" aria-label={'Open '+p.name}><span>ENTER PROJECT</span><ArrowUpRight size={19}/></a>
   </div>
   <div className="journey-progress" aria-label="Project progress">{projects.map((item,i)=><span key={item.name} className={i===activeIndex?'active':''}/>)}</div>
  </div>
  <div className="journey-scroll-steps" aria-hidden="true">{projects.map(p=><div key={p.name}/>)}</div>
 </section>;
}

function SpaceBackdrop(){return <div className="space-backdrop" aria-hidden="true"><div className="space-image"/><div className="space-vignette"/><div className="star-dust"/><div className="ambient-particles">{Array.from({length:22},(_,i)=>{const x=(i*47+13)%100;const y=(i*31+9)%100;const dx=((i*17)%41)-20;const dy=-12-((i*13)%34);const duration=12+(i%7)*2;const delay=-(i%11)*1.7;const size=2+(i%3);return <i key={i} style={{left:x+"%",top:y+"%","--dx":dx+"px","--dy":dy+"px","--duration":duration+"s","--delay":delay+"s",width:size+"px",height:size+"px"} as React.CSSProperties}/>})}</div></div>}
export default function App(){const[loaded,setLoaded]=useState(false),[active,setActive]=useState('Home'),[menu,setMenu]=useState(false),[contactOpen,setContactOpen]=useState(false);const reduced=useReducedMotion();const go=(id:string)=>{document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});setActive(id);setMenu(false)};useEffect(()=>{const els=nav.map(n=>document.getElementById(n.toLowerCase())).filter(Boolean) as HTMLElement[];const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActive(nav.find(n=>n.toLowerCase()===e.target.id)||'Home')}),{rootMargin:'-35% 0px -55% 0px'});els.forEach(e=>ob.observe(e));return()=>ob.disconnect()},[loaded]);return <main className={loaded?'site-ready':'site-loading'}><AnimatePresence>{!loaded&&<Loader done={()=>setLoaded(true)}/>}</AnimatePresence><SpaceBackdrop/><header className="topbar"><button className="wordmark" onClick={()=>go('Home')}>AF<span>®</span></button><nav className={menu?'nav-links open':'nav-links'}>{nav.map(n=><button key={n} className={active===n?'nav-link active':'nav-link'} onClick={()=>go(n)}>{n}</button>)}</nav><button className="nav-cta" onClick={()=>go('Contact')}>LET'S TALK <ArrowUpRight size={14}/></button><button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
<section className="hero section-shell" id="home"><div className="hero-copy"><motion.div className="eyebrow" initial={{opacity:0,x:-20}} animate={loaded?{opacity:1,x:0}:{}} transition={{delay:.2}}><span className="status-dot"/> INDEPENDENT DEVELOPER <span className="eyebrow-line"/></motion.div><motion.h1 initial={{opacity:0,y:55,filter:'blur(10px)'}} animate={loaded?{opacity:1,y:0,filter:'blur(0px)'}:{}} transition={{duration:1.1,delay:.35,ease:[.22,1,.36,1]}}>Ideas into<br/><em>digital reality.</em></motion.h1><motion.p className="hero-description" initial={{opacity:0,y:20}} animate={loaded?{opacity:1,y:0}:{}} transition={{delay:.65,duration:.8}}>I'm <strong>Andro Fady</strong>, a full stack developer creating modern websites and useful digital products.</motion.p><motion.div className="hero-actions" initial={{opacity:0,y:20}} animate={loaded?{opacity:1,y:0}:{}} transition={{delay:.8}}><button className="primary-button" onClick={()=>go('Work')}>EXPLORE MY WORK <ArrowUpRight size={16}/></button><button className="text-button" onClick={()=>go('Contact')}>GET IN TOUCH ↗</button></motion.div><div className="hero-footnote"><span>BASED IN EGYPT</span><span>SCROLL TO EXPLORE <ArrowDown size={12}/></span></div></div><motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={loaded?{opacity:1,scale:1}:{}} transition={{duration:1.5,delay:.25}}><div className="planet-scene" aria-label="A blue and silver planet floating in space"><div className="planet-halo"/><div className="planet-orbit"><i/></div><div className="planet-sphere"><span/></div><div className="planet-moon-orbit"><i/></div></div></motion.div><div className="hero-index">01 <span>/ 05</span></div></section>
<section className="about section-shell" id="about"><div className="section-kicker"><span>01 — THE APPROACH</span><span>ABOUT</span></div><div className="about-grid"><Reveal><h2>Technology is the tool.<br/><em>Impact is the point.</em></h2></Reveal><Reveal delay={.12}><div className="about-copy"><p>I build clear, fast, and reliable digital products — from polished websites to connected applications.</p><p>I use AI to work faster, while keeping every final decision human-led.</p><button className="inline-link" onClick={()=>go('Capabilities')}>HOW I WORK <ArrowUpRight size={15}/></button></div></Reveal></div><div className="standout-block"><div className="standout-heading"><span>WHAT SETS ME APART</span></div><div className="standout-list"><Reveal><article className="standout-item"><span className="standout-number">01</span><div><small>FROM CONCEPT TO LAUNCH</small><h3>IDEAS INTO <em>REAL PRODUCTS.</em></h3></div></article></Reveal><Reveal delay={.08}><article className="standout-item"><span className="standout-number">02</span><div><small>END-TO-END BUILDING</small><h3>FULL STACK <em>DEVELOPMENT.</em></h3></div></article></Reveal><Reveal delay={.16}><article className="standout-item"><span className="standout-number">03</span><div><small>MODERN WORKFLOW</small><h3>AI-ASSISTED. <em>HUMAN-LED.</em></h3></div></article></Reveal><Reveal delay={.24}><article className="standout-item"><span className="standout-number">04</span><div><small>REAL-WORLD EXPERIENCE</small><h3>LIVE <em>PROJECTS.</em></h3></div></article></Reveal></div></div></section>
<section className="work section-shell" id="work"><div className="section-kicker"><span>02 — SELECTED PROJECTS</span><span>THE WORK</span></div><div className="work-heading"><Reveal><h2>A few things<br/><em>I've brought to life.</em></h2></Reveal><Reveal delay={.12}><p>Scroll through the portals. Enter any project to explore it live.</p></Reveal></div><ProjectJourney/><div className="work-bottom"><span>08 PROJECTS / 08 LIVE LINKS</span><span>MORE WORLDS TO BUILD <b>✳</b></span></div></section>
<section className="interlude"><div className="interlude-image" style={{backgroundImage:'url('+spaceImages.earth+')'}}/><div className="interlude-shade"/><Reveal className="interlude-copy"><span>THE SPACE BETWEEN AN IDEA AND REALITY</span><h2>Think beyond<br/><em>the expected.</em></h2><p>Curiosity starts it. Craft makes it real.</p></Reveal><div className="interlude-mark">AF / 02</div></section>
<section className="capabilities section-shell" id="capabilities"><div className="section-kicker"><span>03 — WHAT I BRING</span><span>CAPABILITIES</span></div><div className="capability-intro"><Reveal><h2>From first thought<br/>to <em>finished product.</em></h2></Reveal><Reveal delay={.12}><p>From concept to launch, with focus on the details.</p></Reveal></div><div className="capability-grid"><Reveal><article><div className="cap-icon"><Code2/></div><span>01 / DEVELOPMENT</span><h3>Full Stack Thinking</h3><p>Websites, apps, and integrations.</p></article></Reveal><Reveal delay={.08}><article><div className="cap-icon"><Layers3/></div><span>02 / EXPERIENCE</span><h3>Interface & Interaction</h3><p>Responsive, intuitive user experiences.</p></article></Reveal><Reveal delay={.16}><article><div className="cap-icon"><Cpu/></div><span>03 / WORKFLOW</span><h3>AI-Assisted Building</h3><p>AI-assisted workflows with quality control.</p></article></Reveal><Reveal delay={.24}><article><div className="cap-icon"><Zap/></div><span>04 / EXECUTION</span><h3>Fast, Careful Delivery</h3><p>Practical steps. Working results.</p></article></Reveal></div><div className="tool-line"><span>WORKING PRINCIPLES</span><div>CLARITY <i>✳</i> CRAFT <i>✳</i> ITERATION <i>✳</i> PERFORMANCE <i>✳</i> CURIOSITY</div></div></section>
<section className="contact section-shell" id="contact"><div className="section-kicker"><span>04 — START A CONVERSATION</span><span>CONTACT</span></div><div className="contact-launch"><button className="primary-button contact-launch-button" onClick={()=>setContactOpen(true)}>CONTACT <ArrowUpRight size={16}/></button></div><AnimatePresence>{contactOpen&&<motion.div className="contact-modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setContactOpen(false)}><motion.div className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title" initial={{opacity:0,y:24,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:16,scale:.98}} transition={{duration:.25}} onClick={e=>e.stopPropagation()}><button className="contact-modal-close" aria-label="Close contact form" onClick={()=>setContactOpen(false)}><X size={20}/></button><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2 id="contact-modal-title">Let's make<br/><em>it happen.</em></h2><p>Share your details and a short description. Your message will open in WhatsApp.</p><form className="contact-form" onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);const name=String(data.get("name")||"").trim();const phone=String(data.get("phone")||"").trim();const description=String(data.get("description")||"").trim();const message=["Hello Andro!","","Name: "+name,"Phone: "+phone,"Project description: "+description].join("\n");window.open("https://wa.me/201515015335?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");}}><label>Your name<input name="name" type="text" placeholder="Enter your name" required /></label><label>Phone number<input name="phone" type="tel" placeholder="Your phone number" required /></label><label>Project description<textarea name="description" rows={4} placeholder="Tell me what you have in mind..." required /></label><button className="primary-button mail-button" type="submit">SEND VIA WHATSAPP <ArrowUpRight size={16}/></button></form></motion.div></motion.div>}</AnimatePresence></section>
<footer className="footer section-shell"><div className="footer-universe"><div className="footer-nebula" style={{backgroundImage:'url('+spaceImages.stars+')'}}/><div className="footer-signature">ANDRO FADY<span>®</span></div><p>THE NEXT IDEA STARTS HERE.</p><button onClick={()=>go('Home')} className="back-top">BACK TO TOP ↑</button></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ANDRO FADY. ALL RIGHTS RESERVED.</span><span>DESIGNED WITH INTENT. BUILT WITH CURIOSITY.</span><span><Globe2 size={13}/> EGYPT</span></div></footer></main>}
