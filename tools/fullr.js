const {chromium}=require('playwright');const fs=require('fs');
const SPEED=+process.argv[2]||16, GAMESEC=+process.argv[3]||12000;
(async()=>{
 const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:780}});
 const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');
 await pg.evaluate(s=>{localStorage.clear();RTB.hideTitle();RTB.unlockN(157);RTB.bot=true;RTB.setSpeed(s);},SPEED);
 let prev={},frozen=0;const saved={};let lastLog=0;
 while(true){
  await pg.waitForTimeout(300);
  const st=await pg.evaluate(()=>RTB.stats());
  for(const a of st.actors){const p=prev[a.id];if(a.moving&&p&&p.x===a.x&&p.y===a.y){p.n++;if(p.n===5){frozen++;console.log('FROZEN?',JSON.stringify(a));}}else prev[a.id]={x:a.x,y:a.y,n:0};}
  for(const n of [])if(st.owned>=n&&!saved[n]){saved[n]=1;fs.writeFileSync('v3save'+n+'.json',JSON.stringify(await pg.evaluate(()=>RTB.state())));}
  if(st.t-lastLog>600){lastLog=st.t;console.log('t',Math.round(st.t),'owned',st.owned,'$',Math.round(st.money),'earned',Math.round(st.earned),'q',JSON.stringify(st.queues),'rescues',st.rescues);}
  const sg=await pg.evaluate(()=>Object.keys(RTB.state().signed||{}).length);const ds=await pg.evaluate(()=>RTB.dealState());if(JSON.stringify(ds)!==globalThis.lds){globalThis.lds=JSON.stringify(ds);console.log('t',Math.round(st.t),'owned',st.owned,'deal',globalThis.lds,'signed',sg);}
  if((st.owned>=162&&sg>=4&&!ds)||st.t>GAMESEC){
   console.log('END t',Math.round(st.t),'cases',st.cases,'qEmpty(c)',st.qEmpty,'rescues',st.rescues,'frozen',frozen);
   let p=0;console.log('unlocks',st.unlockLog.map(([id,t])=>{const s=id+'@'+t+'(+'+(t-p)+')';p=t;return s;}).join(' '));
   console.log('rooms',st.rooms.filter(r=>r.open).map(r=>r.id+':'+Math.round(100*r.idle/Math.max(1,r.idle+r.busy))+'%').join(' '));
   break;}
 }
 await pg.screenshot({path:'lend.png'});console.log('ERR',errs.slice(0,5));await b.close();
})();
