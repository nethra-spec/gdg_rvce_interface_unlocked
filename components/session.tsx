'use client'
import {useSyncExternalStore} from 'react'
import {Star} from 'lucide-react'
export const interests=['AI/ML','Web/Cloud','Design/UI','Hardware/Systems'];export const years=['1st Year','2nd Year','3rd Year','4th Year'];export type Profile={name:string;usn:string;interest:string;year:string;persona:number}
const key='gdg.session.profile';let fallback='';export function read(key:string){try{return sessionStorage.getItem(key)||''}catch{return ''}}export function store(key:string,value:string){try{sessionStorage.setItem(key,value)}catch{}}
export function saveProfile(p:Profile){fallback=JSON.stringify(p);store(key,fallback);window.dispatchEvent(new Event('gdg-profile'))}
function subscribe(cb:()=>void){window.addEventListener('gdg-profile',cb);return()=>window.removeEventListener('gdg-profile',cb)}
export function useProfile():Profile|null{const raw=useSyncExternalStore(subscribe,()=>read(key)||fallback,()=> '');try{const p=JSON.parse(raw);return typeof p.name==='string'&&typeof p.usn==='string'&&years.includes(p.year)&&interests.includes(p.interest)&&Number.isInteger(p.persona)&&p.persona>=0&&p.persona<4?p:null}catch{return null}}
const picks:Record<string,number[][]>={'cloud-study-jam':[[0,1],[0,1,2]],'git-set-go':[[1,2,3],[0,1]],'campus-buildathon':[[0,1,2,3],[1,2,3]],'under-the-hood':[[1,3],[0,1,2,3]]};export function Recommended({slug}:{slug:string}){const p=useProfile(),r=picks[slug];if(!p||!r||!r[0].includes(interests.indexOf(p.interest))||!r[1].includes(years.indexOf(p.year)))return null;return <span className="recommended"><Star size={12}/>Recommended For You</span>}
