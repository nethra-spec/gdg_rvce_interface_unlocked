export const moods = [
  {name:'Boss Entrance', style:'Heavy war drums & pentatonic lead', bpm:130},
  {name:'Deep Developer', style:'Lo-fi chords & soft arps', bpm:76},
  {name:'8-Bit Gamer', style:'Chip leads & arcade bass', bpm:138},
  {name:'Late-Night Hackathon', style:'Synthwave bass & airy plucks', bpm:112},
  {name:'Clean Focus', style:'Minimal ambient pulses', bpm:62},
]

const BOSS_MELODY: (number | null)[] = [
  62, null, 62, 65,
  67, null, 69, 67,
  65, null, 62, 60,
  62, 69, 67, 65,
  62, null, 69, null,
  72, 69, 67, 65,
  67, null, 69, 72,
  74, null, 69, null,
]

const BOSS_DRUMS = [1, 0, 0, 0.7, 1, 0, 0.85, 0, 1, 0, 0, 0.7, 1, 0, 0.9, 0.6]

export class SynthRadio {
  ctx = new AudioContext()
  gain = this.ctx.createGain()
  analyser = this.ctx.createAnalyser()
  tick: number | undefined
  step = 0
  next = 0
  mood = 0
  constructor(volume:number){
    this.gain.gain.value=volume
    this.analyser.fftSize=512
    this.gain.connect(this.analyser)
    this.analyser.connect(this.ctx.destination)
  }
  note(midi:number,t:number,length:number,wave:OscillatorType,level:number,attack=.012){
    const o=this.ctx.createOscillator(),env=this.ctx.createGain(),filter=this.ctx.createBiquadFilter()
    filter.frequency.value=wave==='sawtooth'?1350:2400
    o.type=wave
    o.frequency.value=440*2**((midi-69)/12)
    env.gain.setValueAtTime(.0001,t)
    env.gain.exponentialRampToValueAtTime(level,t+attack)
    env.gain.exponentialRampToValueAtTime(.0001,t+length)
    o.connect(filter)
    filter.connect(env)
    env.connect(this.gain)
    o.start(t)
    o.stop(t+length+.01)
    o.onended=()=>{o.disconnect();filter.disconnect();env.disconnect()}
  }
  drum(t:number,vel:number){
    const o=this.ctx.createOscillator(),env=this.ctx.createGain()
    o.type='triangle'
    o.frequency.setValueAtTime(115,t)
    o.frequency.exponentialRampToValueAtTime(34,t+.22)
    env.gain.setValueAtTime(.32*vel,t)
    env.gain.exponentialRampToValueAtTime(.0001,t+.25)
    o.connect(env)
    env.connect(this.gain)
    o.start(t)
    o.stop(t+.26)
    o.onended=()=>{o.disconnect();env.disconnect()}
  }
  sequence(){
    const m=this.mood,beat=60/moods[m].bpm
    while(this.next<this.ctx.currentTime+.12){
      const s=this.step++,t=this.next
      if(m===0){
        // CH 01: Boss Entrance (16th-note war drums + D-minor pentatonic plucked lead)
        const d=BOSS_DRUMS[s%16]
        if(d>0)this.drum(t,d)
        const lead=BOSS_MELODY[s%BOSS_MELODY.length]
        if(lead!==null){
          this.note(lead,t,beat*.48,'sawtooth',.14,.008)
          this.note(lead-12,t,beat*.48,'square',.07,.008)
        }
        this.next+=beat/4
        continue
      }
      const r=[48,53,45,55][Math.floor(s/16)%4],k=s%8,arp=[0,7,12,3,10,7,15,12][Math.random()<.16?Math.floor(Math.random()*8):k]
      if(m===1){if(s%8===0)[0,3,7,10].forEach(i=>this.note(r+i,t,beat*4.2,'triangle',.085,.18));if(s%2===0)this.note(r+arp+12,t,beat*.95,'sine',.09)}
      if(m===2){this.note(r+arp+12,t,beat*.38,'square',.07);if(s%2===0)this.note(r-12+(k===6?7:0),t,beat*.7,'triangle',.2)}
      if(m===3){this.note(r-12+(s%4===3?12:0),t,beat*.42,'sawtooth',.14);if(s%3===0)this.note(r+arp+12,t,beat*1.25,'sine',.13)}
      if(m===4&&s%4===0){this.note(r+(k===4?7:0),t,beat*1.7,'sine',.17,.09)}
      this.next+=beat/2
    }
  }
  start(){
    this.next=this.ctx.currentTime+.025
    this.sequence()
    this.tick=window.setInterval(()=>{
      if(this.ctx.state==='running'){
        if(this.next<this.ctx.currentTime)this.next=this.ctx.currentTime
        this.sequence()
      }
    },35)
  }
  close(){
    window.clearInterval(this.tick)
    this.gain.disconnect()
    void this.ctx.close()
  }
}
