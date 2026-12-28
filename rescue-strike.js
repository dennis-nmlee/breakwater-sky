// Rescue Seven's defensive gun. Targets have a closing speed, a deadline,
// a physical silhouette and a core. Only unmanned Tideglass hardware can lock.
function makeStrike({tr,onFire,bank}){
 const $=id=>document.getElementById(id),canvas=$('sights'),c=canvas.getContext('2d'),py=makePyro($('bursts'))
 let fragments=[],shards,light
 let W,H,M,dpr,scene,cam,fleet,pool=[],state,seg,t=-1,air=true,mission,slow=0,low,calm,arcade
 let feature=null
 let guard=null,wind=0,guide=null
 let flash=0,powerAt=null,contacts=[],pops=[],chain=[],beams=[],kick=0
 const {min,max,sin,cos,exp,abs,PI,hypot}=Math,cl=x=>min(1,max(0,x)),ease=x=>cl(x)**2*(3-2*cl(x))
 const kinds={w:'wasp',m:'mine',p:'pod',v:'wing',d:'dart',g:'guard',n:'nest',j:'jammer',e:'eye',r:'mite',k:'king',s:'serpent'}
 const codes={
 // Each row is a location, each pair of cells surrounds one radio call.
 // Squadrons enter together. An intact carrier launches its own attack.
 0:'w ww pww / v wd / jw d wgw / pvv vg / d gm wpw / gv dd / jv wj / gw pwv / mm vdv wg / wm d nw',
 1:'m mw mm / vm pmm / dm wd mmm / mpv mn / md vdv d / mn wg / gmm pm d / nm vmd / vm mdm mj / dd pm s',
 2:'r rr / e re / er rr / rr re / rer e / re er / e rre / rr ee / e rr e / er rer',
 3:'v vw pvv / dd jv / wv g gv / dv vd / gv vj vv / pgd g / vnv dd / nv pjw / vw vv d / er rre',
 4:'j wj d / pjw jj / mj jv md / jm nd / jg wjw pv / dd mj / dj nm j / jnv dm / jg mj pjv / dw j k',
 5:'er er / rr e / ee r / re re / er e rr / rer ee / ree r / e er e / er er / ee ree',
 6:'d dv vd / pdd wd / mv dd g / nv vdm / dnd v dd / pgd v / vd dd dv / nv gdd / vg dv ng / vd d s',
 7:'w vv vw / vgw pj / ww jv wv / ng pwv / jv dgv w / vj jg / gv vv jp / pjw nw / jj pv vnv / vpj g k',
 8:'er r / rr rr / re e rr / er eer / rer r / ee rer / rr re e / ree rr / ere re / rre ere',
 9:'n w dm / nw png / vm nd g / pn dg / nn pww v / dw pgm / gd md nm / pv nd / nv n jg / wn pd s',
 10:'vv vdw d / gv wv / mvd gv d / dv nv / dvv mm jv / gg dvm / wgg pmw gv / dgd md / vnv pgd dm / vg pv k',
 11:'g gw vm / gg pv / gn gd v / mj dg / wgg v pgm / gg nd / gng m vj / pgg dv / gd gdd mn / gn pw s',
 12:'ee re / er ee / ere er / eer rr / re ee rr / rre ree / er re er / ree ee / ee rer er / ee ere',
 13:'md gdm v / dd mm / mdm gn vd / mpv ng / vv gdd m / mn mgm / ndm v ng / dd vmv / mn dmd pvn / mg vd s',
 14:'ng jdd m / jgm vv / nj n pmv / pdg gj / jnj gv nm / jj ngd / mgn jd nv / nmd gn / mdn gn pgd / jn dp k',
 15:'vgd wn md / dw pgv / njd vgv v / gv nmj / gvg dv pwg / gw ndd / jd vnv gp / mj dm s / vng pd dd / nd pg k'
 }
 const layouts=Object.values(codes).map(a=>a.split(' / ').map(b=>b.split(' ')))
 const solo=[
 'Tap a drone to fire • Cover the ambulance|点无人机开火 · 保护救护车|撳無人機開火 · 掩護救護車',
 'Destroy the mines before they reach the tow|水雷逼近拖船前击毁它们|趁啲水雷未到拖船就炸咗佢',
 'Tap the erasers • Save the headcount|点击清除机 · 保住人数记录|撳清除機 · 保住人數紀錄',
 'Drop the chase jets • Keep the van in sight|击落追击机 · 跟紧货车|擊落追擊機 · 跟實客貨車',
 'Kill the jammers to bring the lock back online|打掉干扰机 · 恢复水闸通信|打低干擾機 · 恢復水閘通訊',
 'Pulse their scanners • Protect the midnight log|脉冲击毁扫描机 · 保护夜间日志|用脈衝打低掃描機 · 保住夜更紀錄',
 'Shoot the missiles diving into the valley|击落俯冲山谷的导弹|射落飛入山谷嘅導彈',
 'Catch the pairs as they cross the mirrors|在镜阵上空拦截双机|喺鏡陣上面截住兩架機',
 'Burn out the erasers • Recover the missing page|烧毁清除机 · 找回缺页|燒毀清除機 · 搵返缺頁',
 'Strike the open missile bay|射击打开的弹舱|射打開咗嘅彈艙',
 'Break the blockade • Cover the witness|突破封锁 · 掩护证人|衝出封鎖 · 掩護證人',
 'Aim for the core to pierce armour|瞄准发光核心 · 击穿装甲|瞄準發光核心 · 打穿裝甲',
 'Stop their last wipe • Save the testimony|阻止最后一次清除 · 保护证词|截住最後一輪清除 · 保住證供',
 'Break the ice charges before they detonate|抢先击破冰爆弹|趁冰爆彈未爆就打碎佢',
 'Cut the swarm off at the spillway|在泄洪口拦截机群|喺排洪口截住機群',
 'Defend the market • Stop the command ship|保护市场 · 击毁指挥舰|保住街市 · 打沉指揮艦'
 ]
 const core='Core|核心|核心',arc='Chain|连爆|連爆',boost='Salvo|齐射|齊射'
 const engine='Fire on both engines|射击两侧引擎|射兩邊引擎',central='Reactor exposed|反应堆暴露|反應堆露咗出嚟'
 const tone=(k,x)=>radio.gun?.(k,cl(x/W)*2-1)
 function resize(){
  let a=innerWidth,b=innerHeight,r=min(devicePixelRatio||1,1.5,Math.sqrt(1490000/a/b))
  if(W===a&&H===b&&r===dpr)return
  W=a;H=b;M=min(W,H);dpr=r
  canvas.width=Math.round(W*r);canvas.height=Math.round(H*r);c.setTransform(r,0,0,r,0,0);py.resize(W,H,r)
 }
 function wreck(p){
  if(!shards||calm)return
  const amount=p.a.boss?16:low?4:7
  for(let j=0;j<amount;j++){
   const q=fragments.find(q=>!q.o.visible)||fragments[(state.serial+j)%fragments.length]
   q.o.visible=true;q.t=t;q.r=p.r;q.x=p.x;q.y=p.y
   const phase=j*2.4+state.seed
   q.dx=cos(phase)*(.8+1.1*abs(sin(phase*3)))+p.vx/(p.r*10)
   q.dy=-1.44+sin(phase)*1.63
   q.speed=.77+.21*sin(j*7)
   q.o.rotation.set(j*.2,j*3,j)
  }
 }
 function shrapnel(){
  for(let q of fragments){
   if(!q.o.visible)continue
   let age=(t-q.t)*q.speed
   if(age>1.5||age<0||calm){q.o.visible=false;continue}
   let x=q.x+q.r*q.dx*age*2.7,y=q.y+q.r*(q.dy*age*2.7+age*age*7.34),z=1.85-1.04*age
   const wu=2*z*Math.tan(cam.fov*Math.PI/360)/H
   q.o.position.set((x-W/2)*wu,(H/2-y)*wu,-z).applyQuaternion(cam.quaternion).add(cam.position)
   let size=wu*q.r*(.038+.026*age)
   q.o.scale.set(size*2.4,size*.82,size*.42)
   q.o.rotation.set(age*17,age*q.dx*18,age*q.dy*10)
   if(age<.75)path(x,y,x-q.r*q.dx*.15,y-q.r*(q.dy*.12+age*.63),'#ffc457a9',1.7)
  }
 }
 function detach(){
  fragments.forEach(q=>scene.remove(q.o));fragments=[]
  if(shards){shards.g.dispose();shards.m.dispose();shards=null}
  pool.forEach(u=>scene.remove(u.o));pool=[];fleet?.dispose();fleet=null;clear()
 }
 function clear(){
  feature=null
  for(let u of pool)u.o.visible=false
  contacts=[];chain=[];beams=[];pops=[];state=seg=null;guard=null;guide=null;flash=0;slow=kick=0;py.clear()
  c.clearRect(0,0,W||1,H||1);t=-1
 }
 function init(world,camera){scene=world;cam=camera;fleet=makeMachines(THREE);resize()
  const g=new THREE.BoxGeometry(1,1,1)
  const a=g.attributes.position
  const col=[];for(let j=0;j<a.count;j++)col.push(...(j<4||j>=12&&j<16?[1,.23,.037]:j>17?[.26,.17,.14]:[.031,.044,.063]))
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3))
  const m=new THREE.MeshBasicMaterial({vertexColors:true})
  shards={g,m}
  for(let n=0;n<22;n++){const o=new THREE.Mesh(g,m);scene.add(o);o.visible=false;fragments.push({o})}}
 function begin(i,o,a,job,time){
  seg=o;state=job;arcade=a;mission=i
  let index=o.b*2+o.part
  air=![2,5,8,12].includes(i)&&!(i===3&&index===9&&!a)
  feature=null
  if(o.scene!==undefined){
   air=![2,5,8,12].includes(i)
   feature=firstStrike({z:job,o,i,tr,paint,shot:py.shot,
    beam:(x,y,X,Y,color)=>beams.push({t,x,y,X,Y,color}),
    slow:s=>{if(!calm)slow=max(slow,s)},text:addText,tone,
    burst:(p,k)=>{burst(p,k);if(air&&['fire','boss','fuel'].includes(k))wreck(p)
     if(k==='boss')for(let j=1;j<=6;j++)chain.push({x:p.x+sin(j*4.7)*p.r*.62,y:p.y+cos(j*8)*p.r*.32,r:p.r*.48,t:t+j*.076,kind:j%2?'fire':'fuel'})
    },score:onFire})
   return
  }
  if(!state.list){
   const cells=layouts[i][index]
   const rally=['wg','mmd','er','vv','jv','re','dd','wv','rr','nv','vd','gv','ee','md','jn','gd']
   let attacks=a?[rally[i],i===3&&index===9?'gn':cells[cells.length-1]]:cells.slice()
   if(a&&/[ks]/.test(attacks[1]))attacks.shift()
   if(a&&i===0&&!index)attacks[0]='w'
   if(a&&i===0&&index===4)attacks[0]='jv'
   if(a&&i===0&&index===7)attacks[0]='jgd'
   // Staggered salvos fit each pass. Airspace and ammunition change at each site.
   Object.assign(state,{list:[],attacks,index:0,next:o.start,serial:0,points:0,miss:0,hits:0,kills:0,leaks:0,bonus:0,seed:Math.floor(Math.random()*24000),total:attacks.join('').length})
  }

 }
 function enter(k,slot,n,life,d=0,child=false){
  let boss=k==='k'||k==='s',hp=boss?3:k==='g'||k==='n'||k==='e'||k==='j'?2:1
  const a={id:++state.serial,k,hp,max:hp,birth:t+d,end:t+d+life,slot,n,boss,child}
  if(boss)a.engines=[1,1]
  state.list.push(a)
  return a
 }
 function indexFor(seg){return seg.b*2+seg.part}
 function spawn(){
  const z=state,q=z.index++,f=z.attacks[q],left=seg.end-t,remaining=z.attacks.length-q
  let duration=min(left-.25,left/remaining-(remaining>1?.78:.25))
  const hard=mission*.055
  if(/[ks]/.test(z.attacks.at(-1))&&remaining>1)duration=min(duration,(left-6)/(remaining-1)-.6)
  let flip=(q+z.seed)%2
  for(let j=0;j<f.length;j++){
   let k=f[j]
   if(k==='p'&&(mission!==0||indexFor(seg)>1))k=({1:'m',3:'v',4:'d',6:'w',7:'g',9:'v',10:'d',11:'g',13:'d',14:'m',15:'g'})[mission]||'w'
   let delay=!air||mission===7||mission===6||mission===11||f.includes('p')||f.includes('j')?0:j*(arcade?.093:.18)
   let life=min(duration-delay,k==='d'?3.15-hard:k==='v'?4.5-hard:k==='k'||k==='s'?9:air?5.94-hard:6.55-hard)
   const a=enter(k,flip?f.length-1-j:j,f.length,max(.86,life),delay)
   a.way=q
   if(k==='d')a.end=min(a.end,a.birth+(arcade?1.95:mission>=6?2.10:2.69))
   if(k==='m'&&mission===13&&seg.b===0)a.frozen=true
   if(k==='g'&&mission===11&&seg.b===0)a.plate=true
   if(k==='e'&&mission===12)a.surge=true
   if(k==='j'&&mission===4&&indexFor(seg)<2&&f.length>1)a.link=true
   if(k==='j'&&mission===14&&[0,2].includes(indexFor(seg)))a.arc=true
   if(k==='j'&&mission===15)a.cloak=true
   if(mission===5&&k==='r'&&indexFor(seg)<2)a.magnet=true
   if(mission===8&&k==='e'&&seg.b===0)a.shutter=true
   
   if(a.boss){
    a.crown=mission===15&&seg.b===4
    if(mission===14){
     a.engines=[0,0];a.hp=a.max=5;a.cannon=true
     for(let h=0;h<2;h++){let arc=enter('j',h,2,life,0,true);arc.tether=true}
    }
    if(mission===4){
     let jammer=enter('j',0,2,life,0,true)
     jammer.link=jammer.tether=true
    }
    if(mission===11){
     a.hp=a.max=3; a.turret=true
    }
    if(mission===9){
     a.engines=[0,0];a.hp=a.max=4
     for(let h=0;h<2;h++){
      let mine=enter(mission===9?'n':'g',h,2,max(2.7,life-.7),0,true)
      mine.tether=true
     }
    }
    if(mission===13){a.frozen=true;a.engines=[0,0];a.hp=a.max=4}
    if(mission===15&&seg.b!==4){
     a.engines=[0,0];a.covered=true
     for(let h=0;h<2;h++){
      const cell=enter('p',h,2,life,0,true);cell.tether=true
     }
    }
   }
   if(k==='v'&&[3,10].includes(mission))a.burn=true
   if(k==='m'&&mission===1)a.fuse=true
   if(k==='v'&&mission===7&&f.length>1&&indexFor(seg)<2)a.solar=true
   if(k==='g'&&mission===11&&seg.b===0)a.hard=true
   if(k==='v'&&mission===3&&f.length>1)a.rolling=true
   if(k==='n'&&mission===9&&indexFor(seg)<2)a.hatch=true
   if(mission===8&&k==='r')a.battery=true
   if(k==='n'&&mission===9)a.bay=true
   if(k==='e'&&mission===5&&seg.b===0)a.plate=true
   if(mission===12&&k==='r'&&seg.b===0)a.copier=true
   if(k==='g'&&[10,11].includes(mission))a.cannon=true
   if(k==='d'&&mission===6)a.dive=true
  }
 }
 // Clear very quickly and an ace tries to cash in on the empty sky.
 // Optional interceptions add to the tally. They cannot erase a rescue.
 function extra(z){
  const gap=seg.end-t
  if(!air||seg.b===4&&/[ks]/.test(z.attacks.at(-1))||gap<(arcade?2.34:4.1)||z.bonus>=(arcade?1:3)||!z.kills)return false
  // One featured shot per flight. Each of the six is offered twice over
  // the story. The intervening action belongs to the local patrol.
  const route=[3,4,0,2,6,0,4,2,0,5,1,3,0,5,6,1][mission]
  const featured=!z.bonus&&!seg.b&&!seg.part
  const form=featured?route:0
  const n=seg.b*2+seg.part
  const raids=[
   'wd v jw d gd jw pwv dw gv nv',
   'md mmm vm mmw mdm pm mv mm mvd pmm',
   '',
   'vv dv vvv gv vdv vpv vv dvv wv gv',
   'jv pj wj jj jm jn gj jdv mj pjw',
   '',
   'dd dv dgd vd dd dnd pdd vdd dd md',
   'vv vwv vvv gv vd vgv vv dvv vvp vv',
   '',
   'n nw nn nd ng pn nv nwn n ndn',
   'vv vvd gv vvv vmv vd vnv pv vv vdv',
   'g dd gd ng ggd gv gg dgd gd gg',
   '',
   'mm md vmm pm mm mmd gm mvm mm vm',
   'jd jwm gj jv jj jd jm jg jvd mj',
   'vgd ndd vg gn dnd pmv mdn vgd jj pdd'
  ]
  let pat=featured?['','w','vv','v','d',mission===13?'m':'n','g'][form]:raids[mission].split(' ')[n]
  // Leave time for the skyline after the second pass. The market departure
  // and rooftop lift have a third event to bridge those long camera moves.
  const long=!arcade&&(mission===0&&n===7||mission===15&&n===7)
  if(z.bonus>=2&&!long)return false
  let base=arcade?.52:min(3.48,max(1.08,gap*.22))
  if(z.bonus===2)base=min(gap-2.12,max(.98,(mission===0?164.3:166)-t))
  if(z.bonus&&mission===0&&n===7)pat=z.bonus===2?'pv':'d'
  if(z.bonus&&mission===15&&n===7)pat=z.bonus===2?'ddv':'g'
  const life=min(gap-base-.38,arcade?1.88:3.92)
  if(life<1.21)return false
  // The second response is a trailing missile, a flanking jet or a mine
  // released by the lead formation. A clean pre-emptive kill stops pursuit.
  if(z.bonus===1&&!long){
   const last=z.pursuit
   if(!last)return false
   pat=['d','m','','vv','j','','dd','vv','','n','vd','g','','m','jd','v'][mission]
  }
  pat=pat.replace(/p/g,mission===13?'m':mission===3?'v':'w')
  for(let j=0;j<pat.length;j++){
   const k=pat[j],a=enter(k,(z.seed+z.bonus)%2?pat.length-1-j:j,pat.length,life,base,true)
   a.ace=true;a.way=z.index+z.bonus;a.trick=form
   if(form){if(mission===13&&form===5)a.frozen=true;continue}
   a.raid=true
   if(k==='j'&&mission===4)a.cloak=true
   if(k==='m'&&mission===1)a.fuse=true
   if(k==='v'&&mission===3)a.rolling=true
   if(k==='d'&&mission===6)a.dive=true
   if(k==='v'&&mission===7)a.rolling=true
   if(k==='v'&&mission===10)a.burn=true
   if(k==='g'&&mission===11&&seg.b===0)a.hard=true
   if(k==='m'&&mission===13&&seg.b===0)a.frozen=true
   if(k==='j'&&mission===14)a.cloak=true
   if(k==='j'&&mission===15)a.cloak=true
   if(k==='n'&&mission===9){a.hatch=false;a.cannon=true}
   a.fired=false
  }
  z.bonus++;z.optional=true;return true
 }
 function pos(a,time){
  const u=cl((time-a.birth)/(a.end-a.birth)),k=a.k,f=a.id*2.39+state.seed,flip=(a.id+state.seed)%2?1:-1
  const n=a.n,lane=a.slot-(n-1)*.5,dir=lane?Math.sign(lane):flip
  let x=.5+lane*(n===3?.29:.42),y=.45+.136*sin(f*1.24+lane*2),size=.091,bank=0
  let wave=sin(f+u*4),wobble=cos(f+u*6),gain=.81+u*.46,drive=ease(u*4.6)
  if(k==='v'){
   
   x=.5+dir*(.30-.61*u);y=.44+dir*.12+.06*sin(u*6+f);size=.114;bank=dir*.64*cos(u*5)
  }else if(k==='d'){
   x+=dir*(.17-.31*u*u);y=.28+.38*u*u+(a.slot%2)*.09;size=.076;gain=.77+u*u*.79;bank=.65*wave
  }else if(k==='m'){
   x+=.07*wave;y=.56+.042*wobble+.088*(a.slot%2)-.15*drive*(1-u);size=.086;bank=.6*wave
  }else if(k==='j'){
   let v=ease((u-.34)*6);x+=dir*(.08-.2*v);y=.39+.12*cos(u*6+f);size=.101;bank=wave
  }else if(k==='p'){
   x+=.06*wave;y=.5+.08*wobble;size=.114
  }else if(k==='n'||k==='g'){
   x+=.087*wave;y=.4+.1*cos(f+u*4);size=k==='n'?.14:.123;bank=wave*.48
  }else if(a.boss){
   x=.5+.105*sin(f+u*7);y=.42+.065*cos(u*8);size=.283;gain=.96+u*.18;bank=.21*wave
  }else if(!air){
   x+=.085*wave;y=.445+.137*wobble;size=k==='r'?.084:.111;gain=.95+.1*wave;bank=.55*wobble
  }else{
   x+=.108*wave;y+=.109*wobble;bank=wave*.91
  }
  // On an ultra-wide display keep the fighting inside the two thumbs.
  const space=min(W,H*1.64),unit=max(M>520?39:29,min(136,M*size))
  let r=unit*gain*(.66+.34*drive)
  if(k==='v'&&a.burn){x+=.086*dir*cos(u*PI*1.5);y+=.087*sin(6*u+f)}
  if(!air){
   // Different types of eraser react to the evidence being copied.
   if(mission===2){x+=.08*sin(f+u*4);y+=(.505-y)*ease((u-.6)/.39)}
   if(mission===5){x=.5+lane*.27+.137*sin(f+u*6);y=.46+lane*.149+cos(u*9+f)*.08}
   if(mission===8){x=.5+(.28-.22*u)*cos(f+u*5);y=.45+.16*sin(f+u*5);bank=wave*.88}
   if(mission===12){x=.5+lane*.27+.079*cos(u*6+f);y=.28+.32*u+.068*sin(f)}
  }
  if(air&&!a.boss){
   x+=.06*wind+.043*sin(.78*time+f)
   y-=.033*cos(.96*time+f)
  }
  if(a.boss)r=min(.31*W,.273*H,M*.29)*gain*(.73+.27*drive)
  x=W/2+(x-.5)*space+dir*space*(1-drive)*(n>1?.104:.218)
  y=H*y-(1-drive)*.081*H
  const gutter=max(33,r*.98),ceiling=max(91,H*.19)+r*.49,floor=min(H-max(98,H*.31),air&&mission===0?H*.55:H*.69)
  x=max(gutter,min(W-gutter,x));y=min(floor,max(ceiling,y))
  // A safety cone follows the real road vehicle or vessel, including the
  // approach to the pier. Interceptors bank aside before a firing pass.
  if(guard||guide){
   const protectedPoint=guard||guide
   const px=protectedPoint.x*W,py=protectedPoint.y*H
   const safe=r*1.48+min(.148*M,(guard?2.45/max(5,guard.distance):.09)*H)
   const away=hypot(x-px,y-py)
   if(away<safe*1.47&&!a.tether){
    const l=cl((safe*1.47-away)/(.47*safe))
    const move=safe+safe*.09*l
    if(py-move>=ceiling||a.boss)y+=l*(min(y,max(ceiling,py-move))-y)
    else{
     const side=px-move<gutter?1:px+move>W-gutter?-1:dir
     const dest=max(gutter,min(W-gutter,px+side*move))
     x+=(dest-x)*l
    }
   }
  }
  if(a.origin){
   let phase=ease(u*2.9)
   x=x*phase+a.origin[0]*W*(1-phase)
   y=y*phase+a.origin[1]*H*(1-phase)
  }
  if(a.tether){
   x=W*.5+dir*min(W*.345,H*.52)
   y=H*(.45+.145*sin(time*1.55+f))
  }
  if(a.cannon){y+=M*.062*cos(u*8+f)}
  if(a.cloak){x=min(W-gutter,max(gutter,x+M*.118*sin(11*u+f)));y=min(floor,max(ceiling,y+M*.094*cos(11*u+f)))}
  if(!air&&mission===5&&y<H*.52)y+=(H*.52-y)*ease((.59-x/W)/.30)
  if(a.raid&&!a.trick){
   r*=.93+.1*sin(u*3)
   bank+=.15*cos(time*2+f)
  }
  if(a.ace&&a.trick){
   const b=a.trick,w=space*.31
   const bend=sin(PI*u),v=sin(2*PI*u),k=a.slot%2?1:-1
   if(b===1){x=W*.5+w*(.77*cos(PI*2*u)+.25*flip);y=H*(.45+.142*v);bank=-v}
   if(b===2){x=W*.5+w*(k*(1-.96*bend)+.15*flip);y=H*(.3+.24*u+.081*k*cos(PI*u));bank=k*bend}
   if(b===3){x=W*.5+w*(dir*(1.26-1.52*u));y=H*(.51-.10*bend+.085*v*dir);bank=dir*cos(u*PI)}
   if(b===4){x=W*.5+w*(.77*sin(PI*2*u+f));y=H*(.27+.33*u);bank=cos(u*8)}
   if(b===5){x=W*.5+w*(.82*cos(f+2*u));y=H*(.51-.198*sin(PI*u));bank=wave*.44}
   if(b===6){x=W*.5+w*(.67*sin(f+u*6));y=H*(.46+.18*sin(PI*u*2));bank=wave}
   x=min(W-gutter,max(gutter,x));y=min(floor,max(ceiling,y))
   if(guard&&hypot(x-guard.x*W,y-guard.y*H)<1.85*r+.09*M)y=max(ceiling,guard.y*H-r*1.5-.115*M)
  }
  return {x,y,r,bank,u,drive}
 }
 function addText(x,y,label,col='#fff2ab',time=t){
  for(let q of pops)if(time-q.t<.45&&abs(q.x-x)<85&&abs(q.y-y)<26){
   if(q.label===label){q.t=time;return}
   y+=26
  }
  pops.push({x,y,label,col,t:time});if(pops.length>7)pops.shift()
 }
 function burst(p,k,mul=1){
  let {x,y,r,vx,vy}=p
  if(guard&&hypot(x-guard.x*W,y-guard.y*H)<r*3.3){vx=(x-guard.x*W)*2;vy=min(-r*2.9,vy||0)}
  py.burst(x,y,r*mul,k,vx||0,vy||0);tone(k,x)
  if(k!=='hit'&&k!=='miss'){
   if(air){
    powerAt={x,y,r};flash=k==='boss'?1:k==='fuel'?.8:.52
   }
   kick=max(kick,k==='boss'?1.8:k==='fuel'?1.16:air?.68:.28)
   if(k==='boss'||k==='fuel'){slow=k==='boss'?.53:.24}
  }
 }
 function grade(){
  if(feature)return feature.grade()
  if(!state)return 0
  let z=state
  if(z.bossLost||z.attacks.some(q=>/[ks]/.test(q))&&!z.bossKill||!z.kills||z.kills*2<z.total)return 0
  if(z.kills>=z.total&&!z.leaks&&!z.miss&&!z.shields&&!z.waste)return 2
  return 1
 }
 function finish(){
  let g=grade();feature=null
  state=seg=null;contacts=[]
  for(let v of pool)v.o.visible=false
  return g
 }
 function impact(p,power,precision=false,combo=false){
  const a=p.a,z=state
  if(a.dead)return
  a.hurt=t;a.hp=max(0,a.hp-power)
  if(a.hp){
   burst(p,'hit',.7)
   if(a.boss)kick=.58
   return
  }
  z.kills+=+!a.child;a.dead=true
  const k=a.k,fx=!air?'data':a.boss?'boss':k==='p'?'fuel':k==='m'&&mission===13?'ice':k==='j'?'electric':k==='m'?'water':k==='n'?'fuel':'fire'
  burst(p,fx,a.boss?1.34:1.09)
  if(air&&k!=='m'&&k!=='j')wreck(p)
  if(k==='m')py.burst(p.x,p.y,p.r*.86,'fire')
  if(a.returning){
   const hull=contacts.find(q=>q.a.crown&&!q.a.dead)
   if(hull){
    beams.push({x:p.x,y:p.y,X:hull.x,Y:hull.y,t,color:'#b3faff'})
    impact(hull,2,true,true)
   }
  }
  if(a.boss){
   z.bossKill=true
   if(!arcade&&!calm)slow=1.06
  }
  if(a.boss)for(let l=0;l<5;l++)chain.push({t:t+.072*(l+1),x:p.x+p.r*.54*Math.sin(l*4),y:p.y+p.r*.29*cos(l*5),r:p.r*.46,kind:l===4?'fuel':'fire'})
  if(!combo&&!a.ace&&!a.link&&!a.tether&&k!=='p'&&contacts.some(q=>q.a.k==='p'&&!q.a.dead&&!q.a.pending&&!q.a.tether)){
   if(!z.waste)addText(p.x,p.y+p.r,tr('Chain lost|连爆中断|斷咗連爆'),'#ffad7e')
   z.waste=true
  }
  let stunt=a.outplay&&combo?500:0
  if(a.trick){
    if(a.trick===1&&precision&&p.u>.2)stunt=500
    if(a.trick===2&&(a.crossfire||abs(p.u-.5)<.19&&contacts.some(q=>q!==p&&!q.a.dead)))stunt=400
    if(a.trick===3&&p.u<.38)stunt=450
    if(a.trick===4&&p.u>.58)stunt=700
    if(a.trick===5&&p.u>.42)stunt=550
    if(a.trick===6&&precision&&p.u>.25)stunt=600
    if(stunt){slow=.36;py.burst(p.x,p.y,p.r,'shock');z.stunts=(z.stunts||0)+1}
  }
  if(a.raid){
   const late=p.u>.57,early=p.u<.39
   // Reward the actual weapon advantage of each route.
   if((a.fuse||a.dive)&&late)stunt+=360
   if((a.solar&&p.u>=.28&&p.u<.82||a.rolling&&p.u>=.163||a.hard)&&precision)stunt+=280
   if((a.burn||a.cloak)&&early)stunt+=310
   if(a.arc&&a.relayed&&combo)stunt+=440
   if(a.link&&precision)stunt+=310
  }
  if(a.hatch&&!a.launched&&p.u>=.13&&p.u<=.54){
   stunt+=600;slow=.33;py.burst(p.x,p.y,p.r,'shock')
  }
  const pts=(a.boss?1000:a.ace?350:a.max*100)+(precision?50:0)+(combo?150:0)+stunt
  z.points+=pts
  const count=onFire(true,pts,combo,a.boss)
  // Different weapons take over where the rescue wing changes roles.
  if(mission===3&&seg.b===0&&k==='v'&&precision&&!a.trick){
   beams.push({t,x:0,y:p.y,X:W,Y:p.y,color:'#9cfff5'})
   for(let q of contacts)if(q!==p&&!q.a.boss&&abs(q.y-p.y)<max(q.r,p.r)*1.4)q.a.pending=t+.13
  }
  if(a.trick===2&&stunt)for(const q of contacts)if(q!==p&&!q.a.dead){q.a.crossfire=true;q.a.pending=min(q.a.pending||Infinity,t+.135);beams.push({t,x:p.x,y:p.y,X:q.x,Y:q.y,color:'#f6cf61'})}
  addText(p.x,p.y-p.r*.46,stunt?'+'+(pts-stunt)+'  ★ +'+stunt:(combo?tr(arc)+' ':precision?tr(core)+' ':'')+'+'+pts,combo?'#bffff9':'#ffdc89')
  const pulse=!air&&((mission===2&&k==='e'&&seg.b===0)||(mission===5&&k==='r'&&seg.b===0)||(mission===8&&precision&&seg.b===0)||(mission===12&&a.surge&&seg.b===0))
  const splash=mission===1&&k==='m'&&seg.b===0,sun=mission===7&&precision&&a.solar&&p.u>=.28&&p.u<.82
  if(sun){beams.push({t,x:W*.21,y:H*.98,X:p.x,Y:p.y,color:'#fff798'});slow=.3}
  const ripple=k==='p'||k==='j'&&a.link||k==='n'&&a.hatch||pulse||splash||sun
  const ammo=bank()
  if(count%5===0&&air)ammo.ready=true
  // Retain a salvo across empty sky and mission dialogue. A solitary kill
  // never consumes the charge. A natural chain needs no extra ammunition.
  const salvo=air&&ammo.ready&&!combo&&!ripple&&!a.trick&&
    contacts.some(q=>q!==p&&!q.a.dead&&!q.a.pending&&!q.a.boss&&!q.a.tether&&!q.a.trick)
  if(salvo)ammo.ready=false
  if(sun||pulse||splash)py.burst(p.x,p.y,p.r*1.17,sun?'fuel':splash?'water':'shock')
  if(salvo||ripple){
   if(salvo)addText(W*.5,H*.35,tr(boost),'#abfff5')
   for(let q of contacts){
    if(q.a.dead||q.a===a||q.a.boss||q.a.pending||q.a.tether)continue
    if(mission===8&&pulse&&hypot(p.x-q.x,p.y-q.y)>min(.44*W,.44*H)&&!salvo)continue
    if(!salvo&&!['p','j'].includes(k)&&!pulse&&!sun&&hypot(p.x-q.x,p.y-q.y)>M*(splash?.475:.59))continue
    q.a.pending=t+.135+(q.a.id%3)*.068
    if(salvo)py.shot(q.x,q.y,'fire')
    beams.push({t,x:p.x,y:p.y,X:q.x,Y:q.y,color:k==='p'?'#ffbe63':'#67efff'})
   }
  }
 }
 // Loadouts unlock after the first two waves. These are alternate
 // shooting angles, never mandatory gates. Direct hits remain valid.
 const loads=[
  ['','strip','split','pursuit','fan'],
  ['','depth','fan','sweep','wake'],
  ['','trap','surge','sweep','cross'],
  ['','cross','pursuit','bank',''],
  ['','surge','vertical','return','split'],
  ['','sweep','trap','vertical','surge'],
  ['','return','fan','pursuit','bank'],
  ['','bank','strip','split','cross'],
  ['','trap','cross','sweep','vertical'],
  ['','return','depth','pursuit','fan'],
  ['','vertical','bank','wake','split'],
  ['','pursuit','wake','strip','return'],
  ['','trap','sweep','surge','vertical'],
  ['','fan','depth','bank','strip'],
  ['','split','return','wake','fan'],
  ['','wake','pursuit','vertical','return']
 ]
 function load(){
  if(!seg||!air&&mission===3)return ''
  const k=loads[mission][seg.b]
  if(k==='pursuit'&&seg.part)return state?.optional?'wake':'return'
  return k
 }
 function gun(){
  if(!air)return 'data'
  if(mission===7)return 'sun'
  switch(load()){
   case 'return':case 'split':case 'pursuit':return 'swarm'
   case 'strip':case 'vertical':case 'cross':case 'sweep':case 'bank':return 'rail'
   case 'fan':case 'wake':case 'depth':return 'flak'
  }
  return 'fire'
 }
 const cues={
  strip:'Fire through the horizontal line|横向贯穿同一排敌机|橫掃同一排敵機',
  vertical:'Fire down a column|纵向贯穿一列目标|打穿同一列目標',
  cross:'Cross shot • Catch two on either axis|十字射击 · 一次打中横排或竖列|十字射擊 · 打穿橫排或直行',
  fan:'Flak • Fire between close targets|散射 · 瞄准两机之间|散射 · 射兩架機中間',
  depth:'Shoot between targets to set off the mine|射击目标之间，引爆炸雷|射目標中間，引爆炸彈',
  trap:'Fire ahead • Leave a pulse in their path|提前射击，让敌机撞入脉冲圈|射前少少，等佢哋撞入脈衝圈',
  bank:'Fire into the mirror image across the centre|击中镜像位置，左右同时开火|瞄準鏡像位，左右一齊開火',
  pursuit:'Hit a fast mover • Rockets chase its wingman|击中高速目标，火箭追击僚机|射中高速目標，火箭追埋僚機',
  surge:'Delay for a wider pulse|等脉冲扩散再开火|等脈衝圈擴大先開火',
  wake:'Hit the lowest target • Blast travels up|打最下方目标，让冲击波向上传|射最低嗰個，衝擊波向上掃',
  split:'Hit the middle to split the salvo|打中间目标，向两侧齐射|射中間，兩邊一齊開火',
  return:'Hit the missile to return fire|击中导弹反击|打中導彈反擊',
  sweep:'Fire above them • Sweep down|射向上方，向下扫射|射上面，向下掃'
 }
 function viable(q){return !q.a.dead&&!q.a.pending&&!q.a.boss&&!q.a.tether&&!q.a.trick}
 function blastRadius(k){return M*(k==='depth'?.38:.316)}
 function blastPair(k){
  const reach=blastRadius(k)
  for(let i=0;i<contacts.length;i++){
   const a=contacts[i]
   if(!viable(a))continue
   for(let j=i+1;j<contacts.length;j++){
    const b=contacts[j]
    if(!viable(b)||k==='depth'&&a.a.k!=='m'&&b.a.k!=='m')continue
    if(hypot(a.x-b.x,a.y-b.y)>reach*2-4)continue
    const x=(a.x+b.x)*.5,y=(a.y+b.y)*.5
    if(!guard||hypot(x-guard.x*W,y-guard.y*H)>M*.185)return {x,y}
   }
  }
 }
 function cue(){
  const k=load()
  if(contacts.some(q=>q.a.arc&&!q.a.dead&&!q.a.pending))return 'Charge the purple drone|击中紫色机蓄电|射紫色機儲電'
  if(state.optional&&contacts.some(q=>q.a.dive||q.a.fuse))return 'Intercept late • +360 in gold|等到金色再拦截 · +360|轉金色先截擊 · +360'
  if(!k||contacts.some(q=>q.a.boss||q.a.trick)||state.field||!contacts.some(viable))return
  if((k==='trap'||k==='sweep')&&state.deployed)return
  if(k==='return'&&(!contacts.some(q=>q.a.k==='d')||!contacts.some(q=>viable(q)&&q.a.k!=='d')))return
  if((k==='depth'||k==='fan')&&!blastPair(k))return
  if(k==='pursuit'&&!contacts.some(q=>'vd'.includes(q.a.k)))return
  if(k==='split'&&contacts.filter(viable).length<3)return
  if(k!=='trap'&&k!=='sweep'&&contacts.filter(viable).length<2)return
  return cues[k]
 }
 function special(x,y,p){
  let k=load(),z=state
  if(!k||!z||contacts.some(q=>q.a.boss||q.a.trick||q.a.link||q.a.arc)||!contacts.some(viable))return false
  const all=contacts.filter(viable),others=all.filter(q=>q!==p)
  let hits=[],radius=0
  // The trap has one live charge. The sweeper crosses the screen once.
  if((k==='trap'||k==='sweep')&&!p&&!z.field&&!z.deployed){
   z.field={x:x/W,y:y/H,t,kind:k};z.deployed=true
   py.burst(x,y,M*.064,air?'electric':'data');tone('electric',x)
   return true
  }
  if(k==='fan'||k==='depth'||k==='surge'){
   if(k==='depth'&&!all.some(q=>q.a.k==='m')||k==='surge'&&!p)return false
   radius=k==='surge'?M*(.11+.61*p.u):blastRadius(k)
   hits=others.filter(q=>hypot(x-q.x,y-q.y)<radius+q.r*.38)
   if(hits.length)py.burst(x,y,M*.093,k==='depth'?mission===13?'ice':'water':air?'fire':'shock')
  }else if(k==='strip'||k==='vertical'||k==='cross'){
   let horizontal=k!=='vertical',vertical=k!=='strip'
   hits=others.filter(q=>(horizontal&&abs(q.y-y)<max(28,q.r))||(vertical&&abs(q.x-x)<max(28,q.r)))
   if(p||hits.length){
    if(horizontal)beams.push({x:0,y,X:W,Y:y,t,color:'#b0ffff'})
    if(vertical)beams.push({x,y:0,X:x,Y:H,t,color:'#b0ffff'})
   }
  }else if(k==='bank'){
   hits=others.filter(q=>hypot((W-x)-q.x,y-q.y)<max(32,M*.18))
   if(p||hits.length)py.shot(W-x,y,mission===7?'sun':'rail')
  }else if(k==='pursuit'&&p&&'dv'.includes(p.a.k)){
   hits=others.sort((a,b)=>a.a.end-b.a.end).slice(0,1)
  }else if(k==='wake'&&p){
   hits=others.filter(q=>q.y<y-8&&abs(q.x-x)<M*.53)
  }else if(k==='split'&&p&&others.some(q=>q.x<x)&&others.some(q=>q.x>x))hits=others
  else if(k==='return'&&p&&p.a.k==='d')hits=others.filter(q=>q.a.k!=='d')
  if(!hits.length)return false
  for(const q of hits){
   q.a.outplay=true;q.a.pending=t+.13+min(.29,hypot(x-q.x,y-q.y)/M*.27)
   if(k==='pursuit'||k==='split'||k==='return')py.shot(q.x,q.y,'swarm')
   else beams.push({t,x,y,X:q.x,Y:q.y,color:air?'#fffbb4':'#6dfff6'})
  }
  if(!p){z.lastHit=t;z.hits++}
  return true
 }
 function activeField(){
  const z=state,field=z.field
  if(!field){
   const k=load()
   if(!k||contacts.length<2||contacts.some(q=>q.a.boss||q.a.trick))return
   if(k==='depth'||k==='fan'){
    const pair=blastPair(k)
    if(pair){
     const {x,y}=pair
     c.beginPath();c.arc(x,y,13,0,PI*2)
     c.strokeStyle='#fae094';c.lineWidth=2;c.stroke()
     path(x-6,y,x+6,y,'#fff3c1',2);path(x,y-6,x,y+6,'#fff3c1',2)
    }
   }
   if(k==='surge'||k==='bank'){
    for(const p of contacts)if(viable(p)){
     c.beginPath()
     c.arc(k==='bank'?W-p.x:p.x,p.y,k==='bank'?max(p.r,21):M*(.11+.61*p.u),0,PI*2)
     c.strokeStyle=k==='bank'?'#ffe596a9':'#9cfff489';c.lineWidth=1.85;c.stroke()
    }
   }
   return
  }
  const u=t-field.t,x=field.x*W,y=field.y*H
  const sweep=field.kind==='sweep',r=sweep?M*.21:M*.29
  const Y=sweep?y+M*.83*u:y
  if(u>(sweep?1.1:2.1)||Y>H){delete z.field;return}
  c.beginPath()
  if(sweep){c.moveTo(x-r,Y);c.lineTo(x+r,Y)}else c.arc(x,y,r,0,PI*2)
  c.strokeStyle='#82ffe0cc';c.lineWidth=2.4;c.stroke()
  lamp(x,Y,6,'#64ffd2')
  for(const q of contacts){
   if(!viable(q)||q.a.link||q.a.arc)continue
   if(sweep?abs(q.x-x)<r+q.r&&abs(q.y-Y)<max(q.r,36):hypot(q.x-x,q.y-y)<=r){
    q.a.outplay=true;q.a.pending=t+.14
    beams.push({t,x,y:Y,X:q.x,Y:q.y,color:'#66ffff'})
   }
  }
 }

 function zReject(){if(!state.optional)state.miss++;onFire(false,0)}
 function fire(x,y){
  if(feature){kick=max(kick,.25);feature.fire(x,y);return}
  if(!state||!seg)return
  let best=null,d=Infinity,engine=-1
  for(let p of contacts){
   const a=p.a
   if(a.dead||a.birth>t)continue
   let dx=x-p.x,dy=y-p.y
   const r=max(34,p.r*1.21),h=max(33,p.r*(a.boss?.77:.97))
   let dist=hypot(dx/r,dy/h)
   if(dist>1&&!a.boss&&p.prev&&p.prev.time>=t-.125)dist=min(dist,hypot((x-p.prev.x)/r,(y-p.prev.y)/h)+.08)
   if(a.boss&&a.engines.some(Boolean))dist=min(dist,hypot((abs(dx)-.61*p.r)/max(31,.43*p.r),dy/max(32,p.r*.4)))
   if(dist<=1.06&&dist<d){
    best=p;d=dist
    if(a.boss&&a.engines.some(Boolean))engine=dx<0?0:1
    else engine=-1
   }
  }
  let p=best
  if(p||!guard||hypot(x-guard.x*W,y-guard.y*H)>=M*.165){tone('shot',x);py.shot(x,y,gun())}
  kick=max(kick,.21)
  if(!p){
   if((!guard||hypot(x-guard.x*W,y-guard.y*H)>=M*.165)&&special(x,y,null))return
   if(guard&&hypot(x-guard.x*W,y-guard.y*H)<M*.165){
    addText(x,y,tr('Friendly • Safe|友方 · 保险锁定|自己人 · 鎖咗保險'),'#94fce2')
    return
   }
   py.burst(x,y,12,'miss');tone('miss',x)
   if(contacts.some(q=>!q.a.dead)&&t-(state.lastHit??-2)>.19){zReject();addText(x,y,tr('Miss|未中|射失'),'#ffa97e')}
   return
  }
  state.lastHit=t;state.hits++
  const a=p.a,k=a.k
  if(a.boss&&contacts.some(q=>q.a.tether&&!q.a.dead)){
   py.burst(x,y,17,'shock');tone('hit',x);addText(x,y,tr('Shield|护盾|護盾'));zReject();return
  }
  if(a.boss){
   const offset=k==='k'?.67:.58,dx=x-p.x,dy=y-p.y
   const sideAlive=engine>=0&&a.engines[engine]
   const correct=engine>=0?sideAlive&&abs(dx)>.21*p.r&&hypot(abs(dx)-p.r*offset,dy)<max(26,.41*p.r):hypot(dx,dy)<max(27,p.r*.42)
   if(!correct){
    py.burst(x,y,16,'hit');tone('hit',x)
    const side=engine<0?0:a.engines[0]?-1:1
    addText(p.x+side*offset*p.r,p.y-p.r*.34,tr(side?'Engine|引擎|引擎':'Core|核心|核心'))
    zReject();return
   }
  }
  if(engine>=0){
   a.engines[engine]=0
   let sx=p.x+(engine?1:-1)*p.r*(k==='k'?.67:.58)
   burst({...p,x:sx},'fuel',.44);a.hurt=t
   addText(sx,p.y-p.r*.23,'−1','#ffce92')
   if(!a.engines.some(Boolean)){
    slow=.31
    if(a.crown&&a.end-t>2.42){
     for(let j=0;j<2;j++)enter('d',j,2,2.17,.08,true).returning=true
    }
   }
   return
  }
  const precise=hypot(x-p.x,y-p.y)<max(11,p.r*.32)
  for(let q of contacts)if(q!==p&&q.a.relayed&&!q.a.dead){
   q.a.pending=t+.106;beams.push({t,x:p.x,y:p.y,X:q.x,Y:q.y,color:'#cb94ff'})
  }
  const lock=contacts.find(q=>q.a.link&&!q.a.dead&&q!==p)
  if(lock&&k!=='j'&&!a.pending){
   py.burst(p.x,p.y,p.r,'shock');tone('electric',p.x)
   beams.push({t,x:p.x,y:p.y,X:lock.x,Y:lock.y,color:'#c489ff'})
   addText(lock.x,lock.y-lock.r,tr('Jammer|干扰机|干擾機'),'#f0a8ff');zReject();return
  }
  if(a.solar&&p.u<.28&&!a.exposed||a.rolling&&p.u<.163&&!a.exposed||a.hatch&&p.u<.13&&!a.exposed){
   a.exposed=true
   burst(p,'hit',.84);tone('hit',x);a.hurt=t
   addText(p.x,p.y-p.r,tr('Armour shed|装甲脱落|甩咗裝甲'),'#ffcf89')
   if(a.solar&&!a.ace)state.waste=true
   if(a.hatch){a.launched=true;if(!a.ace)state.waste=true;const launch=enter('d',1-a.slot%2,2,min(2.4,a.end-t),.16,true);launch.ace=a.ace}
   return
  }
  if(a.hard&&!precise&&!a.stun){
   a.stun=true;burst(p,'shock',.72);tone('hit',x);a.hurt=t;return
  }
  if(a.frozen){
   a.frozen=false;py.burst(x,y,p.r,'ice');tone('ice',x);kick=.39
   if(a.boss){a.engines=[1,1];slow=.47}
   for(const q of contacts)if(q!==p&&q.a.frozen&&hypot(x-q.x,y-q.y)<M*.46)q.a.frozen=false
   return
  }
  if(a.relayed&&contacts.some(q=>q!==p&&!q.a.boss&&!q.a.dead)){
   tone('hit',x);py.burst(x,y,p.r,'shock');zReject();return
  }
  if(a.arc&&!a.overloaded){
   a.overloaded=true
   py.burst(p.x,p.y,p.r,'shock');tone('electric',p.x)
   // The first hit overcharges the gate line. Detonate it via the next shot.
   if(contacts.some(q=>q!==p&&!q.a.dead&&!q.a.boss)){a.relayed=true;return}
  }
  if(a.shutter&&!precise&&!a.shattered){
   a.shattered=true;burst(p,'electric',.62);addText(x,y,tr('Lens cracked|镜头破裂|鏡頭裂開'));return
  }
  if(a.plate&&contacts.some(q=>q.a.magnet&&!q.a.dead)){
   py.burst(x,y,16,'shock');tone('hit',x);addText(x,y,tr('Deflected|弹开|彈開'));zReject();return
  }
  if(a.copier&&!a.split&&!a.child){
   a.split=true
   // The hearing room copiers split when fired on. A scanner pulse wipes
   // the duplicates. Kill the incoming original while it is still far out.
   if(p.u>.36){
    enter('r',a.slot?0:1,2,min(2.64,a.end-t),0,true)
    addText(x,y,tr('Duplicate|副本|副本'),'#aaeaff')
   }
  }
  if(a.plate&&!precise){
   a.plate=false;py.burst(x,y,p.r,'hit');tone('hit',x);return
  }
  if(a.fuse&&p.u>.66){slow=.39;py.burst(x,y,p.r,'water')}
  if(a.surge||a.k==='d'&&mission===6||a.burn&&p.u>.45){
    slow=.29
    if(a.k==='d'){
     py.burst(x,y,p.r,'shock')
     if(mission===6&&!arcade){slow=.64;for(let q of contacts)if(q!==p&&!q.a.boss)q.a.end=min(seg.end-.25,q.a.end+.61)}
    }
  }
  if(air&&mission===10&&seg.b===0&&k==='v'&&precise)for(const q of contacts)if(q.a.k==='v'&&q!==p&&!q.a.dead)q.a.pending=t+.195
  if(!a.boss&&!a.tether&&!a.trick&&!a.pending)special(x,y,p)
  impact(p,precise?2:1,precise,false)
 }
 function spill(dt){
  if(!powerAt||calm||flash<.02)return
  let {x,y,r}=powerAt
  c.save();c.globalCompositeOperation='lighter'
  const len=max(r*5,M*.58)
  let hot=c.createRadialGradient(x,y,r*.5,x,y,len)
  hot.addColorStop(0,'#ff662970');hot.addColorStop(.56,'#e43b1025');hot.addColorStop(1,'#f1330a00')
  c.globalAlpha=flash;c.fillStyle=hot;c.fillRect(x-len,y-len,len*2,len*2)
  // The lens catches the explosion on the opposite side of the optic axis.
  for(let h of [.16,.59,1.37,1.56,1.92]){
   const ax=x+(W*.5-x)*h,ay=y+(H*.5-y)*h
   c.globalAlpha=flash*.39
   dot(ax,ay,M*(.022+.03*abs(sin(h*8))),h<1?'#eb874f60':'#8ecaf553')
  }
  c.restore();flash*=exp(-6*dt)
 }
 function path(a,b,d,e,color,w=2){
  c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.strokeStyle=color;c.lineWidth=w;c.stroke()
 }
 function dot(x,y,r,color){
  c.beginPath();c.arc(x,y,max(.1,r),0,PI*2);c.fillStyle=color;c.fill()
 }
 function lamp(x,y,r,col){
  const g=c.createRadialGradient(x,y,0,x,y,r*2.8)
  g.addColorStop(0,col);g.addColorStop(.29,col+'9c');g.addColorStop(1,col+'00')
  dot(x,y,r*2.8,g);dot(x,y,r*.68,'#fffcde')
  path(x-r*2.25,y,x+r*2.25,y,'#fff5b699',1.16)
 }
 function paint(p,idx){
  let {x,y,r,a,u,bank,drive}=p,k=a.k
  let unit=pool.find(j=>j.kind===k&&!j.used)
  if(!unit){
   unit={kind:k,o:fleet.create(kinds[k])};scene.add(unit.o);pool.push(unit)
  }
  unit.used=true
  const obj=unit.o, hurt=cl(1-(t-(a.hurt??-4))*4),z=(air?(a.boss?2.15:1.44):.203)*(1.4-.53*u-.11*drive),wu=2*z*Math.tan(cam.fov*Math.PI/360)/H
  obj.visible=true;obj.scale.setScalar(wu*r)
  obj.position.set((x-W/2)*wu,(H/2-y)*wu,-z).applyQuaternion(cam.quaternion).add(cam.position)
  obj.quaternion.copy(cam.quaternion)
  obj.rotateY((x/W-.5)*-.77+bank*.19)
  obj.rotateX(.105+.078*sin(t*2+a.id))
  fleet.pose(obj,t,bank,hurt,a.hp/a.max,a.engines)
  if(a.special){
   if(k==='d'||k==='v'){
    for(let sign of [-1,1]){
     const dx=sign*r*.33
     path(x+dx,y,x+dx+r*bank,y-r*1.58,'#ff702c62',4)
     path(x+dx,y,x+dx+r*bank*.6,y-r*.92,'#fff5aedd',1.4)
    }
   }
   return
  }
  if(k==='d'&&!calm){
   let px=x,py=y
   for(let l=1;l<6;l++){
    const q=pos(a,max(a.birth,t-.13*l))
    path(px,py,q.x,q.y,'#dce7ef44',r*(.082+.06*l));px=q.x;py=q.y
   }
  }
  if(k==='v'||k==='d'||u>.74){
   const q=pos(a,t-.33)
   for(let l of k==='v'?[-1,1]:[0]){
    let off=l*r*.41
    path(q.x+off,q.y-3,x+off,y,'#ffecc03a',max(2,r*.13))
    path(q.x+off,q.y-3,x+off,y,'#ffb14c99',1.4)
   }
  }
  const col=k==='p'?'#ffb443':!air?'#10e9fc':k==='j'?'#bd76ff':'#ff4033'
  let available=false
  if(a.trick){
   const v=a.trick
   let active=v===1&&u>.2||v===2&&abs(u-.5)<.19||v===3&&u<.38||v===4&&u>.58||v===5&&u>.42||v===6&&u>.25
   if(v===2&&!contacts.some(q=>q.a!==a&&!q.a.dead)&&!a.crossfire)active=false
   available=active
   if(active){
    c.beginPath();c.arc(x,y,max(11,r*.32),0,2*PI)
    c.strokeStyle='#fff4ae';c.lineWidth=2.5;c.stroke()
    if(!low)lamp(x,y,r*.19,'#ffb827')
   }
  }
  if(a.raid&&(a.fuse||a.dive)&&u>.57){
   c.strokeStyle='#ffdf71';c.lineWidth=2.5;c.beginPath();c.arc(x,y,r*1.04,0,PI*2);c.stroke()
  }
  if(a.relayed){lamp(x,y,r*.34,'#8b80ff');for(let q of contacts)if(q!==p)path(x,y,q.x,q.y,'#ddb4ff',1.8)}
  if(a.frozen||a.plate||a.trick){
   c.beginPath()
   for(let j=0;j<=6;j++)c.lineTo(x+r*1.12*cos(j*PI/3),y+r*1.12*sin(j*PI/3))
   c.strokeStyle=a.ace?available?'#ffd546':'#bbc8d9bd':a.plate?'#d9c0a2':'#c7ffff'
   c.lineWidth=2.3;c.stroke()
   if(a.frozen){c.fillStyle='#8adfff81';c.fill()}
  }
  if(a.solar||a.hatch||a.rolling){
   const arm=a.solar?.28:a.hatch?.13:.163
   if(u<arm&&!a.exposed){
    c.beginPath();c.arc(x,y,r*.88,0,PI*2)
    c.fillStyle='#828a998f';c.fill()
    c.beginPath();c.arc(x,y,r*.88,0,2*PI*cl(u/arm));c.lineWidth=2.7;c.strokeStyle='#ffdc88';c.stroke()
   }else if(a.hatch&&!a.launched){
    c.strokeStyle='#8cffe2';c.lineWidth=2.4;c.strokeRect(x-r*.39,y-r*.32,r*.78,r*.64)
    lamp(x,y,r*.15,'#43f5ce')
   }else if(a.solar&&u<.82){
    let ax=W*.21,ay=H*.98
    path(ax,ay,x,y,'#ffe18d3f',6);path(ax,ay,x,y,'#fff8aa',1)
    lamp(x,y,r*.2,'#ffb33d')
   }
  }
  if(a.magnet||a.shutter){
   if(a.magnet)for(let q of contacts)if(q.a.plate){
    c.beginPath();c.arc(q.x,q.y,q.r,0,PI*2);c.strokeStyle='#43ede9';c.lineWidth=2.1;c.stroke()
    path(x,y,q.x,q.y,'#26ffffbc',2)
   }
   if(a.shutter&&!a.shattered){
    for(let q of contacts)if(q!==p&&hypot(x-q.x,y-q.y)<M*.44)path(x,y,q.x,q.y,'#9fffbece',1.75)
    c.beginPath();c.arc(x,y,max(11,r*.32),0,PI*2);c.strokeStyle='#ffe66f';c.lineWidth=1.7;c.stroke()
   }
  }
  if(a.copier&&u>.22){
   const off=r*(.35+.36*sin(u*9))
   dot(x+off,y,r*.45,'#64dbff6b');dot(x-off,y,r*.45,'#64dbff6b')
  }
  if(a.tether){
   for(let q of contacts)if(q.a.boss){
    path(x,y,q.x,q.y,'#8275ffc0',4);path(x,y,q.x,q.y,'#e6eeff',1.5)
    dot(q.x,q.y,q.r*.98,'#948aff33')
   }
  }
  if(a.link&&!a.tether){
   c.beginPath()
   c.arc(x,y,r*1.16,-t*3,-t*3+PI*1.69)
   c.strokeStyle='#cf91ff';c.lineWidth=3;c.stroke()
   for(let q=0;q<3;q++)dot(x+(q-1)*8,y-r*.95,2.6,'#ebcaff')
   for(let v of contacts)if(v!==p&&!v.a.link){
    path(x,y,v.x,v.y,'#601b8f99',5);path(x,y,v.x,v.y,'#e6a5ff',1.9)
    dot(v.x,v.y,v.r*1.09,'#8547c537')
   }
  }
  if(a.boss&&a.engines.some(Boolean)){
   for(let d=0;d<2;d++){
    let nx=x+(d?1:-1)*r*(k==="k"?.67:.58)
    if(a.engines[d]){
     c.beginPath();c.arc(nx,y,r*(.23+.026*sin(10*t)),0,PI*2);c.strokeStyle='#ffde88';c.lineWidth=2;c.stroke()
     lamp(nx,y,r*.117,'#ff8024')
    }
    else for(let z=0;z<7;z++)dot(nx+6*sin(t*14+z),y-((z*.11+t)%1)*r*.48,r*.085,'#221e1e77')
   }
  }else{
   lamp(x,y,max(3.5,r*(.105+.018*sin(t*8))),col)
   if(a.boss){
    c.beginPath();c.arc(x,y,r*.31,0,2*PI);c.strokeStyle='#fff2b1';c.lineWidth=2.5;c.stroke()
   }
  }
  const b=max(23,r*(a.boss?1.02:1.04)),h=max(21,b*(a.boss?.59:.67)),warning=u>.71
  const hue=warning?'#ff5a35':air?'#ffe4ac':'#98fcfa'
  c.beginPath()
  for(let i of [-1,1])for(let j of [-1,1]){
   c.moveTo(x+i*(b-7),y+j*h);c.lineTo(x+i*b,y+j*h);c.lineTo(x+i*b,y+j*(h-7))
  }
  c.strokeStyle='#111723b0';c.lineWidth=3.6;c.stroke()
  c.strokeStyle=hue;c.lineWidth=1.8;c.stroke()
  const len=min(87,b*.72)
  path(x-len,y+h,x+len,y+h,'#0d1524c9',4)
  path(x-len,y+h,x+len*(1-2*u),y+h,hue,2.2)
  if(a.max>1){
   let n=a.hp+(a.boss?a.engines.reduce((l,r)=>l+r,0):0)
   for(let j=0;j<n;j++){let ax=x+(j-n*.5)*11;c.fillStyle='#150c0bcb';c.fillRect(ax,y-h-3,11,6);c.fillStyle=hue;c.fillRect(ax+1,y-h-2,9,4)}
  }
  if(warning&&!a.ace){
   if(!a.warn){a.warn=true;tone('danger',x)}
   const ax=W*.5,ay=H*.79
   path(x,y,ax,ay,'#ff53354c',1.4)
   let f=cl((u-.71)/.29)
   path(x+(ax-x)*max(0,f-.18),y+(ay-y)*max(0,f-.18),x+(ax-x)*f,y+(ay-y)*f,'#ff552c',2.8)
   lamp(x+(ax-x)*f,y+(ay-y)*f,3,'#ff492a')
  }
 }
 function frame(time,dt,budget,reduced,view){
  const ship=view?.convoy?.visible?view.convoy:view?.ferry?.visible?view.ferry:view?.launch?.visible?view.launch:null
  guard=air&&ship&&ship.y<.93&&ship.x>-.1&&ship.x<1.1?ship:null
  guide=!air&&view?.x>0&&view.x<1?view:null
  wind=cl(.5+(view?.bank||0))-.5
  t=time;low=budget;calm=reduced
  c.clearRect(0,0,W,H)
  for(let v of pool)v.o.visible=v.used=false
  const previous=contacts
  contacts=[]
  if(kick>.002&&!calm){
   cam.rotateZ(kick*.012*sin(89*t));cam.rotateX(kick*.015*cos(85*t));cam.rotateY(.008*kick*sin(55*t))
  }
  kick*=exp(-11*dt);slow=max(0,slow-dt)
  if(feature)contacts=feature.frame({W,H,M,c,t,view})
  else if(seg&&state){
   const z=state
   z.list=z.list.filter(a=>!a.dead)
   if(!z.list.length&&z.index<z.attacks.length&&t>=z.next)spawn()
   for(const a of z.list){
    if(t<a.birth)continue
    let p=pos(a,t),q=pos(a,t-.08)
    Object.assign(p,{a,vx:(p.x-q.x)*12.5,vy:(p.y-q.y)*12.5})
    if(a.pending&&a.pending<=t){impact(p,4,false,true);continue}
    if(t>=a.end&&!a.pending){
     if(a.ace){a.dead=true;continue}
     a.dead=true;z.leaks++;if(a.boss)z.bossLost=true
     onFire(false,-1)
     kick=1;tone('damage',p.x)
     py.burst(W*.5,H*.79,M*.11,air?'fire':'shock')
     beams.push({x:p.x,y:p.y,X:W*.5,Y:H*.79,t,color:'#ff4333'})
     addText(W*.5,H*.65,tr(air?'Hull hit|机身受损|機身中彈':'File damaged|文件受损|檔案受損'),'#ffac83')
     continue
    }
    if(a.raid&&a.hatch&&!a.launched&&p.u>.54){
     a.launched=true
     if(a.end>t+.77){const q=enter('d',a.slot===0?1:0,2,a.end-t,0,true);q.ace=true}
    }
    if(a.turret&&p.u>.13&&!a.volley){
     a.volley=true
     for(let j=0;j<2;j++)enter('d',j,2,2.28,0,true)
    }
    if(a.cannon&&!a.launched&&p.u>.24&&z.list.length<5){
     a.launched=true;z.pursuit=true;const q=enter('d',a.slot===1?0:1,2,min(a.end-t,1.97),0,true);q.ace=a.ace
     q.origin=[p.x/W,p.y/H]
    }
    if(!a.ace&&!a.launched&&p.u>(a.k==='n'&&mission===9?.54:.35)&&(a.k==='n'||a.boss||!air&&a.k==='e'&&mission>=5)&&a.end>t+1.6&&z.list.length<5){
     a.launched=true;z.pursuit=true
     if(a.hatch&&!a.ace)z.waste=true
     let wing=a.slot===0?1:0
     enter(air?'d':'r',wing,2,min(a.end-t,3),0,true)
    }
    let prev=previous.find(q=>q.a===a)
    if(prev)p.prev={x:prev.x,y:prev.y,time:prev.time}
    p.time=t;contacts.push(p)
   }
   let living=z.list.some(a=>!a.dead)
   if(!living&&z.index>=z.attacks.length&&extra(z))living=true
   if(living)z.next=t+(arcade?.33:!air?1.32:1.02)
   else z.next=min(z.next,seg.end-1.56*(z.attacks.length-z.index))
   // Keep a diving wingman from covering another core on a small screen.
   for(let a=0;a<contacts.length;a++)for(let b=a+1;b<contacts.length;b++){
    const p=contacts[a],q=contacts[b],dx=q.x-p.x,dy=q.y-p.y,d=hypot(dx,dy),s=(p.r+q.r)*.91+6
    if(d>=s)continue
    let factor=1-d/s
    if(p.a.boss||q.a.boss){
     const missile=p.a.boss?q:p;
     missile.y=min(H*.675,max(114,missile.y+factor*M*.19));continue
    }
    const sign=dx<0?-1:1
    p.x=max(p.r,min(W-p.r,p.x-sign*factor*s*.47));q.x=max(q.r,min(W-q.r,q.x+sign*factor*s*.47))
   }
   activeField()
   for(let j=0;j<contacts.length;j++)paint(contacts[j],j)
  }
  chain=chain.filter(q=>{if(q.t>t)return true;py.burst(q.x,q.y,q.r,q.kind);return false})
  beams=beams.filter(q=>{let u=(t-q.t)/.34;if(u<0||u>1)return false
   c.globalAlpha=1-u
   path(q.x,q.y,q.X,q.Y,q.color,2.2)
   path(q.x,q.y+4,q.X,q.Y-3,'#fff5b8',1)
   c.globalAlpha=1;return true})
  shrapnel();spill(dt);py.frame(dt,low,calm)
  c.textAlign='center';c.textBaseline='middle';c.font='bold '+min(22,max(15,M*.031))+'px system-ui'
  pops=pops.filter(q=>{const u=t-q.t;if(u>1||u<0)return false
   let y=q.y-min(46,M*.091)*ease(u/.88),x=max(56,min(W-56,q.x))
   c.globalAlpha=cl((1-u)*4);c.strokeStyle='#0d1018eb';c.lineWidth=3;c.strokeText(q.label,x,y);c.fillStyle=q.col;c.fillText(q.label,x,y);c.globalAlpha=1;return true})
 }
 function status(){
  if(feature)return feature.status()
  if(!state)return ''
  const z=state,p=contacts.find(p=>p.a.boss)
  if(p){
   if(contacts.some(q=>q.a.tether&&!q.a.dead))return tr(mission===15?'Burst both tanks to drop the shield|击毁两侧油罐解除护盾|打爆兩邊油缸解除護盾':'Take out the shield escorts|击毁护盾僚机|打低護盾僚機')
   if(contacts.some(q=>q.a.returning&&!q.a.dead))return tr('Hit the missiles to send them back|击中导弹，反击指挥舰|射中導彈反擊指揮艦')
   if(p.a.frozen)return tr('Crack the frozen reactor|击破反应堆冰层|打碎反應堆嘅冰層')
   return tr(p.a.engines.some(Boolean)?engine:central)
  }
  if(contacts.some(q=>q.a.link&&!q.a.dead&&!q.a.pending))return tr('Break the purple shield • Hit its source|先打紫色护盾源头|打低紫色防護罩嘅源頭')
  if(contacts.some(q=>q.a.relayed&&!q.a.dead&&!q.a.pending))return tr('Hit another drone • Discharge the gate|射击另一架敌机释放电流|射另一架機放電')
  if(contacts.some(q=>q.a.frozen))return tr('Break the ice shell • Shoot again|打破冰壳 · 再射击|打碎冰殼 · 再射一次')
  if(z.optional&&contacts[0]?.a.trick){
   const a=contacts[0]?.a
   if(!a)return ''
   const u=contacts[0].u,v=a.trick
   const ready=v===1&&u>.2||v===2&&abs(u-.5)<.19||v===3&&u<.38||v===4&&u>.58||v===5&&u>.42||v===6&&u>.25
   if(v===2&&contacts.filter(q=>!q.a.dead).length<2&&!a.crossfire||!ready&&(v===3||v===2&&u>.69))return tr('Bonus window closed|额外奖励已过期|額外獎勵過咗時間')
   return (ready?'★  ':tr('Wait for gold|等金圈|等金圈')+'  ·  ')+tr(['Bonus flight  +350|奖励机群  +350|獎勵機群  +350','Lit core  +500|核心亮起时射击  +500|核心發光先射  +500','Crossfire  +400 each|交会时射击 · 每架 +400|交叉嗰陣射 · 每架 +400','Quick draw  +450|快速击落  +450|快手擊落  +450','Point blank  +700|近距离拦截  +700|近距離截擊  +700','Hit the dive  +550|俯冲时击落  +550|俯衝嗰陣射  +550','Gold core  +600|金色核心  +600|金色核心  +600'][a.trick||0])
  }
  if(contacts.some(q=>q.a.k==='p'&&!q.a.pending&&!q.a.dead)&&contacts.filter(q=>!q.a.dead&&!q.a.pending).length>1)return tr('Shoot the orange tank first • Chain blast|先射橙色油罐 · 引发连爆|射橙色油缸先 · 引發連爆')
  if(contacts.some(q=>q.a.hatch&&!q.a.launched))return tr(contacts.some(q=>q.a.hatch&&q.u<.13)?'Hangar armoured • Watch the doors|弹舱有装甲 · 留意舱门|彈艙有裝甲 · 睇住道門':'Bay open • Shoot the carrier|弹舱已开 · 击毁母机|彈艙開咗 · 打低母機')
  if(contacts.some(q=>q.a.solar&&!q.a.exposed&&q.u<.28))return tr('Armoured • Fire when the sun hits|装甲机 · 等阳光照到再开火|裝甲機 · 有陽光照到就開火')
  if(contacts.some(q=>q.a.solar&&q.u>=.28&&q.u<.82))return tr('Fire into the reflection|射击镜面反光|射向反光位')
  if(mission===5&&contacts.some(q=>q.a.magnet)&&contacts.some(q=>q.a.plate))return tr('Hit the small drone feeding the shield|击毁给护盾供电的小型机|打低幫護盾供電嘅細機')
  if(mission===8&&contacts.some(q=>q.a.shutter))return tr('Gold lens • Pulse nearby drones|射击金色镜头 · 电击附近的无人机|射金色鏡頭 · 電擊附近嘅無人機')
  if(mission===12&&contacts.some(q=>q.a.copier))return tr('Shoot before they split • Eye wipes copies|分裂前射击 · 眼球机能清除副本|分裂前射擊 · 眼球機可以清副本')
  if(contacts.length&&!contacts.some(q=>q.a.trick||q.a.pending)){
   const h=cue()
   if(h)return tr(h)
  }
  if(mission!==9&&t-seg.start<3.5&&seg.b===0&&!seg.part)return tr(solo[mission])
  if(air&&mission===6&&contacts.some(q=>q.a.k==='d'))return tr(z.optional?'Intercept late • +360 in gold|等到金色再拦截 · +360|轉金色先截擊 · +360':'Intercept a missile to slow the dive|拦截导弹减缓俯冲|截住導彈減慢俯衝')
  if(air&&mission===3&&seg.b===0&&contacts.filter(q=>q.a.k==='v').length>1)return tr('Line up the jets • One shot cuts across|瞄准并排双机 · 一击贯穿|瞄準並排雙機 · 一槍打穿')
  if(air&&mission===10&&seg.b===0&&contacts.filter(q=>q.a.k==='v').length>1)return tr('Core shot • Break both wings|击中核心 · 击落双机|打中核心 · 一次打低兩架')
  if(air&&mission===14&&contacts.some(q=>q.a.arc))return tr('Charge the purple drone|击中紫色机蓄电|射紫色機儲電')
  if(contacts.some(q=>q.a.k==='n'&&!q.a.hatch))return tr('Carrier launching missiles|母机正发射导弹|母機射緊導彈')
  if(!air&&contacts.length&&!seg.b&&mission!==3)return tr(mission===2?'EMP • Hit the eye to fry its swarm|脉冲 · 击中眼球机引发短路|脈衝 · 射中眼球機令成隊短路':mission===5?'EMP • Small drones carry a surge|脉冲 · 小型机能释放电涌|脈衝 · 細機可以放電':mission===8?'EMP • A core hit jumps between targets|脉冲 · 命中核心传导电流|脈衝 · 打中核心可以傳電':'EMP • Drop the scanners first|脉冲 · 先击落扫描机|脈衝 · 打低掃描機先')
  if(mission===7&&seg.b===0&&contacts.some(p=>p.a.solar)&&contacts.length>1)return tr('Core hit • Reflect the beam|命中核心反射光束|打中核心反射光束')
  if(mission===1&&seg.b===0&&contacts.filter(q=>q.a.k==='m').length>1)return tr('Mines burst in clusters|相邻水雷可以连爆|水雷靠近可以連爆')
  return ''
 }
 return {resize,init,detach,begin,frame,finish,fire,status,clear,get targets(){return contacts},get slow(){return slow},get aim(){return feature?.targets},get done(){if(feature)return state.done&&t-state.ended>.59;return state&&state.index>=state.attacks.length&&!state.list.some(a=>!a.dead)},get rating(){return grade()}}
}
