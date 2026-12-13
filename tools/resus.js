const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:780},deviceScaleFactor:2});
 const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');
 await pg.evaluate(()=>{localStorage.clear();RTB.hideTitle();RTB.unlockN(63);RTB.give(300);RTB.setSpeed(5);});
 await pg.waitForTimeout(12000);await pg.evaluate(()=>RTB.setSpeed(1));
 for(let i=0;i<8;i++){await pg.evaluate(()=>{RTB.player.x=565;RTB.player.y=3700;});await pg.waitForTimeout(2500);await pg.screenshot({path:`rs${i}.png`});}
 await pg.evaluate(()=>{RTB.player.x=200;RTB.player.y=3420;});await pg.waitForTimeout(1500);await pg.screenshot({path:`tor.png`});
 console.log('ERR',errs.slice(0,5));await b.close();
})();
