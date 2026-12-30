const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)],txt=(s,v)=>{let el=$(s);if(el)el.textContent=v},bind=(el,f)=>{if(el)el.onclick=e=>{e.preventDefault();f(e)}},click=(s,f)=>bind($(s),f),add=(el,text,f,green=false)=>{let b=document.createElement('button');b.className='pill'+(green?' lime':'');b.textContent=text;bind(b,f);el.append(b);return b},replace=(a,b,r=document.body)=>{let node=all('*',r).find(e=>!e.children.length&&e.textContent.trim()===a);if(node)node.textContent=b},pad=n=>String(n).padStart(2,'0'),clock=n=>pad(Math.floor(n/60))+':'+pad(n%60),km=m=>String(m/1000).replace('.',','),date=t=>new Date(t).toLocaleDateString('es-AR',{day:'numeric',month:'short',year:'numeric'}),lookup=id=>db.find(x=>x.id===id),dose=b=>b.cantidad+' '+(b.unidad==='Segundos'?'seg':'reps')+(b.conteo==='Total'?'':' · '+b.conteo.toLowerCase())
const key='pulse.app.2',dist=[400,800,1200,2000],nums=[2,4,6,8]
let state={};try{state=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
let P=state.P||{edad:14,nombre:'',permiso:false,nivel:'Intermedio',energia:'Media',intensidad:'Media',foco:focos[0],metros:800,estaciones:4,minutos:30,ritmo:9,frecuencia:3,pie:false,bajo:true,alternar:true,dias:[0,2,4],hora:'17:30'},H=state.H||[],S,A,R,tick,page,back=5
function tell(t){$('#notice')?.remove();let x=document.createElement('div');x.id='notice';x.role='alert';x.textContent=t;document.body.append(x);x.onclick=()=>x.remove();setTimeout(()=>x.remove(),5200)}
function save(){try{localStorage.setItem(key,JSON.stringify({P,H}))}catch{tell('El navegador no permite guardar. Los cambios duran hasta cerrar la página.')}}
function logout(del){if(del){localStorage.removeItem(key);location.reload()}else{P.cerrado=true;save();go(0)}}
function go(i){
 clearInterval(tick);page=i;document.body.innerHTML=templates[i];document.body.dataset.pantalla=i;scrollTo(0,0)
 all('a').forEach(a=>a.onclick=e=>e.preventDefault())
 init[i]()
 const links=all('a:not(nav a)'),link=(idx,f)=>bind(links.at(idx),f),main=$('main'),sections=all('main>section')
 all('nav a').forEach((a,j)=>bind(a,()=>{go([5,5,11,14][j]);if(j===1)$('#config-heading').scrollIntoView()}))
 if([1,2,3,4,6,12,13].includes(i))link(0,()=>go(({6:5,12:11,13:12})[i]??i-1))
 if(i===0){link(0,()=>go(1));replace('Ya tengo una cuenta','Continuar con mi perfil local');link(1,()=>{if(!P.listo)return tell('Primero completá tu perfil en este dispositivo.');P.cerrado=false;save();go(5)})}
 if(i===1||i===14){
 const prefix=i===1?'user':'input'
 txt('#age-value',P.edad);$('#guardian-box').hidden=P.edad>=16;$('#guardian-check').checked=P.permiso
 for(let k of ['name','height','weight'])$('#'+prefix+'-'+k).value=k==='name'?P.nombre:P[k]||''
 all('.avatar-btn')[P.avatar||0]?.click()
 function personal(){let edad=+$('#age-value').textContent,permiso=$('#guardian-check').checked
 if(edad<16&&!permiso){tell('Para continuar necesitás permiso de un adulto.');return false}
 Object.assign(P,{nombre:$('#'+prefix+'-name').value.trim().slice(0,28)||'Atleta',edad,permiso,avatar:all('.avatar-btn').findIndex(x=>x.ariaPressed==='true'),height:$('#'+prefix+'-height').value,weight:$('#'+prefix+'-weight').value});save();return true}
 if(i===1)link(1,()=>personal()&&go(2))
 else{
 txt('#profile-name-display',P.nombre);txt('#profile-initials',P.nombre.slice(0,2).toUpperCase());if(P.avatar!=null)$('#profile-avatar').replaceChildren($('.avatar-btn[aria-pressed=true] span').cloneNode(true));txt('#profile-level-display',P.nivel)
 $('#save-personal-btn').addEventListener('click',e=>{if(!personal()){e.stopImmediatePropagation();return}setTimeout(()=>go(14),0)},true)
 click('#cancel-personal-btn',()=>go(14))
 for(let [k,v] of Object.entries({experience:P.nivel,frequency:P.frecuencia+' días',duration:({20:'15 a 20 min',30:'20 a 30 min',40:'30 a 40 min'})[P.minutos]||P.minutos+' min',focus:P.foco,intensity:P.intensidad,'reminder-time':P.hora,units:P.units||'Kilómetros'}))txt('#val-'+k,v)
 $('#sheet-save-btn').addEventListener('click',()=>{if(page!==14)return;let val=k=>$('#val-'+k).textContent.trim();Object.assign(P,{nivel:val('experience'),frecuencia:parseInt(val('frequency')),minutos:+val('duration').match(/\d+/g).at(-1),foco:val('focus'),intensidad:val('intensity'),hora:val('reminder-time'),units:val('units')});save()})
 let panel=$('#prefs-heading').closest('section')||main
 options(panel);days(true)
 for(let k of ['reminders','motivation','sounds','haptics']){let el=$('#toggle-'+k);if(P[k]!=null&&el.checked!==P[k])el.click();el.onchange=()=>{P[k]=el.checked;save()}}
 add(panel,'Revisar experiencia y cuidados',()=>go(2))
 $('#notif-heading').insertAdjacentHTML('afterend','<p class="extra">Preferencias locales. Esta versión no envía notificaciones.</p>')
 }}
 if(i===2){all('.exp-btn')[niveles.indexOf(P.nivel)].click();$('#restriction-check').checked=!!P.restriccion;$('#other-sports').value=P.deportes||''
 if(P.metas)all('.goal-chip').forEach((b,j)=>{if((b.ariaPressed==='true')!==P.metas.includes(j))b.click()})
 link(1,()=>{P.nivel=niveles[all('.exp-btn').findIndex(b=>b.ariaPressed==='true')];P.restriccion=$('#restriction-check').checked;P.deportes=$('#other-sports').value;P.metas=all('.goal-chip').flatMap((b,j)=>b.ariaPressed==='true'?[j]:[]);go(3)})}
 if(i===3){replace('Hasta 3 km','Distancia total');replace('Son tus preferencias iniciales, con límites seguros para tu edad. Podés cambiarlas cuando quieras.','Podés cambiar estas preferencias cuando quieras.')
 for(let [g,arr,k] of [['dist',dist,'metros'],['stations',nums,'estaciones'],['dur',[20,30],'minutos'],['focus',focos,'foco']]){
 let group=$('[data-group='+g+']');if(g==='dur'&&P.minutos===40){let b=$('button',group).cloneNode(true);b.textContent='40 min';group.append(b)}
 let buttons=all('button',group);buttons.forEach((b,j)=>{if(g==='dist')b.textContent=arr[j]+' m';if(g==='stations')b.textContent=arr[j];b.onclick=()=>{P[k]=arr[j]??40;buttons.forEach(c=>{c.classList.toggle('selected',c===b);c.classList.toggle('muted',c!==b);c.ariaPressed=String(c===b)})}});if(arr.includes(P[k])||P[k]===40)buttons[P[k]===40?2:arr.indexOf(P[k])]?.click();else{buttons.forEach(b=>{b.classList.add('muted');b.ariaPressed='false'});group.insertAdjacentHTML('afterend','<p class=mini>Personalizado: '+(g==='dist'?km(P.metros)+' km':P.minutos+' min')+'</p>');group.addEventListener('click',()=>group.nextElementSibling.hidden=true)}}
 all('input').forEach((x,j)=>{let k=['pie','bajo','alternar'][j];x.checked=P[k];x.onchange=()=>P[k]=x.checked});days(false);link(1,()=>go(4))}
 if(i===4){$('#notif-daily').checked=P.motivation??false;$('#notif-workout').checked=P.reminders??false;all('.time-btn').find(b=>b.textContent.trim()===P.hora)?.click()
 main.insertAdjacentHTML('beforeend','<p class="extra">Guardamos tu preferencia en este dispositivo. No se envían avisos automáticos.</p>')
 for(let n of [1,2])link(n,()=>{P.reminders=n===1&&$('#notif-workout').checked;P.motivation=n===1&&$('#notif-daily').checked;P.hora=$('.time-btn[aria-pressed=true]')?.textContent.trim()||P.hora;P.listo=true;P.cerrado=false;save();go(5)})}
 if(i===5){replace('¡Hola, Alex!','¡Hola, '+P.nombre+'!');let box=document.createElement('div');$('#create-btn').before(box);options(box,estimate)
 const banner=$('#duration-value').parentElement.parentElement
 banner.insertAdjacentHTML('beforebegin','<div class="manual"><label>Distancia total<input id="km" inputmode="decimal" type="text" maxlength="7" autocomplete="off" aria-label="Distancia total en kilómetros"><span>km</span></label><label>Tiempo disponible<input id="mins" inputmode="numeric" type="text" maxlength="3" autocomplete="off" aria-label="Tiempo disponible en minutos"><span>min</span></label><div id="quick">'+[20,30,40].map(n=>'<button type="button">'+n+' min</button>').join('')+'</div><p id="hint" aria-live="polite"></p></div>')
 const distance=$('#km'),minutes=$('#mins'),hint=$('#hint')
 distance.value=km(P.metros);minutes.value=P.minutos
 distance.oninput=minutes.oninput=estimate
 all('#quick button').forEach((b,j)=>bind(b,()=>{minutes.value=[20,30,40][j];estimate()}))
 function validate(){
 let d=distance.value.trim().replace(',','.'),m=minutes.value.trim(),meters=Math.round(Number(d)*1000)
 if(!/^(?:[0-9]+(?:[.][0-9]{1,3})?|[.][0-9]{1,3})$/.test(d)||meters<100)throw Error('Ingresá al menos 0,1 km y hasta tres decimales.')
 if(!/^[0-9]+$/.test(m)||+m<10||+m>60)throw Error('Ingresá entre 10 y 60 minutos enteros.')
 P.metros=meters;P.minutos=+m
 }

 for(let [selector,arr,k] of [['.energy-btn',energias,'energia'],['.dist-btn',dist,'metros'],['.station-btn',nums,'estaciones'],['.focus-chip',focos,'foco']]){
 let list=all(selector);list.forEach((b,j)=>b.onclick=()=>{P[k]=arr[j];if(k==='metros')distance.value=km(P.metros);estimate()});list[arr.indexOf(P[k])]?.click()}
 function estimate(){
 const d=Math.round(Number(distance.value.replace(',','.'))*1000)
 all('.dist-btn').forEach((b,j)=>{b.classList.toggle('selected',dist[j]===d);b.classList.toggle('muted',dist[j]!==d);b.ariaPressed=String(dist[j]===d)})
 all('#quick button').forEach(b=>b.ariaPressed=String(parseInt(b.textContent)===+minutes.value))
 txt('#dist-value',d>=100?(d<1000?d:km(d)):'—');txt('#dist-unit',d<1000?'m':'km')
 try{S=make();txt('#duration-value',Math.ceil(S.segundos/60));hint.textContent='El tiempo es un máximo. Incluye entrada en calor, pausas y vuelta a la calma.';hint.className='';save()}catch(e){S=null;txt('#duration-value','—');hint.textContent=e.message;hint.className='warn'}}
 estimate()
 function make(){validate();if(P.restriccion)throw Error('Registraste una molestia o restricción. Consultá antes de entrenar y revisá Cuidados en Perfil.');return generar(db,P,H,String(Date.now()))}
 $('#create-btn').addEventListener('click',e=>{e.stopImmediatePropagation();try{S=S||make();save();go(6)}catch(err){tell(err.message)}},true)
 $('#rest-btn').addEventListener('click',e=>{e.stopImmediatePropagation();tell('Día de descanso. No se registró actividad.')},true)
 main.insertAdjacentHTML('beforeend','<p class="extra">Prototipo local. Cargas orientativas sin validar por edad. Entrená con supervisión y frená si sentís malestar.</p>')}
 if(i===6){preview();add(main,'Descargar plan en JPG',()=>planCard(S));link(1,()=>{A={i:0,ids:[],m:0,secs:0,done:[],t:Date.now()};phase('Entrada en calor',240,7)});link(2,()=>go(5))}
 if(i===7||i===8)active(i,link)
 if(i===9)recovery(link)
 if(i===10)summary(link)
 if(i===11){dashboard(sections);link(0,()=>go(12))}
 if(i===12)historyPage(link)
 if(i===13)detail(link)
}
function days(profile){let list=all('.day-btn');list.forEach((b,j)=>{if((b.ariaPressed==='true')!==P.dias.includes(j))b.click();b.onclick=()=>{P.dias=list.flatMap((c,k)=>c.ariaPressed==='true'?[k]:[]);if(!profile)P.frecuencia=Math.min(5,Math.max(2,P.dias.length));else save()}})}
function options(box,fn){let d=document.createElement('div');d.className='extra';box.append(d)
 for(let [k,t] of [['pie','Solo de pie'],['bajo','Bajo impacto'],['alternar','Alternar trote y caminata']]){let l=document.createElement('label');l.innerHTML='<input type=checkbox> '+t;let c=$('input',l);c.checked=P[k];c.onchange=()=>{P[k]=c.checked;save();fn?.()};d.append(l)}
 if(fn)for(let [k,t,arr] of [['ritmo','Ritmo estimado (min/km)',[5,6,7,8,9,10,11,12,13,14,15,16,18,20]]]){let l=document.createElement('label');l.innerHTML=t+'<select>'+arr.map(n=>'<option>'+n+'</option>').join('')+'</select>';let c=$('select',l);c.value=P[k];c.onchange=()=>{P[k]=+c.value;fn()};d.append(l)}}
function swap(i){try{let next=generar(db,S.perfil,H,String(Date.now()),{sesion:S,indice:i});S=next;if(page===6){let y=scrollY;go(6);scrollTo(0,y)}else{A.start=Date.now();go(8)}}catch(e){tell(e.message)}}
const route=()=>S.intensidad==='Suave'?'Caminata':S.perfil.alternar?'Trote y caminata':'Trote cómodo'
function preview(){let n=S.estaciones.length;replace('SESIÓN: IMPULSO','SESIÓN: '+S.nombre.toUpperCase());replace('Cuerpo completo',P.foco);replace('Intensidad moderada','Intensidad '+S.intensidad.toLowerCase());replace('10 bloques',2*n+2+' bloques')
 all('article').forEach((el,i)=>$('.font-mono',el).textContent=[km(P.metros),n,Math.ceil(S.segundos/60)][i])
 let ol=$('ol'),lis=all('li',ol);ol.replaceChildren(lis[0])
 S.estaciones.forEach((b,i)=>{let r=lis[1].cloneNode(true),s=lis[2].cloneNode(true)
 replace('Carrera — 500 m',route(),r);replace('Tramo 01 · Ritmo cómodo','Tramo '+pad(i+1),r);replace('500 m',b.metros+' m',r)
 replace('Estación 01 · Piernas','Estación '+pad(i+1)+' · '+b.categoria,s);replace('Sentadillas',b.nombre,s);replace('10 repeticiones',dose(b),s);bind($('button',s),()=>swap(i));ol.append(r,s)})
 ol.append(lis.at(-1));for(let t of S.notas){let p=document.createElement('p');p.className='extra';p.textContent=t;ol.before(p)}
 add($('main'),'Otra combinación',()=>{try{S=generar(db,P,H,String(Date.now()));go(6)}catch(e){tell(e.message)}})
 $('main').style.paddingBottom='170px'}
function phase(title,sec,next){A.phase=title;A.wait=sec;A.next=next;go(9)}
function recovery(link){let end=Date.now()+A.wait*1000,total=A.wait,rest=A.phase==='Recuperación'
 replace('PAUSA ACTIVA',A.phase.toUpperCase());replace('Recuperá el aire',rest?'Recuperá el aire':A.phase);replace('DESCANSO',rest?'DESCANSO':'TIEMPO')
 if(!rest){replace('Hidratate un poco',A.next===7?'Movilidad articular suave':'Caminá despacio');replace('Tomá un sorbo de agua y soltá los hombros.','Respirá con calma y movete a tu ritmo.')}
 replace('Siguiente: Tramo 02 · Running',A.next===10?'Siguiente: resumen':'Tramo '+pad(A.i+1)+' · '+route());replace('500 m',A.next===10?'':S.estaciones[A.i].metros+' m')
 function draw(){let t=Math.max(0,Math.ceil((end-Date.now())/1000));txt('#recovery-timer',clock(t));$('#timer-ring').setAttribute('stroke-dashoffset',490*(1-t/total))}
 draw();tick=setInterval(draw,250);for(let n of [15,30,60])click('#add-'+n,()=>{end=Math.max(end,Date.now())+n*1000;total+=n;draw()})
 link(0,()=>{if(A.next===10)return finish();A.start=Date.now();go(7)})
 link(1,()=>{if(confirm('¿Finalizar y ver lo realizado?'))finish()})}
function active(i,link){let run=i===7,j=A.i,b=S.estaciones[j],n=S.estaciones.length,x=lookup(b.id),paused=false,elapsed=A.resume||0,start=Date.now();A.resume=0
 const seconds=()=>elapsed+(paused?0:(Date.now()-start)/1000)
 function stop(){A.secs+=seconds()}
 let percent=Math.floor((2*j+Number(!run))*50/n)
 replace(run?'Tramo 01 de 04':'Estación 01 de 04',(run?'Tramo ':'Estación ')+pad(j+1)+' de '+pad(n));replace(run?'12%':'25%',percent+'%');let bar=$('header .h-full');if(bar)bar.style.width=percent+'%'
 click('#pause-btn',()=>{if(!paused)elapsed=seconds();else start=Date.now();paused=!paused;txt('#pause-label',paused?'Reanudar':'Pausar');txt('#pause-icon',paused?'play_arrow':'pause');if($('#paused-pill'))$('#paused-pill').hidden=!paused})
 if(run){replace('IMPULSO · INTERVALO ACTIVO',S.nombre.toUpperCase()+' · INTERVALO ACTIVO');replace('CARRERA',S.intensidad==='Suave'?'CAMINATA':'TRAMO');replace('500 m',b.metros+' m');replace('Encontrá tu ritmo · Trote o caminata',route());replace('Estación 01 · Sentadillas controladas','Estación '+pad(j+1)+' · '+b.nombre);replace('10 reps',dose(b))
 link(0,()=>{if(paused)return tell('Reanudá antes de confirmar.');stop();A.m+=b.metros;go(8)})
 link(1,()=>{A.resume=seconds();phase('Recuperación',45,7)})}
 else{txt('#exercise-name',x.nombre);txt('#body-area',x.categoria);txt('#tip-1',x.paso_1);txt('#tip-2',x.paso_2);$('[data-media-slot]').innerHTML='<img alt="'+x.nombre+'" src="'+x.img+'">'
 txt('#rep-unit',dose(b).split(' ').slice(1).join(' '));if(b.unidad==='Segundos'&&b.conteo.startsWith('Por'))txt('#rep-unit',b.cantidad+' s '+b.conteo.toLowerCase()+' · total');let max=b.cantidad
 for(let k of [-1,1])click(k===1?'#rep-plus':'#rep-minus',()=>{b.cantidad=Math.min(max,Math.max(1,b.cantidad+k));if(b.unidad==='Segundos'&&b.conteo.startsWith('Por'))txt('#rep-unit',b.cantidad+' s '+b.conteo.toLowerCase()+' · total');draw()})
 click('#swap-ex-btn',()=>{if(paused)return;let t=seconds();swap(j);if(lookup(S.estaciones[j].id)!==x)A.secs+=t})
 replace('Próximo tramo: Trote o caminata',j+1<n?'Próximo tramo · '+route():'Vuelta a la calma');replace('500 m',j+1<n?S.estaciones[j+1].metros+' m':'3 min')
 function advance(done){if(paused)return tell('Reanudá antes de continuar.');stop();if(done){A.ids.push(x.id);A.done.push({...b})}A.i++;if(A.i===n)phase('Vuelta a la calma',180,10);else phase('Recuperación',b.pausa,7)}
 link(0,()=>advance(true));link(1,()=>advance(false))}
 function draw(){if(run)txt('#stopwatch',clock(Math.floor(seconds())));else txt('#rep-count',b.unidad==='Segundos'?clock(Math.max(0,b.cantidad*(b.conteo.startsWith('Por')?2:1)-Math.floor(seconds()))):b.cantidad)}
 draw();tick=setInterval(draw,250)
 add($('main'),'Finalizar entrenamiento',()=>{if(confirm('¿Finalizar con los tramos y estaciones confirmados?')){stop();finish()}})}
function finish(){R={minutos:S.perfil.minutos,fecha:Date.now(),ids:A.ids,done:A.done,m:A.m,seg:Math.floor(A.secs+(A.resume||0)),nombre:S.nombre,foco:S.perfil.foco,metros:S.perfil.metros,n:S.estaciones.length,intensidad:S.intensidad,energia:S.perfil.energia,completa:A.ids.length===S.estaciones.length&&A.m===S.perfil.metros};go(10)}
function planCard(s){return card({plan:true,fecha:Date.now(),ids:s.estaciones.map(b=>b.id),nombre:s.nombre,m:s.perfil.metros,n:s.estaciones.length,foco:s.perfil.foco,seg:s.segundos})}
function metrics(){replace('COMPLETADO',R.completa?'COMPLETADO':'PARCIAL');replace('2.0',km(R.m));replace('de 2.0 km planificados','de '+km(R.metros)+' km planificados');replace('4',String(R.ids.length));replace('/ 4','/ '+R.n);replace('24',clock(R.seg));replace('min','');replace('Duración: 24 min','Tiempo activo: '+clock(R.seg));replace('CARRERA CONFIRMADA','DISTANCIA CONFIRMADA')}
function summary(link){metrics();replace('IMPULSO · CUERPO COMPLETO',R.nombre.toUpperCase()+' · '+R.foco.toUpperCase());if(!R.completa)txt('h1','Sesión parcial')
 let list=$('#performed-list'),sample=$('span',list);list.replaceChildren();for(let id of R.ids){let s=sample.cloneNode();s.textContent=lookup(id).nombre;list.append(s)}
 if(!R.ids.length)list.textContent='Sin estaciones confirmadas'
 let group=$('#save-btn').parentElement
 if(R.m||R.ids.length){group.prepend(add(group,'Mi logro en JPG',()=>card(R)))
 link(0,()=>{R.esfuerzo=$('.effort-btn[aria-pressed=true]').textContent.trim();R.disfrute=$('.enjoy-btn[aria-pressed=true]').textContent.trim();R.nota=$('#personal-note').value.slice(0,500);H.unshift(R);save();go(13);tell('Entrenamiento guardado en este dispositivo.')})}else $('#save-btn').hidden=true
 link(1,()=>{if(!R.m||confirm('¿Volver sin guardar en el historial?'))go(5)})}
function detail(link){metrics();txt('h1',R.nombre);txt('main section p',date(R.fecha)+' · '+R.foco);replace('Moderado',R.esfuerzo);replace('Muy bien',R.disfrute);all('main p').at(-1).textContent=R.nota||'Sin nota'
 let list=$('ol'),sample=$('li',list);list.replaceChildren();R.done.forEach((b,j)=>{let el=sample.cloneNode(true),sp=all('span',el);sp[0].textContent=(j+1)+'. '+b.nombre;sp[1].textContent=dose(b);list.append(el)})
 $('footer').prepend(add($('footer'),'Guardar o compartir JPG',()=>card(R),true));add($('footer'),'Volver al inicio',()=>go(5))
 link(1,()=>{Object.assign(P,{minutos:R.minutos||P.minutos,metros:R.metros,estaciones:R.n,foco:R.foco,energia:R.energia});go(5)})}
function dashboard(s){
 replace('Datos de ejemplo','En este dispositivo');replace('¡Hola, Alex!','¡Hola, '+P.nombre+'!');replace('completadas','registradas');replace('CARRERA CONFIRMADA','DISTANCIA CONFIRMADA')
 let today=new Date(),mon=new Date();mon.setHours(0,0,0,0);mon.setDate(mon.getDate()-(mon.getDay()+6)%7)
 const start=j=>new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+j).getTime(),range=(a,b)=>H.filter(x=>x.fecha>=start(a)&&x.fecha<start(b)),sum=(l,k)=>l.reduce((n,x)=>n+x[k],0)
 let vals=Array.from({length:7},(_,i)=>sum(range(i,i+1),'seg'))
 all('.grid-cols-7>div>div',s[4]).forEach((el,j)=>{el.style.height=vals[j]?Math.max(3,75*vals[j]/Math.max(...vals))+'px':'2px';el.style.background=vals[j]?'#b9e82e':'#41453e';el.title=clock(vals[j])})
 let weeks=[-21,-14,-7,0].map(j=>sum(range(j,j+7),'m'))
 let line=weeks.map((v,i)=>[12+i*94,88-75*v/Math.max(1,...weeks)].join(',')).join(' ')
 s[5].innerHTML='<h2>Evolución de carrera</h2><p class="mini">Últimas 4 semanas · km</p><svg viewBox="0 0 310 103"><polyline fill="none" stroke="#b9e82e" stroke-width="3" points="'+line+'"/></svg><div style="display:flex;justify-content:space-between">'+weeks.map(v=>'<span>'+km(v)+'</span>').join('')+'</div>'
 function show(j){let l=H.filter(x=>x.fecha>=[+mon,+new Date(today.getFullYear(),today.getMonth(),1),0][j]),ids=l.flatMap(x=>x.ids),count=new Set(ids).size
 for(let [k,v] of Object.entries({sessions:l.length,dist:km(sum(l,'m')),time:clock(sum(l,'seg')),stations:ids.length,exercises:count}))txt('#stat-'+k,v)
 let rows=focos.map(f=>[f,l.filter(x=>x.foco===f).length]).filter(x=>x[1])
 s[6].innerHTML='<h2>Distribución por enfoque</h2>'+rows.map(([f,c])=>'<p class="mini">'+f+' · '+Math.round(c*100/l.length)+'%</p><div style="height:6px;border-radius:6px;background:#b9e82e;width:'+c*100/l.length+'%"></div>').join('')+(!rows.length?'<p class="mini">Sin actividad en este período.</p>':'')
 s[7].innerHTML='<h2>Logros personales</h2><p class="extra">'+(l.length?'Sesiones completas: '+l.filter(x=>x.completa).length+' · Movimientos distintos: '+count:'Tus logros van a aparecer acá.')+'</p>'
 all('[data-period]').forEach((b,k)=>{b.ariaSelected=String(j===k);b.classList.toggle('selected',j===k);b.classList.toggle('muted',j!==k)})}
 all('[data-period]').forEach((b,j)=>bind(b,()=>show(j)));show(1)}
function historyPage(link){
 $('#toggle-empty-btn').remove();let mo=new Date();mo.setDate(1);let filter='Todos',list=$('#history-list'),sample=$('a',list),calendar=$('#calendar-card'),grid=calendar.children[1];while(calendar.children.length>2)calendar.lastElementChild.remove()
 let row=$('#filter-row'),chip=$('button',row);row.replaceChildren()
 for(let f of ['Todos',...focos]){let btn=chip.cloneNode();btn.textContent=f;row.append(btn);bind(btn,()=>{filter=f;draw()})}
 function draw(){
 all('button',row).forEach(b=>{b.classList.toggle('selected',b.textContent===filter);b.classList.toggle('muted',b.textContent!==filter)})
 let m=mo.getMonth(),y=mo.getFullYear(),l=H.filter(x=>new Date(x.fecha).getMonth()===m&&new Date(x.fecha).getFullYear()===y&&(filter==='Todos'||filter===x.foco))
 txt('#month-label',mo.toLocaleDateString('es-AR',{month:'long',year:'numeric'}));grid.className='grid7 mini';grid.innerHTML=[...'LMXJVSD'].map(x=>'<span>'+x+'</span>').join('')+'<span></span>'.repeat((mo.getDay()+6)%7)
 for(let j=1;j<=new Date(y,m+1,0).getDate();j++)grid.insertAdjacentHTML('beforeend','<span class="'+(l.some(x=>new Date(x.fecha).getDate()===j)?'selected':'')+'">'+j+'</span>')
 list.replaceChildren();$('#empty-state').hidden=!!l.length;$('#empty-state').classList.toggle('hidden',!!l.length)
 if(!l.length){txt('#empty-state h2','Sin sesiones en esta selección');txt('#empty-state p','Probá otro mes o cambiá el enfoque.')}
 for(let x of l){let el=sample.cloneNode(false);el.href='#';el.innerHTML='<span class="metric">'+x.nombre+(x.completa?'':' · Parcial')+'</span><span>'+x.foco+'</span><p class="mini">'+date(x.fecha)+' · '+km(x.m)+' km · '+clock(x.seg)+' · '+x.ids.length+' estaciones</p>';bind(el,()=>{R=x;go(13)});list.append(el)}}
 for(let k of ['prev','next'])click('#'+k+'-month',()=>{mo.setMonth(mo.getMonth()+(k==='prev'?-1:1));draw()});link(-1,()=>go(5));draw()}
async function card(r){
 const dlg=document.createElement('dialog');document.body.append(dlg);dlg.innerHTML='<p class="extra">Preparando tu logro…</p>';dlg.showModal()
 await document.fonts.ready
 let c=document.createElement('canvas');c.width=1080;c.height=1920;let g=c.getContext('2d'),lime='#b9e82e',white='#f6f7f2',grey='#b9beb4',dark='#0d100e'
 function rect(x,y,w,h,color,rad=0){g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,rad);g.fill()}
 function text(t,x,y,size,color=white,font='Lexend',max=920){g.fillStyle=color;g.font=size+'px "'+font+'"';g.fillText(t,x,y,max)}
 const title=(t,x,y,size,color=white,max=920)=>text(t,x,y,size,color,'Racing Sans One',max)
 rect(0,0,1080,1920,dark)
 let im=new Image();im.src=lookup(r.ids[0]||'PULSE-037').img;await im.decode()
 g.drawImage(im,0,515,1080,720)
 let grad=g.createLinearGradient(0,515,0,1235);grad.addColorStop(0,dark);grad.addColorStop(.11,'#0d100e00');grad.addColorStop(.91,'#0d100e00');grad.addColorStop(1,dark);rect(0,515,1080,720,grad)
 title('PULSE',74,200,96,lime);text(date(r.fecha).toUpperCase(),650,189,31,white,'Lexend',350)
 rect(76,239,928,3,'#394136')
 text(r.plan?'SESIÓN PLANIFICADA':r.completa?'ENTRENAMIENTO COMPLETADO':'ENTRENAMIENTO PARCIAL',78,320,35,lime)
 title(r.nombre.toUpperCase(),68,466,155)
 text(r.foco.toUpperCase(),76,1280,37,white)
 rect(74,1330,932,202,lime,36)
 title(km(r.m)+' km',110,1468,112,dark,425);text('DISTANCIA',660,1448,37,dark)
 for(let [j,t,v] of [[0,r.plan?'TIEMPO ESTIMADO':'TIEMPO ACTIVO',clock(r.seg)],[1,'ESTACIONES',r.plan?String(r.n):r.ids.length+' / '+r.n]]){let x=74+477*j;rect(x,1554,454,194,'#202520',32);text(t,x+32,1616,29,grey);title(v,x+30,1710,86,white,390)}
 let blob=await new Promise(res=>c.toBlob(res,'image/jpeg',.94)),file=new File([blob],'PULSE-'+new Date(r.fecha).toISOString().slice(0,10)+'.jpg',{type:'image/jpeg'}),url=URL.createObjectURL(blob)
 dlg.innerHTML='<img alt="Vista previa de tu logro" src="'+url+'"><p class="extra">JPG · 1080 × 1920 · Sin datos de perfil</p>'
 let download=()=>{let a=document.createElement('a');a.href=url;a.download=file.name;dlg.append(a);a.click();a.remove()}
 if(navigator.canShare?.({files:[file]}))add(dlg,'Compartir o guardar en Fotos',async()=>{try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')tell('Probá Descargar JPG o mantené presionada la imagen.')}},true)
 add(dlg,'Descargar JPG',download,true);dlg.insertAdjacentHTML('beforeend','<p class="extra">En el celular también podés mantener presionada la imagen para guardarla. Algunas descargas van a Archivos.</p>');add(dlg,'Cerrar',()=>dlg.close());dlg.onclose=()=>{setTimeout(()=>URL.revokeObjectURL(url),30000);dlg.remove()}}
go(P.listo&&!P.cerrado?5:0)
