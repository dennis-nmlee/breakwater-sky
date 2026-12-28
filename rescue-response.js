// Three action scenes per rescue. The second appearance of a weapon is a
// harder reprise. The long game stages the same scenes on the original route.
const firstScenes=[
 ['run','wire','flare'],['depth','pendulum','engine'],['trap','scanner','echo'],
 ['lead','sweep','pierce'],['source','kick','return'],['fork','scanner','surge'],
 ['rain','pierce','dive'],['mirror','sun','prism'],['echo','sweep','bank'],
 ['wire','pendulum','broadside'],['flare','lead','return'],['dive','kick','engine'],
 ['fork','trap','surge'],['depth','rain','bank'],['source','broadside','sun'],
 ['mirror','prism','crown']
]
// Cut on movement through these actual sections of each route.
const firstReels=[
 [0,91,169.5],[6,85,147],[0,87,134],[15,108,181],[4,75,158],[0,87,136],
 [17,47,159],[3,57,139],[3,89,136],[2,51,155],[20,87,168],[13,72,138],
 [0,89,172],[44,118,184],[0,81,149],[13,115,194]
]
const firstName='First response|紧急救援|緊急救援'
const firstClock=(i,j)=>[13.2,13.4,i===15?21.9:i===0?20:15.4][j]
const firstSlots=i=>{
 let t=0
 return firstScenes[i].map((name,j)=>{
  const span=firstClock(i,j),at=t
  t+=span
  const start=at+(j===0?.59:.75),end=at+span-(i===15&&j===2?6:i===15&&j===1?5.4:i===0&&j===2?5:3.07)
  return {slot:'R'+i+'.'+j,b:j,part:0,scene:j,at,start,end,until:t,name}
 })
}
const firstVerdict=g=>{
 let {lives=0,files=0,seal,escape}=g
 if(seal&&files>=10)return 5
 if(escape&&lives>=10)return files>=10?0:1
 if(files>=10)return 2
 return lives>=5&&files>=4?3:4
}
const firstHints={
 run:'Tap drones to save the ambulance radio log|击落敌机，保住救护车通话记录|射低敵機，保住救護車通話紀錄',
 tank:'Shoot the fuel pod to ignite the formation|射击油罐，引爆整个机群|射油缸，炸埋成隊機',
 wire:'Cut the tow cables with a shot|开火打断拖缆|開火打斷拖纜',
 flare:'Fire a flare out to the side • Draw fire away|朝侧面打照明弹，引开导弹|向側邊射照明彈，引走導彈',
 depth:'Set off a mine when the rings overlap|等水雷的圆圈相交再引爆|等兩個圈重疊先引爆',
 pendulum:'Drop the swinging mine • Allow for its momentum|引爆摆动的雷，预留前冲距离|射低個雷，預佢向前衝',
 engine:'Shoot out the two turbines|击毁左右涡轮|打爆兩邊渦輪',
 core:'Reactor exposed • Finish it|反应堆已暴露，开火|反應堆露咗出嚟，開火',
 trap:'Fire a pulse into the static to reveal the eraser|朝干扰波开火，让清除机现形|向干擾波開火，等清除機現形',
 reveal:'Located • Shoot before it vanishes|现形了，消失前击中它|見到喇，快啲射',
 clamp:'Break the shared tow shackle|击毁共用的牵引锁|射爆共用嘅拖纜扣',
 scanner:'Shoot through the moving gap in the shield|瞄准护盾上移动的缺口|瞄準護盾上面移動嘅缺口',
 echo:'Only the real eraser casts a shadow|只有真的清除机才有影子|真嘅清除機先有影',
 lead:'Fire ahead of the jet • Allow for travel time|炮弹需要时间，瞄准敌机前方|炮彈要時間，瞄準架機前面',
 sweep:'Fire above the drones • Beam sweeps down|射击机群上方，光束向下扫|射機群上面，光束會向下掃',
 pierce:'Fire across the jets when they line up|两机齐平时横向贯穿|等兩架機排成一行先射穿佢哋',
 source:'Follow the purple beams • Shoot their source|沿紫色光束找到源头，击毁它|跟紫色光束搵到源頭，射爆佢',
 kick:'Fire beside the mine to knock it into the gunship|射击雷的一侧，把它推向炮艇|射個雷側邊，撞向炮艇',
 return:'Turn incoming missiles against the launcher|击中来袭导弹，反攻发射架|射中飛埋嚟嘅導彈，反擊發射架',
 fork:'Hit the copies before they multiply|复制机分裂前击毁它们|趁複製機未分裂，打低佢哋',
 surge:'Bridge the circuit • Shoot either outer drone|连接电路，先射任一侧的小飞机|要駁通電路，先射一邊嘅細機',
 travelling:'Follow the charge • Hit the other end on arrival|跟随电脉冲，到达时射击另一端|跟住電流，去到嗰邊先射',
 discharge:'Connected • Shoot the other end now|已接通，马上射击另一端|駁通咗，快射另一端',
 rain:'Fire flak between the falling missiles|瞄准下落导弹之间，发射散弹|射落緊嚟嘅導彈中間，放散彈',
 dive:'Stop the dive • Intercept the closest rocket first|拦截俯冲火箭，先打最近的|截住俯衝火箭，先射最近嗰支',
 ripples:'Shoot the rippling reflection • Ignore the decoy|射击晃动的倒影，避开诱饵|射個郁緊嘅倒影，唔好中計',
 mirror:'Shoot the reflection below the aircraft|射击飞机下方的倒影|射飛機下面嘅倒影',
 sun:'Break the solar lens • Follow the light to its source|沿光束击破聚光镜|沿光柱打爆塊聚光鏡',
 burn:'Shield down • Shoot before it recharges|护盾失效，趁机开火|護盾停咗，趁機開火',
 prism:'Shoot where both beams cross|射击两束光的交点|射兩束光交叉嗰點',
 bank:'Bounce off the reflector at enemy height|瞄准反射器，与敌机等高|向反射器射，對準敵機嘅高度',
 broadside:'Hit the guns as they open to fire|趁炮口打开时击毁火炮|趁炮口打開射爆支炮',
 crown:'Jam the spinning red blade|射击旋转的红色桨叶|射中轉緊嘅紅色槳葉',
 incoming:'Watch the beam • Incoming fire|注意光束，炮击来袭|留意條光，炮彈嚟緊',
 parry:'Cut the beam • Hit the fireball before it reaches the boats|截断光束，别让火球击中船队|射熄粒火球，唔好畀佢打中啲船',
 last:'Rupture the open fuel line|打爆漏油的管口|射爆漏油嘅喉口'
}
function firstStrike({z,o,i,tr,shot,burst,paint,text,beam,score,tone,slow}){
 const {hypot,min,max,sin,cos,abs,PI}=Math,cl=x=>min(1,max(0,x)),ease=x=>cl(x)**2*(3-2*cl(x))
 const name=firstScenes[i][o.scene],repeat=firstScenes.slice(0,i).flat().includes(name),indoor=[2,5,8,12].includes(i)
 const ice='#77f3fc',warm='#ffd078',red='#ff7242',blue='#be9bff'
 const total=1+(name==='run'?1:0)
 if(!z.feature)Object.assign(z,{feature:name,round:0,won:0,total,serial:0,seed:Math.random()*7,points:0,hits:0,kills:0,miss:0,leaks:0,list:[],next:o.start,side:0,clock:o.start,chain:0,done:false})
 let W,H,M,c,t,age,limit,A,B,X,Y,d,view,hint,points=[],actors=[],over=false
 const radius=x=>max(24,min(112,x*M))
 function circle(x,y,r,col,w=1.8,fill){
  c.beginPath();c.arc(x,y,max(1,r),0,2*PI);if(fill){c.fillStyle=fill;c.fill()}
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 function line(x,y,u,v,col=ice,w=2){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 function rope(a,b,col=ice){
  line(a.x,a.y,b.x,b.y,'#101520ea',5);line(a.x,a.y,b.x,b.y,col,2.3)
  let f=(age*1.57)%1;circle(a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f,3,col,1,'#fff')
 }
 function marker(x,y,r,col=warm,diamond=false){
  const s=max(10,min(r,23))*(1+.082*sin(t*8))
  c.save();c.translate(x,y);if(diamond)c.rotate(.785)
  for(let j=0;j<4;j++){
   line(-s,-s,-s*.41,-s,'#02131eee',4);line(-s,-s,-s,-s*.41,'#02131eee',4)
   line(-s,-s,-s*.41,-s,col,2.4);line(-s,-s,-s,-s*.41,col,2.4);c.rotate(PI/2)
  }
  c.restore();circle(x,y,3,'#fff',1.5,col)
 }
 function zone(x,y,r,code,a,style){
  const p={x,y,r:max(26,r),code,a}
  points.push(p)
  // Teach a spatial move once. Its reprise relies on motion and scenery.
  const guided=name==='run'||name==='dive'&&z.miss>0||!repeat&&z.until-t<1.1
  if(style!==false&&guided)marker(x,y,min(19,r*.6),style||warm,code!=='fire')
  return p
 }
 // Capture screen rays at the moment of the shot. Reproject each flying
 // object through the moving camera until it reaches its collision point.
 function send(q,x,y,delay,duration,lift,kind){
  if(!q||q.dead||z.gone[q.id]!=null)return
  z.gone[q.id]=t+duration+delay
  z.arcs.push({t:t+delay,span:duration,id:q.id,k:q.k,x:q.x/W,y:q.y/H,X:x/W,Y:y/H,bank:q.bank,r:q.r/M,lift,kind})
  z.blasts.push({t:z.gone[q.id],x:x/W,y:y/H,r:q.r/M*1.2,kind})
 }
 function animate(){
  for(const a of z.arcs||[]){
   const f=cl((t-a.t)/a.span)
   if(f>=1)continue
   const p=v=>({x:(a.x+v*(a.X-a.x))*W,y:(a.y+v*(a.Y-a.y))*H-sin(PI*v)*M*a.lift})
   const now=p(f),bank=a.bank+f*4.1*Math.sign(a.X-a.x)
   const q={...now,a:{id:a.id,k:a.k,special:true,hp:1,max:1},r:a.r*M*(1+sin(f*PI)*.38-f*.3),drive:1,u:f,bank}
   paint(q,actors.length+1)
   c.save();c.globalCompositeOperation='lighter'
   for(let k=0;k<10;k++){
    const b=p(cl(f-k*.044)),e=p(cl(f-(k+1)*.044))
    c.globalAlpha=(1-k/10)*.81
    line(b.x,b.y,e.x,e.y,'#ff6038',M*.027)
    line(b.x,b.y,e.x,e.y,'#ffec95',M*.009)
   }
   c.restore()
  }
  if(z.distraction){
   const {x,y,at}=z.distraction,f=cl((t-at)/.79)
   if(f<1){
    const radius=16+min(96,M*.17)*(1-f)
    const g=c.createRadialGradient(x*W,y*H,1,x*W,y*H,radius)
    g.addColorStop(0,'#fffde0');g.addColorStop(.17,'#ffe8af');g.addColorStop(.53,'#ff521ba0');g.addColorStop(1,'#f40a0000')
    circle(x*W,y*H,radius,'transparent',0,g)
    line(x*W-radius,y*H,x*W+radius,y*H,'#fff8ae',2)
   }
  }
 }
 function killAt(q,style,delay=0){
  if(!q||z.gone[q.id]!=null)return
  z.gone[q.id]=t+delay
  z.blasts.push({t:t+delay,x:q.x/W,y:q.y/H,r:q.r/M,kind:style||(indoor?'data':q.k==='m'?i===13?'ice':'water':q.k==='p'?'fuel':q.boss?'boss':q.k==='j'?'electric':'fire')})
 }
 function showBlast(e){
  const v={x:e.x*W,y:e.y*H,r:e.r*M,vx:(e.x-.5)*M*.75,vy:-.45*e.r*M,a:{boss:e.kind==='boss'}}
  burst(v,e.kind)
 }
 function explode(q,style,delay=0){killAt(q,style,delay)}
 function chain(from){
  let j=0
  for(let q of actors){
   if(q===from||z.gone[q.id]!=null)continue
   if(from)beam(from.x,from.y,q.x,q.y,indoor?ice:warm)
   explode(q,null,.082*(++j))
  }
 }
 function finish(ok,p){
  if(z.resolved)return
  z.resolved=true
  if(ok){
   z.won++;z.kills++;z.chain++
   z.side=p?.x<W/2?-1:1
   const value=300+100*min(5,z.chain)+(z.miss?0:150)+100*max(0,actors.length-1)+(p?.boss?850:0)
   z.points+=value;score(true,value,actors.length>1,!!p?.boss)
   if(['pendulum','kick','flare','wire','return','crown'].includes(name)){
    z.reward={time:t+.421,x:(p?.x||X)/W,y:max(A,(p?.y||Y)-M*.09)/H,value}
   }else text(p?.x||X,max(A,(p?.y||Y)-M*.09),'+'+value,ice)
   if(p)explode(p)
   chain(p)
   if(p?.boss){z.bossKill=true;slow(.70)}
   if(actors.length>2)slow(.4)
  }else{
   z.leaks++;z.chain=0;score(false,-1);tone('damage',X)
   const pos=view?.convoy||view?.launch
   const target=pos?.visible?{x:W*pos.x,y:H*pos.y}:{x:X,y:H*.70}
   for(const q of actors)if(!q.dead)beam(q.x,q.y,target.x,target.y,red)
   burst({x:target.x,y:target.y,r:M*.076,vx:0,vy:0,a:{}},indoor?'shock':'fire')
   text(X,Y,tr(indoor?'Record damaged|记录受损|紀錄受損':'They got through|防线被突破|失守'),red)
  }
  z.next=t+(ok?.84:.60)
  if(z.round===total-1){z.done=true;z.ended=t;z.bossKill=ok}
 }
 function reset(){
  const remaining=total-z.round
  z.birth=t;z.until=t+max(1.25,(o.end-t-.03-(remaining-1)*.84)/remaining)
  z.arcs=[];z.gone={};z.blasts=[];z.fields=[];z.deadline=false;z.hurt={};z.broken=[1,1];z.step=0;z.fired=0;z.startAt=null;z.aim=null;z.resolved=false
  z.variation=((z.round+i)%2?1:-1)*(z.seed>3.5?1:-1)
 }
 function actor(id,k,x,y,scale=.1,bank=0){
  const r=radius(scale),boss=k==='s'||k==='k'
  const dead=z.gone[id]!=null
  const q={id,k,boss,x:max(r*.94,min(W-r*.94,x)),y:max(A,min(B,y)),r,bank,u:cl(age/limit),drive:1,dead}
  q.a={id,k,boss,hp:1,max:1,hurt:z.hurt[id],engines:boss?z.broken:undefined,dead,special:true}
  if(!dead||t<z.gone[id]&&!z.arcs?.some(a=>a.id===id)){
   paint(q,actors.length);actors.push(q)
  }
  return q
 }
 function vulnerable(q,code='fire',style=warm,r=q.r*1.05){
  if(!q.dead)return zone(q.x,q.y,r,code,q,style)
 }
 function locked(q){if(!q.dead)circle(q.x,q.y,q.r*.97,blue+'d0',1.6,'#493b9163')}
 function draw(){
  const u=cl(age/limit),r=z.round,f=z.variation,v=age*(repeat?1.2:1),phase=v+z.seed+r*1.7
  const w=d*.32,h=(B-A)*.39
  const x0=X+sin(phase*1.7)*w*.24,y0=Y+cos(phase*1.8)*h*.21
  let q,a,b,l,g
  switch(name){
   case 'run':
    if(!r){
     const a=actor(0,'w',X+w*f*(.62+.24*cos(age*2.4)),Y+h*.69*sin(phase*1.5),.092+.062*u,f*cos(age*2)*.57)
     vulnerable(a);if(view?.convoy?.visible)line(a.x,a.y,W*view.convoy.x,H*view.convoy.y,'#ff693e85',1.6)
    }else{
     hint='tank'
     a=actor(0,'p',x0,y0,.127)
     for(let j of [-1,1]){
      b=actor(j+2,'w',x0+j*w*.89,Y+sin(phase*2+j)*h*.75,.088,j*.39)
      if(!b.dead){rope(a,b,warm);vulnerable(b,'escort',false)}
     }
     vulnerable(a,'fire',warm)
    }break
   case 'wire':
    if(i===9){
     hint='clamp'
     const pos=view?.launch
     const base=pos?.visible?{x:pos.x*W,y:pos.y*H}:{x:X,y:B}
     const shackle={x:X+w*.56*sin(phase*1.84),y:min(B-16,Y+h*.48*cos(phase*2.7))}
     for(let m of [-1,1]){
      const drone=actor(m===-1?0:1,'g',X+m*w*.92,Y-h*.83,.109,m*.45)
      rope(drone,shackle,red)
     }
     rope(shackle,base,ice)
     circle(shackle.x,shackle.y,M*.037,warm,5,'#45332f')
     circle(shackle.x,shackle.y,M*.013,ice,2,'#fffaee')
     zone(shackle.x,shackle.y,M*.089,'unlatch',null,false)
     break
    }
    for(let j=0;j<2;j++){
     let side=j?1:-1
     a=actor(j,'g',X+side*w*(.88+.15*sin(phase*2+j)),Y-h*.75,.114,side*.36)
     if(a.dead)continue
     const van=view?.convoy||view?.launch
     const dest=van?.visible?{x:W*van.x+side*M*.018,y:H*van.y}:{x:X+side*d*.068,y:B}
     if(!van?.visible){circle(dest.x,dest.y,12,red,2,'#381b13');line(dest.x-7,dest.y,dest.x+7,dest.y,warm,4)}
     const p={x:a.x*.47+dest.x*.53,y:a.y*.47+dest.y*.53}
     rope(a,dest,red);line(a.x,a.y+6,dest.x,dest.y+3,'#ffd088bc')
     const cut=repeat?.31+.42*cl(.5+.5*cos(age*2+j*3)):.53
     const cx=a.x+(dest.x-a.x)*cut,cy=a.y+(dest.y-a.y)*cut
     circle(cx,cy,11,warm,2,'#f9863590')
     zone(cx,cy,max(29,M*.069),'wire',a)
    }break
   case 'flare':
    for(let j=0;j<(repeat?5:3);j++){
     const a=actor(j,'d',X+w*(j-1-(repeat?1:0))*.53*(1-u)+sin(phase+j)*.046*d,A+u*(B-A)*.83+(j%2)*.038*H,.068+.035*u)
     line(a.x,a.y,X,B+18,'#ff6547a0')
    }
    for(let sign of [-1,1]){
     const x=X+sign*.405*d
     for(let j=0;j<3;j++)for(let dy of [-1,1])line(x-sign*j*8-8*sign,Y+dy*9,x-sign*j*8,Y,ice)
     zone(x,Y,d*.11,'flare',null,false)
    }break
   case 'depth':
    for(let j=0;j<2;j++){
     let s=j?1:-1
     a=actor(j,'m',X+s*w*(.62+.37*cos(v*1.73))+d*.04*sin(phase),Y+h*.35*sin(phase+s),.091,s*v)
     circle(a.x,a.y,min(M*.219,d*.163),'#071623d0',4.2)
     circle(a.x,a.y,min(M*.219,d*.163),ice,1.8,'#041e4218')
     if(!j)b=a
    }
    l=hypot(b.x-a.x,b.y-a.y)<2*min(M*.219,d*.163)
    if(l)rope(a,b,ice)
    for(let m of [a,b])vulnerable(m,l?'fire':'early',l?ice:false)
    break
   case 'pendulum':
    l=sin(v*1.68)*.91
    a=actor(0,'m',X+sin(l)*w,Y-h*1.46+h*.85*cos(l),.08,-l)
    b=actor(1,'g',X+w*f*(.62+.15*cos(phase)),Y+h*.85,.125)
    rope({x:X,y:A-45},a)
    const landing=a.x+w*.44*cos(v*1.68)*cos(l)
    g=abs(landing-b.x)<b.r*1.32
    for(let j=1;j<=7;j++){
     const p=j/7
     circle(a.x+p*(landing-a.x),a.y+(b.y-a.y)*p*p,2,'#ffdfb5',1,'#ffeedd')
    }
    circle(landing,b.y,a.r*.55,ice,1.5)
    zone(a.x,a.y,a.r*1.27,g?'drop':'early',a,false);break
   case 'crown':{
    const s=cl((t-z.phaseAt)/.91)||0,side=z.roll||0,turn=side*ease(s)
    const cx=X+sin(phase*.84)*w*.22+w*.57*turn,cy=Y-h*.57+h*.22*sin(v*1.75)
    a=actor(0,'k',cx,cy,.217+.052*cl(age/3)+.036*turn*side,.56*turn-.16*cos(phase))
    const size=a.r
    if(!z.step){
     const phi=v*1.78+z.seed
     for(let n=0;n<3;n++){
      const q=phi+n*2*PI/3,dx=size*.93*cos(q),dy=size*.58*sin(q)
      line(cx,cy,cx+dx,cy+dy,'#1c2537dc',12)
      line(cx,cy,cx+dx,cy+dy,n?'#7694b7':'#ff723a',3)
      circle(cx+dx,cy+dy,size*.16,n?'#94b0ce':warm,2,n?'#192538':'#f74613')
      if(!n)zone(cx+dx,cy+dy,size*.34,'rotor',a,false)
     }
    }else if(z.step===1){
     const elapsed=t-z.phaseAt,cycle=2.41,p=cl((elapsed%cycle-.43)/1.98)
     hint=elapsed%cycle<.43?'incoming':'parry'
     const boat=side>0?view?.launch:view?.other
     const endX=boat?.visible?W*boat.x:X-turn*w*(.49+.41*sin(v*1.6)),endY=boat?.visible?H*boat.y:B+M*.083
     const C=cl(elapsed/.39)
     line(cx,cy,cx+(endX-cx)*C,cy+(endY-cy)*C,'#ff211964',13)
     line(cx,cy,cx+(endX-cx)*C,cy+(endY-cy)*C,'#fff5d6',2)
     if(p>0){
      const u=cx+(endX-cx)*p,y=cy+(endY-cy)*p,r=M*(.035+.042*p)
      circle(u,y,r,'#ff4112',4,'#ffbd4d')
      circle(u,y,r*.6,'#ffc679',2,'#fffdea')
      circle(u,y,r*1.31,ice,2.5)
      zone(u,y,r*1.34,'parry',a,false)
     }
     if(elapsed>cycle*(1+(z.burns||0))){
      z.burns=(z.burns||0)+1;z.miss++;score(false,-1)
      burst({x:endX,y:endY,r:M*.097,a:{}},'water')
      tone('damage',endX)
      text(X,Y,z.burns===1?tr('Hull damaged • One hit left|船体受损，再中一炮就会失守|船身受損，再中一炮就失守'):tr('Boats cut off|船队被困|船隊被困'),red)
      if(z.burns>=2)finish(false)
     }
    }else{
     hint='last'
     const ax=cx-size*1.16*side,ay=cy+size*.44
     const hatch={x:cx+size*.59*side,y:cy+size*.09}
     for(let j=0;j<2;j++){
      const offset=(j?1:-1)*M*.033
      line(ax,ay+offset,hatch.x,hatch.y+offset,'#1a1520cc',7)
      line(ax,ay+offset,hatch.x,hatch.y+offset,'#ff824a',1.7)
     }
     const u=cl((t-z.phaseAt)/1.33)
     line(ax,ay,ax+(hatch.x-ax)*u,ay+(hatch.y-ay)*u,'#ffe8ae',6)
     circle(hatch.x,hatch.y,size*.29,'#ffd57c',3,'#301815')
     circle(hatch.x,hatch.y,size*(.16+.047*sin(t*12)),warm,2,'#fff9d6')
     zone(hatch.x,hatch.y,size*.39,'breach',a,false)
    }
    break
   }
   case 'engine':
    a=actor(0,'s',x0,y0,.248+.025*u)
    if(z.broken.some(Boolean)){
     z.broken.forEach((yes,j)=>{
      const x=a.x+(j?1:-1)*a.r*.58
      if(yes){circle(x,a.y,a.r*.239,warm,2,'#ff8b3860');zone(x,a.y,a.r*.42,'engine'+j,a)}
      else line(x,a.y,x-12,a.y-33,'#443e3fbd',9)
     })
    }else{hint='core';vulnerable(a,'fire',warm,a.r*.42)}
    break
   case 'trap':{
    const x=X+w*.84*sin(phase*1.24),y=Y+h*.8*cos(phase*1.41)
    if(z.reveal>t){
     hint='reveal'
     a=actor(0,'r',x,y,.114+.025*sin(v*3)**2,f*.56)
     vulnerable(a,'fire',false)
     c.beginPath();c.arc(x,y,a.r*1.16,-1.57,-1.57+2*PI*(z.reveal-t)/1.95)
     c.strokeStyle=ice;c.lineWidth=3;c.stroke()
     if(z.reveal-t>1.38)circle(z.ping[0]*W,z.ping[1]*H,8+M*(1.95-z.reveal+t)*.85,ice,2)
    }else{
     if(z.reveal){z.miss++;z.reveal=0;tone('danger',X)}
     for(let j=-14;j<=14;j++){
      const width=M*.172*(1-j*j/236),dx=.027*M*sin(j*78+t*28),u=y+j*M*.0094
      line(x+dx-width,u,x+dx+width,u,j%3?'#92e5fed8':'#ffc798ed',j%2?1.1:2.3)
     }
     zone(x,y,M*.195,'ping',null,false)
    }
    break
   }
   case 'scanner':
    a=actor(0,'e',x0,Y,.19)
    g=.4+v*2.02*f
    c.beginPath();c.arc(x0,Y,a.r*1.20,g+.59,g+2*PI-.59);c.lineWidth=13;c.strokeStyle='#885aedac';c.stroke()
    b={x:x0+cos(g)*a.r*1.20,y:Y+sin(g)*a.r*1.20}
    zone(b.x,b.y,max(29,a.r*.54),'fire',a);break
   case 'echo':
    for(let j=0;j<3;j++){
     a=actor(j,'e',X+(j-1)*w,Y+h*.58*sin(phase*1.34+j),.105,.3*sin(phase))
     const yes=j===(Math.floor(z.seed)+i+r)%3
     if(yes){
      c.beginPath();c.ellipse(a.x,a.y+a.r*1.15,a.r*.84,a.r*.23,0,0,2*PI);c.fillStyle='#010717e8';c.fill()
     }
     vulnerable(a,yes?'fire':'ghost',false)
    }break
   case 'lead':{
    const f0=1.39*(repeat?1.15:1),x=p=>X+w*f*sin((v+p)*f0),y=p=>Y+h*.69*cos(v+p)
    a=actor(0,'v',x(0),y(0),.107,f*cos(v*f0))
    const q={x:x(.58),y:y(.58)}
    for(let j=0;j<5;j++)circle(x(.1*j),y(.1*j),2,ice)
    for(let j=4;j<=6;j++)circle(x(.1*j),y(.1*j),j===6?6:3,ice)
    zone(q.x,q.y,max(30,a.r*.94),'lead',a,ice)
    break
   }
   case 'sweep':
    for(let j=0;j<3;j++){
     a=actor(j,indoor?'r':'w',X+w*.56*sin(phase)+.065*d*sin(j+v),Y+(j-1)*h*.9,.076)
     if(!j)b=a
    }
    line(b.x,A-20,b.x,B+12,'#abffff55',M*.12)
    zone(b.x,max(104,b.y-.154*M),M*.106,'sweep',b,ice)
    break
   case 'pierce':
    for(let j of [-1,1]){
     a=actor(j+1,'v',X+w*j*cos(.4*v),Y+j*h*.86*cos(v*1.87),.11,j*cos(v))
     if(j<0)b=a
    }
    g=abs(a.y-b.y)<max(30,a.r*1.35)
    for(let p of [a,b]){
     line(0,p.y,W,p.y,g?'#ffde83':'#9cdbef60',g?2.4:1.5)
     vulnerable(p,g?'fire':'early',g?warm:false)
    }break
   case 'source':
    a=actor(0,'j',X+sin(phase*1.72)*w*.75,Y+cos(phase*1.72)*h*.88,.111)
    for(let j of [1,2]){
     let phi=phase*1.72+2.094*j
     b=actor(j,'g',X+sin(phi)*w*.75,Y+cos(phi)*h*.88,.104)
     rope(a,b,blue);locked(b)
    }
    vulnerable(a);break
   case 'kick':
    a=actor(0,'m',x0,y0,.108)
    b=actor(1,'g',X+f*w,Y+sin(phase)*h*.68,.124);locked(b)
    l=hypot(a.x-b.x,a.y-b.y)
    g={x:a.x+(a.x-b.x)*.26*M/l,y:a.y+(a.y-b.y)*.26*M/l}
    if(!repeat||z.miss)rope(g,a,ice);line(a.x,a.y,b.x,b.y,'#f8f6fc91')
    zone(g.x,g.y,.121*M,'kick',a,ice);break
   case 'return':
    a=actor(0,'n',x0,Y-h*.18,.162)
    locked(a)
    for(let j=1;j<=3;j++){
     let k=cl((v-(j-1)*.87)/3),s=j===2?0:j===1?-1:1
     if(k<=0)continue
     b=actor(j,'d',a.x+s*w*(.53+.39*k),Y+h*(.32+.59*k),.073+.028*k,s*.58)
     if(!b.dead){line(a.x,a.y,b.x,b.y,red);vulnerable(b,'reverse')}
    }break
   case 'fork':
    for(let j=0;j<4;j++){
     const elapsed=v-(j<2?0:1.38*(j-1))
     if(elapsed<0||j>1&&z.gone[j-2]!=null&&!z['copy'+r+j])continue
     if(j>1)z['copy'+r+j]=1
     a=actor(j,'r',X+w*(j%2?1:-1)*(.72+.2*sin(phase+j)),Y+h*(j<2?-.61:.69),.101,cos(v+j))
     if(!a.dead){
      if(j<2){circle(a.x,a.y,a.r*(1+cl(elapsed/1.38)*.26),red+'bd');line(a.x,a.y+a.r,a.x,a.y+h,'#ffab7299')}
      vulnerable(a,'copy')
     }
    }break
   case 'surge':
    a=actor(0,'e',x0,y0,.096)
    for(let j of [-1,1])b=actor(j+2,'r',x0+j*.75*w,y0+min(h*.7,w*.45)*cos(phase+j),.091)
    if(z.charge){
     const src=actors.find(q=>q.id===z.source),point=actors.find(q=>q.id===4-z.source)
     const elapsed=t-z.chargeTime,duration=i===12?1.14:.84,travel=cl(elapsed/duration)
     if(elapsed>duration+1.54){z.charge=0;z.miss++;tone('miss',X)}
     else{
      hint=travel<1?'travelling':'discharge'
      const q=travel<.5?src:a,b=travel<.5?a:point,u=travel<.5?travel*2:travel*2-1
      line(src.x,src.y,a.x,a.y,ice,2)
      line(a.x,a.y,point.x,point.y,ice,2)
      const x=q.x+(b.x-q.x)*u,y=q.y+(b.y-q.y)*u
      circle(x,y,11,ice,4,'#f3ffff')
      circle(point.x,point.y,point.r*(1.15+.28*(1-travel)),travel>=1?warm:ice,3,travel>=1?'#ffbb4c6a':'#0848da11')
      if(travel>=1)vulnerable(point,'ground',warm,point.r*1.32)
     }
    }else for(const q of actors.slice(1)){rope(a,q,ice);circle(q.x,q.y,q.r*1.12,ice,2);vulnerable(q,'prime',false)}
    break
   case 'rain':
    for(let j=0;j<3;j++){
     const x=X+w*.42*sin(phase)+M*.225*(j-1),y=Y+h*(u*1.35-.83)+M*.132*(j===1?1:-1)
     a=actor(j,'d',x,y,.075,cos(phase)*.39)
     line(a.x,a.y,a.x+6,a.y-48,'#ffde998a',3)
     if(j===1)b=a
    }
    l=b.y-.132*M
    circle(b.x,l,M*.294,'#fff3c16d')
    zone(b.x,l,.102*M,'rain',b,ice)
    break
   case 'dive':
    for(let j=0;j<3;j++){
     a=actor(j,'d',X+w*(j-1)*.81,Y+h*(u*1.15-.56)+h*.31*sin(phase+j),.077+.096*cl(u+(j===f+1?.53:-.15)),sin(v+j))
     if(!a.dead&&(!b||b.dead||a.r>b.r))b=a
    }
    for(let p of actors)if(!p.dead)vulnerable(p,p===b?'dive':'wrong',p===b?red:false)
    break
   case 'mirror':
    if(i===15){
     b=actor(1,'w',X-w*f*.83,Y-h*.29,.09,.51*sin(phase))
     locked(b)
     hint='ripples'
    }
    a=actor(0,'v',i===15?X+w*f*(.48+.4*cos(phase*1.7)):x0+cos(phase*1.7)*w*.65,Y-h*.79,.104,.6*sin(phase))
    locked(a);l=2*Y-a.y
    line(X-d*.43,Y,X+d*.43,Y,'#a2faffad')
    for(let j=-6;j<7;j++){
     const dx=sin(t*8+j*3)*5,len=a.r*(1-abs(j)/7)*1.03
     line(a.x+dx-len,l+j*3,a.x+dx+len,l+j*3,j%2?'#77daff8c':'#ffecba90',2)
    }
    if(i===15){
     const y=Y*2-b.y
     for(let j=-3;j<=3;j++)line(b.x-19,y+3*j,b.x+19,y+3*j,'#cc9f6f98',2)
     zone(b.x,y,b.r,'ghost',b,false)
    }
    zone(a.x,l,a.r,'mirror',a,ice);break
   case 'sun':
    a=actor(0,'g',X+w*.77*sin(v*1.41),y0,.146,-.48*cos(v))
    l=X+w*.88*cos(v*.94)
    if(z.lens>t){
     hint='burn'
     c.beginPath();c.arc(a.x,a.y,a.r*1.05,-PI/2,-PI/2+(z.lens-t)*2*PI/1.81)
     c.strokeStyle=ice;c.lineWidth=4;c.stroke()
     vulnerable(a)
    }else{
     let y=A+.13*(B-A)
     line(a.x,a.y,l,y,'#ffefaa4e',M*.052)
     line(a.x,a.y,l,y,'#fffec4cf',2)
     locked(a)
     for(let j=0;j<8;j++){
      const phase=j*PI/4+v
      line(l+M*.059*cos(phase),y+M*.059*sin(phase),l+M*.085*cos(phase),y+M*.085*sin(phase),warm,3)
     }
     circle(l,y,M*.052,warm,3,'#ffffffee')
     zone(l,y,M*.088,'lens',a,false)
    }
    break
   case 'prism':
    a=actor(0,'v',X-w,Y-h*.72,.092,.47)
    b=actor(1,'v',X+w,Y-h*.69,.092,-.47)
    g={x:x0+sin(v*2)*w*.41,y:y0+h*.17}
    for(let p of [a,b]){
     line(p.x,p.y,g.x+(g.x-p.x)*.88,g.y+(g.y-p.y)*.88,'#ff573867',6)
     line(p.x,p.y,g.x+(g.x-p.x)*.88,g.y+(g.y-p.y)*.88,'#fff1ae',1.6)
    }
    zone(g.x,g.y,M*.088,'prism');break
   case 'bank':
    a=actor(0,indoor?'e':'g',X-w*f*.42,Y+h*sin(v*1.77),.128,f*.31);locked(a)
    l=X+f*.387*d
    for(let y of [A-9,B+8]){
     const left=l-21
     c.fillStyle='#182a3a';c.fillRect(left,y-8,42,16)
     line(left,y-8,left+42,y-8,'#ffd599',2)
     line(l-15,y,l+15,y,ice,4)
     for(let side of [-1,1])circle(l+side*23,y,6,'#c2e5ee',2,'#16384b')
    }
    line(l,A-7,l,B+5,'#68edff50',17)
    line(l,A-7,l,B+5,'#68edffe0',4)
    for(let j=0;j<6;j++)line(l+f*10,A+j*(B-A)/5-8,l,A+j*(B-A)/5+2,ice,2)
    line(l,a.y,a.x,a.y,'#afe5fa82',2)
    zone(l,a.y,a.r*.91,'bank',a,ice)
    break
   case 'broadside':
    a=actor(0,'k',x0,Y,.27)
    for(let j=0;j<3;j++){
     if(z.gone[j+1]!=null)continue
     const x=a.x+(j-1)*a.r*.74,y=a.y+(.45-abs(j-1)*.49)*a.r
     g=sin(v*2.4+j*2)>-.27
     circle(x,y,a.r*.216,g?warm:blue,2,g?'#fd871ddd':'#211e50cb')
     if(g)zone(x,y,a.r*.29,'gun'+j,a)
    }break
  }
 }
 function resolve(p){
  const {x,y,code,a}=p
  const main=actors.find(q=>q.id===0)
  switch(code){
   case 'ghost':case 'wrong':case 'early':return false
   case 'escort':
    explode(a);z.miss++;text(x,y,tr('Chain lost|连爆中断|斷咗連爆'),warm);return true
   case 'ping':
    z.ping=[x/W,y/H];z.reveal=t+1.95;z.lock=t+.15
    tone('electric',x);slow(.23);break
   case 'unlatch':
    for(let q of actors)send(q,X+(q.id?1:-1)*M*.11,A+.065*M,q.id*.1,.32,.066,'fuel')
    burst({x,y,r:M*.065,a:{}},'electric');finish(true,null);slow(.32);break
   case 'wire':
    send(a,a.x+(a.x<X?-1:1)*M*.23,max(A-23,a.y-M*.12),0,.29,-.046,'fuel')
    if(!actors.some(q=>!q.dead&&z.gone[q.id]==null))finish(true,a)
    else {tone('hit',x);slow(.26)}
    break
   case 'copy':case 'dive':
    explode(a)
    if(!actors.some(q=>!q.dead&&z.gone[q.id]==null))finish(true,a)
    else {tone('hit',x);if(code==='dive')slow(.36)}
    break
   case 'drop':case 'kick':{
    const q=actors.find(b=>b.id===1)
    if(q){
     burst({x,y,r:M*.045,vx:0,vy:0,a:{}},'shock')
     send(a,q.x,q.y,0,.39,code==='kick'?.126:.026,'fuel')
     killAt(q,'fire',.412);slow(.42);finish(true,q)
    }
    break
   }
   case 'flare':
    z.distraction={x:x/W,y:y/H,at:t}
    for(let b of actors)send(b,x+(b.id%2?1:-1)*M*.038*b.id,y+sin(b.id)*M*.043,b.id*.046,.31,b.id%2?.11:-.10,b.id===0?'fuel':'fire')
    slow(.47);finish(true,null);z.side=x<X?-1:1;break
   case 'sweep':
    beam(x,y,x,B+45,ice);finish(true,a);break
   case 'prism':
    burst({x,y,r:M*.102,vx:0,vy:0,a:{}},'shock');finish(true,null);break
   case 'rain':
    burst({x,y,r:M*.139,vx:0,vy:0,a:{}},'fire');finish(true,a);break
   case 'mirror':case 'bank':
    beam(x,y,a.x,a.y,ice);finish(true,a);break
   case 'engine0':case 'engine1':case 'gun0':case 'gun1':case 'gun2':
    if(code[0]==='g'){
     z.gone[1+Number(code.at(-1))]=t;z.step++
    }else z.broken[+code.at(-1)]=0
    burst({x,y,r:M*.059,vx:0,vy:-25,a:{}},'fuel')
    z.hurt[a.id]=t
    if(!z.broken.some(Boolean))z.startAt=t
    if(z.step===3)finish(true,a)
    break
   case 'lens':
    burst({x,y,r:M*.066,a:{}},'electric');beam(x,y,main.x,main.y,ice)
    z.lens=t+1.81;slow(.26);tone('hit',x);break
   case 'prime':
    z.charge=1;z.source=a.id;z.chargeTime=t;z.hurt[a.id]=t
    beam(x,y,main.x,main.y,ice);tone('electric',x);slow(.2);break
   case 'ground':
    beam(x,y,main.x,main.y,ice);burst({x,y,r:M*.116,a:{}},'shock');finish(true,main);break
   case 'rotor':case 'parry':case 'breach':{
    if(code==='rotor')z.roll=x<X?1:-1
    burst({x,y,r:M*.072,vx:0,vy:0,a:{}},code==='parry'?'electric':'fuel')
    z.phaseAt=t;z.hurt[0]=t;z.step++
    if(code==='parry')beam(x,y,a.x,a.y,ice)
    if(code==='breach'){
     for(let j=0;j<4;j++)z.blasts.push({t:t+j*.064,x:(x-z.roll*j*.32*a.r)/W,y:(y+j*.067*a.r)/H,r:a.r/M*.42,kind:'fuel'})
     killAt(a,'boss',.23);finish(true,a)
    }else slow(.36)
    break
   }
   case 'reverse':
    send(a,main.x,main.y,0,.28,.102,'fuel')
    z.hurt[0]=t+.25;z.step++
    if(z.step===3){killAt(main,main.boss?'boss':'fuel',.29);finish(true,main)}
    else {slow(.21);tone('hit',x)}
    break
   case 'lead':
    z.aim={t,x:x/W,y:y/H};return true
   default:finish(true,a)
  }
  return true
 }
 function fire(x,y){
  if(!z.birth||z.done||z.resolved||z.aim||(!actors.length&&!points.length)||z.lock>t)return
  const candidate=points.slice().sort((a,b)=>hypot(x-a.x,y-a.y)/a.r-hypot(x-b.x,y-b.y)/b.r)[0]
  let p=candidate&&hypot(x-candidate.x,y-candidate.y)<candidate.r*1.09?candidate:null
  if(name==='wire'&&i!==9&&!p){
   let best=Infinity
   for(const v of points){
    const dx=v.x-v.a.x,dy=v.y-v.a.y,lambda=((x-v.a.x)*dx+(y-v.a.y)*dy)/(dx*dx+dy*dy)
    const dist=hypot(x-v.a.x-lambda*dx,y-v.a.y-lambda*dy)
    if(lambda>.28&&lambda<1.65&&dist<max(22,M*.047)&&dist<best){p=v;best=dist}
   }
  }
  if(name==='flare'&&abs(x-X)>.325*d)p={x,y,code:'flare'}
  if(name==='bank'&&candidate&&abs(candidate.x-x)<.128*M&&abs(candidate.y-y)<candidate.r)p=candidate
  if(name==='sweep'&&candidate&&abs(candidate.x-x)<.145*M&&y<=candidate.y+28)p=candidate
  if(name==='pierce'&&candidate&&abs(candidate.y-y)<candidate.r&&candidate.code==='fire')p=candidate
  if(!p&&view?.convoy?.visible&&hypot(view.convoy.x*W-x,view.convoy.y*H-y)<M*.14){
   text(x,y,tr('Friendly • Safe|友方 · 保险锁定|自己人 · 鎖咗保險'),ice);return
  }
  z.fired++;z.lock=t+.085
  shot(x,y,indoor?'data':['kick','rain','depth'].includes(name)?'flak':['flare','return','crown','lead'].includes(name)?'swarm':['pierce','bank','wire','sweep'].includes(name)?'rail':['prism','sun','mirror'].includes(name)?'sun':'fire')
  tone('shot',x)
  if(p&&resolve(p)){z.hits++;return}
  if(z.cover){
   z.cover=false;z.lock=t+.125
   beam(x,y,X,A,ice);tone('lock',x)
   text(x,y,tr('Cover saved you|掩护生效|有掩護'),ice);return
  }
  z.miss++;z.chain=0
  const hard=actors.some(a=>hypot(x-a.x,y-a.y)<a.r*1.1)
  const message=p?.code==='early'?'Too soon|早了|早咗':p?.code==='wrong'?'Nearest first|先射最近的|射近嗰支先':p?.code==='ghost'?'Decoy|诱饵|假嘅':hard?'Armour|装甲|裝甲':'Miss|未中|射失'
  burst({x,y,r:13,vx:0,vy:0,a:{}},hard?'electric':'miss')
  if(!z.feedback||t-z.feedback>.44){text(x,y,tr(message),warm);z.feedback=t}
  z.lock=t+(z.miss>=3?.57:.31)
  if(z.miss%3===0){
   z.until=max(t+.43,z.until-1.55)
   text(X,A+28,tr('Gun hot • −1.5 s|过热 • −1.5 秒|過熱 • −1.5 秒'),red)
  }
 }
 function frame(env){
  ;({W,H,M,c,t,view}=env)
  X=W/2;d=min(W,H*1.57);A=max(104,H*.217);B=max(A+74,min(H*.672,H-101))
  if(H<430){A=96;B=H-89}
  if(i===0&&H>510)B=H*.533
  Y=(A+B)/2;actors=[];points=[];hint=name
  if(!z.birth&&t>=z.next)reset()
  if(z.resolved&&!z.done&&t>=z.next){z.round++;reset()}
  if(z.birth){
   if(indoor&&i===12){
    c.save();c.fillStyle='#07162c55';c.fillRect(0,A-8,W,B-A+24)
    c.strokeStyle='#70dcff';c.lineWidth=1;c.strokeRect(5,A-6,W-10,B-A+19)
    c.strokeStyle='#8adaff26'
    for(let x=20;x<W;x+=28)line(x,A-5,x,B+12,'#84daff18',1)
    for(let j=0;j<36;j++){
     const x=W-94+j*2,len=M*.022*(1+.71*cos(j*28+t*6))
     line(x,B-len,x,B+len,ice,1.4)
    }
    c.fillStyle='#9ed8ff25';for(let y=A-5;y<B+16;y+=4)c.fillRect(0,y,W,1)
    c.font='bold 11px monospace';c.fillStyle='#fff'
    c.textAlign='left';c.textBaseline='bottom';c.fillText(tr('● LIVE  /  CHANNEL 12|● 直播  /  12频道|● 直播  /  12頻道'),18,B+8)
    c.restore()
   }
   age=max(0,t-z.birth);limit=max(1,z.until-z.birth)
   if(!z.resolved){
    draw()
    if(i===12)for(const p of actors){
     if(!p.dead&&!(name==='surge'&&p.id===0)){
      const r=p.r*.77
      for(let d of [-1,1])line(p.x+d*r,p.y-.43*r,p.x+d*r,p.y+.43*r,'#a1fcff',2.4)
     }
    }
    if(z.aim){
     const f=cl((t-z.aim.t)/.58),x=z.aim.x*W,y=z.aim.y*H
     circle(X+(x-X)*f,H+(y-H)*f,6,warm,2,'#fff')
     if(f>=1){z.aim=null;finish(true,actors[0])}
    }
    if(t>=z.until&&!z.resolved&&!z.aim)finish(false)
    else if(!z.resolved&&t>z.until-1.45&&!z.deadline){tone('danger',X);z.deadline=true}
   }
   animate()
   if(z.reward&&z.reward.time<=t){text(z.reward.x*W,z.reward.y*H,'+'+z.reward.value,ice);z.reward=null}
   for(let e of z.blasts)if(!e.sent&&e.t<=t){showBlast(e);e.sent=true}
  }
  return actors
 }
 return {frame,fire,get targets(){return points},status:()=>z.done?'':z.resolved?tr(firstHints.tank):tr(firstHints[hint]),grade:()=>z.won===z.total?z.miss?1:2:z.won*2>z.total?1:0}
}
