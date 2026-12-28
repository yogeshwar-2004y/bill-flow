'use client'
import {useState,useEffect,useRef} from 'react'
import {MousePointer2,Play,Pause,RotateCcw,Check,Sparkles,ArrowRight,X,LayoutDashboard,FileText,Package,Users,Settings,ShoppingBasket,Truck,Globe,Monitor,Calendar,Headset} from 'lucide-react'
import {Register,Panel} from './showcase'
import {recommend} from './finder'

export const ui=[
'Watch demo|Illustrative demo|Product walkthrough|Play|Pause|Replay|Original screen|Close|AI product finder|What would you like to do?|e.g. Track deposits for rental equipment|Find my product|Suggested product|Try a more specific description or choose a product below.|Matched on this device|||Tea|Coffee|Milk|Basket|Pay|Receipt issued|New quotation|Sales order|Invoice paid|New booking|Checked in|Deposit settled|Vehicle|Verify|E-way bill generated|New request|Approve|Document ready|Country|Currency|Invoice preview|Invoice|Total|Request sent|Available|Quantity|Price|Paid|View demo',
'செயல்விளக்கம்|மாதிரி செயல்விளக்கம்|தயாரிப்பு விளக்கம்|இயக்கு|இடைநிறுத்து|மீண்டும் இயக்கு|அசல் திரை|மூடு|AI தயாரிப்புத் தேர்வு|நீங்கள் என்ன செய்ய விரும்புகிறீர்கள்?|எ.கா. வாடகை வைப்புத்தொகை கண்காணிப்பு|தயாரிப்பைக் கண்டறிய|பரிந்துரை|கூடுதல் விவரம் அளிக்கவும் அல்லது கீழே தேர்வு செய்யவும்.|இந்த சாதனத்திலேயே இயங்கும்|||தேநீர்|காபி|பால்|கூடை|செலுத்து|ரசீது வழங்கப்பட்டது|புதிய விலைப்புள்ளி|விற்பனை ஆர்டர்|பணம் பெறப்பட்டது|முன்பதிவு|திரும்பப் பெற்றது|வைப்புத்தொகை சரிசெய்யப்பட்டது|வாகனம்|சரிபார்|இ-வே பில் உருவானது|புதிய கோரிக்கை|ஒப்புதல்|ஆவணம் தயார்|நாடு|நாணயம்|பில் முன்னோட்டம்|பில்|மொத்தம்|கோரிக்கை அனுப்பப்பட்டது|இருப்பு|அளவு|விலை|செலுத்தியது|விளக்கம் பார்க்க',
'شاهد العرض|عرض توضيحي|جولة في المنتج|تشغيل|إيقاف مؤقت|إعادة|الشاشة الأصلية|إغلاق|مساعد اختيار المنتج بالذكاء الاصطناعي|ماذا تريد أن تفعل؟|مثلاً متابعة تأمين تأجير المعدات|اختر لي منتجًا|المنتج المقترح|صف احتياجك بمزيد من التفصيل أو اختر منتجًا أدناه.|تتم المطابقة على جهازك|||شاي|قهوة|حليب|السلة|ادفع|صدر الإيصال|عرض سعر جديد|طلب بيع|تم سداد الفاتورة|حجز جديد|تم الإرجاع|تمت تسوية التأمين|المركبة|تحقق|صدر تصريح النقل|طلب جديد|موافقة|المستند جاهز|البلد|العملة|معاينة الفاتورة|فاتورة|الإجمالي|أُرسل الطلب|متاح|الكمية|السعر|مدفوع|عرض الشرح',
'Ver demo|Demo ilustrativa|Recorrido del producto|Reproducir|Pausar|Repetir|Pantalla original|Cerrar|Selector de productos con IA|¿Qué quieres hacer?|Ej. Controlar depósitos de alquiler de equipos|Buscar producto|Producto sugerido|Añade más detalles o elige un producto abajo.|Análisis en este dispositivo|||Té|Café|Leche|Cesta|Cobrar|Recibo emitido|Nuevo presupuesto|Pedido de venta|Factura pagada|Nueva reserva|Devuelto|Depósito liquidado|Vehículo|Verificar|Permiso emitido|Nueva solicitud|Aprobar|Documento listo|País|Moneda|Vista previa|Factura|Total|Solicitud enviada|Disponible|Cantidad|Precio|Pagado|Ver demo'
].map(s=>s.split('|'))

type Props={l:number,products:string[][],pick:(i:number)=>void}
export function Finder({l,products,pick}:Props){
 const u=ui[l], [query,set]=useState(''),[result,show]=useState<number|null>(null)
 return <form className="finder" onSubmit={e=>{e.preventDefault();show(recommend(query,products))}}>
 <div><b><Sparkles size={19}/>{u[8]}</b><small>{u[14]}</small></div>
 <input type="text" aria-label={u[9]} placeholder={u[10]} maxLength={300} required value={query} onChange={e=>{set(e.target.value);show(null)}}/>
 <button className="primary" disabled={!query.trim()}>{u[11]}</button>
 {result!==null&&<div role="status">{result<0?u[13]:<>{u[12]} · {products[result][0]}<a href="#workflow" onClick={()=>pick(result)}>{u[45]}<ArrowRight size={16}/></a></>}</div>}
 </form>
}

const names=['Billflow POS','Bayfold','Yardmint','Billflow EWB','Folio Desk','Billflow Studio']
const symbols=[ShoppingBasket,FileText,Calendar,Truck,Headset,Globe]
export function Tour({l,p,product}:{l:number,p:number,product:string[]}){
 const u=ui[l], real=[1,2,4].includes(p), Icon=symbols[p]
 const [step,go]=useState(0),[playing,play]=useState(false),[visible,see]=useState(false),[clicked,click]=useState(false)
 const [reset,restart]=useState(0),[manual,isManual]=useState(false)
 const stage=useRef<HTMLDivElement>(null),screen=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  play(!motion.matches)
  const observer=new IntersectionObserver(([entry])=>see(entry.intersectionRatio>=.64),{threshold:.64})
  observer.observe(stage.current!.querySelector(".player")!)
  return ()=>observer.disconnect()
 },[])
 useEffect(()=>{
  if(!playing||!visible)return
  const timer=setTimeout(()=>{
   if(!clicked)click(true)
   else if(step===2)play(false)
   else {go(step+1);click(false)}
  },clicked?2150:1650)
  return ()=>clearTimeout(timer)
 },[playing,visible,clicked,step])
 const end=step===2&&clicked&&!playing
 function choose(n:number){restart(v=>v+1);isManual(false);play(false);go(n);click(true)}
 const phase=step+Number(clicked)
 const actions=[[u[18],u[19],u[21]],[u[23],u[24],product[6]],[u[26],product[4],product[6]],['INV-1048',u[30],product[6]],[u[32],u[33],product[6]],['España','EUR',u[37]]][p]
 const status=[22,25,28,31,34,37][p]
 const rows=[
 [[u[18],phase?'1 × ₹60':'—'],[u[19],phase>1?'1 × ₹90':'—'],[u[39],phase>1?'₹150':phase?'₹60':'₹0']],
 [['Cedar Projects','₹82,600'],[product[2],phase?'QT-1024':'—'],[u[24],phase>1?'SO-1024':'—']],
 [['⚙ GX-200',phase===1?'0 / 1':'1 / 1'],[product[4],phase>1?'1 / 1':'—'],[product[6],phase===3?'₹0':'₹5,000']],
 [[u[38],phase?'INV-1048':'—'],[u[29],phase>1?'TN 00 XX 0000':'—'],['EWB',phase===3?'DEMO-1048':'—']],
 [['Lotus Textiles',phase?'#REQ-42':'—'],[u[38],phase?'Cotton · 20 kg':'—'],[u[33],phase>1?'✓':'—']],
 [[u[35],phase?'España':'—'],[u[36],phase>1?'EUR':'—'],[u[38],phase===3?'Factura · €150':'—']]
 ][p]
 return <div className={"tour theme"+p} ref={stage}>
 <div className="player">
 <div className="playerbar"><span><Icon size={17}/>{names[p]}</span><small>{real?u[2]:u[1]}</small></div>
 <div className={'appview product'+p}>
 <div className="rail">{[LayoutDashboard,FileText,Package,Users,Settings].map((I,i)=><I key={i} size={17}/>)}</div>
 <div className="workspace">
 <div className="viewtitle"><b>{product[2+2*step]}</b><small>{p===1?'Southbank Traders':p===4?'Lotus Textiles':'#1048'}</small></div>
 {p===0?<Register key={reset} u={u} step={step} phase={phase} clicked={clicked} manual={(n,paid)=>{isManual(true);play(false);go(n);click(paid)}}/>:<>
 { p===1?<div className="bars">{[20,38,29,47,34,64,90].map((v,i)=><span key={i} style={{height:(v*(i<=3+phase?1:.32))+'%'}}/>)}</div>:
 p===2?<div className="calendar">{[12,13,14,15,16,17,18].map((v,i)=><span key={v} className={phase===1&&i>1&&i<5?'reserved':''}>{v}</span>)}</div>:
 <Panel p={p} phase={phase} product={product}/>}
 <div className="records" key={phase}>{rows.map(([a,b],i)=><div key={i}><span>{a}</span><b dir="auto">{b}</b></div>)}</div>
 <div className="targets">{actions.map((a,i)=><button key={i} onClick={()=>choose(i)} className={step===i?'current':''}>{phase>i&&<Check size={14}/>}{a}</button>)}
 <div className={"pointer "+(clicked?'tap':'')} style={{insetInlineStart:(17+step*33)+'%'}}><MousePointer2 size={28} fill="#141328" stroke="white" strokeWidth={1.5}/></div></div>
 <div className="confirmation">{phase===3&&<><Check size={16}/>{u[status]}</>}</div></>}
 </div></div>
 <div className="controls"><button aria-label={playing?u[4]:(end||manual)?u[5]:u[3]} onClick={()=>{if(end||manual){restart(v=>v+1);isManual(false);go(0);click(false)}play(!playing)}}>{playing?<Pause size={18}/>:(end||manual)?<RotateCcw size={18}/>:<Play size={18}/>}</button><div className="progress"><div style={{width:phase/3*100+'%'}}/></div><span>{step+1} / 3</span>
 {real&&<button onClick={()=>{play(false);screen.current?.showModal()}}><Monitor size={16}/>{u[6]}</button>}</div>
 </div>
 <div className="guide">{[0,1,2].map(i=><button key={i} aria-pressed={step===i} onClick={()=>choose(i)}><span>0{i+1}</span><div><b>{product[2+i*2]}</b><p>{product[3+i*2]}</p></div></button>)}</div>
 {real&&<dialog className="screen" ref={screen} aria-label={u[6]}><button aria-label={u[7]} onClick={()=>screen.current?.close()}><X/></button><img loading="lazy" src={'/screens/'+p+'-'+l+'.png'} alt={names[p]+' · '+u[6]}/></dialog>}
 </div>
}
