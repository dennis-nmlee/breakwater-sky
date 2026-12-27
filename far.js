/*
 * Tangier to Geneva. Every station is a different instrument.
 * No intervals or independent clocks. The same mission time drives these
 * objects, their touch geometry and the 3-D world, including after a resume.
 */
function farFlight(c){
 const p=+c.part, key=c.i*5+c.b, s=c.stash
 const {PI,sin,cos,round,abs,hypot,max,min,floor}=Math, tw=PI*2
 const A='#75f8e0',O='#ffa660',R='#ff7357',W='#f2fcfa',D='#0a1a29',B='#5186a0',G='#1b4155',J='#b5cdd2'
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 360 180')
 svg.setAttribute('class','f7scope')
 svg.setAttribute('width',360);svg.setAttribute('height',180)
 c.host.appendChild(svg)
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const rect=(x,y,w,h,color=D,r=1,k='none',a=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+color+'" stroke="'+k+'" stroke-width="'+a+'"/>'
 const disk=(x,y,r,color=D,k='none',a=1,id='')=>'<circle '+(id?'id="f7'+id+'" ':'')+'cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" stroke="'+k+'" stroke-width="'+a+'"/>'
 const line=(d,k=W,a=2,color='none',dash='')=>'<path d="'+d+'" stroke="'+k+'" stroke-width="'+a+'" fill="'+color+'" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="'+(dash||'none')+'"/>'
 const print=(x,y,val,color=W,z=16)=>'<text text-anchor="middle" x="'+x+'" y="'+(y+z*.34)+'" fill="'+color+'" font-size="'+z+'">'+(String(val).includes('|')?c.tr(val):val)+'</text>'
 const group=(x,y,art,angle=0,scale=1,id='')=>'<g '+(id?'id="f7'+id+'"':'')+' transform="translate('+x+' '+y+') rotate('+angle+') scale('+scale+')">'+art+'</g>'
 const clip=(v,lo=0,hi=1)=>max(lo,min(v,hi))
 const wing=line('M0 -25 L4 -20 6 -6 31 9 31 13 4 7 3 17 10 23 10 25 0 21 -10 25 -10 23 -3 17 -4 7 -31 13 -31 9 -6 -6 -4 -20Z',D,1,A)
 const hull=(color=W)=>line('M-12 23V-4Q-11-19 0-29Q11-19 12-4V23Z',D,1,color)+rect(-8,-8,16,20,G,2)+rect(-7,-5,14,5,D)+rect(-8,5,16,3,J)
 const home=(x,y,k=W)=>group(x,y,rect(-12,-4,24,18,k)+rect(-3,2,6,12,G)+line('M-16 -3L0 -17 16 -3Z',D,1,k))
 const person=(x,y,color=W,z=1)=>group(x,y,disk(0,-14,6,color)+line('M-10 7V-2Q-9-7 0-7T10 -2V7M0-4V7M-4 20V5H4V20',color,5),0,z)
 const chevron=(x,y,angle=0,k=A)=>group(x,y,line('M-8 5L0-3 8 5',k,3),angle)
 const water=rep(3,i=>line('M5 '+(144+i*11)+rep(12,j=>'q7 -5 14 0t14 0'),B,1.2))
 const label=(x,y,color,txt)=>rect(x-38,y-16,76,32,color,6)+print(x,y,txt,D,15)
 let t=0,done=false,body='',step=()=>{},onMap=null,redraw=false
 const controls=[]
 function button(x,y,w,h,art,fn){
   const i=controls.length
   controls.push({x,y,w,h,fn})
   return '<g role="button" tabindex="0" data-station="'+i+'">'+rect(x-w/2,y-h/2,w,h,'transparent')+art+'</g>'
 }
 const box=(x,y,txt,fn,w=70,h=44,k=A)=>button(x,y,w,h,rect(x-w/2+1,y-h/2+1,w-2,h-2,G,8,k,1.5)+print(x,y,txt,k,18),fn)
 function move(id,x,y,angle=0,z=1){svg.querySelector('#f7'+id)?.setAttribute('transform','translate('+x+' '+y+') rotate('+angle+') scale('+z+')')}
 function set(id,key,val){svg.querySelector('#f7'+id)?.setAttribute(key,val)}
 function finish(sound='lock',ok=2){
   if(done)return
   done=true
   const report={
    45:p?'Escort found|已找到护航艇|搵到護航艇':'Intercept plotted|已标出会合点|標咗會合點',
    46:p?'Escort clear|护航员已通过|護航員過咗':'Swing timed|已测定摆动周期|計好擺動時間',
    47:'Feed isolated|已隔离电源|截咗電',
    48:p?'Safe copy sealed|安全副本已封存|安全副本已封存':'Draft masked|草稿已遮盖|草稿已遮好',
    49:p?'Pouch sealed|资料袋已封|封好文件袋':'Pouch caught|绞车就绪|絞盤就緒',
    50:'Payroll checked|已核对工资|對好糧單',
    51:'Warning located|找到警告|搵到警告',
    52:'Patrol diverted|巡逻艇已转向|巡邏艇轉咗向',
    53:'Noise cancelled|噪声已抵消|消除咗雜聲',
    54:'Crew ready|人员就绪|人手齊備',
    55:'Residents alerted|居民已获警告|通知咗居民',
    56:'Market back on air|市场恢复通讯|街市收返訊號',
    57:p?'Ambulance through|救护车已通过|救護車通過咗':'Lane clear|通道已清空|通道開返',
    58:'Wings level|机翼已调平|機翼平穩',
    59:p?'Backup ready|备用电源就绪|後備電源就緒':'Timer calibrated|计时器已校准|較準計時器',
    65:'Ridge marked|已标出安全路线|標咗安全路線',
    66:p?'Clearance confirmed|已确认净空|確認夠高':'Cable stable|缆绳稳定|纜索穩定',
    67:'Outflow found|找到出水口|搵到出水口',
    68:p?'Lifeline anchored|已架设救生索|固定好救生繩':'Ice field cleared|已飞越冰区|飛過咗冰區',
    69:p?'Warning relayed|已转发警报|已傳送警報':'Wave speed logged|已记录浪速|記低浪速',
    70:p?'Overflow routed|已引流|已分流':'Drain test passed|排水测试通过|排水測試過關',
    71:'Mat placed|降落垫就位|放好降落墊',
    72:'Lorry clear|货车已移开|拖走咗貨車',
    73:p?'Audit copy kept|日志已备份|備份咗日誌':'Old order blocked|已拦截旧指令|擋住舊指令',
    74:p?'Pass located|已找到山口|搵到山口':'Drift corrected|已修正偏航|修正咗航向',
    75:'Stall flagged|已标记摊位|標低咗檔口',
    76:p?'Original secured|已保存原件|保存咗原件':'Splice flagged|已标出剪接点|標咗剪接位',
    77:p?'Owner safe|店主已脱险|檔主安全喇':'Owner located|找到店主|搵到檔主',
    78:p?'Edge lights on|梯级边灯已开|梯級邊燈開咗':'Mirrors aimed|反光镜已对准|對準咗反光鏡',
    79:p?(c.petition?'Crew aboard|队员已登机|隊員上咗機':'Passengers aboard|乘客已登机|乘客上咗機'):'Exit marked|出口已标记|標明出口'
   }
   c.report?.(report[key])
   c.fx(sound);c.finish(s.fault?1:ok)
 }
 function change(sound='tap'){
   c.fx(sound);redraw=true;c.save()
 }
 function miss(){
   s.fault=1;s.flash=t+.045;svg.classList.add('f7miss')
   c.fx('miss');c.save()
 }
 const ok=(pass,sound)=>pass?finish(sound):miss()
 function touch(x,y,i){
   if(done||!svg.isConnected)return
   const n=i==null?controls.find(a=>abs(x-a.x)<=a.w/2&&abs(y-a.y)<=a.h/2):controls[i]
   if(n)n.fn(x,y);else if(onMap)onMap(x,y)
   if(redraw&&!done){draw();frame(t)}
 }
 svg.addEventListener('pointerdown',e=>{
   e.preventDefault();e.stopPropagation()
   if(e.isPrimary===false)return
   const r=svg.getBoundingClientRect()
   touch((e.clientX-r.left)*360/r.width,(e.clientY-r.top)*180/r.height)
 })
 svg.addEventListener('keydown',e=>{
   if(e.key==='Enter'||e.key===' '){e.preventDefault();const i=e.target.getAttribute('data-station');if(i!=null)touch(0,0,+i)}
 })
 function frame(u){
   if(done)return
   t=u
   if(t>(s.flash||0))svg.classList.remove('f7miss')
   step()
 }
 s.n=s.n||0
 const say=c.say
 function draw(){
   redraw=false;body='';onMap=null;controls.length=0;step=()=>{}
   switch(key){
   case 45:{ // The approach isn't a target. Pick an intercept on the two tracks.
     if(p){
       say('Which escort keeps pace with the orange ferry?|哪条护航艇和橙色渡轮同步？|邊架護航艇跟到橙色渡輪速度？')
       body=water+rep(4,j=>line('M'+(60+j*80)+' 18V157',B,1,'none','4 8')+
         button(60+j*80,90,79,172,group(0,0,hull(j===1?O:A),0,1,'escort'+j),()=>ok(j===3,'flyby')))+
         group(0,0,line('M15 0H347',J,1.5,'none','4 5'),0,1,'level')
       step=()=>{
         const y=89+44*sin(8*t)
         move('level',0,y)
         ;[147-y,y,80-42*sin(8*t+1.7),y].forEach((v,j)=>move('escort'+j,60+80*j,v,0,j===1?1.24:.79))
       }
       break
     }
     say('Tap where our route crosses the ferry’s course.|点两条航迹的交点。|撳兩條航跡交叉嗰點。')
     const x=119,y=72,dx=1
     body=rep(5,j=>line('M12 '+(20+j*35)+'H348',G,1,'none','3 6'))+
       group(x,y,line('M'+(-103*dx)+' 62L'+(241*dx)+' -145',A,3,'none','8 8')+line('M-85 -153L85 153',O,3,'none','7 7'))+
       group(0,0,wing,0,1,'us')+group(0,0,hull(O),0,1,'ferry')+
       group(0,0,disk(0,0,24,'none',A,1.5),0,1,'rv')
     step=()=>{
       const d=82-33*t
       move('us',x-d*dx,y+.60*d,dx*59,.77)
       move('ferry',x+d*.52,y+d*.94,-29,.88)
       move('rv',x,y,0,.95+.2*sin(13*t))
     }
     onMap=(a,b)=>ok(hypot(a-x,b-y)<33,'flyby')
     break}
   case 46:{ // Moving crane load. Wait for the centreline to open.
     if(p){
       c.actor?.('evade')
       say('Guide the second pilot through the widest cable gap.|引导第二名飞行员穿过最宽的缆绳间隙。|帶第二位機師飛過纜索最闊嗰個空位。')
       const cables=[13,92,159,344]
       body=line('M9 12H351',J,7)+rep(4,j=>group(cables[j],14,
         line('M0 0V98',J,4)+rect(-9,87,18,14,O)+line('M0 100v8a8 8 0 1 0 8 8',O,4)))+
         rep(3,j=>{
           const x=(cables[j]+cables[j+1])/2
           return button(x,80,cables[j+1]-cables[j],115,disk(x,70,23,G,A,2)+chevron(x,70),()=>ok(j===2,'flyby'))
         })+group(180,151,wing,0,1.08)
       break
     }
     say('Time the swing. Tap the wing when the ring turns green.|测量摆动时间，绿圈亮时点飞机。|計準擺動時間，綠圈亮就撳架機。')
     const x=159
     const load=line('M0 0L-28 69H28Z',J,2)+rect(-43,67,86,38,R,2,D,2)+rep(10,i=>rect(-40+i*8,71,4,29,'#b64a35'))
     body=line('M20 11H340',J,5)+line('M25 18H340',B,2)+rect(x-18,3,36,16,D,3,O)+
       rect(143,24,74,132,'#6af4d513',6,A)+group(0,0,load,0,1,'cargo')+
       button(180,144,96,66,group(180,144,wing)+disk(180,144,31,'none',R,3,'clear'),()=>ok(clear(),'flyby'))
     const angle=()=>54*sin(t*tw*1.95),clear=()=>abs(x-180-85*sin(angle()*PI/180))>67
     step=()=>{move('cargo',x,12,angle());set('clear','stroke',clear()?A:R)}
     break}
   case 47:{ // Two suspect plugs share one feed. Follow the branch upstream.
     say('Cut the one feed powering BOTH bad switches.|切断两个故障开关共用的电源。|截斷兩個壞掣共用嗰條電線。')
     const bad=p?2:0,y=[33,90,147]
     const wire=p?['M77 33H214V90H303','M77 90H110V33H303','M77 147H248V135H303M248 135V163H303']:
      ['M77 33H246V19H303M246 33V49H303','M77 90H144V147H303','M77 147H223V90H303']
     body=rep(3,j=>line(wire[j],D,9)+line(wire[j],W,3)+
       button(46,y[j],74,50,rect(16,y[j]-19,61,38,G,7,A,2)+line('M28 '+y[j]+'h36',A,7)+disk(61,y[j],11,D,A,2),()=>ok(j===bad,'close'))+
       (j===bad?'':disk(317,y[j],14,G,B,2)))+
       rep(2,j=>disk(317,(p?135:19)+j*(p?28:30),13,R)+print(317,(p?135:19)+j*(p?28:30),'!',D,18))
     break}
   case 48:{
     if(p){
       const visible=!!s.preview
       say(visible?'The hidden text still copies. Burn in the masks.|遮住的文字还能复制。请固化遮挡。|遮咗嘅字仲複製到。撳實遮罩。':'Tap Preview to check what can still be copied.|点预览，检查哪些内容仍能复制。|撳預覽，睇吓仲複製到啲乜。')
       body=rect(13,12,179,156,'#efeada',7)+print(101,35,c.choice===1?'DESK · 08:13':'TNG · 08:13',G,17)+
         line('M29 56H167M29 63H128M29 141H142M29 148H106',B,3)+
         rep(2,j=>rect(27,75+j*30,151,25,visible?'#ffc489':D,3)+
           (visible?print(102,88+j*30,j?'+212 5…':'NADIR',D,16):''))+
         box(275,49,'Preview|预览|預覽',()=>{s.preview=true;change('scan')},143,61,visible?J:A)+
         box(275,128,'Burn in|固化遮挡|撳實遮罩',()=>visible?finish('tape'):miss(),143,61,visible?O:B)
       break
     }
     say('Mask Nadir’s name and phone in the draft.|给草稿里的名字和电话打码。|遮住草稿入面嘅人名同電話。')
     const words=['TNG · 12','NADIR','+212 5…','04:57']
     const targets=[1,2]
     body=rect(14,11,332,158,'#e6e3d4',6)+line('M35 33H203M35 38H133',G,3)+disk(312,31,11,'none','#a23432',2)+
     rep(4,j=>{
       const x=102+156*(j%2),y=73+57*(j>>1)
       return button(x,y,147,52,rect(x-72,y-23,144,46,(s.n>>j)&1?D:'#f9faf3',5,G)+
         print(x,y,(s.n>>j)&1?'////////':words[j],(s.n>>j)&1?J:G,19),()=>{
         if(!targets.includes(j))return miss()
         s.n|=1<<j
         if(targets.every(k=>(s.n>>k)&1))finish('tape')
         else change('pick')
       })
     })
     break}
   case 49:{ // Pilot leads the pouch. Deck crew must also seal it against the spray.
     if(p){
       say('Seal the pouch. Start at the zip and follow the seam.|密封防水袋，从拉链头沿边扣紧。|封好防水袋，由拉鏈頭沿邊扣實。')
       const seam=[[72,49],[180,49],[288,49]]
       body=rect(33,24,294,141,O,14,D,4)+rect(48,66,264,84,'#f7f3e7',5)+rep(4,j=>rect(74,84+j*12,128-j*7,5,B))+disk(260,108,24,'none',R,4)+
        rep(24,j=>rect(59+10*j,41,6,16, j<s.n*11?D:G))+
        rep(3,j=>button(seam[j][0],49,104,82,disk(seam[j][0],49,20,j<s.n?A:D,A,2)+
         (j===s.n?chevron(seam[j][0],49,90):print(seam[j][0],49,j<s.n?'✓':j+1,j<s.n?D:W)),()=>{
           if(s.n!==j)return miss()
           s.n++;if(s.n===3)finish('tape');else change('lock')
         }))
       break
     }
     say('Tap the hook ahead of the pouch. Allow for the drop.|提前点吊钩，算上下降时间。|預埋落鈎時間，早少少撳吊鈎。')
     const x=v=>180+(p?-1:1)*128*sin((v-.17)*(p?12:10))
     const fall=.085
     body=water+line('M180 8V151',J,2,'none','3 7')+
       group(0,0,line('M-53 9H60L41 27H-32Z',D,1,W)+rect(-29,-7,24,17,B)+rect(-6,-6,28,16,O,3)+disk(8,1,5,G),0,1,'pouch')+
       button(180,43,99,81,group(0,0,line('M0 -128V-7A12 12 0 1 0 12 5',A,6)+disk(0,0,29,'none',A),0,1,'hook'),()=>{
         if(s.drop==null){s.drop=t;change('crane')}
       })
     step=()=>{
       move('pouch',x(t)-8,132)
       const d=s.drop==null?0:clip((t-s.drop)/fall)
       move('hook',180,37+92*d*d)
       if(d>=1){
         const gap=abs(x(s.drop+fall)-180)
         delete s.drop
         if(gap<49)finish('pick',gap<25?2:1)
         else miss()
       }
     }
     break}
   case 50:{ // Split a single pay packet at a seam, one envelope for each crew.
     if(p){
       say('Pair the worker’s pay slip with the bank transfer.|找出与工资单对应的银行转账。|搵返對應糧單嗰筆過數。')
       body=rect(16,26,144,129,J,4)+print(88,53,'Nº 817',D,21)+line('M29 73H147',G,2,'none','4 5')+
        print(88,99,'€ 612',G,24)+rep(22,i=>rect(28+i*5.4,120,i%2?2:4,19,D))+
        rep(3,j=>button(261,34+j*56,176,53,rect(178,11+j*56,166,46,G,6,A)+
         print(261,34+j*56,['871  ·  € 612','817  ·  € 621','817  ·  € 612'][j],W,18),()=>ok(j===2,'scan')))
       break
     }
     const a=2
     say('Split the pay strip. One envelope per worker.|按人数分开工资条，每人一份。|撳分界分糧袋，每人一個。')
     body=rect(15,14,151,60,G,8,B)+rect(194,14,151,60,G,8,B)+rep(6,j=>person(j<a?90+(j-(a-1)/2)*31:270+(j-a-(5-a)/2)*31,41,W,.84))+
       rep(6,j=>group(50+52*j,112,rect(-22,-17,44,34,J,3)+line('M-20-15L0 0 20-15',G,2)))+
       rep(5,j=>button(76+52*j,131,52,85,line('M'+(76+j*52)+' 88v49',A,2,'none','5 5')+chevron(76+52*j,151),()=>ok(j===a-1,'tape')))
     break}
   case 51:{ // Search a time-stamped tape using two independent spools.
     if(p){
       say('Rewind to Sunday. Tap the unopened letter.|倒到周日，点未读信件。|倒返星期日，撳未讀嗰封信。')
       const day=s.day??2
       body=box(67,89,'◀◀',()=>{s.day=(day+2)%3;change('tape')},94,76)+
         print(229,29,['SUN|周日|星期日','MON|周一|星期一','TUE|周二|星期二'][day],A,22)+
         rep(2,j=>{
           const x=177+j*105,closed=[1,0,1][day]===j
           return button(x,103,103,109,
            group(x,103,closed?'':line('M-40-23L0-55 40-23Z',D,2,J))+
            rect(x-40,78,80,52,J,4)+
            line('M'+(x-38)+' 80l38 31 38-31',G,2)+
            (closed?disk(x,112,10,O,D,1):''),()=>ok(day===0&&closed,'tape'))
         })
       break
     }
     const day=p?0:2,hour=p?8:20,d=s.d??(p?2:1),h=s.h??(p?20:8)
     const date=n=>c.tr(['SUN|周日|星期日','MON|周一|星期一','TUE|周二|星期二'][n])
     say(p?'Find the warning on Sunday, 08:00.|调到周日早八点的警告。|搵星期日朝早八點嗰段警告。':'Find Tuesday’s copy of the warning at 20:00.|调到周二晚八点的警告副本。|搵星期二夜晚八點嘅警告副本。')
     function turn(k){
       if(!k)s.d=(d+1)%3;else s.h=h===20?8:20
       if((s.d??d)===day&&(s.h??h)===hour)finish('tape')
       else change('tap')
     }
     body=line('M20 70V110L120 155H240L340 110V70',O,3)+rep(2,j=>{
       const x=j?266:94
       return button(x,84,142,142,disk(x,84,65,G,A,2)+group(x,84,rep(8,k=>group(0,0,disk(0,-51,7,D),k*45)),j?h*11:d*28)+disk(x,84,39,D)+print(x,84,j?(h===8?'08':'20')+':00':date(d),W,18)+chevron(x+11,19,90),()=>turn(j))
     })
     break}
   case 52:{ // Decoy must be closer to BOTH patrol launches than the protected hull.
     say('Drop a decoy inside both circles, away from the ferry.|在两圈重叠处投诱饵，远离渡轮。|喺兩個圈重疊位放誘餌，避開渡輪。')
     const x=p?219:141,a=()=>x-52+11*cos(t*6),b=()=>x+52+9*sin(t*6)
     body=water+group(360-x,151,hull(A),90,.9)+rep(2,j=>group(0,0,disk(0,0,76,'#ffa96720',O,1.6)+group(0,0,hull(O),j?-108:112,.71),0,1,'L'+j))
     step=()=>{move('L0',a(),77);move('L1',b(),91)}
     onMap=(u,v)=>ok(hypot(u-a(),v-77)<81&&hypot(u-b(),v-91)<81&&hypot(u-360+x,v-151)>44,'burst')
     break}
   case 53:{ // Destructive interference. Move counter-wave in quarter turns.
     say('Tap the arrows to flatten the white sound wave.|移动蓝色波形，让下方的线变平。|移藍色波，令下面條線變平。')
     const wave=(x,z=0)=>sin(x/140*tw+z*PI/2),q=(s.n+(p?3:0)+4)%4
     const trace=(y,k,fn)=>line('M37 '+y+rep(140,j=>'L'+(39+2*j)+' '+(y+fn(2*j))),k,2.7)
     const shift=n=>{s.n+=n;if((q+n+4)%4===2)finish('scan');else change('tap')}
     body=line('M24 40H336M24 97H336',B,1)+trace(40,O,x=>25*wave(x))+trace(40,A,x=>25*wave(x,q))+trace(97,W,x=>12*(wave(x)+wave(x,q)))+
       box(92,149,'←',()=>shift(-1),140,46)+box(268,149,'→',()=>shift(1),140,46)
     break}
   case 54:{ // Move each arm independently to reproduce a marshal's signal.
     say('Tap each arm to copy the marshal on the left.|点右边的手臂，模仿左边的信号。|撳右邊嘅手臂，跟左邊個手勢。')
     const goal=p?[2,1]:[1,2],pose=[s.n%3,floor(s.n/3)]
     const marshal=(x,angles,active)=>group(x,92,disk(0,-30,13,J)+rect(-13,-14,26,54,J,9)+line('M-7 61V39H7V61',J,10)+rep(2,j=>group(0,-6,group(0,0,line('M0 0H60',J,7)+rect(47,-12,19,24,active?A:O,2),(j?1:-1)*(angles[j]-1)*-33),j?0:180,1)))
     body=marshal(86,goal,false)+line('M168 14V166',B,1)+marshal(265,pose,true)+rep(2,j=>button(223+j*84,90,83,166,rect(184+84*j,8,78,164,'none',7,A),()=>{
       const k=(pose[j]+1)%3
       s.n+=(k-pose[j])*(j?3:1)
       if(k===goal[j]&&pose[1-j]===goal[1-j])finish('bell')
       else change('pick')
     }))
     break}
   case 55:{ // Inundation estimate, drag-free. Send the launch to water-level doors.
     say('Mark the houses the rising water will reach.|标记水位上涨后会淹到的房屋。|標出水漲會浸到嘅屋。')
     const heights=p?[18,4,12,8]:[6,15,5,13]
     const goal=p?9:8
     const level=h=>151-6*h
     body=rep(4,j=>{
       const x=82+j*75,y=level(heights[j])
       return rect(x-33,y,66,151-y,G,3,B)+button(x,83,74,154,
        home(x,y-14,(s.n>>j)&1?O:W)+print(x,y+16,heights[j]+' m',W,15),()=>{
         if(heights[j]>goal)return miss()
         s.n|=1<<j
         if(heights.every((h,k)=>h>goal||((s.n>>k)&1)))finish('horn')
         else change('warning')
       })
     })+group(0,0,rect(41,0,300,80,'#31d8ef45')+line('M41 0H341',A,2),0,1,'tide')+
       line('M39 '+level(goal)+'H346',O,2,'none','5 5')+print(25,level(goal),goal+' m',O,14)
     step=()=>move('tide',0,level(goal*clip(t*1.7)))
     break}
   case 56:{ // A relief radio must clear the ridge in both directions.
     say('Link a left tower to a right one above the ridge.|从左到右，连接两座高于山峰的塔。|由左至右，連接兩座高過山頂嘅塔。')
     const left=p?[90,35]:[31,113],right=p?[24,115]:[100,28]
     const chosen=s.left!=null
     if(c.actor)c.actor('scan')
     body=line('M0 162L91 137 140 99 182 60 220 87 283 149 360 151V180H0Z',B,2,G)+
      line('M152 88L182 60 207 79 185 75 181 79Z',J,1,J)+
      (chosen?rep(2,j=>line('M48 '+left[s.left]+'L312 '+right[j],J,1.5,'none','5 6')):'')+
      rep(4,j=>{
        const i=j%2,to=j>=2,x=to?312:48,y=to?right[i]:left[i]
        return button(x,y,85,55,disk(x,y,24,!to&&i===s.left?A:G,A,2)+
          group(x,y,line('M-6 13L0-3 6 13M-9-7Q-14-3-9 3M9-7Q14-3 9 3',!to&&i===s.left?D:W,2.5)+disk(0,-3,4,O)),()=>{
            if(!to){s.left=i;change('scan')}
            else if(!chosen)miss()
            else ok((left[s.left]+right[i])/2<59,'rescue')
          })
      })+(chosen?chevron(286,152,90):chevron(75,152,270))
     break}
   case 57:{ // Stalls roll into a single free bay. Clearing the lane takes two moves.
     if(p){
       say('Clear the ambulance lane on the left. Move stalls into empty bays.|把摊位移入空格，腾出左侧救护车道。|將檔口移去空位，讓出左邊救護車路。')
       const spaces=s.bays||[2,2]
       body=rect(59,5,77,170,'#c455463d',7,R,2)+
         rep(7,j=>rect(65,11+23*j,65,9,'#ffc8ad64'))+
         group(30,89,rect(-20,-36,40,72,W,7)+rect(-15,-29,30,15,G,3)+line('M-12 9H12M0-3V21',R,7))
       body+=rep(6,j=>{
         const row=floor(j/3),col=j%3,x=98+col*85,y=49+row*82
         if(col===spaces[row])return rect(x-35,y-35,70,70,'#4deed520',6,A)
         const can=col===spaces[row]-1
         return button(x,y,80,80,rect(x-34,y-34,68,68,G,6,can?A:B,2)+
           rep(5,k=>rect(x-30+12*k,y-30,12,30,k%2?J:R,3))+
           (can?chevron(x,y+16,90):''),()=>{
           if(!can)return miss()
           s.bays=spaces.slice();s.bays[row]=col
           if(s.bays.every(n=>n===0))finish('rescue')
           else change('open')
         })
       })
       break
     }
     say('Slide stalls into the empty bay. Clear the striped lane.|点摊位移入空格，腾出斑马线。|撳檔口移入空格，讓出斑馬線。')
     const blocks=s.blocks??(p?[1,2,3,4]:[0,1,4,5])
     body=rep(8,j=>rect(149,8+21*j,62,11,'#ddeaf049'))+
       rep(6,j=>{
         const x=98+(j%3)*82,y=49+floor(j/3)*82,free=floor(j/3)*3+[0,1,2].find(i=>!blocks.includes(floor(j/3)*3+i))
         if(!blocks.includes(j))return j===free?rect(x-35,y-35,70,70,'#4deed520',6,A,2):''
         const can=abs(j-free)===1
         return button(x,y,80,80,rect(x-33,y-33,66,66,G,5,can?A:B,1.6)+rep(5,l=>rect(x-30+12*l,y-30,12,32,l%2?J:R,3))+
          rect(x-29,y+3,58,24,D,3)+(can?chevron(x,y+14,[0,90,180,270][[-3,1,3,-1].indexOf(free-j)]):''),()=>{
            if(!can)return miss()
            s.blocks=blocks.map(k=>k===j?free:k);s.free=j
            if(!s.blocks.some(k=>k%3===1))finish('rescue')
            else change('open')
          })
       })+
       chevron(180,12,0,W)+chevron(180,168,0,W)
     break}
   case 58:{ // Stabilise a rolling artificial horizon by trim impulses.
     const initial=p?-39:32
     say('Tap the higher wing to level out over the roof.|点较高的机翼，平稳降落屋顶。|撳高嗰邊機翼，喺天台降落。')
     const bank=()=>initial+18*s.n+3*sin(t*16)
     const trim=d=>{
       const a=bank()
       if(d*a>0)return miss()
       s.n+=d
       if(abs(bank())<8)finish('pass')
       else change('zoom')
     }
     body=disk(180,91,79,'#2a5871',B,1)+line('M101 91A79 79 0 0 0 259 91Z',G,1,'#443f39')+
       rep(5,j=>line('M'+(j===2?76:161)+' '+(49+j*21)+' H'+(j===2?284:199),j===2?W:B,j===2?2:1))+
       group(0,0,line('M-130 -14H-98L-74 1H-19Q0 24 19 1H74L98 -14H130',D,11)+line('M-130 -14H-98L-74 1H-19Q0 24 19 1H74L98 -14H130',A,6)+disk(0,0,7,A),0,1,'trim')+
       button(91,90,174,176,chevron(38,141,180),()=>trim(-1))+button(269,90,174,176,chevron(322,141,180),()=>trim(1))
     step=()=>move('trim',180,91,bank())
     break}
   case 59:{ // Hold timer drive and its emergency cells.
     if(p){
       say('Pick two cells for ten minutes of backup power.|用两节备用电池凑足十分钟。|用兩粒後備電池湊夠十分鐘。')
       const mins=[3,6,2,7]
       body=print(180,38,'10 min',W,26)+rep(4,j=>{
         const x=59+81*j,selected=s.cell===j
         return button(x,106,80,117,rect(x-13,58,26,8,J,2)+rect(x-31,65,62,90,G,6,selected?O:A,2)+
           rect(x-25,148-9*mins[j],50,9*mins[j],selected?'#a35032':'#2e7680',3)+print(x,105,mins[j],W,27)+print(x,131,'min',J,13),()=>{
             if(s.cell==null){s.cell=j;change('lock')}
             else if(s.cell===j){delete s.cell;change('tap')}
             else if(mins[s.cell]+mins[j]===10)finish('rescue')
             else{delete s.cell;miss();change('tap')}
           })
       })
       break
     }
     // A single gear pair reverses direction. The loose wheel makes
     // both shafts turn clockwise without changing the hold duration.
     say('Make both timers run clockwise. Insert the gear that fits.|要让两个计时器都顺时针转，装入大小合适的齿轮。|要兩個鐘都順時針行，裝啱大細嘅齒輪。')
     const wheel=(size,tint)=>disk(0,0,size-3,G,tint,2)+
       rep(12,n=>group(0,0,rect(-2,-size-2,4,6,tint),n*30))+
       disk(0,0,5,tint)+line('M0 0v-'+(size-6),tint,2)
     body=group(125,45,wheel(28,A),0,1,'drive')+group(235,45,wheel(28,J))+
      disk(180,45,27,'none',W,1)+disk(180,45,4,J)+
      print(62,48,'↻',A,31)+print(298,48,'↻',A,31)+
      rep(3,j=>button(70+110*j,132,101,92,group(70+110*j,132,wheel([15,39,27][j],O)),()=>ok(j===2,'lock')))
     step=()=>move('drive',125,45,720*t)
     break}
   case 65:{ // Cracks run all the way to an edge. Move two roped climbers before the shelf parts.
     say('Tap two unbroken slabs, starting at the climber.|从队员脚下开始，点两块没裂的冰。|由隊員腳邊開始，撳兩塊冇裂嘅冰。')
     const path=p?[2,1]:[0,1]
     body=rep(6,j=>{
       const row=j>>1,col=j%2,x=99+col*97,y=33+row*57
       const solid=row===path[col]
       const ice=line('M-44-13L-27-24 29-21 42-5 34 22-26 21-42 16Z',B,2,solid&&s.n>col?A:'#bee2f1')+
          (!solid?line('M-25-24L-9-3 0-6 16 8 9 19M0-6L6-15 12-15 26-22',D,4):line('M-30 9l9-6M-17 10l12-8',W,3))
       return button(x,y,94,56,group(x,y,ice),()=>{
         if(col!==s.n||!solid)return miss()
         s.n++;if(s.n===2)finish('rescue');else change('pick')
       })
     })+line('M266 1L251 34 268 50 262 76 275 101 250 128 259 180H359V0Z',B,1,G)+
       person(s.n?99:28,s.n?33+path[0]*57:p?145:36,O,.94)+person(309,91,A)+chevron(276,91,90)
     break}
   case 66:{ // Reduce line sag by shifting the counterweight out on its beam.
     if(p){
       say('Choose the cabin cable high enough to clear the wave.|哪条缆线下的车厢高于浪头？|邊條纜索下面嘅車廂高過浪頂？')
       body=rep(3,j=>{
         const x=65+j*114,y=[76,25,50][j]
         return button(x,85,111,165,line('M'+(x-54)+' '+(y-8)+'l108 16',W,4)+
           line('M'+x+' '+y+'v18',J,3)+rect(x-37,y+18,74,46,R,4)+rect(x-31,y+24,62,25,D,4)+rep(4,k=>person(x-22.5+k*15,y+36,W,.43)),()=>ok(j===1,'crane'))
       })+line('M10 104H350',O,3,'none','6 6')+
         group(0,0,line('M0 0'+rep(9,()=>'q10-7 20 0t20 0')+'v110H0Z',A,2,'#42bedb70'),0,1,'surge')
       step=()=>move('surge',0,139-32*sin(t*9))
       break
     }
     say('Slide the weight one notch per passenger.|每名乘客配一格，点轨道放置配重。|每個乘客一格，撳軌道放配重。')
     const aim=2,idx=s.idx??0,angle=(idx-aim)*7
     body=line('M12 78H347',B,1,'none','4 5')+line('M145 172L175 77 204 172Z',J,3,G)+
       group(175,79,line('M-128 0H151',W,6)+line('M-110 0V25',W,3)+
       rect(-147,24,74,41,R,3)+rect(-143,28,66,23,D,3)+rep(aim+1,j=>person(-110+(j-aim/2)*17,38,J,.43))+
       rep(4,j=>disk(35+36*j,0,8,A,D,2))+rect(17+idx*36,-25,36,25,O,3,D)+disk(0,0,10,B,D,2),angle)+
       rep(4,j=>button(210+36*j,82,36,154,print(210+36*j,153,j+1,A,17),()=>{
       s.idx=j
       if(j===aim)finish('crane')
       else{if(s.n++>0)miss();change('tap')}
       }))
     break}
   case 67:{
     say('Ping under the ice. Tap the echo as it fades.|点声呐探测冰下，点渐隐的回声。|撳聲納探冰底，再撳淡出緊嘅回音。')
     const x=p?132:273,y=p?115:61
     body=rep(5,j=>disk(205,91,20+j*25,'none',G,1.3))+
       line('M80 91H340M205 4V176',B,1,'none','5 5')+
       group(0,0,disk(0,0,110,'none',A,2),0,1,'pulse')+
       group(x,y,disk(0,0,19,'#fc944356',O,1.6)+disk(0,0,10,O),0,1,'echo')+
       button(42,89,78,138,disk(42,89,31,G,A,2)+rep(3,j=>line('M'+(36+5*j)+' '+(84-5*j)+'q'+(8+6*j)+' '+(5+j*5)+' 0 '+(10+10*j),A,2)),()=>{
       s.ping=t;change('scan')
     })
     const dt=()=>t-(s.ping??2)
     step=()=>{
       const d=dt()
       move('pulse',205,91,0,.014+clip(d/.21))
       set('pulse','opacity',d<0?0:1-clip(d/.21))
       set('echo','opacity',d<.117?0:1-clip((d-.20)/.22))
     }
     onMap=(a,b)=>ok(dt()>.10&&hypot(a-x,b-y)<36,'pick')
     break}
   case 68:{
     if(p){
       say('Unspool a 20 m lifeline. Start, then brake at 18–22 m.|放出20米救生绳。启动后在18至22米间刹停。|放20米救生繩。開咗之後喺18至22米之間煞停。')
       const meters=()=>s.on==null?0:(t-s.on)*65
       body=line('M18 31h98v124H8',B,3,'#24516d')+line('M7 154H344',J,6)+person(132,141,O,.68)+
        disk(86,33,23,D,A,4)+group(0,0,line('M-16 0H16M0-16V16',J,4),0,1,'spindle')+
        line('M108 34H160',O,3)+group(0,0,line('M0-169V0m-8 0h16',O,4),0,1,'end')+
        group(0,0,disk(0,0,6,A),0,1,'lamp')+
        button(269,116,141,74,rect(204,84,130,63,s.on==null?A:O,9)+print(269,114,s.on==null?'Start|启动|開':'Brake|刹停|停',D,19),()=>{
         if(s.on==null){s.on=t;change('crane')}
         else if(meters()>=18&&meters()<=22)finish('rescue')
         else{delete s.on;miss();change('tap')}
        })+'<g id="f7length"></g>'
       step=()=>{
         let m=meters()
         if(m>23){delete s.on;miss();draw();m=0}
         move('spindle',86,33,m*40)
         move('end',160,35+5*m)
         move('lamp',188,35+5*m)
         svg.querySelector('#f7length').innerHTML=print(267,44,m.toFixed(1)+' m',m>=18&&m<=22?A:W,23)
       }
       break
     }
     c.actor?.('evade')
     say('Bank through two ice gaps. Tap the nearer gap first.|先近后远，点两个冰隙飞过去。|由近至遠，撳兩個冰隙飛過去。')
     const gap=i=>180+88*sin(8*t+(i?1.5:-1.5))
     const ridge=line('M-370 -27H-81L-48 -15 -60 2 -44 16 -79 25H-370ZM370 -27H75L51 -13 62 5 44 19 84 25H370Z',J,2,B)+
       rep(2,j=>group(0,0,line('M-133 -22l23 17 -11 6 33 18M-92 -14l17 10',G,4),180*j))+
       chevron(0,0)
     body=rep(2,j=>group(0,0,ridge,0,1,'ridge'+j))+group(0,0,wing,0,.8,'icePlane')
     step=()=>{
       move('ridge0',s.n?s.cross:gap(0),97)
       move('ridge1',gap(1),33)
       move('icePlane',s.n?s.cross:180,s.n?97:154,0,.8)
     }
     onMap=(a,b)=>{
       if(abs(b-(s.n?33:97))>32||abs(a-gap(s.n))>43)return miss()
       if(s.n)return finish('flyby')
       s.cross=gap(0);s.n=1;change('zoom')
     }
     break}
   case 69:{
     if(p){
       const sites=[[87,79],[177,90],[273,101]],homes=[[34,35],[145,32],[211,148],[325,145]],reach=84
       const live=s.sirens||[]
       const covered=(v,h)=>v.some(j=>hypot(sites[j][0]-h[0],sites[j][1]-h[1])<=reach)
       say(live.length===2?'A home is out of range. Tap another siren to swap.|还有房屋没覆盖。点另一座警报器替换。|仲有屋收唔到。撳另一個警報器換位。':'Reach all four homes with two sirens. Tap to switch them on.|开启两座警报器，覆盖四户人家。|開兩個警報器，通知晒四戶人。')
       body=line('M185 -15Q236 33 221 60T131 113Q113 161 136 197','#286888',24)+
         rep(3,j=>disk(...sites[j],reach,live.includes(j)?'#41ffc638':'none',live.includes(j)?A:B,1.7))+
         homes.map(h=>home(...h,covered(live,h)?A:O)).join('')+
         print(45,152,homes.filter(h=>covered(live,h)).length+' / 4',W,18)+
         rep(3,j=>{
           const [x,y]=sites[j],k=live.includes(j)?A:J
           return button(x,y,76,68,disk(x,y,26,D,k,2)+group(x,y,
             line('M-13 -4H-6L7 -12V12L-6 4H-13Z',k,2,k)+line('M12-6Q19 0 12 6M-6 5L-4 14',k,3)),()=>{
             s.sirens=live.includes(j)?live.filter(i=>i!==j):[...live.slice(-1),j]
             if(homes.every(h=>covered(s.sirens,h)))finish('horn')
             else{if(s.sirens.length===2)miss();change('bell')}
           })
         })
       break
     }
     say('Clock the wave. Tap each buoy as it lifts.|测浪速，浮标升起时逐一点它们。|計浪速，浮標升起就逐個撳。')
     const xs=p?[268,91]:[91,268],front=()=>p?390-420*t:420*t-30
     const height=x=>exp(-((front()-x)**2)/3300)
     const exp=Math.exp
     body=line('M0 125H360',B,1,'none','6 5')+
       group(0,0,line('M-412 126H-194C-72 126-62 120-32 84S0 35 32 84S69 126 191 126H412V215H-412Z',A,2,'#27859996'),0,1,'wave')+
       rep(2,j=>button(xs[j],91,104,164,
         group(0,0,line('M-23 0H23L15 14H-15Z',D,2,s.n>j?A:O)+line('M0 0V-38',J,4)+disk(0,-33,16,D,A,2)+print(0,-33,j+1,s.n>j?A:W,16),0,1,'buoy'+j),()=>{
          if(j===s.n&&height(xs[j])>.52){if(++s.n===2)finish('bell');else change('bell')}
          else miss()
         }))
     step=()=>{move('wave',front(),0);xs.forEach((x,j)=>move('buoy'+j,x,125-62*height(x)))}
     break}
   case 70:{ // Model the future drain. Actual gate control is still under two keys.
     if(p){
       say('Route overflow to the empty basin. Avoid the homes.|将溢水引入空池，避开住宅。|引水入空池，避開民居。')
       body=rect(12,30,78,120,G,6,B,2)+rect(16,42,70,104,'#268da5',3)+
        rep(3,j=>{
          const y=33+57*j
          return line('M92 90H143V'+y+'H270',B,13)+
            rect(256,y-24,87,48,G,4,J)+
            (j===1?line('M274 80V101H325V80',A,3):home(298,y))+
            button(202,y,94,56,disk(202,y,21,D,A,3)+line('M189 '+y+'h26',A,4),()=>ok(j===1,'open'))
        })
       break
     }
     const target=4
     say(p?'Drain test. Close the model valve with 5 m clear.|排水模拟，余量达5米时关阀。|模擬放水，留到5米就閂掣。':'Drain test. Open and shut to leave 4 m clear.|排水模拟，开关阀门留出4米。|模擬放水，開再閂掣留夠4米。')
     const drop=()=>s.open==null?0:clip((t-s.open)*2.2)
     const air=()=>3+3*drop(),y=m=>15+21*m
     const turn=()=>{
       if(s.open==null){s.open=t;change('open')}
       else if(abs(air()-target)<.68)finish('close',abs(air()-target)<.40?2:1)
       else{delete s.open;miss();change('close')}
     }
     body=rect(22,17,182,141,D,6,B,2)+group(0,0,rect(24,0,178,150,'#268da5')+line('M82 1H202',W,2),0,1,'pool')+
       rep(4,j=>line('M24 '+y(j+3)+'h23',J,2)+print(64,y(j+3),j+3,W,15))+
       line('M79 '+y(target)+'H203',O,3,'none','6 5')+
       button(282,90,136,158,disk(282,83,51,D,A,4)+
         group(282,83,rep(5,j=>group(0,0,line('M0-42V0',A,6),72*j))+disk(0,0,11,G,W,2),s.open==null?0:36)+
         print(282,155,s.open==null?'OPEN|打开|開':'SHUT|关闭|閂',A,17),turn)
     step=()=>{move('pool',0,y(air()),0,1)
       const r=svg.querySelector('#f7pool rect')
       if(r)r.setAttribute('height',156-y(air()))
     }
     break}
   case 71:{ // Mark the shadow of an air gap between transmission corridors.
     say('Site the landing mat outside every cable’s shadow.|在所有电线阴影外放降落垫。|喺所有電線影出面放降落墊。')
     const x=p?121:237
     const towers=(x,y,r)=>group(x,y,line('M-12 44L0-35 12 44M-21-13H21M-14 19H14M-12 42L5 10',W,3)+disk(0,-34,4,O),r,.66)
     body=rect(16,15,328,150,G,6,B)+
       group(x,90,rep(2,j=>{
         const d=j?1:-1
         return line('M'+d*120+' -158V160','#bb684dc4',145)+
           rep(3,k=>line('M'+d*(63+k*47)+' -158V160',R,2))
       }),p?23:-23)+
       towers(x-70,68,-9)+towers(x+70,110,-9)+
       rep(8,j=>line('M'+(28+j*42)+' 28v7M'+(28+j*42)+' 145v7',W,1))
     onMap=(a,b)=>ok(abs((a-x)*.92+(b-90)*(p?.39:-.39))<40&&abs(b-90)<71,'rescue')
     break}
   case 72:{ // Select a towing lug, then pull towards the turnout.
     const left=!!p
     say(!s.n?'Tap the hitch on the lorry’s rear bumper.|点货车后保险杠的牵引环。|撳貨車尾泵把個拖環。':'Pull toward the open side road.|朝畅通的支路牵引。|向冇塞嗰條支路拖。')
     const y=left?42:140
     body=rect(56,10,103,160,G,6)+rect(156,y-28,194,56,G,4)+line('M107 12V167M159 '+y+'H345',J,2,'none','8 8')+
       group(110,90,rect(-26,-65,52,130,R,5,D,2)+rect(-22,-58,44,25,D,5)+rect(-22,-21,44,72,J,4)+rep(5,j=>rect(-18,-18+14*j,36,3,B,2)),left?180:0)+
       rep(2,j=>{
         const k=21+138*j
         return button(110,k,80,62,disk(110,k,11,D,s.n&&j===+!left?O:A,4),()=>{
           if(j!==+!left)return miss()
           s.n=1;change('lock')
         })
       })+rep(2,j=>button(280,42+j*96,145,82,
       (s.n?line('M124 '+(left?21:159)+'L246 '+(42+j*96),A,2,'none','6 6'):'')+
       (j===+!left?'':rect(211,42+96*j-12,38,24,R,2,D,2)+line('M217 '+(42+96*j)+'h24',W,4))+
       chevron(294,42+j*96,90),()=>ok(s.n&&j===+!left,'crane')))
     break}
   case 73:{ // A delayed command travels alongside two valid messages.
     if(p){
       say('Save the earliest and latest timestamps.|保留中继日志里时间最早和最晚的记录。|保留中繼日誌入面最早同最遲嘅記錄。')
       body=rep(4,j=>{
         const x=99+j%2*162,y=48+(j>>1)*82
         return button(x,y,156,76,rect(x-74,y-32,148,64,s.log===j?A:G,7,B)+print(x,y,['16:22:04','16:19:55','16:22:15','16:20:00'][j],s.log===j?D:W,20),()=>{
          if(j!==1&&j!==2)return miss()
          if(s.log!=null&&s.log!==j)return finish('tape')
          s.log=j;change('tap')
         })
       })
       break
     }
     say('Block only the old OPEN command at the relay.|只在继电器拦下旧的开闸指令。|喺繼電器淨係截住舊嘅開閘指令。')
     const bad=p?2:1
     const x=j=>-50+((t*(p?625:550)+j*146)%440)
     body=rep(3,j=>{
       const y=36+54*j
       return line('M11 '+y+'H347',B,2)+
         group(0,y,label(0,0,j===bad?O:J,['ACK|收到|收到',p?'TEST|测试|測試':'OPEN|开闸|開閘',p?'OPEN|开闸|開閘':'LOG|记录|紀錄'][j]),0,1,'msg'+j)
     })+rect(206,12,69,156,'#63ffe31d',7,A,2)+
       rep(3,j=>button(241,36+54*j,94,54,'',()=>{
         if(j===bad&&abs(x(j)-241)<46)finish('close');else miss()
       }))
     step=()=>{for(let j=0;j<3;j++)move('msg'+j,x(j),36+54*j)}
     break}
   case 74:{ // Drift triangle. Offset the selected heading so the wind carries us home.
     if(p){
       say('Find the pass above the trees but below the cloud.|找高于树梢又低于云层的山口。|搵高過樹頂又低過雲層嘅山口。')
       body=rep(3,j=>{
         const x=66+114*j,y=[105,80,41][j]
         return button(x,90,111,158,
           line('M'+(x-52)+' 31l45 '+(y-31)+'h14l45 '+(31-y)+'V163h-104Z',B,1.8,G)+
           rep(3,k=>group(x+(k-1)*29,156,line('M0-39L14 0H-14Z',A,1,'#286452')))+group(x,y,wing,0,.58),()=>ok(j===1,'boost'))
       })+rep(8,j=>disk(25+45*j,14,41,'#d4e9ecbc'))
       break
     }
     const d=p?-1:1,x=180+112*d
     say('Allow for the wind. Pick the course that lands on the beacon.|按风向留余量，点能抵达信标的航线。|預埋風力，揀飛到信標嘅路線。')
     body=rep(5,j=>{
       const u=68+56*j
       return line('M180 148L'+u+' 44',B,2,'none','4 5')+
         button(u,58,56,81,disk(u,53,17,G,A,2)+chevron(u,53,0),()=>ok(j===2+d,'boost'))
     })+group(180,143,wing)+line('M'+(180-28*d)+' 98h'+56*d,O,4)+chevron(180+28*d,98,d*90,O)+
     group(x,16,disk(0,0,12,O)+disk(0,0,5,G))
     break}
   case 75:{ // Isolate emergency beacons by their synchronized blackout, not by count.
     if(p){
       say('After the blackout, tap the last lamp to go dark.|停电时，点最后熄灭的那盏灯。|停電嗰陣，撳最後熄嗰盞燈。')
       const order=[1,3,0,2]
       body=rep(4,j=>{
         const x=57+82*j
         return button(x,103,79,139,line('M'+x+' 14V66',J,3)+
           group(x,92,disk(0,0,31,O)+disk(0,0,19,W),0,1,'late'+j)+
           rect(x-13,51,26,17,J,4),()=>ok(j===1&&t>.28,'bell'))
       })
       step=()=>order.forEach((n,j)=>set('late'+j,'opacity',(t%.49)<.09+n*.069?1:.16))
       break
     }
     say('Tap the red awning where three lamps blink together.|点三盏灯同时闪的红色顶篷。|撳三盞燈一齊閃嗰個紅篷。')
     const target=p?0:2
     body=rep(3,j=>{
       const x=66+114*j
       return button(x,90,109,148,group(x,91,
         rect(-48,-48,96,105,D,5,B)+rep(7,k=>rect(-49+k*14,-56,14,34,k%2?'#f5c4a3':R,4))+
         rep(3,k=>line('M'+(-30+k*30)+'-22V2',J,2)+group(-30+k*30,10,disk(0,0,14,O)+disk(0,0,8,W),0,1,'lamp'+j+k))+
         rect(-41,36,82,10,B,3)),()=>ok(j===target,'bell'))
     })
     step=()=>{for(let j=0;j<3;j++)for(let k=0;k<3;k++)set('lamp'+j+k,'opacity',sin(18*t+(j===target?0:k*2.1))>-.2?1:.15)}
     break}
   case 76:{
     if(p){
       say('Save the uncut tape for Bia. Choose the continuous track.|为比娅保存原带，选波形连续的一条。|幫比婭留低原帶，揀波形連續嗰條。')
       body=rep(3,j=>{
         const y=33+57*j
         return button(180,y,337,56,rect(15,y-25,330,50,G,6,B)+
           disk(45,y,17,D,A,2)+disk(45,y,6,J)+line('M76 '+y+'H328',B,1)+
           rep(61,k=>{
             const h=4+14*abs(sin(k*.32))
             return j!==1&&abs(k-(j?42:16))<5?'':rect(78+4*k,y-h,2,2*h,A)
           }),()=>ok(j===1,'tape'))
       })
       break
     }
     say('Find the splice for Bia. Tap where the time jumps.|找出剪接证据，点时间跳跃处。|搵剪接證據，撳時間跳咗嗰度。')
     const times=['0:11','0:12','0:19','0:20']
     body=rep(4,j=>{
       const x=60+80*j
       return print(x,30,times[j],W,17)+rect(x-39,53,78,65,G,3)+rep(18,k=>{
         const h=6+21*abs(sin((k+18*j)*.32))
         return rect(x-35+4*k,85-h,2,2*h,A)
       })
     })+rep(3,j=>{
       const x=100+80*j
       return button(x,98,80,149,line('M'+x+' 42v84',O,2,'none','4 4')+disk(x,145,20,G,O,2)+chevron(x,145,0,O),()=>ok(j===1,'scan'))
     })
     break}
   case 77:{
     if(p){
       say('Walk to shelter. Step one tile or jump two. Avoid water.|步行一格，跳跃两格。避开积水到达避难所。|行一格，跳兩格。避開水氹去到避難所。')
       const x=j=>24+j*52,wet=j=>j===1||j===4
       function walk(m){
         const to=s.n+m
         if(to>6||wet(to)){miss();return}
         if(to===6){finish('rescue');return}
         s.n=to;change('tap')
       }
       body=rep(7,j=>{
         const y=81-j*4
         return (wet(j)?line('M'+(x(j)-22)+' '+y+'q11-9 22 0t22 0',A,4):rect(x(j)-24,y,48,16,G,2,B))+
            (s.n===j?person(x(j),y-25,O,1):j===6?home(x(j),y-19):'')
       })+box(92,139,'+1  Step|+1  走|+1  行',()=>walk(1),142,63)+box(268,139,'+2  Jump|+2  跳|+2  跳',()=>walk(2),142,63)
       break
     }
     say('Which cellar light moves? Tap that door.|哪道地下室门内有移动的光？点那扇门。|邊道地庫門入面有光郁緊？撳嗰道門。')
     const n=3
     body=rep(4,j=>{
       const x=57+j*82
       return button(x,94,82,150,group(x,92,rect(-34,-64,68,127,D,3,B,2)+rect(-27,-54,54,51,G,1)+disk(22,19,4,J)+
         group(16,-26,line('M0 0L-36 10 -36-10Z',O,1,'#ffb5606d')+disk(0,0,5,W),0,1,'torch'+j)+
         rect(-29,46,58,6,G)),()=>ok(j===n,'rescue'))
     })
     step=()=>move('torch'+n,16,-26+5*sin(16*t),28*sin(16*t))
     break}
   case 78:{
     if(p){
       say('Light the stair edges from the bottom up.|从下往上点亮每段楼梯边。|由下而上撳着每段樓梯嘅邊。')
       body=rep(3,j=>{
         const x=82+98*j,y=138-49*j
         return button(x,y,98,74,line('M'+(x-48)+' '+y+'h98v49',B,3)+
           rect(x-45,y-7,90,13,j<s.n?O:G,4,A,1.6)+
           (j===s.n?chevron(x,y-24,0):''),()=>{
             if(j!==s.n)return miss()
             if(++s.n===3)finish('gold')
             else change('lock')
           })
       })
       break
     }
     say('Aim at the stairs. The lower dial turns both mirrors.|把光反射到楼梯。下方旋钮带动两面镜。|將光反射上樓梯。下面個掣會轉晒兩塊鏡。')
     const x=110,y=131,top=46,lower=(s.n+1)%4,upper=(s.n+3+(s.flip?2:0))%4
     const ray=['H348','V176','H12','V46H'+(upper===3?302:12)][lower]
     body=line('M18 131H43',O,19)+group(306,top,line('M-20 16H-10V6H0V-4H10V-14H20',W,4))+
       line('M26 131H110'+ray,O,5)+
       rep(2,j=>{
         const k=j?top:y
         return button(177,k,214,81,disk(x,k,31,G,A,2)+group(x,k,line('M-24 0H24 0',W,6),45*(j?upper:lower))+
           print(206,k+23,j?'↻ Top|↻ 上镜|↻ 上鏡':'↻ Both|↻ 双镜|↻ 兩鏡',A,16),()=>{
           if(j)s.flip=!s.flip
           else s.n=(s.n+1)%4
           if(s.n===2&&s.flip)finish('gold')
           else change('pick')
         })
       })
     break}
   case 79:{
     if(!p){
       say('Aim the exit light through the gap in the shutters.|对准卷帘门的缝隙，打出出口灯光。|對準鐵閘條罅，打出出口燈光。')
       const tip=()=>52*sin(11*t-1.5),x=()=>178+101*Math.tan(tip()*PI/180)
       body=rect(9,33,167,20,B)+rect(248,33,103,20,B)+rep(5,j=>rect(15+j*31,23,14,10,J))+
         line('M183 43H240',A,2,'none','4 5')+
         button(180,129,142,93,disk(178,142,28,G,A,2)+group(0,0,rect(-9,-49,18,51,O,4)+line('M0-54V-168',J,2,'none','4 6'),0,1,'gun'),()=>ok(x()>175&&x()<252,'scan'))
       step=()=>move('gun',178,142,tip())
     }else{
       c.actor?.('rescue')
       say(c.petition?'Crew pickup. Tap two bottom clips to swap them. Uncross all three lines.|接应队员。点底部两个挂扣换位，解开交叉的绳索。|接走隊員。撳下面兩個扣調位，解開交叉嘅繩。':'Evacuation. Swap the bottom clips in pairs until no lines cross.|接走乘客。两两交换底部挂扣，解开交叉的绳索。|接走乘客。撳下面兩個扣調位，解開交叉嘅繩。')
       const rig=s.rig||(s.rig=c.petition?[2,0,1]:[1,2,0]),lug=j=>66+114*j
       const cord=j=>[A,O,'#d6b7ff'][j],symbol=j=>['●','▲','■'][j]
       body=water+line('M66 29H294M69 25L180 5 291 25',J,4)+
         rep(3,j=>{
           let d='M'+lug(rig[j])+' 33L'+lug(j)+' 128'
           return line(d,D,12)+line(d,cord(rig[j]),5)
         })+rep(3,j=>disk(lug(j),29,17,D,cord(j),3)+print(lug(j),29,symbol(j),cord(j),15))+
         rep(3,j=>button(lug(j),136,106,83,
            rect(lug(j)-40,109,80,56,s.clasp===j?W:G,12,cord(rig[j]),3)+
            print(lug(j),135,symbol(rig[j]),s.clasp===j?D:cord(rig[j]),25),()=>{
              if(s.clasp==null){s.clasp=j;change();return}
              let a=s.clasp
              delete s.clasp
              if(j===a){change();return}
              const v=rig[a];rig[a]=rig[j];rig[j]=v
              if(rig.every((n,k)=>n===k))finish('rescue')
              else change('lock')
            }))
     }
     break}
   }
   svg.innerHTML='<defs><clipPath id="f7cut"><rect x="1" y="1" width="358" height="178" rx="12"/></clipPath></defs><g clip-path="url(#f7cut)">'+body+'</g>'
 }
 draw()
 return frame
}
