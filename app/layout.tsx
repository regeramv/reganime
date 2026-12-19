import './style.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {title:'KAIRO — Your anime, after hours',description:'Discover your next favorite anime.'};
export default function Layout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
