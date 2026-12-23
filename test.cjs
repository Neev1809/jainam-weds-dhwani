const assert=require('node:assert/strict')
const fs=require('node:fs')
const paths=require('./build.cjs')
assert.equal(new Set(Object.values(paths)).size,4)
const check={panda:[true,true],falcon:[true,false],dolphin:[false,true],deer:[false,false]}
const dance=['Sangeet Sandhya','Champabai Hall','Jogeshwari','Indo-western','30th January','data:image/jpeg']
const flowers=['Phoolon','Aditya Banquets','Borivali','Pastel hues','31st January']
for(const [name,path] of Object.entries({...paths,home:'/index',missing:'/404'})){
 const html=fs.readFileSync('dist'+path+'.html','utf8')
 const [s,h]=check[name]||[false,false]
 for(const [markers,expected] of [[dance,s],[flowers,h],[['Jalaram Hall','Pheras','Vile Parle','/Mangal-Rang.mp3'],!!check[name]]]){
  for(const marker of markers) assert.equal(html.includes(marker),expected,name+' '+marker)
 }
 for(const other of Object.values(paths)) assert(!html.includes(other))
 assert(html.includes('noindex'))
 assert(!/mehndi|The Jain Family/i.test(html))
 if(check[name]) assert.match(html,/with love,.*?"br".*?The Gala Family/)
 console.log(name,'passed')
}
const esbuild=require('esbuild')
const events=require('./events.cjs')
const source=fs.readFileSync('app.jsx','utf8').split('createRoot(document')[0]+'module.exports=App'
for(const [group,ids] of Object.entries({panda:[1,2,3],falcon:[1,3],dolphin:[2,3],deer:[3]})){
 const invited=Object.fromEntries(ids.map(id=>[id,events[id]]))
 const code=esbuild.buildSync({stdin:{contents:source,resolveDir:__dirname,loader:'jsx'},bundle:true,platform:'node',packages:'external',write:false,define:{INVITED:JSON.stringify(invited)}}).outputFiles[0].text
 const mod={exports:{}}
 new Function('require','module',code)(require,mod)
 const markup=require('react-dom/server').renderToStaticMarkup(require('react').createElement(mod.exports))
 assert.deepEqual([...markup.matchAll(/data-n="(\d+)"/g)].map(m=>Number(m[1])),[0,...ids])
 assert.match(markup,/Jainam <em>and<\/em> Dhwani/)
 assert.match(markup,/ganpati.*श्री गणेशाय नमः.*श्री विशल माताय नमः/s)
 assert(!markup.includes('परमेश्वर'))
 assert.match(markup,/<span>Jan Prasthan<\/span><b>8:00 AM<\/b>/)
 assert(!markup.includes('Wadi Prayan'))
 assert.match(markup,/groomFamily.*Jainam.*Gala.*together.*brideFamily.*Dhwani.*Jain/s)
 assert.equal(markup.match(/View Location/g)?.length,ids.length)
 assert.equal((markup.match(/Valet parking available/g)||[]).length,ids.length)
 assert.equal((markup.match(/Next event/g)||[]).length,ids.length-1)
 assert.equal(markup.match(/Return to cover/g)?.length,1)
 console.log(group,'render passed')
}

