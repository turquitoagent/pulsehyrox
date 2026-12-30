export const focos=['Cuerpo completo','Piernas','Core','Tren superior','Cardio','Movilidad']
export const niveles=['Principiante','Intermedio','Avanzado'],energias=['Baja','Media','Alta','Al 100%'],intensidades=['Suave','Media','Alta']
const check=(v,m)=>{if(!v)throw Error(m)}
const cat=x=>x.categoria.split(' y ')[0]
function azar(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)/4294967296}
export function generar(db,p,h=[],semilla='1',cambio=null){
 const {edad,permiso,nivel,energia,intensidad,foco,metros,estaciones:n,minutos,pie,ritmo,frecuencia}=p
 check(Number.isInteger(edad)&&edad>=12&&edad<=25,'La edad del perfil debe estar entre 12 y 25 años.')
 check(edad>=16||permiso===true,'Necesitás autorización de un adulto para continuar.')
 check(niveles.includes(nivel)&&energias.includes(energia)&&intensidades.includes(intensidad)&&focos.includes(foco)&&typeof pie==='boolean','Revisá las preferencias.')
 check(Number.isSafeInteger(metros)&&metros>=100&&[2,4,6,8].includes(n)&&[2,3,4,5].includes(frecuencia)&&Number.isFinite(ritmo)&&ritmo>=4&&ritmo<=25&&Number.isInteger(minutos)&&minutos>=10&&minutos<=60,'Revisá la distancia, las estaciones, el tiempo y el ritmo.')
 const hoy=Date.now(),recientes=h.filter(x=>x.fecha<=hoy&&hoy-x.fecha<7*86400000).sort((a,b)=>b.fecha-a.fecha)
 const ultima=recientes[0],ayer=ultima&&hoy-ultima.fecha<86400000
 const suave=energia==='Baja'||ayer||ultima?.esfuerzo==='Difícil'||recientes.length>=frecuencia
 const techo=Math.min(suave?0:2,energias.indexOf(energia),intensidades.indexOf(intensidad),edad<18||nivel==='Principiante'?1:2)
 const nivelMax=Math.min(niveles.indexOf(nivel),edad<18?1:2)
 const notas=[]
 if(ayer)notas.push('Registraste actividad hace menos de 24 h. Considerá descansar hoy.')
 if(recientes.length>=frecuencia)notas.push('Ya alcanzaste tu frecuencia de los últimos 7 días.')
 if(ultima?.esfuerzo==='Difícil')notas.push('La última sesión te resultó difícil. Bajamos la exigencia.')
 if(energia==='Baja')notas.push('Energía baja. Solo caminata y ejercicios suaves.')
 if(edad<18)notas.push('Modo juvenil de prueba. Sin ejercicios avanzados ni de impacto alto. Revisá la sesión con un adulto capacitado.')
 const marcha=techo===0, paso=marcha?Math.max(12,ritmo):ritmo
 const pausa=[45,35,30][techo],seg=[15,20,25][techo],reps=[4,6,8][techo]
 const base=420+Math.ceil(metros*paso*.06)+pausa*(n-1)
 const candidatos=db.filter(x=>x.revision_juvenil==='Revisado por el usuario'&&(!p.bajo||x.impacto==="Bajo")&&(!pie||x.requiere_suelo===false)&&['Inicial','Intermedio','Avanzado'].slice(0,nivelMax+1).includes(x.nivel)&&['Baja','Media','Alta'].slice(0,techo+1).includes(x.intensidad)&&['Bajo','Medio','Alto'].slice(0,Math.min(techo,nivelMax)+1).includes(x.impacto))
 const elegidos=[],bloques=[]
 const especifico=foco!==focos[0]
 const peso=x=>['Bajo','Medio','Alto'].indexOf(x.impacto)
 const esfuerzo=x=>['Baja','Media','Alta'].indexOf(x.intensidad)
 const prev=cambio?.sesion?.estaciones
 if(cambio)check(prev?.length===n&&Number.isInteger(cambio.indice)&&prev[cambio.indice]&&JSON.stringify(cambio.sesion.perfil)===JSON.stringify(p),'Volvé a generar antes de cambiar.')
 for(let i=0;i<n;i++){
  const vieja=prev?.[i],sustituir=cambio?.indice===i
  const usados=prev?prev.filter((_,j)=>j!==i).map(b=>db.find(x=>x.id===b.id)):elegidos
  const dirigido=especifico&&i%2===0
  let lista=candidatos.filter(x=>!usados.some(y=>y.id===x.id))
  if(prev&&!sustituir)lista=lista.filter(x=>x.id===vieja.id)
  else{
   if(sustituir){const anterior=db.find(x=>x.id===vieja.id);lista=lista.filter(x=>x.id!==vieja.id&&cat(x)===cat(anterior)&&peso(x)<=peso(anterior)&&esfuerzo(x)<=esfuerzo(anterior))}
   if(dirigido)lista=lista.filter(x=>cat(x)===foco)
   else if(especifico&&!prev)lista=lista.filter(x=>cat(x)!==foco)
   lista=lista.filter(x=>x.familia!==elegidos.at(-1)?.familia&&(!prev||x.familia!==usados[i]?.familia))
  }
  check(lista.length,prev?'No hay reemplazo compatible en esa categoría. Conservamos tu sesión.':'No hay suficientes opciones compatibles. Probá menos estaciones o cuerpo completo.')
  function puntaje(x){
   let valor=azar(semilla+'|'+i+'|'+x.id+'!')
   for(const y of usados)valor-=Number(y.familia===x.familia)*8+Number(cat(y)===cat(x))*2
   for(const [j,s] of recientes.slice(0,5).entries())if(s.ids.includes(x.id))valor-=6/(j+1)
   return valor
  }
  lista.sort((a,b)=>puntaje(b)-puntaje(a))
  const x=lista[0];elegidos.push(x)
  let doble=['Por lado','Por sentido'].includes(x.conteo),tiempo=x.unidad==='Segundos'
  let cantidad=tiempo?seg:reps
  if(doble)cantidad=Math.ceil(cantidad/2)
  const duracion=cantidad*(doble?2:1)*(tiempo?1:4)+10
  bloques.push({id:x.id,nombre:x.nombre,categoria:x.categoria,metros:Math.floor(metros/n)+(i<metros%n?1:0),cantidad,unidad:x.unidad,conteo:x.conteo,segundosEstimados:duracion,pausa:i===n-1?0:pausa})
 }
 const total=base+bloques.reduce((a,x)=>a+x.segundosEstimados,0)
 check(total<=minutos*60,'Esta combinación requiere unos '+Math.ceil(total/60)+' min. Reducí distancia o estaciones, o ampliá el tiempo disponible.')
 return {nombre:['A tu ritmo','Impulso','Desafío'][techo],perfil:{...p},intensidad:intensidades[techo],tramo:marcha?'Caminata':'Trote cómodo o caminata',ritmoEstimado:paso,calentamiento:240,estaciones:bloques,vuelta:180,segundos:total,notas}
}
