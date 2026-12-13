const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:780},deviceScaleFactor:2});
 const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');
 const N=+process.argv[2]||81;
 await pg.evaluate(n=>{localStorage.clear();RTB.hideTitle();RTB.unlockN(n);RTB.give(300);RTB.setSpeed(5);},N);
 await pg.waitForTimeout(15000);await pg.evaluate(()=>RTB.setSpeed(1));
 const spots=JSON.parse(process.argv[3]||'{"lobby":[1200,2540],"row1":[1200,2800],"row2":[1200,3130],"lower":[1200,3470],"low2":[1200,3700],"sky":[780,2550]}');
 for(const k in spots){await pg.evaluate(p=>{RTB.player.x=p[0];RTB.player.y=p[1];},spots[k]);await pg.waitForTimeout(1500);await pg.screenshot({path:`k${N}_${k}.png`});}
 console.log(JSON.stringify(await pg.evaluate(()=>RTB.stats().rooms.filter(r=>/^k/.test(r.id)).map(r=>r.id+':'+r.st+(r.open?'':'(x)')))));
 console.log('ERR',errs.slice(0,6));await b.close();})();
