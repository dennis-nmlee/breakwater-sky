/*
 * Each station opens an instrument, a trace or a piece of physical evidence.
 * All timing follows mission time, including during an interruption.
 */
function detective({tr,fx,done,skip,checkpoint}){
 const el=document.createElement('section')
 el.id='desk';el.hidden=true;document.getElementById('hud').appendChild(el)
 const idle='Take another look|再看一次|再睇清楚',partial='One more|还差一项|仲差一項'
 const steer='Tap inside the band|进入标记区时轻点|入咗光帶就撳'
 const tools={
 2:[
 ['signal','Freeze the count when signal drops|信号中断时定格人数|斷線嗰刻撳低人數',.72,'The phone is on. The count dropped to zero.|手机还亮着，人数却归零了。|部機仲着住，人數就跌到零。'],
 ['deck','Mark the crew missing from the seat count|标出座位表没算的船员|搵出座位表冇計嗰班船員',1,'Three crew. Forty passengers.|三名船员，四十名乘客。|三個船員，四十個乘客。'],
 ['name','Recover a name from the strap|找出带子上的人名|喺條帶度搵個名',2,'A name we can call out at the pier.|可以在码头按名字找人了。|去到碼頭就可以嗌佢個名。'],
 ['call','Isolate the call and reply|找出一问一答的波形|搵出一問一答嗰段聲',0,'Two voices over the same engine.|同一段引擎声中有两个人声。|同一段偈聲入面有兩把聲。'],
 ['tickets','Rebuild the boarding order|按登船先后排列存根|照上船次序撳返啲船飛',[1,2,0],'The last stub has a boarding mark.|最后一张存根也已验票。|最尾嗰張船飛都驗咗。',['040','038','039']],
 ['sync','Sync the tape with the beacon pulse|让录音对准信标脉冲|對準信標個脈衝撳低盒帶',.36,'The call came before the gate moved.|先有人呼救，闸门才动。|有咗求救聲，道閘先郁。'],
 ['lever','Which part springs back on release?|松手后哪个部件会弹回？|放手邊樣會彈返轉頭？',1,'Someone must stay at the controls.|必须有人守在控制器旁。|要有人留低睇實個掣。'],
 ['seal','Lift the label with a seal underneath|揭开压住旧封条的标签|揭起遮住舊封條嗰張貼紙',0,'Osaka fitted a replacement.|换上了大阪的零件。|換過大阪嗰件。'],
 ['vhf','Tune the tug’s channel|调到拖船的频道|較返拖船嗰個台',2,'The skipper is still on the air.|拖船船长还在线。|船長仲喺度。',['06','12','16'],'VHF 16'],
 ['van','Trace the marked van to the depot|沿标记追查货车去向|跟住標記追架客貨車',1,'Macau. Tell Bia to meet us there.|澳门。通知比娅在那里会合。|澳門。叫比婭去嗰度會合。',['HK','MFM','KIX']]
 ],
 5:[
 ['solder','Find the short across HOLD|找出 HOLD 上的短接点|搵出 HOLD 兩邊駁埋嘅位',2,'A solder bridge bypasses the wait.|一道焊锡绕过了等待程序。|焊埋咗，唔使等確認。'],
 ['ink','Match the blue bleed on the carbon copy|找出留有蓝色渗痕的副本|搵返滲咗藍墨水嗰張底單',0,'The ink went through both sheets.|墨迹渗过两张纸。|兩張紙都滲咗墨。'],
 ['clock','Find the shift with no punches|找出没有人打卡的班次|搵出冇人打卡嗰更',1,'No one clocked in at midnight.|午夜无人打卡。|半夜冇人打卡。'],
 ['tickets','Log the first punch after midnight|找出午夜后最早的打卡时间|搵出過咗十二點頭一個打卡時間',2,'Six hours with no night operator.|整整六个小时无人值守。|足足六個鐘冇人當值。',['08·14','06·28','06·00']],
 ['switch','Isolate both amber banks|隔离两组黄灯开关|閂咗兩行黃燈掣先',[0,3],'Six queued orders isolated on the bench.|台架上的六条指令已隔离。|試機枱嗰六個指令隔離咗。'],
 ['gauge','Sample voltage inside the live band|指针进入带电区时采样|支針入咗帶電區就撳',.65,'Data line out. Power still on.|数据线断了，供电仍在。|數據線斷咗，仲有電。'],
 ['paper','Find the exact break in the trace|找出线路中断的位置|搵出條線喺邊度斷',1,'March. The phone failed first.|三月，电话先断。|三月嗰次，電話先斷。'],
 ['sequence','Reconstruct the fault in time order|按时间还原故障|照時間先後還原事故',[2,0,1],'The alarm sounded during the wait.|警报在等待期间响起。|等緊嗰陣警鐘就響咗。',['03:12 · HOLD|03:12 · 等待|03:12 · 等','03:15 · SOS|03:15 · 警报|03:15 · 警報','03:11 · ×|03:11 · 断线|03:11 · 斷線']],
 ['cut','Stop the test motor at the red mark|红线处停下测试电机|對正紅線截停測試摩打',.55,'The hardwired stop still works.|有线停机按钮仍有效。|駁線嗰個停機掣仲用得。'],
 ['power','Find a path that works offline|找出离线仍能用的电路|搵條斷網都通到嘅線',0,'The local relay can stop the motor.|本地继电器能让电机停下。|現場個繼電器截到摩打。']
 ],
 8:[
 ['pencil','Lift both pencil entries|提取两行铅笔字|搵出兩行鉛筆字',[1,3],'Two wages were easy to erase.|两笔工资都能轻易擦掉。|嗰兩筆人工一擦就冇。'],
 ['strike','Which mark came AFTER the stamp?|盖章后才加上的是哪一道？|蓋咗印之後先加嘅係邊一筆？',1,'Someone crossed out the lookouts later.|有人事后划掉了观察员。|有人後尾先劃走睇水員。'],
 ['type','Match the dropped R on the receipt|找出票据上同样下沉的 R|搵返好似收據咁跌咗落去嘅 R',0,'Same typewriter. Two documents.|两份文件出自同一台打字机。|兩份嘢都係同一部機打。'],
 ['staple','Spot the replacement sheet|找出被替换的一页|搵出換過嗰頁',2,'Only the last page has no holes.|只有最后一页没有钉孔。|淨係最尾嗰頁冇釘窿。'],
 ['tape','Cut in after the three clicks|三下敲击后接入录音|聽到三下之後接入錄音',.64,'The tape runs straight into the call.|录音一直录到了求救电话。|盒帶一路錄到嗰通求救電話。'],
 ['voice','Separate the second voice from the first|找出叠在一起的两个人声|搵出兩把聲疊埋嗰段',1,'A second witness counts people.|第二名证人正在清点人数。|第二個證人數緊人。'],
 ['map','Find the rehearsal room inside the trial zone|标出试验区内的排练室|搵出試驗區入面嘅排練室',2,'The band was inside the flood area.|乐队在受灾范围内。|隊樂隊喺水浸範圍入面。'],
 ['compass','Match the scratch to the bearing NE|将刻痕对准东北方|將條刻痕對準東北',.59,'The scratch points to the river bend.|刻痕指向河湾。|條痕指住個河灣。'],
 ['passport','Which report stamp matches the passport?|找出与护照相同的姓名首字母|搵返同護照一樣嘅英文名縮寫',1,'The inspector signed both versions.|两个版本都有督察的签名。|兩個版本個督察都有簽名。',['M.N.','N.M.','N.N.'],'N.M.'],
 ['berth','Send our escort to his berth|派人去他登船的泊位|派人去佢上船嗰個泊位',0,'Berth four. We can still reach him.|四号泊位。还来得及。|四號泊位。仲趕得切。',['04','14','40'],'04']
 ],
 12:[
 ['mic','Start the record as the red lamp comes on|红灯一亮就开始记录|紅燈一着就開始錄',.39,'Ruth’s first word is on record.|露丝的第一句话已记录。|露絲第一句都錄低咗。'],
 ['motion','Hold starts at 14:05. Mark expiry.|14:05 暂停。标出到期时间。|14:05 暫停。幾點到期？',2,'After 14:15 only a vote buys time.|14:15后只能靠表决延期。|過咗兩點三就要投票先延到。',['14:10','14:20','14:15'],'+10 min|+10 分钟|+10 分鐘'],
 ['fork','Trace the channel under the car park|找出停车场下的水道|跟條水道去停車場',1,'Opening this branch requires a judge.|开这条支流要法院批准。|開呢條水道要法官批准。'],
 ['alley','Find an unblocked evacuation route|找出畅通的疏散通道|搵條冇封到嘅走火通道',0,'A clear lane out of the square.|有一条路可以离开广场。|有條路行得出廣場。'],
 ['feed','Challenge the false headcount|指出错误的人数记录|搵出邊個人數報錯',2,'Seven hands. A count of zero.|七只手，系统却报零。|七隻手，個數字係零。'],
 ['keys','Exclude the panel that cannot vote|排除不能表决的席位|剔走冇得投票嗰席',1,'Ruth stands aside. Eleven votes remain.|露丝回避，还剩十一票。|露絲避席，仲有十一票。',['03','RUTH','11'],'RUTH  ×'],
 ['case','Route the sealed file to the right desk|把密封卷宗交给正确的人|將密封檔案交畀啱嘅人',0,'The duty judge receives the envelope.|值班法官收到信封。|當值法官收到信封。',['Judge|法官|法官','Press|媒体|記者','Chair|主席|主席'],'Judge|法官|法官'],
 ['sign','Find the missing witness signature|找出缺少证人签名的位置|搵出邊個證人未簽名',2,'The clerk left room for your name.|书记员为你留出签字位置。|書記留咗個位畀你簽名。'],
 ['bell','Ring the bell as vote six lands|第六票落定时敲钟|第六票一到就撳鐘',.72,'A majority. Release the gate keys.|已获过半票，可以移交钥匙。|過半數，可以交鎖匙。'],
 ['minutes','Seal only the right we won|只盖章确认本次赢得的权限|淨係蓋印確認今次攞到嘅權力',1,'Market gate only. The dam stays separate.|仅限市场闸门，大坝另行处理。|淨係街市道閘。大壩分開處理。',['Dam|大坝|大壩','Market|市场|街市','All gates|所有闸门|全部水閘'],'Market|市场|街市']
 ]}
 const span=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 // Keep the lettering in HTML. Small embedded SVG text can disappear
 // when WebKit recomputes the intrinsic size of a grid button.
 const lettering=[]
 function svg(s,w=100,h=50){
  const art='<svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 '+w+' '+h+'">'+s+'</svg>'
  if(!lettering.length)return art
  const labels=lettering.splice(0).map(([v,x,y,c,f])=>'<em style="left:'+x*100/w+'%;top:'+(y-f*.33)*100/h+'%;color:'+c+';font-size:'+Math.max(11,f*.81)+'px">'+v+'</em>').join('')
  return '<span class="engraving">'+art+labels+'</span>'
 }
 const cyan='#78f4e8',rust='#ff795e',brass='#ffbf5f',snow='#e6f0ed',muted='#729494',graph='#192b32'
 function rect(x,y,w,h,c,r=1){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'}
 function circ(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
 function line(d,c,width=2){return '<path fill="none" stroke-linecap="round" d="'+d+'" stroke="'+c+'" stroke-width="'+width+'"/>'}
 function text(v,x,y,c=snow,h=13){lettering.push([v,x,y,c,h]);return ''}
 function wave(j,voice){
  let s=rect(1,1,98,48,graph,5)
  for(let h=0;h<2;h++){
   let many=voice?(j===1?2:1):(j===0?2:j===1?1:3)
   if(h&&!voice)break
   if(h&&voice&&many<2)break
   for(let k=0;k<24;k++){
    let z=((k+(h?4:0))*many/24)%1,d=voice?9:17,y=voice?14+h*22:25
    let a=d*(.06+.94*Math.sin(Math.PI*z)**2)*(.7+.33*Math.sin(k*2.87+j*3+h))
    s+=rect(4+k*3.9,y-a,2.7,a*2,h?brass:cyan)
   }
  }
  return svg(s)
 }
 function art(type,q,txt){
  const tile=rect(4,2,92,46,'#f1e1b8',2),blue='#225bb6'
  const paper=tile+span(4,j=>rect(15,12+j*8,69,1.5,'#b6ac8a'))
  const disc= circ(50,24,20,'#789192')+circ(50,24,18,graph)
  switch(type){
    case 'deck':return svg(q===1?rect(22,4,56,42,graph,8)+span(3,k=>circ(50,12+k*13,5,rust)):span(20,k=>rect(13+15*(k%5),4+11*Math.floor(k/5),11,8,'#6cc3ef',2)))
    case 'name':return svg(rect(0,3,100,44,'#c24125',8)+rect(1,13,98,25,snow)+span(6,k=>rect(5+16*k,9,9,1,'#912322'))+text(['L-26','94/08','MEI'][q],50,32,graph,17))
    case 'call':case 'voice':return wave(q,type==='voice')
    case 'tickets':return svg(rect(0,3,100,44,q===1?'#faedcc':'#e6d5ae',4)+text(txt,50,26,graph,19)+span(23,k=>rect(6+4*k,32,k%3===0?3:1.4,10,graph)))
    case 'lever':return svg(q===1?disc+circ(50,24,16,'#ea5a13')+line('M50 11V21',snow,4)+(line('M74 36q6-11 0-24l8 4',brass,3)):q===0?disc+line('M39 24l9-8 8 11 8-12',cyan):span(3,k=>circ(24+26*k,25,10,graph)+circ(24+26*k,25,6,k===1?rust:cyan)))
    case 'seal':return svg((q===0?rect(7,0,62,29,rust)+span(10,k=>rect(10+k*6,4,3,11,snow)):'')+rect(20,12,72,31,'#e1e8d3',2)+text(['OSAKA','KIX','HKG'][q],56,32,graph,15)+circ(53,15,4,muted)+line('M51 13l4 4',graph))
    case 'vhf':return svg(disc+text(txt,50,30,cyan,18)+span(5,k=>line('M'+(31+k*9)+' 4v3',muted)))
    case 'van':return svg(q===1?rect(16,12,64,23,snow,4)+rect(57,15,15,10,graph)+circ(29,36,7,muted)+circ(67,36,7,muted)+rect(16,24,7,8,rust):q===2?line('M16 26h68M34 10l14 16-14 15M67 16l9 10-9 10',muted,6):line('M11 25h78L73 37H24L11 25M35 25V12H65V25',muted,4))
    case 'solder':return svg(span(4,j=>rect(8,4+12*j,84,3,'#2e6462'))+rect(12,14,76,20,graph)+text('HOLD',50,12,brass,12)+circ(28,25,9,brass)+circ(72,25,9,brass)+(q===2?line('M29 25q14-2 22 0t21 0',snow,7):q?line('M28 25L44 25M72 25L56 25','#c0ccc7',6):''))
    case 'ink':return svg(paper+line('M22 29q10-22 9-3t11-7l7 10 12-4 6 5',q===0?blue:q===1?rust:graph,3)+(q===0?circ(66,32,5,'#1556ae99'):''))
    case 'clock':return svg(tile+text(['08–16','00–08','16–24'][q],50,21,graph,15)+span(5,k=>circ(20+k*15,33,5,q===1?'#c7b695':graph)))
    case 'switch':return svg(rect(36,5,28,42,graph)+span(3,k=>{let bad=q===0||q===3;return rect(20,8+14*k,60,8,'#425665')+rect(32,7+14*k,9,10,snow)+rect(56,8+14*k,11,8,bad?brass:cyan) + (bad?line('M70 '+(9+14*k)+'v6',brass):'')}))
    case 'paper':return svg(paper+line('M12 28H20l6-12 5 19 5-9 8 0'+(q===1?'M61 26':'H61')+'l6-13 4 21 4-8H88',graph,2))
    case 'power':return svg(rect(2,4,96,42,graph,3)+circ(14,25,7,brass)+text('M',86,31,cyan,16)+line(['M20 25H32V14H67V25H76','M20 25H35l12-11M54 25H76','M20 25H35M62 25H76'][q],snow,3)+(q===2?line('M41 19q6-6 13 0m-10 4q3-3 7 0m-4 4h1',rust,2):''))
    case 'pencil':return svg(tile+text(['01','02','03','04'][q],50,17,graph,14)+line('M14 36q14-17 14-4c10 1 23-15 23-4s25-1 34-1',q%2?'#85806f':blue,q%2?2:3))
    case 'strike':{
      let seal=circ(50,25,19,'#952d29')+circ(50,25,16,'#f1e1b8')+text('RECIFE',50,28,'#952d29',9),mark=line('M12 28L88 21',graph,5)
      return svg(tile+(q===0?mark+seal:q===1?seal+mark:seal+line('M11 37H28',graph,5)))
    }
    case 'type':return svg(tile+span(6,k=>text('RECIFE'[k],20+k*12,(q===k?7:0)+27,graph,16)))
    case 'staple':return svg(paper+text(['01','02','03'][q],50,30,graph,17)+(q<2?circ(12,9,3,graph)+circ(21,9,3,graph):''))
    case 'map':return svg(rect(0,0,100,50,'#ead8ad')+span(6,j=>rect(6+j*16,5,8,40,'#d6be98'))+circ(51,25,22,'#da5852')+circ(51,25,19,'#ead8ad')+rect([7,79,44][q],17,14,16,graph)+rect([10,82,47][q],24,4,8,brass))
    case 'passport':return svg(rect(1,3,98,44,'#ece4bc')+rect(5,7,90,36,'#8b302f')+rect(8,10,84,30,'#ece4bc')+text(txt,50,31,'#8b302f',17))
    case 'berth':return svg(rect(2,3,96,44,'#1b506a')+rect(8,9,84,30,snow)+text(txt,50,31,'#1b506a',19)+span(3,k=>line('M5 '+(41+k*3)+'h88',cyan,1)))
    case 'fork':return svg(rect(2,2,96,46,'#19353f')+line('M7 3L30 25L60 37H92M30 25L50 11H90',cyan,4)+rect([59,70,7][q],[16,2,31][q],18,17,brass)+text('P',[68,79,16][q],[29,15,44][q],graph,13))
    case 'alley':return svg(rect(2,2,96,46,'#1b4853')+span(5,k=>rect(7+k*18,6,14,13,'#dbb78a')+rect(7+k*18,32,14,13,'#dbb78a'))+line('M9 25h82l-6-4m6 4l-6 4',cyan,3)+(q?rect(q===1?61:25,13,14,23,rust):''))
    case 'feed':return svg(rect(2,3,96,44,graph)+span([3,5,7][q],k=>circ(13+k*12,14,4,brass)+rect(8+k*12,20,10,9,snow))+text('TG 0'+[3,5,0][q],50,43,q===2?rust:cyan,13))
    case 'keys':return svg(rect(3,3,94,44,graph,4)+text(txt,50,34,q===1?muted:snow,14)+rect(38,10,24,5,q===1?muted:cyan))
    case 'sign':return svg(paper+line('M21 38H78',graph,2)+(q===2?'':line(q?'M18 31c8-4 15-24 17-15s-8 24 14 12l31-5':'M17 32q12-6 23-18t11 12l6 3 7-14 11 11',blue,3)))
    default:return '<span>'+txt+'</span>'
  }
 }
 const find=sel=>el.querySelector(sel)
 const traces={
   signal:'00',sync:'SYNC',gauge:'24 V',cut:'STOP',tape:'▶',compass:'NE',mic:'● REC',bell:'06'
 }
 function track(type,at){
  // The band is the live acceptance area; every time-dependent cue is also visual.
  let tint=type==='cut'||type==='mic'?rust:brass,a=at*300
  let draw=line('M3 28H297',muted,1)
  if(type==='signal'||type==='tape'||type==='sync'){
   draw+=span(74,j=>{
    let y=2
    if(type==='signal')y=(j*4>a-34&&j*4<a+34)?1:8+Math.abs(9*Math.sin(j*4.4))
    if(type==='tape')y=j*4>a+10?4+Math.abs(16*Math.cos(j*3.4)):[16,25,34].includes(j)?15:1
    if(type==='sync')y=Math.abs(j*4-a)<6?19:Math.abs(j*4-a)%68<5?8:2
    return rect(j*4+2,26-y,2,2*y,cyan)
   })
  }else{
   draw+=span(31,j=>rect(j*9.7+3,20,1.5,j%5===0?19:8,snow))
  }
  draw+=rect(a-34,1,68,48,tint+'38',4)+line('M'+(a-34)+' 1V49M'+(a+34)+' 1V49',tint,2)
  if(type==='compass')draw+=text('N',a-77,16,muted,12)+text('E',a+77,16,muted,12)
  draw+=text(traces[type],a,16,tint,13)
  return '<button id="deskTrace" data-pick="0" aria-label="'+tr(steer)+'"><span>'+svg(draw,300,50)+'<u></u></span><b></b></button>'
 }
 function start(i,idx,read,at,last,already){
  let spec=tools[i][idx],timed=Number.isFinite(spec[2])&&spec[2]%1!==0
  let [type,title,goal,report,labels,hint]=spec,answer=Array.isArray(goal)?goal:[goal]
  let name=fieldNotes[i][idx][0],len=(labels||[]).length||(type==='switch'||type==='pencil'?4:3)
  const sequence=answer.length>1,ordered=type==='tickets'||type==='sequence'
  const c={idx,read,at,last,type,goal,answer,report,timed,sequence,ordered,got:[],result:already,armed:false,feedback:0,wrong:0,hinted:false,started:currentTime,beat:idx%2,lang:tr('en|zh|hk')}
  let label=timed?steer:sequence?(ordered?'Tap in order|按顺序点|順住撳':'Tap both|轻点两处|撳兩個位'):read?'Clue found|已找到线索|搵到線索':'Compare|比对|對照'
  let extra=hint?'<b>'+(read?tr(hint):'')+'</b>':''
  c.tip=hint?tr(hint):''
  const cards=timed?track(type,goal):span(len,k=>{
   let txt=labels?tr(labels[k]):''
   return '<button data-pick="'+k+'" aria-label="'+(txt||tr(name)+' '+(k+1))+'">'+art(type,k,txt)+'</button>'
  })
  el.className='station'+i;el.dataset.tool=type
  el.innerHTML='<div class="desk-tag"><strong>'+tr(name)+'</strong><span>'+tr(label)+'</span>'+extra+'</div><div class="desk-instruction">'+tr(title)+'</div><div class="desk-tools">'+cards+'</div><div class="desk-run"><div></div></div>'
  c.countdown=find('.desk-run div');c.keys=Array.from(el.querySelectorAll('button'));c.label=find('.desk-tag span')
  if(timed){c.cursor=find('u');c.display=find('#deskTrace b')}
  else{
    const help=document.createElement('button')
    help.className='desk-help'
    help.textContent=tr('Hint · ½|提示 · 半分|提示 · 半分')
    help.onclick=()=>{
      if(c!==active||settled||el.hidden)return
      c.hinted=true;mark();checkpoint(key,c);fx('open')
    }
    c.help=help;find('.desk-instruction').appendChild(help)
  }
  return c
 }
 let active=null,currentTime=0,key='',settled=false
 function finish(ok){
  let c=active
  if(!c||settled)return
  settled=true
  c.feedback=currentTime
  el.classList.toggle('won',ok);el.classList.toggle('lost',!ok)
  const title=ok?c.report:'Window closed|核对时间已过|過咗核對時間'
  el.innerHTML='<div class="desk-note"><strong>'+(ok?'✓':'×')+'</strong><span>'+tr(title)+'</span></div>'
  const helped=c.hinted||!c.read||c.wrong>0
  done(c.beat,ok,helped,c.report,c.last-currentTime)
  if(ok&&c.last-currentTime>1.45){
    const next=document.createElement('button')
    next.className='desk-next';next.textContent=tr('Next ›|继续 ›|繼續 ›')
    next.onclick=()=>{if(active===c&&currentTime-c.feedback>.24)skip(c.beat)}
    find('.desk-note').appendChild(next)
  }
 }
 function mark(){
  const c=active
  if(c.help){
   c.help.disabled=!!c.hinted
   if(c.hinted)c.help.textContent=tr('Assisted|已辅助|有提示')
  }
  c.keys.forEach((node,j)=>{
   const next=!c.got.includes(j)&&(c.ordered?j===c.answer[c.got.length]:c.answer.includes(j))
   if(next)node.classList.remove('reject')
   node.classList.toggle('keyed',c.hinted&&next)
  })
 }
 function press(j){
  let c=active
  if(!c||settled||el.hidden||el.parentElement.hidden||currentTime>=c.last||c.got.includes(j))return
  let good=c.timed?c.armed:c.ordered?j===c.answer[c.got.length]:c.answer.includes(j)
  if(!good){
   if(c.feedback&&currentTime-c.feedback<.32)return
   c.feedback=currentTime;c.wrong++;fx('miss')
   el.classList.add('recheck')
   c.label.textContent=tr(c.timed?steer:idle)
   if(!c.timed){c.keys[j].classList.add('reject');c.hinted=c.hinted||c.wrong>1;mark()}
   checkpoint(key,c)
   return
  }
  c.got.push(j)
  if(c.got.length===c.answer.length)return finish(true)
  fx('tap')
  c.keys[j].classList.add('chosen');c.keys[j].classList.remove('reject','keyed')
  c.keys[j].dataset.step=c.got.length
  checkpoint(key,c)
  c.label.textContent=tr(c.answer.length-c.got.length===1?partial:'Keep going|继续|繼續')
  mark()
 }
 el.addEventListener('click',e=>{
  let k=e.target.closest('[data-pick]')
  if(k)press(+k.dataset.pick)
 })
 function live(c,t){
  // A 3.4 s sweep gives a little over three quarters of a second per attempt.
  let u=(t-c.at)/3.4,pass=Math.floor(u),pos=u-pass,area=Math.abs(pos-c.goal)<.113
  c.cursor.style.left=(pos*100)+'%'
  if(c.type==='tape'){
   let tick=[.22,.34,.46].filter(k=>pos>=k).length
   if(c.tick<tick&&c.pass===pass)fx('tap')
   c.tick=tick;c.pass=pass
  }
  c.armed=area
  let value=area?traces[c.type]:({
   signal:'01',sync:pos>c.goal?'+':'−',gauge:Math.round(24+(pos-c.goal)*18)+' V',
   cut:'▶',tape:pos<c.goal?'●'.repeat(c.tick||0):'▷',
   compass:pos>c.goal?'E':'N',mic:'○',bell:pos>c.goal?'—':'0'+Math.min(5,Math.floor(pos/.105))
  })[c.type]
  if(c.display.textContent!==value)c.display.textContent=value
  c.keys[0].classList.toggle('armed',area)
 }
 function frame(i,b,p,s){
  let second=p>=30,at=second?34.5:10.1,end=second?42.9:17.3
  let current=i*5+b,k=current+'.'+Number(second)
  if(active&&key!==k)hide()
  currentTime=p
  if(p<at||p>=end){
   if(p>=end&&active&&!settled){finish(false)}
   if(active)hide()
   return
  }
  if(active&&settled){
   if(p-active.feedback>5.8)el.hidden=true
   return
  }
  let stored=s.puzzles?.[k]
  if(stored!=null){hide();return}
  if(!active||tr('en|zh|hk')!==active.lang){
   key=k;settled=false
   active=start(i,2*b+Number(second),s.taps?.[k]>0,at,end,stored)
   if(s.work?.k===k&&Array.isArray(s.work.got)){
    const saved=s.work
    active.wrong=saved.wrong||0;active.hinted=!!saved.hinted
    for(const j of saved.got)if(active.answer.includes(j)&&active.keys[j]){
      active.got.push(j)
      active.keys[j].classList.add('chosen')
      active.keys[j].dataset.step=active.got.length
    }
    if(active.got.length)active.label.textContent=tr(active.answer.length-active.got.length===1?partial:'Keep going|继续|繼續')
    if(!active.timed)mark()
   }
   el.hidden=false
  }
  let c=active
  c.countdown.style.transform='scaleX('+((end-p)/(end-at))+')'
  if(c.tip&&!c.read&&p-at>3.4){find('.desk-tag b').textContent=c.tip;c.tip=''}
  if(c.timed)live(c,p)

  if(c.feedback&&p-c.feedback>.54)el.classList.remove('recheck')
 }
 function hide(){el.hidden=true;active=null;settled=false;key=''}
 return {frame,hide}
}
