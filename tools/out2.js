const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:780},deviceScaleFactor:2});
 const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');
 await pg.evaluate(()=>{localStorage.clear();RTB.hideTitle();RTB.unlockN(63);RTB.give(300);RTB.setSpeed(1);});
 let h=0,a=0;
 for(let i=0;i<120&&(h<1||a<1);i++){await pg.evaluate(()=>{RTB.player.x=360;RTB.player.y=4150;});await pg.waitForTimeout(400);
   const st=await pg.evaluate(()=>RTB.stats().actors.filter(x=>x.type==='fetch'||x.type==='ems').map(x=>x.type+':'+x.x+','+x.y));
   if(h<1&&st.some(s=>s.startsWith('fetch')&&+s.split(':')[1].split(',')[1]>3600)){await pg.screenshot({path:'heli.png'});h=1;}
   if(a<1&&st.some(s=>s.startsWith('ems')&&+s.split(':')[1].split(',')[1]>3900)){await pg.screenshot({path:'amb.png'});a=1;}}
 console.log(h,a,errs);await b.close();})();
