import type { Metadata, Viewport } from 'next'
import Header from '@/components/header'
import './globals.css'
import './interactions.css'
import './lab.css'
export const metadata:Metadata={title:{default:'GDG on Campus RVCE',template:'%s | GDG on Campus RVCE'},description:'A student-led developer community at RV College of Engineering, Bengaluru. Explore workshops, meet the team, and build together.'}
export const viewport:Viewport={themeColor:'#ffffff',width:'device-width',initialScale:1}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a href="#main" className="skip">Skip to content</a><Header/>{children}<footer><div className="wrap foot"><span><b>GDG on Campus RVCE</b><br/>Independent student community. Not an official Google product.</span><span>Built with Next.js, Tailwind CSS & Lucide<br/>System sans-serif & monospace fonts</span></div></footer></body></html>}
