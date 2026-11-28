import Catalog from '@/components/catalog'
export const metadata={title:'Events'}
export default async function Page({searchParams}:{searchParams:Promise<{q?:string}>}){const p=await searchParams;return <main id="main" className="wrap inner"><span className="eyebrow"><i/> EVENT DIRECTORY</span><h1>Community events<span className="blueword">.</span></h1><p className="intro">Workshops, talks, and hands-on sessions from our campus community.</p><Catalog initial={typeof p.q==='string'?p.q:''}/></main>}
