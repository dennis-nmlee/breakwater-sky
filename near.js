// Twenty-four seconds of work in each flight leg. Instruments live in a
// 300 x 150 optical plane; sights follow the current 3D projection instead.
function nearFlight(c){
 const {i,b,part:p,host:H,tr,say,fx,stash:S,info:F}=c
 const id=i*5+b,pi=Math.PI,{abs,sin,cos,round,min,max}=Math
 let U=0,loop=()=>{},end='',tools=[],last=-1,deck,wire
 
 const el=(tag,cl,par=H)=>{let a=document.createElement(tag);a.className=cl;par.append(a);return a}
 const ok=()=>{c.report(end);c.finish(S.err?1:2)}
 const save=(tone='lock')=>{fx(tone);c.save();loop(U)}
 function bad(a,reset=false){
  S.err=true;if(reset)S.t=0
  a?.animate?.([{background:'#9e3337',color:'white'},{outline:'3px solid #ff7b52'},{outline:'none'}],{duration:520})
  save('miss')
 }
 const set=(v,tone)=>{S.t=v;save(tone)}
 function task(text,result){say(text);end=result}
 const tint='#89ffe5',amber='#ffc477',red='#ff805e'
 const line=(d,col=tint,w=2,s='')=>'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+s+'/>'
 const dot=(x,y,r=4,col=tint)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>'
 const label=(x,y,m,col='#fff',sz=13)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+col+'" font-size="'+sz+'">'+tr(m)+'</text>'
 const shade=(x,y,w,h,col='#b6fff121')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+col+'"/>'
 const many=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
 function board(){
  if(!deck){
   deck=el('div','instrument')
   deck.innerHTML='<svg viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true"></svg>'
   wire=deck.firstChild
  }
  return deck
 }
 function draw(s){board();if(wire._s!==s){wire.innerHTML=s;wire._s=s}}
 function move(a,x,y){
  a.style.left=x+'%';a.style.top=y+'%'
 }
 function locate(a,x,y){move(a,x/3,y/1.5)}
 function key(x,y,text,f,w=54,type=''){
  const a=el('button','key '+type,board())
  locate(a,x,y)
  a.style.width=(w/3)+'%';a.textContent=tr(text)
  a.onclick=()=>f(a)
  tools.push(a);return a
 }
 function keys(list,f,y=116){
  let w=288/list.length
  return list.map((v,j)=>key(150+w*(j-(list.length-1)*.5),y,v,a=>f(j,a),w-7))
 }
 function sight(title,f,type=''){
  let a=el('button','hudSight '+type)
  a.innerHTML='<span>'+tr(title)+'</span>';a.onclick=()=>f(a);tools.push(a);return a
 }
 function track(a,r,x=.5,y=.55){
  move(a,100*max(.12,min(.88,r?.visible?r.x:x)),100*max(.26,min(innerHeight<470?.62:.72,r?.visible?r.y:y)))
 }
 function mark(a,v){a.classList.toggle('lit',!!v);a.setAttribute('aria-pressed',!!v)}
 const glass='stroke-dasharray="4 6"'
 const surge=(u,r=2)=>.5-.5*cos(2*pi*u*r)
 const craft=(x,y,col=tint)=>line('M'+(x-22)+' '+(y-4)+'h44l-10 10h-25z m10 -3v-8h18v8m-11 -8v-6',col,2.6)
 const aim=(x,y,r=14,col=tint)=>line('M'+(x-r)+' '+y+'h'+r*2+'M'+x+' '+(y-r)+'v'+r*2,col)+dot(x,y,4,col)
 const onOff=(j,a,goal)=>{
   let n=(S.t||0)^(1<<j)
   if(n===goal)ok();else set(n)
 }
 function hardware(v,y=116){
  return line('M28 '+y+'H272','#7ca0b3',1)+many(13,j=>line('M'+(30+j*20)+' '+(y-5)+'v10',j%3?'#87aec3':'#edf7ff',j%3?1:2))+dot(30+240*v,y,6)
 }
 if(id===0){
  if(!p){
   task('Tap the ambulance to open its radio|轻点救护车接通无线电|撳救護車接通對講機','Medics on air|已接通医护|接通咗救護員')
   let a=sight('MED 07',()=>{fx('lock');ok()},'follow')
   loop=()=>track(a,F.convoy)
  }else{
   task(c.choice>0?'Flag the red lane for the roadblock log|标出封路的红灯车道|標低封路嘅紅燈行車線':'Clear the next junction. Tap the red signal|清空下个路口，点红灯|撳紅燈，清空前面個路口','Junction cleared|路口已清空|路口已經清空')
   let lanes=[-1,0,1].map(j=>sight(j===0?'×':'↑',a=>j===0?ok():bad(a),'signal '+(j?'go':'stop')))
   loop=u=>lanes.forEach((a,j)=>move(a,(F.convoy?.x||.5)*100+(j-1)*(14+6*surge(u,1)),34+sin(u*9)*2))
   if(c.choice>0)end='Closure logged|封路已记录|記低咗封路'
  }
 }else if(id===1){
  task(p?'Cancel the duplicate order, keep the original|撤回重发的命令，保留原件|取消重發嗰個，留低原本嗰個':'Cut the interference. Tap the red line or its number|点红色线路或它的号码切断干扰|撳紅線或者佢個號碼截斷干擾',p?'Duplicate stopped|重复指令已撤|重複指令已撤':'Channel clear|频道畅通|頻道暢通')
  if(!p){
   let a=keys(['01','07','09'],(j,k)=>j===2?ok():bad(k))
   wire.style.pointerEvents='auto';wire.style.cursor='crosshair'
   wire.onclick=e=>{
    const r=wire.getBoundingClientRect(),x=(e.clientX-r.x)*300/r.width,y=(e.clientY-r.y)*150/r.height
    if((x>141&&x<272&&abs(y-64)<19)||(abs(x-246)<24&&y>=62))ok()
    else bad(a[x<105?0:1])
   }
   loop=u=>draw(label(150,20,'MED 07',tint)+line('M54 87V27m96 60V27M246 87V64H150V38',red,4)+line('M54 87V27m96 60V27',tint,4)+dot(246-96*(u*4%1),64,6,amber)+dot(150,42,6))
  }else{
   if(c.choice<0){
    task('Check the roster. Cancel the recall with the wrong badge.|核对值班表，撤销工号不符的召回令|對一對更表，取消職員編號唔啱嗰張召回令','Medics staying|医护留下|救護員留低')
    const pairs=['07 · K07','12 · A20','25 · R16']
    draw(label(73,17,'Roster|值班表|更表',tint,15)+label(220,17,'Recalls|召回令|召回令',amber,15)+
     line('M145 8V142','#47677b')+many(3,j=>label(73,48+42*j,pairs[j],'#fff',16)))
    ;[pairs[2],'07 · A20',pairs[1]].forEach((v,j)=>{
     key(220,43+42*j,v,k=>j===1?ok():bad(k),130).style.minHeight='min(26%, 42px)'
    })
   }else{
   for(let j=0;j<3;j++)key(213,27+j*48,['K07 · 01','A20 · 02','K07 · 03'][j],a=>j===2?ok():bad(a),148)
   draw(many(3,j=>label(63,32+j*48,'21:13:0'+[1,2,5][j],j===0?tint:'#fff')))
   }
  }
 }else if(id===2){
  task(p?'Turn the aerial toward the strongest signal|把天线转向最强信号|將天線轉向最強訊號':'Tune the radio to 156.8 MHz|把电台调至156.8兆赫|較到156.8 MHz',p?'Ming found|定位到阿明|搵到阿明':'Boat radio live|海事电台已接通|海事電台已通')
  if(!p){
   keys(['− 0.1','+ 0.5','+ 0.2'],(j,a)=>{let v=(S.t||0)+[-1,5,2][j];if(v===4)ok();else if(v>9||v< -3)bad(a,true);else set(v,'scan')})
   loop=()=>draw(label(150,43,(156.4+(S.t||0)/10).toFixed(1)+' MHz',tint,26)+hardware(((S.t||0)+3)/12,68)+dot(170,68,3,amber))
  }else{
   let ax=[-1.2,-.6,0,.6,1.2]
   ax.forEach((r,j)=>key(150+121*sin(r),133-103*cos(r),'•',a=>j===3?ok():bad(a),48))
   loop=u=>draw(many(5,j=>{const r=ax[j];let len=[20,42,53,78,40][j]+6*sin(13*u+j);return line('M150 137l'+(len*sin(r))+' '+(-len*cos(r)),j===3?tint:amber,6)})+dot(150,137,6))
  }
 }else if(id===3){
  task(p?'Signal the pier. Send R for received, short, long, short|向码头发出收到信号，短、长、短|打燈畀碼頭表示收到，短、長、短':'Which torch flashes twice in a row?|哪支手电连续闪两下？|邊支電筒連閃兩下？',p?'Pier notified|已通知码头|通知咗碼頭':'Family located|家属已定位|搵到屋企人')
  if(!p){
   if(c.rush){
    say('Monitor the pier camera. Which torch flashes twice?|从码头画面找连闪两下的电筒|喺碼頭畫面搵閃兩下嗰支電筒')
    const ls=keys(['A','B','C'],(j,a)=>j===0?ok():bad(a))
    loop=u=>draw(many(3,j=>{
     let k=u*4%1,lit=k<.14||j===0&&k>.25&&k<.39||j===2&&k<.66
     mark(ls[j],lit)
     return shade(19+j*96,65,70,20)+dot(54+96*j,31,9,'#dbb693')+shade(40+j*96,42,28,24,'#b97234')+dot(72+96*j,36,lit?12:4,lit?'#fff9ce':'#405163')
    }))
   }else{
   let ls=[0,1,2].map(j=>sight(['A','B','C'][j],a=>j===0?ok():bad(a),'torch'))
   loop=u=>ls.forEach((a,j)=>{let q=F.torches?.[j]
   if(q?.visible){a.classList.add('mounted');move(a,100*q.x,100*max(.2,q.y-43/innerHeight))}
   else move(a,22+28*j,42+sin(u*8+j)*6)
   let k=u*4%1;mark(a,k<.14||j===0&&k>.25&&k<.39||j===2&&k<.66)})
   }
  }else if(c.choice>0){
   task('Rebuild the hull number. Tap the first and second flash counts.|按先后顺序点两组闪光次数，还原船号。|順住兩組閃光次數撳返個船號。','Hull 26 confirmed|已核实26号船|確認係26號船')
   keys(['6','2','4','8'],(j,a)=>{if(j!==(S.t?0:1))bad(a,true);else if(S.t)ok();else set(1)})
   loop=()=>draw(label(150,29,S.t?'2  _':'_  _',tint,24)+many(8,j=>dot(j<2?42+21*j:109+(j-2)*25,65,6,j<2?tint:amber)))
  }else{
   keys(['•','━━'],(j,a)=>{let k=S.t||0;if(j!==[0,1,0][k])bad(a,true);else if(k===2)ok();else set(k+1,'tap')})
   loop=()=>draw(many(3,j=>j===1?line('M122 40h56',S.t>j?tint:amber,9):dot(80+j*70,40,7,S.t>j?tint:amber))+line('M68 66h164l-9 -6',tint))
  }
 }else if(id===4){
  if(c.rush&&!p){
   task('Pick out Ferry 26 on the pier camera|从码头画面找26号渡轮|喺碼頭畫面搵26號渡輪','Pier camera live|码头画面已接通|連到碼頭鏡頭')
   let a=[0,1,2].map(j=>key(0,0,[26,29,62][j]+'',k=>j?bad(k):ok(),56))
   loop=u=>{a.forEach((k,j)=>locate(k,55+j*94,49+17*sin(u*9+j)));draw(many(3,j=>craft(55+j*94,95+17*sin(u*9+j))))}
  }else if(!p){
   task('Lock onto Ferry 26 as it leaves the pier|飞过码头后锁定26号渡轮|過咗碼頭鎖定26號渡輪','Ferry in sight|目视确认渡轮|見到架渡輪')
   const a=sight('26',()=>ok(),'follow')
   loop=()=>track(a,F.ferry,.49,.49)
  }else{
   task('Plot the next echo along the dotted course|沿虚线航向预测下一个回波|沿虛線估下一個回波','Course fixed|航向已定|定咗航向')
   let j=0
   for(let [x,y] of [[127,30],[220,40],[244,117]]){let n=j++;key(x,y,'+',a=>n===1?ok():bad(a),49,'round')}
   loop=u=>draw(line('M20 140L180 60',tint,2,glass)+many(3,j=>dot(40+j*45,130-j*22.5,4))+craft(80+u*85,110-u*42.5))
  }
 }else if(id===5){
  task(p?'Catch the gate before the two leaves touch|闸门合上前卡住两扇门|兩邊合埋前頂住道閘':'Set both brake shoes against the gate|在闸门两侧各落一块制动闸瓦|喺兩邊落閘瓦',p?'Gap held|缝隙保住了|頂住咗':'Brakes set|制动已上|落咗煞掣')
  if(!p){
   let a=keys(['▶','◀'],(j,k)=>onOff(j,k,3),75)
   loop=()=>{a.forEach((k,j)=>{mark(k,(S.t||0)&(1<<j));k.style.width='23%'});draw(shade(132,9,36,132,'#6991a7')+line('M150 10V140','#ccc',2,glass)+many(2,j=>shade(99+86*j,54,16,42,(S.t||0)&(1<<j)?tint:amber)))}
  }else{
   key(150,116,'▐ ◀  ▶ ▌',a=>surge(U,2)>.59&&surge(U,2)<.98?ok():bad(a),130)
   loop=u=>{let r=surge(u,2);draw(shade(0,10,56+88*r,70)+shade(244-88*r,10,56+88*r,70)+line('M110 12v66M190 12v66',amber,2,glass)+label(150,50,r>.59&&r<.98?'NOW|现在|而家':'↔',tint,16))}
  }
 }else if(id===6){
  task(p?'Pop the flare above the towline|在拖缆上方引爆照明弹|喺拖纜上面放照明彈':'Pick a launch arc. Let the wind carry it right|选发射角度，风会把照明弹吹向右侧|向右吹，揀條啱嘅拋物線',p?'Towline lit|拖缆已照亮|照住條纜':'Flare away|照明弹已发射|打咗照明彈')
  if(!p){
   keys(['↖','↑','↗'],(j,a)=>j===0?ok():bad(a))
   loop=u=>draw(many(3,j=>line('M150 88 Q'+(61+j*71)+' -30 '+(119+j*70)+' 78',['#fff',amber,tint][j],1.9,glass))+craft(119,77)+label(233,19,'→ 8 m/s',amber))
  }else{
   task('Set the fuse to burn out before it reaches the tug, 5 seconds away. Use the longest safe burn.|5秒后到达拖船，选能提前熄灭的最长燃时|5秒後去到拖船，揀會提早熄嘅最長燃燒時間','Towline lit|拖缆已照亮|照住條纜')
   keys(['2 s','6 s','4 s'],(j,k)=>j===2?ok():bad(k))
   loop=u=>draw(craft(46,63)+craft(254,63)+line('M68 64Q150 75 232 64')+dot(44+200*(u*2%1),27,8,amber)+label(153,52,'5 s'))

  }
 }else if(id===7){
  task(p?'Send a vest to the swimmer drifting away|给正在漂远的人送救生衣|畀漂走緊嗰個救生衣':'Split the six jackets between the two decks|按两层人数分配六件救生衣|照兩層人數分六件救生衣',p?'Jacket delivered|救生衣已送达|送到救生衣':'Decks supplied|甲板已补给|送到甲板')
  if(!p){
   task('Send each pack to a deck. One vest per person.|分配三包救生衣，每人一件。|分三包救生衣，每人一件。','Decks supplied|甲板已补给|送到甲板')
   const packs=[3,2,1]
   const send=(j,a)=>{
     const count=S.loads||[0,0],v=packs[S.t||0]
     if(count[j]+v>[4,2][j]){S.loads=[0,0];bad(a,true);return}
     count[j]+=v;S.loads=count
     if(S.t===2)ok();else set((S.t||0)+1,'pick')
   }
   ;[0,1].forEach(j=>key(240,40+j*73,j?'Below|下层|下層':'Top|上层|上層',a=>send(j,a),95))
   loop=()=>draw(shade(4,39,52,72)+label(30,80,'×'+packs[S.t||0],tint,20)+many(2,j=>line('M71 '+(65+j*70)+'h106',tint)+many(j?2:4,k=>dot(86+k*26,39+j*70,9,k<(S.loads?.[j]||0)?tint:amber))))
  }else{
   const a=[0,1,2].map(j=>key(40,30+j*45,'≈',k=>j===1?ok():bad(k),45,'round'))
   loop=u=>{a.forEach((k,j)=>locate(k,j===1?151+117*u:120-51*u+j*29,28+j*46));draw(line('M58 8v134',amber,8)+many(3,j=>line('M82 '+(28+j*46)+'h189','#7db6da',1,glass)))}
  }
 }else if(id===8){
  task(p?'Black out the two lamps outside the channel|关掉航道外的两盏灯|熄咗航道外邊兩盞燈':'Choose the heading from the near green lamp to the far amber lamp|从近处绿灯飞向远处黄灯，选航向|由近嘅綠燈飛去遠嘅黃燈，揀航向',p?'Harbour marked|航道已标明|標明咗航道':'On the leading line|航向已校正|對準咗航道')
  if(!p){
   const a=keys(['↖','↑','↗'],(j,k)=>j===2?ok():bad(k))
   loop=u=>draw(line('M148 93L170 62L194 25',tint,2,glass)+dot(194,25,10,amber)+dot(170,62,7)+label(66,32,'N',tint,16)+line('M66 41v36',tint))
  }else{
   const a=keys(['✦','✦','✦','✦'],(j,k)=>j===0||j===3?onOff(j,k,9):bad(k),77)
   loop=()=>{a.forEach((k,j)=>{k.style.opacity=(S.t||0)&1<<j?.38:1});draw(line('M122 6L70 142M178 6L230 142',tint,3))}
  }
 }else if(id===9){
  task(p?'Secure opposite hooks across the sling|对角扣紧吊带|扣實對角兩邊嘅吊帶':'Lower the moving hook over the orange cradle|吊钩摆到橙色担架上方时放下|個鈎去到橙色擔架上面就落鈎',p?'Load secure|已固定载荷|扣好咗':'Hook engaged|已挂钩|扣咗鈎')
  if(!p){
   let a=key(0,0,'J',k=>abs(150+102*sin(11*U)-99)<38?ok():bad(k),50,'round')
   loop=u=>{let x=150+102*sin(11*u);locate(a,x,58);draw(line('M150 0L'+x+' 57')+shade(61,108,76,29,amber)+line('M'+x+' 85v55','#fff',2,glass))}
  }else{
   for(let j=0;j<4;j++)key(59+182*(j%2),34+82*(j>>1),'⊕',a=>{let n=S.t||0;if(!n)set(1+j);else if(n+j===4)ok();else bad(a,true)},53)
   loop=()=>{tools.forEach((k,j)=>mark(k,S.t===1+j));draw(shade(60,31,180,88)+line('M59 34L241 116M241 34L59 116',amber,2,glass))}
  }
 }
 else if(id===15){
  if(!p){
   task('Move the right half to line up the torn plate image.|移动右半张照片，拼好车牌|郁右邊半張相，拼返個車牌','Plate fixed|车牌已辨认|睇清車牌')
   const shift=step=>{
    const n=(S.offset??2)+step
    if(!n)return ok()
    if(n>3)return bad(tools[1])
    S.offset=n;save('scan')
   }
   key(255,43,'↑',()=>shift(-1),62)
   key(255,105,'↓',()=>shift(1),62)
   const edge='l-10 14 12 10 -9 13 7 13'
   const ink='#13263c'
   loop=()=>draw('<g transform="translate(0 31)">'+
    '<path d="M107 0'+edge+'H21V0Z" fill="#ffdc89"/>'+dot(32,25,3,ink)+label(68,36,'M',ink,30)+
    '<g transform="translate(0 '+14*(S.offset??2)+')">'+
    '<path d="M116 0'+edge+'H204V0Z" fill="#ffdc89"/>'+dot(193,25,3,ink)+label(155,36,'82',ink,30)+'</g></g>')
  }else{
   task('Keep the white van in view as the feeds swap|镜头交换后，选回白色货车|鏡頭調位，跟返白色貨車','Van tracked|已跟踪货车|跟實架車')
   let arr=[0,1,2].map(j=>key(0,0,['07','82','48'][j],a=>U<.41?fx('tap'):j===1?ok():bad(a),68))
   loop=u=>{
    const r=min(1,max(0,(u-.18)*4.5))
    arr.forEach((a,j)=>{locate(a,58+92*(j+[-0,1,-1][j]*r),81+(j-1.5)*(j?64:0)*sin(r*pi));a.textContent=u<.17?['07','82','48'][j]:'?';mark(a,u<.17&&j===1)})
    draw(label(150,21,r<1?'M 82':'M 82  ?',tint,18))
   }
  }
 }else if(id===16){
  if(!p){
   task('Switch the scooter onto the clear side before the fork|到岔路前让摩托车转入无障碍车道|未到岔路前指電單車去冇箱嗰邊','Rider warned|已警告骑手|提咗騎手')
   let side=c.choice>0?1:0
   const alert=j=>{if(j!==side)return bad(tools[j]);if(U<.82)return ok();c.finish(0)}
   key(255,35,'↗',()=>alert(0),64)
   key(255,116,'↘',()=>alert(1),64)
   loop=u=>{
     let x=21+min(.82,u)*121
     draw(line('M0 75H125L181 35H214M125 75L181 115H214',tint,4)+shade(166,side?16:96,39,39,amber)+line('M166 '+(side?16:96)+'l39 39m0 -39l-39 39','#613c16')+dot(x,74,11)+line('M'+(x-18)+' 74h34',tint,6)+dot(x-3,74,5,'#0b2037'))
   }
  }else{
   task('Crop the crate, leaving the rider out of the photo|选择只框住箱子的画面|影個箱，唔好影埋司機','Crate isolated|已拍下货箱|影低咗個箱')
   keys(['A','B','C'],(j,a)=>j===2?ok():bad(a))
   draw(many(3,j=>shade(16+96*j,12,77,64)+dot(35+[0,6,-38][j]+96*j,40,6,j<2?red:'transparent')+line('M'+(35+96*j)+' 50v13',j<2?red:'transparent',7)+shade(65+96*j-12*(j===2),35,22,24,amber)))
  }
 }else if(id===17){
  task(p?'Clear the van through the open pair of booms|找两道栏杆同时抬起的车道|揀前後兩閘都開咗嘅線':'Lift the barriers from the runway back to the van|从跑道开始，依次抬杆到货车|由跑道向貨車逐道開閘',p?'Runway clear|跑道已清空|跑道清咗':'Access open|通道已开|開咗通道')
  if(!p){
   let bars=[0,1].map(j=>key(150,42+69*j,'▰ ━━━━━━',a=>(S.t||0)!==j?bad(a):j?ok():set(1,'open'),112))
   loop=()=>{bars[0].style.opacity=S.t?.19:1;draw(line('M64 0v150M236 0v150','#adbcca')+label(150,16,'RWY 16')+label(150,146,'M 82',amber))}
  }else{
   let pass=j=>sin(U*11+2.094*j)>.2&&sin(U*11+2.094*j+1.04)>.2
   keys(['↑','↑','↑'],(j,a)=>pass(j)?ok():bad(a))
   loop=u=>draw(many(3,j=>many(2,k=>{let x=27+j*96,y=38+k*40;return line('M'+x+' '+y+(sin(u*11+2.094*j+1.04*k)>.2?'v-29':'h55'),sin(u*11+2.094*j+1.04*k)>.2?tint:red,5)})))
  }
 }else if(id===18){
  if(!p){
   task('Detach the open speaker before you answer|先断开外放，再接听|熄咗揚聲器先聽電話','Private line|已转私线|轉咗私線')
   const a=key(225,53,'PA',()=>set(1,'tap'),76)
   key(84,106,'Answer|接听|接聽',k=>S.t?ok():bad(k),113)
   loop=()=>{a.style.opacity=S.t?.36:1;draw(line('M84 81V52h'+(S.t?39:110),S.t?tint:red,4)+dot(84,52,10)+label(82,24,'M 82'))}
  }else{
   task('Mask the name but leave the invoice number audible|遮去人名，保留单号|遮個名，留返單號','Name protected|姓名已保护|保住個名')
   let a=key(0,53,'CHAN|陈|陳',ok,79)
   key(210,104,'18651',k=>bad(k),106)
   loop=u=>{locate(a,132+88*sin(10*u),45);draw(many(41,j=>{let l=8+9*cos(j+12*u);return line('M'+(10+7*j)+' '+(84-l)+'v'+(2*l),'#9ef6df80')}))}
  }
 }else if(id===19){
  if(!p){
   task('Keep the fragile pump upright. Turn the pallet, then secure it.|转动托盘，让水泵箭头朝上，再锁定。|轉托盤，水泵箭嘴向上先鎖實。','Pump secured|水泵已固定|鎖好水泵')
   key(42,78,'↻',()=>set(((S.t||0)+1)%4),58)
   key(255,78,'Lock|固定|鎖實',k=>S.t===2?ok():bad(k),72)
   loop=()=>draw('<g transform="rotate('+(180+90*(S.t||0))+' 144 75)">'+shade(87,20,114,110,'#95572f')+line('M98 20V130M190 20V130',amber,7)+line('M144 106V41M123 62L144 41L165 62','#fff',6)+'</g>')
  }else{
   task('Lock the freight door. Move the bolts to their dotted slots.|合上货舱门，让锁销对准各自的槽位。|閂貨艙門，將鎖銷對準啱嘅槽位。','Freight locked|货舱已锁|鎖好貨艙')
   const pins=()=>S.pins||[0,1],adjust=(j)=>{
    let a=S.pins=pins();a[j]=(a[j]+(j?2:1))%3
    if(a[0]===1&&a[1]===0)ok();else save('lock')
   }
   ;[0,1].forEach(j=>key(45+j*211,73,j?'↑':'↓',()=>adjust(j),63))
   loop=()=>draw(line('M150 5V145',amber,3)+many(2,j=>{
    const y=29+46*pins()[j],z=j?29:75
    return shade(j?100:156,z-11,44,22,'#0a1323')+line('M'+(j?102:158)+' '+z+'h41',tint,3,glass)+shade(j?141:79,y-9,80,18,y===z?tint:amber)
   }))
  }
 }else if(id===20){
  if(!p){
   task('Follow the barge line back to its valve|沿驳船管线找到阀门|跟住躉船條喉搵個掣','Valve located|已定位阀门|搵到個掣')
   keys(['A','B','C'],(j,a)=>j===2?ok():bad(a))
   draw(craft(53,26)+line('M53 34v17H245v36M53 87v-18h96v-34M150 87V69h55V18',tint,3)+dot(150,18,5,amber)+dot(205,16,5,amber))
  }else{
   task('Fit a valve to vent the barge and block the inlet.|安装阀门，给驳船泄压并切断进水|揀個掣幫躉船洩壓兼截住入水','Circuit drained|管路已排空|喉管放晒水')
   draw(label(150,19,'Inlet|进水|入水',red,15)+line('M150 28V40',red,7)+
    label(54,44,'Barge|驳船|躉船',amber,15)+craft(54,68,amber)+line('M81 62H126',amber,7)+
    label(245,44,'Vent|泄压口|放氣口',tint,15)+line('M174 62H264l-8 -8m8 8l-8 8',tint,5)+
    shade(127,39,46,45,'#284456')+label(150,70,'?','#fff',20))
   const routes=['M11 22H34V5','M57 22H34V5','M11 22H57']
   keys(['A','B','C'],(j,k)=>j===2?ok():bad(k)).forEach((k,j)=>{
    k.setAttribute('aria-label',tr(['Barge to inlet|驳船接进水口|躉船駁入水口','Inlet to vent|进水口接泄压口|入水駁放氣','Barge to vent|驳船接泄压口|躉船駁放氣'][j]))
    k.innerHTML='<svg viewBox="0 0 68 32" width="66" height="31">'+line(routes[j],'#fff',6)+dot(34,5,4,red)+dot(11,22,4,amber)+dot(57,22,4,tint)+'</svg>'
   })
  }
 }else if(id===21){
  if(!p){
   task('Set a richer fuel mix. Two fuel drops per air unit|调浓混合气，每份空气配两滴燃油|每份空氣要兩滴油','Engine steady|发动机稳定|引擎穩定')
   keys(['+ F','+ A','↺'],(j,a)=>{if(j===2){S.f=0;S.a=0;save();return}if(j)S.a=(S.a||0)+1;else S.f=(S.f||0)+1;if(S.f===2&&S.a===1)ok();else if(S.f>2||S.a>1){S.f=0;S.a=0;bad(a)}else save('tap')})
   loop=()=>draw(label(78,23,'F · Fuel|F · 燃油|F · 油')+label(221,23,'A · Air|A · 空气|A · 空氣')+many(2,j=>dot(59+j*35,57,12,S.f>j?amber:'#526b7f'))+dot(221,57,12,S.a?tint:'#526b7f'))
  }else{
   task('Turn the propeller the way the water pushes it|顺水流方向启动螺旋桨|順住水流開螺旋槳','Propeller turning|桨叶已转动|隻槳轉緊')
   let j=+!!(c.choice>0)
   key(49,75,'↺',a=>j?ok():bad(a),67)
   key(251,75,'↻',a=>j?bad(a):ok(),67)
   loop=u=>draw(many(3,n=>{let r=n*2.094+u*(j?-4:4);return line('M150 75l'+42*cos(r)+' '+42*sin(r),tint,12)})+dot(150,75,11,amber)+label(150,16,j?'←  ←':'→  →','#fff',20))
  }
 }else if(id===22){
  if(!p){
   task('Raise a ladder outside both gates’ swing arcs.|选一架升起后不会碰到两扇闸门的梯子|揀架升起時唔會撞到兩扇閘嘅梯','Ladder raised|扶梯已升起|升咗梯')
   keys(['I','II','III'],(j,k)=>j===1?ok():bad(k))
   const gate=(x,d,u)=>{
    const angle=1.55*surge(u,2)
    return '<g transform="translate('+x+' 12) scale('+d+' 1)">'+
     '<path d="M0 0H81A81 81 0 0 1 0 81Z" stroke="'+red+'" fill="#e55c3940" stroke-dasharray="3 3"/>'+
     line('M0 0L'+81*cos(angle)+' '+81*sin(angle),red,5)+dot(0,0,6,amber)+'</g>'
   }
   loop=u=>draw(many(3,j=>'<g transform="translate('+(54+j*96)+' 0)">'+
    line('M-10 22V85M10 22V85'+many(5,n=>'M-10 '+(30+n*12)+'h20'),tint,3)+
    line('M-16 86H16',amber,4)+'</g>')+gate(16,1,u)+gate(284,-1,u+.12))
  }else{
   task('Cut power at the foot of the lit ladder|切断亮灯梯子下方的电源|熄著燈條梯下面嘅電掣','Motor stopped|电机已停|停咗摩打')
   let active=()=>round(U*4)%3
   keys(['I','II','III'],(j,a)=>active()===j?ok():bad(a))
   loop=()=>draw(many(3,j=>{let x=52+j*96;return line('M'+(x-14)+' 82V25h28v57m0 -12h-28m0 -15h28m0 -15h-28',active()===j?tint:'#5c758b',3)+dot(x,14,7,active()===j?amber:'#405771')}))
  }
 }else if(id===23){
  if(!p){
   task('Find the swimmer moving against the current|找到逆流游动的人|搵逆流游緊嗰個','Swimmer spotted|已发现游泳者|搵到人')
   let a=[0,1,2].map(j=>key(0,0,'●',k=>j===2?ok():bad(k),47,'round'))
   loop=u=>{a.forEach((k,j)=>locate(k,j===2?269-221*u:37+203*u,25+49*j));draw(many(26,j=>line('M'+((73*j+405*u)%310-10)+' '+(8+j*23%136)+'l17 0l-4 -3','#80ddef',1)))}
  }else{
   task('Tap the drone to arm it. Drop the float upstream of the swimmer.|点无人机准备投放，把浮具扔到游泳者上游|撳無人機準備，喺游水嗰個人上游掟浮具','Float deployed|已投放浮具|掟咗浮具')
   c.actor('rescue')
   let a=sight('+',()=>set(1,'open'),'follow')
   const flow=el('div','drift'),dir=c.choice===1?-1:1
   flow.textContent=dir<0?'←　←　●　←　←':'→　→　●　→　→'
   const sides=[-1,1].map(j=>sight('↓',k=>j===-dir?ok():bad(k),'signal'))
   loop=()=>{
    a.hidden=!!S.t;track(a,{...F,visible:true})
    flow.hidden=!S.t;sides.forEach((k,j)=>{k.hidden=!S.t;move(k,22+j*56,65)})
   }

  }
 }else if(id===24){
  if(!p){
   task('Connect the factory to the press without a live mic|关麦后接通工厂与记者|閂咪先駁工廠去記者嗰邊','Press link ready|媒体线路已通|駁通咗')
   let m=key(150,35,'MIC',()=>set(1,'tap'),77)
   let a=keys(['Plant|工厂|工廠','Press|记者|記者'],(j,k)=>!S.t?bad(k):S.t===3-j?ok():set(2+j))
   loop=()=>{m.style.opacity=S.t?.4:1;a.forEach((k,j)=>mark(k,S.t===2+j));draw(line('M74 90V66h152v24M150 66v-6',S.t?tint:red,3))}
  }else{
   task('Catch the handover envelope by its unsealed edge|接住文件袋未封口的一边|接住文件袋未封口嗰邊','Order received|已收到指令|收到命令')
   let side=[0,1].map(j=>key(40+j*220,75,j?'◀':'▶',a=>j===+(cos(8*U)>0)?ok():bad(a),52))
   loop=u=>{let x=cos(8*u)>0?225:75;draw(shade(75,27,150,96)+line('M'+x+' 27L150 75L'+x+' 123',amber,3)+line('M'+x+' 27v96',amber,2,glass))}
  }
 }
 else if(id===30){
  if(!p){
   task('Catch two updrafts. Tap Lift as each rising column reaches the wing.|借两股上升气流爬升。气柱到达机翼时点升力。|借兩股上升氣流爬升。氣柱去到機翼就撳升力。','Cable cleared|已飞越缆绳|越過咗纜繩')
   c.actor('evade')
   const centres=[.23,.50,.77,.94]
   const at=u=>centres.findIndex(t=>Math.abs(u-t)<.077)
   const lift=key(150,119,'Lift|升力|升力',k=>{
    let n=at(U)
    if(n===-1)bad(k)
    else if(S.gust==null){S.gust=n;save('boost')}
    else if(n!==S.gust)ok()
   },107)
   loop=u=>{
    const y=S.gust==null?69:38
    mark(lift,at(u)>=0&&at(u)!==S.gust)
    draw(many(4,j=>{
      let d=150+345*(centres[j]-u)
      return shade(d-26,4,52,88,S.gust===j?'#65788a33':'#62f8ef3b')+many(3,r=>line('M'+(d-11)+' '+(22+27*r-(u*190)%18)+'l11 -9 11 9',tint,2))
    })+line('M117 '+y+'l28 -5 5 -13 5 13 28 5 -28 3 -5 8 -5 -8Z',amber,3)+label(255,126,S.gust==null?'0 / 2':'1 / 2'))
   }
  }else{
   let h=c.choice>0?17:14
   task('Tap the scale 3 m above roof height.|点选比屋顶高3米的刻度|撳高過天台3米嗰格','Altitude set|已设定高度|較咗高度')
   const tool=board()
   Object.assign(tool.style,{cursor:'crosshair',pointerEvents:'auto',touchAction:'manipulation'})
   const pos=v=>30+(v-15)*40
   draw(line('M12 59H286',tint,2)+many(7,j=>line('M'+pos(15+j)+' 46v24',amber,3)+label(pos(15+j),34,String(j+15),tint,16))+
     shade(54,86,192,57)+label(150,110,'Roof  '+h+' m|屋顶  '+h+' 米|天台  '+h+' 米',amber,17)+label(150,132,'+ 3 m'))
   tool.addEventListener('click',e=>{
     let r=tool.getBoundingClientRect(),x=(e.clientX-r.x)*300/r.width
     if(e.clientY-r.y>r.height*.57)return
     if(abs(x-pos(h+3))<=20)ok();else bad(tool)
   })
  }
 }else if(id===31){
  if(!p){
   task('Hear two bells. Strike back twice at the same pace|听两声钟，照间隔回敲两次|聽兩下鐘，跟住個節奏敲兩下','Bell answered|钟声已回应|回咗鐘')
   let a=key(150,86,'Ⅱ',k=>{let t=U*c.duration;if(t<1.35){fx('tap');return}if(!S.first){S.first=t;save('bell')}else if(abs(t-S.first-1)<.53)ok();else{delete S.first;bad(k)}},82)
   let n=-1
   loop=u=>{
    let f=u*c.duration,r=Math.floor(f)
    if(n!==r&&r<2){fx('bell');n=r}
    if(S.first&&f-S.first>1.57){S.err=true;delete S.first}
    mark(a,!!S.first&&abs(f-S.first-1)<.53)
    draw(label(150,23,f<1.35?'Listen|先听|聽住':!S.first?'1 s':(f-S.first).toFixed(1)+' s',tint,17)+many(2,j=>dot(51+198*j,86,17,r===j&&f-r<.45?amber:'#3f647c'))+line('M150 134H'+(150+80*min(1,(f-(S.first||r)))),amber,3))
   }
  }else{
   task('Damp the echo. Close the outer bell mouths|消除回声，封住两侧的钟口|冚住兩邊嘅鐘口消回音','Echo cut|回声已消|冇咗回音')
   const a=keys(['L','M','R'],(j,k)=>j===1?bad(k):onOff(j,k,5))
   loop=u=>draw(many(3,j=>{let x=54+j*96;let muted=S.t&1<<j;mark(a[j],muted);return line('M'+(x-20)+' 54q6 -47 20 -44q14 -3 20 44z',muted?'#9ab2bc':amber,3)+line('M'+(x-22)+' 67h44',muted?red:tint,muted?6:1+3*surge(u,7))}))
  }
 }else if(id===32){
  if(!p){
   task('Look through the moving gaps under the bridge. Find the orange coat|从桥洞缝隙中寻找橙色外套|透過橋窿搵橙色褸','Keeper found|找到守桥人|搵到守橋人')
   let a=keys(['1','2','3'],(j,k)=>j===0?ok():bad(k))
   loop=u=>draw(many(3,j=>{let x=53+96*j;return dot(x,36,7,'#fff')+shade(x-11,45,22,27,j?'#487993':amber)+shade(x-24+21*sin(u*14+j),10,46,70,'#2d4557')})+shade(3,8,294,10,'#adbac7'))
  }else{
   task('Raise the flood gauge to the wet mark, then pin it|把水尺升到水痕处后锁定|升水尺到水漬位再鎖實','Level pinned|水位已锁定|鎖定水位')
   let pin=key(237,75,'Pin|锁定|鎖住',a=>S.t===2?ok():bad(a),81)
   key(53,47,'↑',()=>set(min(3,(S.t||0)+1)),65)
   key(53,107,'↓',()=>set(max(0,(S.t||0)-1)),65)
   loop=()=>draw(shade(99,16,82,118)+shade(99,109-26*(S.t||0),82,15+26*(S.t||0),'#44aacd')+line('M94 57h94',amber,3,glass))
  }
 }else if(id===33){
  if(!p){
   task('Pair each lookout with the opposite bank. Match the pennants|跨河配对相同形状的旗子|河兩邊同形嘅旗配對','Relay ready|接力队已就位|排好接力隊')
   for(let j=0;j<4;j++)key(47+206*(j%2),39+71*(j>>1),j===0||j===3?'◆':'▲',a=>{
    let x=S.t||0;if(x&1<<j)return
    if(x===15-(1<<j))return ok()
    if(x&&x!==9&&x!==6&&!(x&1<<(3-j)))return bad(a,true)
    set(x|(1<<j))
   },64)
   loop=()=>{tools.forEach((a,j)=>mark(a,S.t&1<<j));draw(line('M132 0q-40 54 -18 150M184 0q-40 54 -18 150')+(S.t&9?line('M47 39L253 110',amber,1.5,glass):'')+(S.t&6?line('M47 110L253 39',amber,1.5,glass):''))}
  }else{
   task('Test the relay. Pass the flag downhill without skipping a station|测试接力，顺坡传旗，别漏站|順坡傳旗，唔好跳站','Network trained|接力试验成功|接力成功')
   let a=[[43,28],[113,84],[195,55],[259,121]].map(([x,y],j)=>key(x,y,[82,48,68,27][j]+' m',k=>j!==[0,2,1,3][S.t||0]?bad(k,true):j===3?ok():set((S.t||0)+1),65))
   loop=()=>{a.forEach((k,j)=>mark(k,[0,2,1,3].indexOf(j)<S.t));draw(line('M6 26L78 42L127 101L196 70L293 142',amber))}
  }
 }else if(id===34){
  if(!p){
   task('Extend the aerial until both ranger links are live|让两条巡护线路都接通|拉高天線，駁通兩條線','Rangers linked|已联络巡护员|聯絡到巡護員')
   let a=key(150,119,'↑',()=>S.t?ok():set(1,'scan'),66)
   loop=u=>draw(line('M150 97V'+(S.t?48:81),amber,4)+dot(150,S.t?48:81,6)+many(2,j=>{let x=44+j*212,y=56-j*34;return line('M'+x+' 77V'+y,tint,3)+dot(x,y,7,S.t&&!j?tint:'#ff8f60')+line('M'+x+' '+y+'L150 '+(S.t?48:81),tint,2,glass)}))
  }else{
   task('Save the longer broadcast before you leave the valley|离开前保存较长的那段广播|離開前錄低長嗰段廣播','Lab address saved|实验室地址已存|記低咗地址')
   ;[0,1].forEach(j=>key(49,40+j*70,j?'B':'A',a=>j?ok():bad(a),61))
   loop=u=>draw(many(2,j=>many(12+13*j,k=>{let h=5+18*abs(cos(27*u+k*j+k));return line('M'+(103+k*7)+' '+(39+j*70-h)+'v'+(2*h),j?amber:tint,3)})))
  }
 }else if(id===35){
  if(!p){
   task('Fly through the dust. Tap the clear gap in the sky|点沙尘之间的天空缺口飞出去|撳沙塵中間片天空飛出去','Dust avoided|已避开沙尘|避開咗沙塵')
   const sky=el('div','dustSky')
   sky.innerHTML='<svg viewBox="0 0 300 90" preserveAspectRatio="none">'+many(2,k=>'<g>'+many(53,j=>dot((k?1:-1)*(14+(j*47%239)),(j*37)%90,9+j%9,j%2?'#b46e37c9':'#f8cd89d9'))+'</g>')+'</svg>'
   const wall=[...sky.querySelectorAll('g')],gap=u=>150+72*sin(7*u-.8)
   sky.onclick=e=>{
    const r=sky.getBoundingClientRect(),v=300*(e.clientX-r.left)/r.width
    if(abs(v-gap(U))<43)ok();else bad(sky)
   }
   loop=u=>wall.forEach((g,j)=>g.setAttribute('transform','translate('+(gap(u)+(j?39:-39))+' 0)'))
  }else{
   task('Protect the bus by closing only the windward shutters|只关迎风面的百叶窗保护巴士|淨係閂當風嗰邊嘅窗','Bus shielded|巴士已遮挡|架巴士有遮擋')
   key(52,77,'L',a=>c.choice>0?bad(a):ok(),67)
   key(248,77,'R',a=>c.choice>0?ok():bad(a),67)
   loop=u=>draw(shade(112,28,76,108)+many(3,j=>shade(124,52+j*23,52,16))+many(6,j=>label(21+j*50,19,c.choice>0?'←':'→',amber,19)))
  }
 }else if(id===36){
  if(!p){
   task('Tilt the mirror until the beam hits the receiver|调镜面角度，把光束引向接收器|較塊鏡，等束光照中接收器','Beam diverted|光束已转向|改咗光束方向')
   keys(['−15°','+15°'],(j,a)=>{let n=(S.t||0)+(j?1:-1);if(n===-2)ok();else if(n<=1)set(n);else bad(a)})
   loop=()=>draw(dot(25,24,10,amber)+line('M39 27L150 66L256 '+(60+(S.t||0)*21),amber,3)+shade(247,9,23,19,tint)+line('M123 '+(66+(S.t||0)*7)+'L177 '+(66-(S.t||0)*7),tint,6))
  }else{
   task('Block glare. Place a filter at right angles to the one above.|让滤光片和上方那片垂直，消除眩光|揀塊同上面嗰塊成直角嘅濾鏡','Glare cut|眩光已消除|冇咁刺眼')
   const filter=(x,y,r)=>'<g transform="translate('+x+' '+y+') rotate('+r+')">'+many(5,j=>line('M'+(-16+j*8)+' -15v30',tint,3))+'</g>'
   keys(['A','B','C','D'],(j,k)=>j===2?ok():bad(k)).forEach((a,j)=>a.innerHTML='<svg width="46" height="46" viewBox="0 0 46 46">'+filter(23,23,[45,0,-45,90][j])+'</svg>')
   loop=u=>draw(dot(150,40,31,'#9b652c')+filter(150,40,45))

  }
 }else if(id===37){
  if(!p){
   task('Fit the key with teeth opposite the empty slots|挑齿形能嵌入凹槽的钥匙|揀把啱坑紋嘅鎖匙','First key seated|首把钥匙已插入|插好第一把匙')
   keys(['A','B','C'],(j,a)=>j===1?ok():bad(a)).forEach((a,j)=>{
     a.innerHTML='<svg viewBox="0 0 74 30" width="62" height="30">'+many(3,k=>{let h=[[9,26,9],[26,9,26],[9,9,26]][j][k];return shade(9+k*19,28-h,18,h,tint)})+'</svg>'
   })
   draw(line('M93 73v-60h38v39h38v-39h38v60',amber,5)+label(150,75,'↑',tint,18))
  }else{
   task('Turn opposite ways. Left key first, then the right|反向转动，先左匙后右匙|反方向扭，左先右後','Interlock tested|联锁已测试|試好連鎖掣')
   const a=keys(['L ↺','L ↻','R ↺','R ↻'],(j,k)=>{if(!S.t)return j===0||j===1?set(j+1):bad(k);if(j===4-S.t)ok();else bad(k,true)})
   loop=()=>{a.forEach((k,j)=>mark(k,j+1===S.t));draw(many(2,j=>dot(77+146*j,43,31,'#496178')+line('M'+(77+146*j)+' 43l'+(j||!S.t?'0 -23':S.t===1?'-22 0':'22 0'),tint,5)))}
  }
 }else if(id===38){
  if(!p){
   task('Ask the operator who signed before shift change to sign again.|请交班前签字的操作员重新签字|請交更前簽咗名嗰位再簽一次','Local consent|当地已同意|當地同意咗')
   keys(['West|西岗|西崗','East|东岗|東崗'],(j,k)=>j===1?ok():bad(k))
   draw(label(150,22,'Shift change  21:00|交班  21:00|交更  21:00',amber,16)+
    many(2,j=>shade(16+j*144,32,124,53)+label(78+j*144,55,j?'20:56':'21:03',tint,18)+
     '<g transform="translate('+(45+j*144)+' 70)">'+line(j?'M0 5q36 -26 13 3l16 -9 -5 6 42 -4':'M0 4q18 -24 13 2l10 -7 -2 5 15 -6 -2 6 32 -6','#d4e5ec',2)+'</g>'))
  }else{
   task('Spend the 90 seconds. Fit both teams and a 10 s check|90秒内安排两队，留10秒复核|兩隊要喺90秒內做完，預10秒覆核','Drill passed|演练通过|演習過關')
   let a=keys(['50 s','35 s','45 s'],(j,k)=>{let n=(S.t||0)|(1<<j);if(n===6)return ok();if(n===3||n===5)bad(k,true);else set(n)})
   loop=()=>{let t=0;a.forEach((k,j)=>{mark(k,S.t&1<<j);if(S.t&1<<j)t+=[50,35,45][j]});draw(label(150,29,(80-t)+' s',tint,21)+shade(30,50,240,20)+shade(30,50,t*3,20,amber))}
  }
 }else if(id===39){
  if(!p){
   task('Tap the strip below each stud to mark both cuts.|在两颗铆钉正下方点击金属条，标出裁切位置|喺兩粒鉚釘正下方撳金屬條，標出兩個切口','Keys packed|钥匙已收好|收好鎖匙')
   const tool=board(),studs=[84,216]
   Object.assign(tool.style,{cursor:'crosshair',pointerEvents:'auto',touchAction:'manipulation'})
   loop=()=>draw(shade(18,20,264,51,'#695244')+line('M116 20V6h68v14M19 45H281','#d8b790',3)+
    shade(18,88,264,47,'#466780')+line('M21 89H279M21 133H279','#adc9db',2)+
    many(13,j=>line('M'+(18+22*j)+' 90v'+(j%3?8:17),'#d9e8f2',2))+
    studs.map((x,j)=>dot(x,45,11,amber)+dot(x,45,5,'#453022')+
     (S.t&1<<j?line('M'+x+' 59V139',tint,3)+dot(x,118,9,tint)+line('M'+(x-5)+' 118l4 4 6 -8','#17374b',2):'')).join(''))
   tool.addEventListener('click',e=>{
    let r=tool.getBoundingClientRect(),x=(e.clientX-r.x)*300/r.width
    if(e.clientY-r.y<r.height*.52)return
    let j=studs.findIndex(v=>abs(x-v)<=21)
    if(j<0)return bad(tool)
    let mask=(S.t||0)|(1<<j)
    if(mask===3)ok();else if(mask!==S.t)set(mask)
   })
  }else{
   task('Cover the whole seam with two strips. Leave no gap.|用两条胶带盖住整道接缝，不能留空隙|用兩條膠紙封實條罅，唔好漏位','Ready for Marrakech|准备前往马拉喀什|可以去馬拉喀什')
   const lengths=[[0,4],[5,8],[4,8]]
   let a=keys(['A','B','C'],(j,k)=>{
    let mask=(S.t||0)^(1<<j)
    if(mask===5)return ok()
    if(mask===3||mask===6){bad(k,true);return}
    set(mask)
   })
   loop=()=>{a.forEach((k,j)=>mark(k,S.t&1<<j));draw(line('M59 9V82M267 9V82',red,2,glass)+many(3,j=>label(28,23+j*24,'ABC'[j],tint)+shade(59+26*lengths[j][0],10+24*j,26*(lengths[j][1]-lengths[j][0]),15,S.t&1<<j?tint:amber)))}

  }
 }
 return u=>{U=u;let t=round(u*360);if(t!==last){last=t;loop(u)}}
}
