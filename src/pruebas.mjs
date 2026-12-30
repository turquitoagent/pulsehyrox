import {generar,focos,niveles,energias} from './motor.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const d=JSON.parse(fs.readFileSync(new URL('./pulse.json',import.meta.url))).ejercicios
let p={edad:14,permiso:true,nivel:'Intermedio',energia:'Media',intensidad:'Media',foco:focos[0],metros:800,estaciones:4,minutos:25,pie:true,ritmo:9,frecuencia:3}
let f=(a={},h=[])=>generar(d,{...p,...a},h,'demo')
assert.throws(()=>f({permiso:false}),/adulto/)
assert.throws(()=>f({minutos:10}),/requiere/)
assert.throws(()=>f({edad:11}))
const primera=f(),ids=s=>s.estaciones.map(x=>x.id)
assert.deepEqual(primera,f())
let h=[{fecha:Date.now()-3600000,ids:ids(primera),esfuerzo:'Difícil'}]
assert.equal(f({},h).intensidad,'Suave')
assert.notDeepEqual(ids(primera),ids(f({},h)))
let ok=0,rechazo=0,cambios=0
for(let edad of [12,16,18,25])for(let nivel of niveles)for(let energia of energias)for(let foco of focos)for(let pie of [true,false])for(let estaciones of [2,4,6,8]){
let op={...p,edad,nivel,energia,foco,pie,estaciones,minutos:40,intensidad:'Alta'},s
try{s=f(op)}catch(e){assert.match(e.message,/suficientes/);rechazo++;continue}
ok++
assert.equal(s.estaciones.length,estaciones);assert.equal(new Set(ids(s)).size,estaciones)
assert.equal(s.estaciones.reduce((n,b)=>n+b.metros,0),800);assert(s.segundos<=2400)
let ant
for(let [i,id] of ids(s).entries()){
let x=d.find(y=>y.id===id);if(pie)assert(!x.requiere_suelo)
if(edad<18)assert(x.nivel!=='Avanzado'&&x.impacto!=='Alto')
if(nivel==='Principiante')assert.equal(x.nivel,'Inicial')
if(i%2===0&&foco!==focos[0])assert(x.categoria.startsWith(foco))
assert.notEqual(ant,x.familia);ant=x.familia
}
let t
try{t=generar(d,op,[],'otro',{sesion:s,indice:0})}catch(e){assert.match(e.message,/reemplazo/);continue}
assert.deepEqual(ids(t).slice(1),ids(s).slice(1));assert.notEqual(ids(t)[0],ids(s)[0])
if(pie)assert(!d.find(x=>x.id===ids(t)[0]).requiere_suelo)
cambios++
}
console.log({ok,rechazo,cambios})
