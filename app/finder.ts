// Local nearest-neighbour text classifier. Each row holds labelled examples for one product.
const training=[
'point of sale checkout cashier barcode grocery supermarket retail store shop counter quick receipt POS scan items|கடை சில்லறை விற்பனை ரசீது கவுன்டர் மளிகை|متجر نقطة بيع تجزئة إيصال بقالة|tienda caja recibo minorista supermercado punto de venta',
'quotes quotation order wholesale trader sales trading purchase supplier inventory stock collections overdue invoices payments|விலைப்புள்ளி மொத்த வியாபாரம் வர்த்தகம் ஆர்டர் வசூல்|مبيعات تجارة جملة تحصيل طلبات عروض أسعار|ventas comercio mayorista pedidos presupuesto cobro inventario',
'rent rental rentals renting hire hiring booking equipment availability deposit damage return scaffolding chairs generator|வாடகை முன்பதிவு உபகரணம் வைப்புத்தொகை|تأجير إيجار معدات حجز وديعة|alquiler alquilar equipos reserva depósito devolución',
'e way eway ewaybill EWB vehicle transport goods dispatch truck shipment automation freight|இ-வே பில் வாகனம் சரக்கு போக்குவரத்து|النقل تصريح شحن مركبة بضائع|permiso electrónico transporte mercancías vehículo envío',
'managed service desk agent outsource someone team help prepare invoices support requests assistance do it for me|சேவை உதவி குழு பில் தயாரிக்க|فريق مساعدة موظف دعم طلبات|asistencia equipo ayuda agente gestión externa',
'custom software integration ERP country local tax VAT Spain Dubai UAE Saudi Arabia Gulf Mexico configuration international currency|தனிப்பயன் நாடு வரி மென்பொருள் வளைகுடா|مخصص ضريبة دول الخليج السعودية الإمارات ربط|personalizada país impuestos IVA España México integración'
].map(row=>row.split('|'))
const words=(text:string)=>text.toLowerCase().normalize('NFC').replace(/\be[ -]?way[ -]?bills?\b/g,'ewaybill').match(/[\p{L}\p{M}\d]+/gu)||[]
const ignored=new Set(words('and for the a to it of my me i do is can you need want billing bill invoice business system please with to on in de para la el y mi una un facturación necesito في من على الفوترة பில் நான்'))
function features(text:string){
 const terms=new Set<string>()
 for(const w of words(text)){
  if(ignored.has(w)||w.length<2)continue
  terms.add('='+w)
  if(w.length>=4)for(let i=0;i<=w.length-3;i++)terms.add(w.slice(i,i+3))
 }
 return terms
}
export function recommend(query:string,products:string[][]){
 const samples=training.flatMap((examples,i)=>[...examples,products[i][0],products[i].slice(8).join(' ')].map(text=>({i,v:features(text)})))
 const q=features(query),weights=new Map<string,number>()
 function weight(token:string){
  if(!weights.has(token))weights.set(token,(token.startsWith('=')?4:1)*Math.log((samples.length+1)/(1+samples.filter(s=>s.v.has(token)).length))**2)
  return weights.get(token)!
 }
 const norm=(v:Set<string>)=>Math.sqrt([...v].reduce((sum,t)=>sum+weight(t),0))||1
 let best=.085,product=-1
 const length=norm(q)
 for(const {i,v} of samples){
  const shared=[...v].filter(t=>q.has(t))
  if(shared.length<2&&!shared.some(t=>t.startsWith('=')))continue
  const score=shared.reduce((s,t)=>s+weight(t),0)/(length*norm(v))
  if(score>best){best=score;product=i}
 }
 return product
}
