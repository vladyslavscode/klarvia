const fs=require('fs'),vm=require('vm'),assert=require('assert'),noop=()=>{}
for (const dir of ['.']) {
 const read=f=>fs.readFileSync(dir+'/'+f,'utf8'),html=read('index.html'),ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1])
 assert.equal(ids.length,new Set(ids).size)
 for(let m of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]),m[1])
 const map=new Map(),storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)}
 function init(glass,url='http://localhost/index.html'){
 let els={},props,extras
 class El extends EventTarget{
 constructor(value=''){super();Object.assign(this,{value,style:{setProperty:noop,removeProperty:noop},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},dataset:{},hidden:true,textContent:'',checked:false})}
 setAttribute(k,v){this[k]=v}getAttribute(k){return this[k]}removeAttribute(k){delete this[k]}
 querySelector(q){return q.includes(':checked')?props.find(x=>x.checked):q.includes('value=')?props.find(x=>q.includes(x.value)):new El()}
 querySelectorAll(q){return q.includes('name="property"')?props:q.includes('name="extra"')?extras:[]}
 click(){this.dispatchEvent(new Event('click'))}change(){this.dispatchEvent(new Event('change'))}
 reset(){this.dispatchEvent(new Event('reset'))}reportValidity(){return true}
 append(){} appendChild(){} replaceChildren(){} scrollIntoView(){} focus(){} setCustomValidity(){} }
 const doc=new El();doc.readyState='loading';doc.createElement=()=>new El();doc.getElementById=k=>els[k]||null
 props=['apartment','house','office'].map(x=>new El(x));props[0].checked=true
 extras=['windows','oven','fridge'].map(x=>new El(x))
 if(glass){
 for(let k of 'standard large panorama door frames sills dirt total count base extra-price surcharge minimum contact'.split(' '))els['glass-'+k]=new El('0')
 els.glasrechner=new El();els['glass-contact'].href='index.html?service=glass#kontakt'
 }else{
 for(let k of ids)els[k]=new El()
 Object.assign(els['area-range'],{value:'80',min:20,max:500});els.frequency.value='once'
 }
 const ctx=vm.createContext({document:doc,console,URL,URLSearchParams,FormData,Event,crypto,sessionStorage:storage,history:{replaceState:noop},location:{href:new URL(url,'http://localhost/').href,search:new URL(url,'http://localhost/').search},addEventListener:noop,matchMedia:()=>({matches:true,addEventListener:noop}),cancelAnimationFrame:noop,requestAnimationFrame:noop,alert:()=>assert.fail(),fetch:(url,o)=>{ctx.payload=Object.fromEntries(o.body);return {ok:true}}})
 ctx.window=ctx;doc.body=new El();El.prototype.showModal=function(){ctx.payload=Object.fromEntries(this.nodes[2].textContent.split("\n").map(row=>row.split(" · ")));ctx.dialog=this.nodes};El.prototype.append=function(...args){this.nodes=args}
 for(let f of ['whatsapp.js',glass?'services.js':'script.js'])vm.runInContext(read(f),ctx,{filename:f})
 return {els,ctx,props,extras,send(){els['contact-form'].dispatchEvent(new Event('submit'));return ctx.payload}}
 }
 let a=init(false);a.ctx.openWhatsApp('Demo');assert.equal(a.ctx.dialog[2].textContent,'Demo')
 assert(a.els['total-price'].textContent.includes('120,00'))
 a.extras[0].checked=a.extras[1].checked=true;a.extras[1].change()
 assert(a.ctx.createCleaningWhatsAppMessage().includes('175,00'))
 a.els['calculator-contact'].click()
 assert(a.send()['Richtpreis pro Reinigung'].includes('175,00'))
 a.els.frequency.value='weekly';a.els.frequency.change();assert(a.ctx.createCleaningWhatsAppMessage().includes('151,00'))
 let g=init(true),e=g.els
 assert.equal(g.ctx.currentGlassCalculation.finalPrice,0)
 const change=(k,v)=>{e['glass-'+k].value=v;e['glass-'+k].dispatchEvent(new Event('input'))}
 change('standard',1);assert.equal(g.ctx.currentGlassCalculation.finalPrice,49)
 change('standard',4);change('large',2);assert.equal(g.ctx.currentGlassCalculation.finalPrice,60)
 for (const k of ['frames','sills','dirt']){e['glass-'+k].checked=true;e['glass-'+k].change()}
 assert(g.ctx.createGlassWhatsAppMessage().includes('112,50'))
 e['glass-contact'].click()
 let h=init(false,g.ctx.location.href)
 assert.equal(h.els['glass-booking'].hidden,false)
 assert(h.els['glass-booking-price'].textContent.includes('112,50'))
 let message=h.send();assert.equal(message.Leistung,'Glasreinigung');assert(message['Geschätzter Gesamtpreis'].includes('112,50'))
 h.els['remove-glass-booking'].click();assert(h.els['glass-booking'].hidden);assert.equal(h.ctx.activeGlassBooking,null)
 console.log('Calculator and preview tests passed')
}
