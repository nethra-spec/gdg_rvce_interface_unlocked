'use client'
import {useEffect,useRef,useState,useCallback} from 'react'
import {BoomBox,Play,Pause,X,Volume2,ChevronLeft,AudioLines} from 'lucide-react'
import {moods,SynthRadio} from '@/lib/radio'

export default function Radio(){
  const [open,show]=useState(false)
  const [playing,play]=useState(false)
  const [mood,select]=useState(0)
  const [vol,volume]=useState(35)
  const [error,setError]=useState('')
  const synth=useRef<SynthRadio|null>(null)
  const panel=useRef<HTMLDialogElement>(null)
  const lcd=useRef<HTMLDivElement>(null)
  const meter=useRef<HTMLDivElement>(null)
  const userPaused=useRef(false)

  const bootRadio=useCallback(async(targetMood=0,targetVol=35)=>{
    if(userPaused.current)return
    try{
      if(!synth.current){
        const s=new SynthRadio(targetVol/100)
        synth.current=s
        s.mood=targetMood
        s.start()
      }
      if(synth.current.ctx.state==='suspended'){
        await synth.current.ctx.resume()
      }
      if(synth.current.ctx.state==='running'){
        play(true)
        setError('')
      }
    }catch{
      // Browser will unlock on first pointer/key event below
    }
  },[])

  // Auto-start Tech-Mood Radio on CH 01 (Boss Theme) when the site loads
  useEffect(()=>{
    void bootRadio(0,35)
    const unlock=()=>{
      if(!userPaused.current){
        void bootRadio(0,35)
      }
    }
    window.addEventListener('pointerdown',unlock)
    window.addEventListener('keydown',unlock)
    window.addEventListener('touchstart',unlock)
    return()=>{
      window.removeEventListener('pointerdown',unlock)
      window.removeEventListener('keydown',unlock)
      window.removeEventListener('touchstart',unlock)
      synth.current?.close()
      synth.current=null
    }
  },[bootRadio])

  useEffect(()=>{
    if(!playing||!open)return
    let frame=0,last=0
    const bins=new Uint8Array(256)
    const draw=(t:number)=>{
      if(t-last>50&&synth.current){
        last=t
        synth.current.analyser.getByteFrequencyData(bins)
        let peak=0
        Array.from(meter.current?.children||[]).forEach((el,i)=>{
          const j=Math.round(2**(i/3))
          const amp=Math.max(bins[j],bins[j+1])/255
          peak=Math.max(peak,amp)
          ;(el as HTMLElement).style.transform=`scaleY(${.09+amp*.91})`
        })
        lcd.current?.style.setProperty('--pulse',String(1+peak*.16))
      }
      frame=requestAnimationFrame(draw)
    }
    frame=requestAnimationFrame(draw)
    return()=>cancelAnimationFrame(frame)
  },[playing,open])

  const toggle=async()=>{
    if(synth.current&&playing){
      userPaused.current=true
      synth.current.close()
      synth.current=null
      play(false)
      return
    }
    userPaused.current=false
    try{
      const s=new SynthRadio(vol/100)
      synth.current=s
      s.mood=mood
      await s.ctx.resume()
      if(synth.current!==s)return
      s.start()
      play(true)
      setError('')
    }catch{
      synth.current?.close()
      synth.current=null
      play(false)
      setError('Audio unavailable in this browser.')
    }
  }

  return <>
    <button className="radio-tab" aria-label="Open Tech-Mood radio" aria-expanded={open} onClick={()=>{panel.current?.showModal();show(true)}}>
      <span className="radio-tab-icon"><BoomBox size={23}/></span>
      <span><b>TECH-MOOD</b><small>{playing?'ON AIR':'SYNTH RADIO'}</small></span>
      <ChevronLeft size={13}/>
    </button>
    <dialog className="radio-panel" ref={panel} aria-labelledby="radio-title" onClose={()=>show(false)} onClick={e=>{if(e.target===panel.current)panel.current?.close()}}>
      <div className="radio-inner">
        <div className="radio-head">
          <span><BoomBox size={17}/> CAMPUS AUDIO SYSTEM</span>
          <button aria-label="Collapse radio" onClick={()=>panel.current?.close()}><X size={16}/></button>
        </div>
        <div className="radio-content">
          <div className="radio-id"><span>RVCE AUDIO LAB</span><b>STEREO / 0{moods.length}</b></div>
          <h2 id="radio-title">Tech-Mood Radio</h2>
          <div className="deck" ref={lcd} data-playing={playing}>
            <div className="deck-handle"/>
            <div className="deck-face">
              <i className="cone"/>
              <div className="lcd">
                <small>{playing?'ON AIR':'STANDBY'} · CH 0{mood+1}</small>
                <strong>{moods[mood].name}</strong>
                <div className="eq" ref={meter}>
                  {Array.from({length:20},(_,i)=><i key={i} style={{background:['#4285F4','#EA4335','#FBBC04','#34A853'][Math.floor(i/5)]}}/>)}
                </div>
              </div>
              <i className="cone"/>
            </div>
            <div className="deck-label">FM SYNTHESIZER / RV–0{moods.length}</div>
          </div>
          <div className="playlist-head"><span>MOOD PLAYLIST</span><span>01—0{moods.length}</span></div>
          <div className="moods">
            {moods.map((m,i)=>(
              <button key={m.name} aria-pressed={i===mood} onClick={()=>{
                userPaused.current=false
                select(i)
                if(synth.current){
                  synth.current.mood=i
                  synth.current.step=0
                }else{
                  void bootRadio(i,vol)
                }
              }}>
                <small>0{i+1}</small>
                <span><b>{m.name}</b><small>{m.style}</small></span>
                {i===mood&&<AudioLines size={18}/>}
              </button>
            ))}
          </div>
          <div className="transport">
            <button className="btn primary" onClick={toggle}>{playing?<Pause size={15}/>:<Play size={15}/>} {playing?'Pause':'Play'}</button>
            <Volume2 size={16}/>
            <input type="range" min="0" max="100" aria-label="Radio volume" value={vol} onChange={e=>{
              const n=Number(e.target.value)
              volume(n)
              const s=synth.current
              if(s)s.gain.gain.setTargetAtTime(n/100,s.ctx.currentTime,.025)
            }}/>
            <small>{vol}%</small>
          </div>
          <p className="radio-note">{error||'Local synthesis · No streaming audio'}</p>
        </div>
      </div>
    </dialog>
  </>
}
