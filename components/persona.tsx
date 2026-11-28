'use client'
import {useEffect,useRef,useState} from 'react'
import {IdCard,ArrowRight,LockKeyhole,ArrowLeft,Sparkles} from 'lucide-react'
import {PersonaArt,personas,mottos} from './persona-art'
import {interests,years,read,store,useProfile,saveProfile} from './session'
const quiz=[['A free afternoon in the lab. What do you open?','A blank Figma canvas','A fresh terminal tab','My box of sensors','A model playground'],['Your team hits a bug. First move?','Sketch the user flow','Read the logs','Probe the circuit','Inspect the dataset'],['Pick a hackathon side quest.','Design the icon set','Automate the build','Wire up a prototype','Train a tiny model'],['What makes a demo feel finished?','Every pixel feels right','One command runs it','The LED finally blinks','Predictions look solid']]
const sample={name:'Anika Rao',usn:'1RV24CS042',year:years[1],interest:interests[0]};const blank={name:'',usn:'',year:years[0],interest:interests[0]}
export default function Persona(){
  const dialog=useRef<HTMLDialogElement>(null),profile=useProfile(),[step,go]=useState(-1),[answers,choose]=useState<number[]>([]),[form,set]=useState(blank);
  useEffect(()=>{
    if(!read('gdg.session.seen')&&!read('gdg.session.profile')){
      sessionStorage.setItem('gdg_quiz_active','true');
      dialog.current?.showModal();
    }
  },[]);
  const close=()=>{
    const wasInitialQuiz=sessionStorage.getItem('gdg_quiz_active')==='true';
    sessionStorage.removeItem('gdg_quiz_active');
    dialog.current?.close();
    if(wasInitialQuiz){
      window.dispatchEvent(new Event('gdg:quiz-completed'));
    }
  };
  function start(){choose([]);go(0)}
  const title=step===-1?'What Kind of Computer Person Are You?':step===4?'Make it your profile.':step===5&&profile?personas[profile.persona]:quiz[step]?.[0];
  return <><button className="tool persona-pill" aria-label="Open session profile" title={profile?personas[profile.persona]:'Tech Persona'} onClick={()=>{go(profile?5:-1);set(profile||blank);dialog.current?.showModal()}}>{profile?<PersonaArt id={profile.persona}/>:<IdCard size={16}/>}<span>{profile?profile.name.split(' ')[0]:'Profile'}</span></button><dialog className="lab-dialog persona-dialog" aria-labelledby="persona-title" ref={dialog} onClose={()=>store('gdg.session.seen','1')}><div className="lab-bar"><span><IdCard size={15}/> persona_setup.exe</span><button onClick={close}>Skip to Site <ArrowRight size={12}/></button></div><div className="quiz-layout"><aside className="specimens"><div className="spec-label">RVCE / PERSONA LAB</div><div className="spec-grid">{personas.map((p,i)=><div className={'spec spec-'+i} key={p}><span>FIG. 0{i+1}</span><PersonaArt id={i}/><b>{['Doodler','Wizard','Tinkerer','Alchemist'][i]}</b></div>)}</div><div className="spec-foot"><i/> ARCHETYPE COLLECTION <b>01–04</b></div></aside><section className="quiz-content"><span className="lab-kicker"><i/>{step===-1?'SESSION SETUP':step===4?'DEMO STUDENT CARD':step===5?'PERSONA ASSIGNED':`QUESTION 0${step+1} / 04`}</span><h2 id="persona-title" aria-live="polite">{title}</h2>{step===-1?<><p>Four quick questions to find your tech alter ego and discover campus events that fit you.</p><div className="quiz-facts">04 QUESTIONS <span>/</span> 04 PERSONAS</div><button className="btn primary" onClick={start}>Start quiz <ArrowRight size={16}/></button></>:step>=0&&step<4?<><div className="quiz-options">{quiz[step].slice(1).map((a,i)=><button key={a} onClick={()=>{choose([...answers.slice(0,step),i]);go(step+1)}}><b>{'ABCD'[i]}</b>{a}</button>)}</div><button className="lab-back" onClick={()=>go(step-1)}><ArrowLeft size={13}/>Back</button></>:step===4?<form onSubmit={e=>{e.preventDefault();if(!form.name.trim()||!form.usn.trim())return;const scores=[0,0,0,0];answers.forEach(i=>scores[i]++);const best=answers.find(i=>scores[i]===Math.max(...scores))??0;saveProfile({...form,name:form.name.trim(),usn:form.usn.trim().toUpperCase(),persona:best});go(5)}}><button type="button" className="sample-fill" onClick={()=>set(sample)}><Sparkles size={13}/>Fill Sample Student</button><div className="fields">{(['name','usn'] as const).map(k=><label key={k}>{k==='name'?'Name':'USN'}<input required pattern=".*\S.*" maxLength={k==='name'?48:20} autoComplete="off" value={form[k]} placeholder={sample[k]} onChange={e=>set({...form,[k]:e.target.value})}/></label>)}{(['year','interest'] as const).map(k=><label key={k}>{k==='year'?'Year':'Primary Interest'}<select value={form[k]} onChange={e=>set({...form,[k]:e.target.value})}>{(k==='year'?years:interests).map(x=><option key={x}>{x}</option>)}</select></label>)}</div><button className="btn primary">Reveal my persona <ArrowRight size={14}/></button></form>:profile?<><p>{mottos[profile.persona]}</p><div className="student-card"><PersonaArt id={profile.persona}/><span><b>{profile.name}</b><small>{profile.usn} · {profile.year}<br/>{profile.interest}</small></span></div><button className="btn primary" onClick={close}>Enter the site <ArrowRight size={14}/></button><button className="lab-back" onClick={start}>Retake quiz</button></>:null}</section></div><div className="lab-foot"><LockKeyhole size={12}/> Session only · No account or tracking</div></dialog></>
}
