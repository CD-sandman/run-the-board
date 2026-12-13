const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:780}});
 const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');
 await pg.evaluate(()=>{localStorage.clear();RTB.hideTitle();RTB.unlockN(63);RTB.give(300);RTB.setSpeed(16);});
 let emerg=0,flightEm=0,last=false,cases0=(await pg.evaluate(()=>RTB.stats())).cases,stuck=0,lastSt='',same=0;
 for(let i=0;i<240;i++){await pg.waitForTimeout(500);
  const r=await pg.evaluate(()=>{const r=RTB.stats().rooms.find(r=>r.id==='trauma');return {e:r.emerg,f:r.flight,st:r.st};});
  if(r.e&&!last){emerg++;if(r.f)flightEm++;}last=r.e;
  const k=r.st+r.e;if(k===lastSt&&r.st==='incoming')same++;else same=0;lastSt=k;if(same>40)stuck++;}
 const st=await pg.evaluate(()=>({cases:RTB.stats().cases,rescues:RTB.stats().rescues}));console.log('rescues',st.rescues);
 console.log('emergent',emerg,'flight',flightEm,'stuckIncoming',stuck,'cases',st.cases-cases0);
 console.log('ERR',errs.slice(0,5));await b.close();
})();
