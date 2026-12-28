import {Check, ShoppingBasket, MousePointer2, Plus, CreditCard, RotateCcw, ReceiptText, Truck, FileCheck2, Globe2, MapPin, PackageCheck} from 'lucide-react'
import {useState} from 'react'
function Drink({i}:{i:number}){
 return <svg className="drink" aria-hidden="true" viewBox="0 0 110 92">
 <ellipse cx="55" cy="82" rx="34" ry="5" fill="#291530" opacity=".14"/>
 {i===0?<g transform="rotate(-7 55 50)">
 <path d="M79 39Q107 34 94 53Q90 61 76 60" fill="none" stroke="#318c71" strokeWidth="7"/>
 <ellipse cx="51" cy="74" rx="42" ry="7" fill="#429983"/><ellipse cx="51" cy="71" rx="42" ry="6" fill="#fcfff9"/>
 <path d="M17 33Q20 77 50 74Q81 76 84 33" fill="#329c82"/><path d="M17 33Q23 75 59 72Q75 67 76 33" fill="#50b999"/>
 <ellipse cx="50" cy="33" rx="34" ry="9" fill="#f7fffa"/><ellipse cx="50" cy="34" rx="29" ry="6" fill="#ac612a"/>
 <path d="M43 32Q22 26 28 11Q47 12 43 32M45 32Q44 13 62 16Q59 32 45 32" fill="#197350"/>
 <path d="M66 34V49" stroke="#fff" strokeWidth="2"/><rect x="60" y="47" width="12" height="14" rx="2" fill="#ffdd70"/>
 </g>:i===1?<g transform="rotate(8 55 50)">
 <path d="M26 20H84L75 78Q54 85 35 78Z" fill="#fff6ea"/><path d="M70 23H84L75 78L64 80Z" fill="#efd4ba"/>
 <path d="M26 30H84L78 64H32Z" fill="#b65c37"/><path d="M72 30H84L78 64H67Z" fill="#934128"/>
 <ellipse cx="54" cy="47" rx="11" ry="13" fill="#ffdfab" transform="rotate(32 54 47)"/><path d="M62 37Q51 39 54 47T46 57" fill="none" stroke="#97432c" strokeWidth="2.5"/>
 <rect x="27" y="9" width="56" height="12" rx="5" fill="#532e24"/><rect x="22" y="16" width="66" height="9" rx="4" fill="#361f20"/>
 </g>:<g transform="rotate(-7 55 50)">
 <path d="M43 13H67V27Q78 35 78 44V74Q78 82 70 82H40Q32 82 32 74V44Q32 35 43 27Z" fill="#fbfdff" stroke="#aad0f6" strokeWidth="2"/>
 <path d="M61 16V29Q72 38 71 44V74Q71 79 63 81H72Q78 81 78 73V42Q78 34 67 26V16Z" fill="#badbff"/>
 <rect x="40" y="7" width="30" height="12" rx="3" fill="#3e71de"/><rect x="32" y="43" width="46" height="26" fill="#508bff"/>
 <path d="M55 46Q40 64 55 65Q70 64 55 46" fill="white"/>
 </g>}
 </svg>
}
const prices=[50,60,90]
export function Register({u,step,phase,clicked,manual}:{u:string[],step:number,phase:number,clicked:boolean,manual:(step:number,paid:boolean)=>void}){
 const [cart,set]=useState<number[]|null>(null)
 const items=cart??[0,Number(phase>0),Number(phase>1)]
 const paid=phase===3
 const total=items.reduce((s,q,i)=>s+q*prices[i],0)
 const add=(i:number)=>{const next=paid?[0,0,0]:[...items];next[i]++;set(next);manual(1,false)}
 return <div className="register">
 <div className="shelf">{prices.map((price,i)=><button key={i} onClick={()=>add(i)} className={items[i]?'chosen':''}><Drink i={i}/><span>{u[17+i]} <b>₹{price}</b></span><strong>{items[i]||<Plus size={14}/>}</strong></button>)}</div>
 <div className="basket">
 <div className="billtop"><b><ShoppingBasket size={17}/>{u[20]}</b><button aria-label={u[20]+' · '+u[5]} onClick={()=>{set([0,0,0]);manual(0,false)}}><RotateCcw size={15}/></button></div>
 <div className="lineitems">{items.map((n,i)=>n>0?<span key={i+'-'+n}>{u[17+i]} × {n}<b>₹{n*prices[i]}</b></span>:null)}{!total&&<span>{u[42]} <b>0</b></span>}</div>
 <div className="checkout"><div>{u[39]}<b>₹{total}</b></div><button disabled={!total||paid} onClick={()=>{set(items);manual(2,true)}}>{paid?<Check size={17}/>:<CreditCard size={17}/>}{paid?u[22]:u[21]}</button></div>
 {paid&&<div className="stamp"><ReceiptText size={16}/>{u[44]} · #1048</div>}
 </div>
 {!cart&&<div className={'pointer '+(clicked?'tap':'')} style={{insetInlineStart:['52%','85%','77%'][step],top:step===2?'94%':'30%'}}><MousePointer2 size={28} fill="#191532" stroke="white" strokeWidth={1.5}/></div>}
 </div>
}
export function Panel({p,phase,product}:{p:number,phase:number,product:string[]}){
 const I=p===3?Truck:p===4?FileCheck2:Globe2
 return <div className="paper"><I size={30}/><div><small>{product[2+Math.min(phase,2)*2]}</small><b>{p===4?'PDF · Cotton':p===3?'GST · INV-1048':'ES · EUR'}</b></div>
 {p===3?<div className="route"><MapPin size={18}/><span style={{backgroundSize:phase/3*100+'% 100%'}}/><PackageCheck size={19}/></div>:<div className="layers">{[1,2,3].map(n=><span key={n} className={phase>=n?'complete':''}>{phase>=n?<Check size={15}/>:n}</span>)}</div>}</div>
}
