'use client'
import {useState,useEffect,useRef} from 'react'
import {ArrowRight,ArrowUpRight,ArrowUp,ChevronDown,Globe,Menu,X,LayoutGrid,FileText,Users,Package,ChartColumn,Settings,Bell,Check,CalendarDays,Headset,Copy,Plus,TrendingUp,MessageCircle,Mail,ReceiptText,ShoppingCart,Truck,Settings2,Globe2} from 'lucide-react'
import {company,AboutHero,AboutBody} from './company'
import {Finder,Tour,ui} from './tour'
import {copy,langs,markets,catalog} from './content'
const links=['products','workflow','faq'],icons=[ShoppingCart,ReceiptText,Package,Truck,Headset,Settings2],codes=['en','ta','ar','es']
function Logo(){return <a className="logo" href="/" dir="ltr"><img src="/favicon.svg" width="37" alt=""/>Billflow</a>}
function Art({t}:{t:string[]}){
const curve='M0 102 C25 98 30 75 51 82 S78 100 104 73 S130 50 151 62 S176 85 201 55 S237 29 256 43 S282 64 306 39 S339 5 360 23 S390 31 414 6'
return <div className="scene"><div className="tilt">
<div className="panel">
<aside><img width="28" src="/favicon.svg" alt=""/>{[LayoutGrid,FileText,Package,Users,ChartColumn,Settings].map((I,i)=><I key={i}/>)}</aside>
<div className="dash">
<div className="row"><b>{t[17]}</b><small>{t[24]}</small><Bell size={15}/><strong>AK</strong></div>
<div className="graph">
<div className="row"><span>{t[18]}</span><small><CalendarDays size={12}/>{t[19]}</small></div>
<div className="amount">₹8,42,500 <em><TrendingUp size={13}/> 24.8%</em></div>
<svg viewBox="0 0 414 120" className="chart"><defs><linearGradient id="fill" x2="0" y2="1"><stop stopColor="#8962ff" stopOpacity=".4"/><stop offset="1" stopColor="#8962ff" stopOpacity="0"/></linearGradient></defs>
{[15,45,75,105].map(y=><path key={y} d={'M0 '+y+'h414'} stroke="#e3e4f1" strokeDasharray="4 4"/>)}
<path fill="url(#fill)" d={curve+' V120H0Z'}/><path className="draw" fill="none" stroke="#7553f6" strokeWidth="3.6" d={curve}/><circle cx="414" cy="6" r="6" fill="#7952ff" stroke="white" strokeWidth="3"/></svg>
<div className="days" dir="ltr">{['01','05','10','15','20','25','30'].map(x=><span key={x}>{x}</span>)}</div>
</div>
<div className="table"><b>{t[20]}</b>{['Aarav Traders','Kaveri Rentals','Metro Hardware'].map((x,i)=><div key={x}><span dir="ltr">#INV-104{8-i}</span><span>{x}</span><b>₹{['48,500','24,000','16,250'][i]}</b><em>{t[21+i%2]}</em></div>)}</div>
</div></div>
<div className="float"><i><Check strokeWidth="3"/></i><div>{t[23]}<b>₹48,500</b></div></div>
<div className="cube"><ReceiptText size={47} strokeWidth={1.7}/></div>
</div></div>}
export default function Storefront({about=false}:{about?:boolean}){
const [l,set]=useState(0),[p,pick]=useState(0),[menu,toggle]=useState(false),[done,copied]=useState(false)
const modal=useRef<HTMLDialogElement>(null),hero=useRef<HTMLDivElement>(null)
const t=copy[l],market=markets[l],products=catalog(l),custom=p===5
const [draft,edit]=useState<string|null>(null)
const msg=draft??(custom?market[6]:t[32]+' — '+products[p][0])
useEffect(()=>{set(Math.max(0,codes.indexOf(localStorage.lang)))},[])
useEffect(()=>{document.documentElement.lang=codes[l];document.documentElement.dir=l===2?'rtl':'ltr'},[l])
useEffect(()=>{
const el=hero.current!
const move=(e:PointerEvent)=>{if(e.pointerType==='mouse'){el.style.setProperty('--x',String(e.clientX/innerWidth-.5));el.style.setProperty('--y',String(e.clientY/innerHeight-.5))}}
const scroll=()=>el.style.setProperty('--s',String(Math.min(scrollY,900)))
window.addEventListener('pointermove',move);window.addEventListener('scroll',scroll)
return ()=>{window.removeEventListener('pointermove',move);window.removeEventListener('scroll',scroll)}
},[])
function demo(){edit(null);copied(false);toggle(false);modal.current?.showModal()}
return <main id="top">
<div ref={hero} className="hero">
<svg className="waves" viewBox="0 0 1500 700" preserveAspectRatio="none" aria-hidden="true">
{Array.from({length:48},(_,i)=><path key={i} d={`M-10 ${570+i*5} C500 ${880-i*2} 640 ${290+i*9} 960 ${425+i*4} S1320 ${260+i*8} 1510 ${120+i*6}`} stroke={i%3?'#9d78ff':'#766bff'} opacity={.12+i*.004} fill="none"/>)}</svg>
<header><div className="wrap"><Logo/><nav className={menu?'open':''}>{links.map((id,i)=><a key={id} onClick={()=>toggle(false)} href={(about?'/':'')+'#'+id}>{t[i]}</a>)}<a href="/about" aria-current={about?"page":undefined}>{company[l][0]}</a></nav>
<label><Globe size={18}/>{langs[l]}<ChevronDown size={14}/><select aria-label={t[38]} value={l} onChange={e=>{const i=+e.target.value;set(i);localStorage.lang=codes[i]}}>{langs.map((a,i)=><option key={a} value={i}>{a}</option>)}</select></label>
<button className="primary" onClick={demo}>{t[3]}<ArrowUpRight size={17}/></button>
<button className="menu" aria-expanded={menu} aria-label={t[37]} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
{about?<AboutHero l={l}/>:<div className="intro wrap"><div className="pitch"><h1>{t[4]}<br/><span>{t[5]}</span></h1><p>{market[0]}</p>
<div className="actions"><button className="primary" onClick={demo}>{t[7]}<ArrowRight size={19}/></button><a className="secondary" href="#products">{t[8]}<ChevronDown size={17}/></a></div></div><Art t={t}/></div>}</div>
{about?<AboutBody l={l}/>:<>
<section className="wrap" id="products"><span className="eyebrow">{t[9]}</span><h2>{t[10]}</h2><Finder key={l} l={l} products={products} pick={pick}/><div className="cards">{icons.map((I,i)=><a href="#workflow" key={i} onClick={()=>pick(i)}><i><I/></i><ArrowUpRight/><h3>{products[i][0]}</h3><p>{products[i][1]}</p><strong className="watch"><span>▶</span>{ui[l][0]}</strong></a>)}</div>
<div className="region"><Globe2 size={42}/><div><h3>{market[1]}</h3><p>{market[2]}</p></div><button className="primary" onClick={()=>{pick(5);demo()}}>{market[3]}<ArrowRight size={18}/></button></div></section>
<section id="workflow"><div className="wrap"><span className="eyebrow">{t[1]}</span><h2>{t[39]}</h2><div className="tabs">{icons.map((I,i)=><button aria-pressed={i===p} key={i} onClick={()=>{pick(i);document.querySelector('.player')?.scrollIntoView({block:'center'})}}><I size={18}/>{products[i][0]}</button>)}</div><Tour key={l+"-"+p} l={l} p={p} product={products[p]}/><div className="extras">{products[p].slice(8).map(x=><span key={x}><Check size={17}/>{x}</span>)}</div><button className="primary" onClick={demo}>{custom?market[3]:t[7]}<ArrowRight size={18}/></button></div></section>

<section id="faq" className="wrap"><h2>{t[29]}</h2><div>{[41,43,45,47].map(i=><details key={i}><summary>{t[i]}<Plus size={20}/></summary><p>{t[i+1]}</p></details>)}</div></section>
</>}
<footer><div className="wrap"><Logo/><a className="support" href="https://y-cipher.com/"><b>{company[l][1]} <ArrowUpRight size={15}/></b><span>{company[l][2]}</span></a><a href="/about">{company[l][0]}</a><button className="primary" onClick={demo}>{t[3]}<ArrowUpRight size={18}/></button><a href="#top">{t[69]}<ArrowUp size={16}/></a></div></footer>
<dialog ref={modal} aria-labelledby="title"><button className="close" aria-label={t[36]} onClick={()=>modal.current?.close()}><X/></button><h3 id="title">{t[30]}</h3><p>{custom?market[7]:t[31]}</p>
<select aria-label={t[0]} value={p} onChange={e=>{pick(+e.target.value);edit(null);copied(false)}}>{icons.map((_,i)=><option key={i} value={i}>{products[i][0]}</option>)}</select>
<textarea aria-label={t[30]} value={msg} onChange={e=>{edit(e.target.value);copied(false)}}/>
<button className="primary" disabled={!msg.trim()} onClick={async()=>{try{await navigator.clipboard.writeText(msg);copied(true)}catch{modal.current?.querySelector('textarea')?.select();copied(document.execCommand('copy'))}}}>{done?<Check/>:<Copy/>}{t[done?34:33]}</button>
<a dir="ltr" href="tel:+919566405555"><MessageCircle size={18}/> 95664 05555</a><a dir="ltr" href="mailto:ycipheroff@gmail.com"><Mail size={18}/> ycipheroff@gmail.com</a><a dir="ltr" href="mailto:sales@vistaes.com"><Mail size={18}/> sales@vistaes.com</a><small>{t[35]}</small></dialog>
</main>}
