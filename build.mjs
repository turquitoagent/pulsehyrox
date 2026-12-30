import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=p=>fs.readFileSync(p,'utf8'),files='welcome personal_profile training_experience training_preferences daily_motivation o_1_geometric_dog workout_preview running_mode station_mode recovery_mode workout_summary progress_dashboard activity_history workout_detail profile'.split(' ')
let templates=[],functions=[],styles='',config
for(let [i,f] of files.entries()){
 let h=read('src/screens/'+f+'.html'),b=h.split(/<body[^>]*>/)[1].split('</body>')[0]
 config=h.split('<script id="tailwind-config">')[1].split('</script>')[0]
 let js=b.match(/<script[^>]*>([\s\S]*?)<\/script>/)?.[1]||''
 functions.push('()=>{'+([1,2,3,4,5,10,14].includes(i)?js.replace('var age = 14;','var age = P.edad;').replace("showToast('Sesión cerrada');","logout(false);").replace("showToast('Cuenta eliminada');","logout(true);"):'')+'}')
 templates.push(b.split('<script')[0].replace(/<!--[^]*?-->/g,'').replace(/min-h-\[884px\]/g,'min-h-screen'))
 styles+=h.match(/<style>([^]*?)<\/style>/)?.[1]||''
}
const dir='src/',db=JSON.parse(read(dir+'pulse.json')).ejercicios
for(const x of db) x.img='data:image/webp;base64,'+fs.readFileSync(dir+'images/'+x.id+'.webp').toString('base64')
let css=read('src/fonts.css').replace(/\/\* (?!(latin|fallback) \*\/).*?\*\/\s*@font-face\s*\{[^}]+\}/g,'').replace(/url\((https:[^)]+)\)/g,(_,u)=>'url(data:font/woff2;base64,'+fs.readFileSync('src/'+u.split('/').pop()).toString('base64')+')')
let motor=read('src/motor.mjs').replaceAll('export ','')
let html='<!doctype html><html lang="es-AR"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><link rel="icon" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGNsYXNzPSJ3LTYgaC02IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ExY2UwMyIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGFyaWEtaGlkZGVuPSJ0cnVlIj4KICAgICAgICAgICAgPHBhdGggZD0iTTcuNSA4LjVMNS41IDVDNC41IDcuNSA0LjIgMTAuNSA1LjIgMTMuNUM2LjIgMTYuOCA4LjggMTkgMTIgMTlDMTUuMiAxOSAxNy44IDE2LjggMTguOCAxMy41QzE5LjggMTAuNSAxOS41IDcuNSAxOC41IDVMMTYuNSA4LjVDMTUuMSA3LjggMTMuNiA3LjUgMTIgNy41QzEwLjQgNy41IDguOSA3LjggNy41IDguNVoiPjwvcGF0aD4KICAgICAgICAgICAgPGNpcmNsZSBjeD0iOS41IiBjeT0iMTIiIHI9IjEiIGZpbGw9IiNhMWNlMDMiIHN0cm9rZT0ibm9uZSI+PC9jaXJjbGU+CiAgICAgICAgICAgIDxjaXJjbGUgY3g9IjE0LjUiIGN5PSIxMiIgcj0iMSIgZmlsbD0iI2ExY2UwMyIgc3Ryb2tlPSJub25lIj48L2NpcmNsZT4KICAgICAgICAgICAgPHBhdGggZD0iTTEwLjggMTVMMTIgMTYuMkwxMy4yIDE1Ij48L3BhdGg+CiAgICAgICAgICA8L3N2Zz4="><title>PULSE</title><style>'+css+styles+read('src/app.css')+'</style><script>'+read('src/tw.js').replace(/<\/script/gi,'<\\/script')+'</script><script>'+config+'</script><body class="bg-surface text-on-surface antialiased"><script>const templates='+JSON.stringify(templates)+',init=['+functions.join(',')+'],db='+JSON.stringify(db)+';\n'+motor+'\n'+read('src/app.js')+'</script></body></html>'
fs.writeFileSync('index.html',html)
