// All forty exhibits run on the same clock as the camera and dialogue.
// A checkpoint records the actual instrument settings in the order entered.
function detective({tr,fx,done,skip,checkpoint}){
 const exhibits=[
  ["signal","Capture the count as it hits zero|人数归零时截屏|人數歸零嗰刻截圖","The phone is on. The count dropped to zero.|手机还亮着，人数却归零了。|部機仲着住，人數就跌到零。"],
  ["deck","Add the people at the bow to 40 seats|在40个座位外加上船头的人|四十個位，仲要加埋船頭嗰班人","Three crew. Forty passengers.|三名船员，四十名乘客。|三個船員，四十個乘客。"],
  ["name","Crack both salt crusts to read the name|敲除两块盐壳，读出姓名|敲甩兩塊鹽殼，睇清個名","MEI. Call her name at the pier.|梅。到码头喊她的名字。|阿梅。去到碼頭嗌佢個名。"],
  ["call","Set the filter to cut only the engine. Save both voices.|调节滤波档位，只滤掉引擎声，保存两个人声|揀濾音級數，淨係隔走偈聲，保留兩把聲","Two voices over the same engine.|同一段引擎声中有两个人声。|同一段偈聲入面有兩把聲。"],
  ["tickets","Stack the tickets from first to last|按登船先后排列存根|照上船次序撳返啲船飛","The last stub has a boarding mark.|最后一张存根也已验票。|最尾嗰張船飛都驗咗。"],
  ["sync","Tap the arrows to align the spikes|轻点箭头，对齐两排波峰|撳箭嘴對齊兩排波峰","The call came before the gate moved.|先有人呼救，闸门才动。|有咗求救聲，道閘先郁。"],
  ["lever","Wind the knob, then catch it before it resets|拧动旋钮，回弹前锁住|扭個掣，彈返轉頭前扣實","Someone must stay at the controls.|必须有人守在控制器旁。|要有人留低睇實個掣。"],
  ["seal","Free the screw, then lift the loose corner|卸下螺丝，再掀起翘角|鬆開粒螺絲，再揭起隻角","Osaka fitted a replacement over the HK seal.|大阪的替换件压在香港封条上。|大阪嗰件蓋住香港張封條。"],
  ["vhf","Tune to channel 16. Tap a wheel to advance.|调至16频道。点数字进一格|較到十六台，撳個轆加一格","The skipper is still on the air.|拖船船长还在线。|船長仲喺度。"],
  ["van","Follow the tyre tracks from HK to the van|从香港沿车辙追到货车|由香港跟車轍追架客貨車","Macau. Tell Bia to meet us there.|澳门。通知比娅在那里会合。|澳門。叫比婭去嗰度會合。"],
  ["solder","Clip the solder bridge at heat level 3.|加热到第3档时，剪断焊锡桥|較到第3格熱力，剪斷錫橋","A solder bridge bypasses the wait.|一道焊锡绕过了等待程序。|焊埋咗，唔使等確認。"],
  ["ink","Flip the copy to match the ink stain|翻转副本，重合墨迹|反轉底單，對返撻墨","The ink went through both sheets.|墨迹渗过两张纸。|兩張紙都滲咗墨。"],
  ["clock","Mark the shift with no punches|标出没有打卡的班次|搵出冇人打卡嗰更","No one clocked in at midnight.|午夜无人打卡。|半夜冇人打卡。"],
  ["tickets","Hours since midnight to first punch. Use two digits.|从午夜到首次打卡，输入两位小时数|由半夜到第一次打卡隔幾個鐘？入兩個數字","Six hours with no night operator.|整整六个小时无人值守。|足足六個鐘冇人當值。"],
  ["switch","Clear every ! lamp. Switches flip the numbers shown.|消除所有叹号灯。按键切换对应编号的灯|熄晒所有感嘆號燈。撳掣反轉對應號碼嘅燈","Six queued orders isolated on the bench.|台架上的六条指令已隔离。|試機枱嗰六個指令隔離咗。"],
  ["gauge","Fit black to − and red to +|黑表笔接负极，红表笔接正极|黑筆駁負，紅筆駁正","Data line out. Power still on.|数据线断了，供电仍在。|數據線斷咗，仲有電。"],
  ["paper","Turn the broken paper strips to join the line|转动纸片，接好波形|反轉紙條，駁返條線","March. The phone failed first.|三月，电话先断。|三月嗰次，電話先斷。"],
  ["sequence","Replay the fault in time order|按时间还原故障|照時間順序還原事故","The alarm sounded during the wait.|警报在等待期间响起。|等緊嗰陣警鐘就響咗。"],
  ["cut","On the test bench, isolate the motor M. Keep the alarm running.|在试验台上切断电机 M，保留警报。|喺試機枱度截停摩打 M，保留警鐘。","The hardwired stop still works.|有线停机按钮仍有效。|駁線嗰個停機掣仲用得。"],
  ["power","Bypass the dead radio. Power M.|绕过失灵的无线电，为M供电|繞過壞咗嘅無線電，畀電摩打 M","The local relay can stop the motor.|本地继电器能让电机停下。|現場個繼電器截到摩打。"],
  ["pencil","Test the two faint pencil marks|测试两道浅色铅笔印|試吓兩筆淺色鉛筆痕","Two wages were easy to erase.|两笔工资都能轻易擦掉。|嗰兩筆人工一擦就冇。"],
  ["strike","Lift the marks from top to bottom|从最上层开始逐层分离印迹|由最面一層開始逐層揭","Someone crossed out the lookouts later.|有人事后划掉了观察员。|有人後尾先劃走睇水員。"],
  ["type","Which two samples have the same faulty letter?|哪两张样本有同一个歪字？|邊兩張有同一個歪字？","Same typewriter. Two documents.|两份文件出自同一台打字机。|兩份嘢都係同一部機打。"],
  ["staple","Pull out the sheet missing its staple holes|抽出没有钉孔的一页|抽出冇釘窿嗰頁","Only the last page has no holes.|只有最后一页没有钉孔。|淨係最尾嗰頁冇釘窿。"],
  ["tape","Echo the three drum hits, left or right|按左右顺序重现三下鼓声|跟住左右次序敲返三下鼓","The tape runs straight into the call.|录音一直录到了求救电话。|盒帶一路錄到嗰通求救電話。"],
  ["voice","Mute the caller, then boost the witness|静音左侧来电者，再放大证人声音|閂左邊把聲，再較大證人把聲","A second witness counts people.|第二名证人正在清点人数。|第二個證人數緊人。"],
  ["map","Find street B, then row 2|先选 B 街，再找第 2 排|先揀 B 街，再搵第 2 排","The band was inside the flood area.|乐队在受灾范围内。|隊樂隊喺水浸範圍入面。"],
  ["compass","Turn the compass needle to NE|将指针转向东北 NE|將支針較去東北 NE","The scratch points to the river bend.|刻痕指向河湾。|條痕指住個河灣。"],
  ["passport","Enter the inspector’s two initials|输入督察的两个姓名首字母|入返督察個名兩個英文字頭","The inspector signed both versions.|两个版本都有督察的签名。|兩個版本個督察都有簽名。"],
  ["berth","Find a berth for an 8 m beam and a 5 m draft|找能停靠船宽8米、吃水5米的泊位|搵泊位，船闊8米，食水5米","Berth four. We can still reach him.|四号泊位。还来得及。|四號泊位。仲趕得切。"],
  ["mic","Aim the mic at Ruth. Send her voice to the clerk|把麦克风对准露丝，把声音传给书记员|支咪對住露絲，駁去書記嗰邊","Ruth’s first word is on record.|露丝的第一句话已记录。|露絲第一句都錄低咗。"],
  ["motion","14:05 + 10 minutes. Set the minute hand.|14:05 加十分钟。设置分针|兩點零五分加十分鐘，較分針","After 14:15 only a vote buys time.|14:15后只能靠表决延期。|過咗兩點三就要投票先延到。"],
  ["fork","Turn the elbows to run water under P|转动弯管，把水引到停车场 P 下|轉彎管，引水去停車場 P 底","Opening this branch requires a judge.|开这条支流要法院批准。|開呢條水道要法官批准。"],
  ["alley","Bridge one lane. Fit a 2 m plank, then a 3 m plank.|铺通同一条路。先铺2米板，再铺3米板|鋪通同一條路。先鋪2米板，再鋪3米板","A clear lane out of the square.|有一条路可以离开广场。|有條路行得出廣場。"],
  ["feed","Correct the counter. Add all raised hands.|数清举起的手，修正计数器|數清舉起嘅手，改返個數","Seven hands. The scanner missed them all.|七只手，扫描仪全漏了。|七隻手，部機一隻都睇唔到。"],
  ["keys","Disconnect Ruth’s voting key only|只断开露丝的表决器|淨係閂露絲個投票掣","Ruth stands aside. Eleven votes remain.|露丝回避，还剩十一票。|露絲避席，仲有十一票。"],
  ["case","Protect the witnesses. File for a private hearing|保护证人，申请非公开听证|保護證人，申請閉門聆訊","The duty judge receives the envelope.|值班法官收到信封。|當值法官收到信封。"],
  ["sign","Sign along the dotted line from the nib|从笔尖开始，沿虚线签名|由筆尖開始跟虛線簽名","Your name joins the sworn statements.|你已在宣誓证词下签名。|你喺宣誓證供下面簽咗名。"],
  ["bell","Ring once six yes votes have landed|赞成票达到六票时敲钟|夠六票贊成就撳鐘","A majority. Release the gate keys.|已获过半票，可以移交钥匙。|過半數，可以交鎖匙。"],
  ["minutes","Cross out the clause the vote didn’t cover|划掉表决未授权的条款|劃走表決冇授權嗰項","Market gate only. The dam stays separate.|仅限市场闸门，大坝另行处理。|淨係街市道閘。大壩分開處理。"]
 ]
 const desk=document.createElement('section')
 desk.id='desk';desk.hidden=true;document.getElementById('hud').appendChild(desk)
 let c=null,now=0
 const find=q=>desk.querySelector(q),many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const aqua='#71edd7',red='#ff836a',gold='#ffca73',ice='#cff6ff',slate='#668c9d',white='#eff9ff',navy='#0c2330',ink='#1c384b',paper='#f0dfb9',blue='#2265b2',rust='#ae3925'
 const R=(x,y,w,h,f,r=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>'
 const C=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'
 const L=(d,f,w=2)=>'<path d="'+d+'" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke="'+f+'" stroke-width="'+w+'"/>'
 const seal=(x,y,r)=>C(x,y,r,rust)+C(x,y,r-3,paper)+C(x,y,r-6,rust)+C(x,y,r-7,paper)
 const card=(x,y,w,h)=>R(x,y,w,h,paper,3)+many(4,i=>R(x+7,y+h-8-7*i,w-14,1,'#c6b591'))
 const metal=(x,y,r)=>C(x,y+2,r+2,'#091924')+C(x,y,r+1,slate)+C(x,y,r,navy)+C(x,y,r-3,ink)
 const node=(x,y,r,col)=>C(x,y,r+2,navy)+C(x,y,r,col)+C(x,y,r*.45,navy)
 function bars(x,y,w,h,col,shape=0,count=30){
  return many(count,i=>{
   const a=h*(shape===0?.67:shape===1?.18+Math.pow(Math.sin(i*Math.PI*2/count),2)*.76:Math.abs(i/count-.4)<.05?.98:.13)*(1+.08*Math.cos(i*2.94))
   return R(x+i*w/count,y-a,w/count*.66,2*a,col,1)
  })
 }
 // One switch flips each bank on its circuit. The two outer banks start
 // in alarm. Back-substitution from the left gives a hint after any tap.
 const circuits=[3,6,12,8]
 const formatVersion=n=>[3,10,14,33].includes(n)?-8:-7
 const targets={1:[1,2,4],34:[1,2,5]}
 // A few instruments are deliberately reversible. Moving an uncompromised
 // dial or switch in either direction is exploration, never a scored mistake.
 function setting(q){
  const {n,got:g}=q
  const progress=g.length,has=j=>g.includes(j),count=j=>g.filter(k=>k===j).length
  const sum=g.reduce((v,j)=>v+(targets[n]?.[j]||0),0)
  const aim=n===1?3:7
  const offset=g.reduce((v,j)=>v+(j===1?1:-1),0)
  const turn=(v)=>((v%8)+8)%8
  const pos=turn(offset+7)
  const reels=[count(0)%3,4+count(1)%3]
  const did=j=>count(j)%2===1
  const order={4:[1,2,0],7:[1,0],9:[1,0,2],12:[1],13:[0,2],15:[2,0],17:[2,0,1],18:[1,0],21:[2,0,1],23:[2],24:[1,0,1],25:[0,1],26:[1,4],28:[1,0],29:[1],30:[2,0],31:[2],35:[1],36:[0,2],37:[0,2,1],39:[1,0]}[n]
  let next=[],complete=false,mode='sequence',phase=Math.max(0,now-q.at),live=phase%3.6
  if(order){next=[order[progress]];complete=progress===order.length}
  else if(n===10){
   mode='solder'
   const heat=2*count(0)-count(1)
   next=[heat===3?2:heat<3?0:1];complete=has(2)
   return {heat,next,complete,mode,phase,live}
  }else if(n===14){
   mode='bank'
   const lamps=g.reduce((mask,j)=>mask^circuits[j],9)
   complete=lamps===0
   if(!complete)next=[Math.log2(lamps&-lamps)]
   return {lamps,next,complete,mode,phase,live}
  }else if(n===3){
   // Moving the filter is reversible. Only a bad save costs credit.
   mode='filter';next=[g[0]===2?5:2];complete=has(5)
  }else if(n===33){
   // The short plank fits either lane. Only one lane takes both.
   mode='bridge';next=[progress?(g[0]===3?2:g[0]):3];complete=progress===2
  }else if(n===1||n===34){
   mode='add';next=(n===1?[0,1]:[1,2]).filter(j=>!has(j));complete=sum===aim
  }else if(n===5){
   mode='turn';const delta=(n===5?2:-2)-offset;next=[+(delta>0)];complete=delta===0
  }else if(n===27){
   mode='turn';next=[+(turn(1-pos)<=4)];complete=pos===1
  }else if(n===8){
   mode='turn';next=[0,1].filter(j=>reels[j]!==[1,6][j]);complete=!next.length
  }else if(n===6){
   mode='latch';next=[progress?1:0];complete=progress===2
  }else if(n===0||n===38){
   mode='live'
   const armed=n===0?live>=2.14&&live<3.32:phase>=3.6
   if(armed)next=[0]
   complete=progress>0
  }else if([11,16,19,32].includes(n)){
   mode='flip'
   let plan=({11:[0,1],16:[0,2],19:[0,1],32:[0,1]})[n]
   next=[0,1,2].filter(j=>did(j)!==plan.includes(j));complete=!next.length
  }else {
   const needed=({2:[0,2],20:[1,3],22:[0,2]})[n]
   mode='collect';next=needed.filter(j=>!has(j));complete=!next.length
  }
  return {sum,aim,offset,pos,reels,progress,has,did,next,complete,phase,live,mode}
 }
 function paint(q){
  const {n,got:g,title}=q
  const {heat,lamps,sum,offset,pos,reels,progress:z,has,did,next,phase,live,complete:solved}=setting(q)
  let art='',html='',action=title
  const at=(x,y)=>'left:'+x/3+'%;top:'+y+'%;'
  // Labels remain native HTML to avoid SVG font loss in Safari.
  const text=(v,x,y,col=white,size=15,cls='')=>{
   html+='<span class="dprint '+cls+'" style="'+at(x,y)+'color:'+col+';font-size:'+size+'px">'+tr(v)+'</span>'
  }
  const hot=(j,x,y,w,h,caption='',cls='',label='')=>{
   if(solved)return
   const highlighted=q.hinted&&next.includes(j)
   const pressed=q.bad===j&&now-q.warn<.48
   html+='<button data-pick="'+j+'" aria-label="'+tr(label||caption||tr(q.name)+' '+(j+1))+'" class="'+cls+(highlighted?' keyed':'')+(pressed?' reject':'')+'" style="'+at(x,y)+'width:'+w/3+'%;height:'+h+'%">'+tr(caption)+'</button>'
  }
  const pad=(j,x,y,caption,cls='')=>hot(j,x,y,56,44,caption,'pad '+cls)
  const light=(x,y,col,r=4)=>C(x,y,r+4,col+'2b')+C(x,y,r,col)+C(x-1,y-1,r*.33,white)
  const slot=(x,y,v,fg=gold)=>{art+=R(x-16,y-15,32,30,navy);text(v,x,y,fg,21)}
  const entry=(vals,begin)=>{many(vals.length,k=>{pad(k,150+(k-(vals.length-1)/2)*67,73,vals[k])});for(let j=0;j<2;j++)slot(begin+j*34,23,vals[g[j]]??'·')}
  switch(n){
   case 30:{
    art+=R(5,4,290,92,navy,8)
    if(!z){
      art+=L('M149 90V81L142 73L149 65L156 73L149 81',ice,5)
      for(let j=0;j<3;j++){
       const x=47+103*j,y=j===1?22:47
       art+=C(x,y-10,10,slate)+R(x-17,y+3,34,13,slate)
       text(['Bia|比娅|比婭','Kit|阿洁|阿潔','Ruth|露丝|露絲'][j],x,y+29,white,13)
       hot(j,x,y+1,75,72,'','clear',['Bia|比娅|比婭','Kit|阿洁|阿潔','Ruth|露丝|露絲'][j])
      }
    }else{
     art+=bars(19,22,262,13,ice,1)
     if(!solved){hot(0,79,66,120,49,'Clerk|书记员|書記','pad');hot(1,221,66,120,49,'Press|记者|記者','pad')}
     else text('● REC',150,64,red,22)
    }
    break
   }
   case 0:{
    const phone=n===0
    const armed=next.length!==0
    art+=R(12,9,165,82,'#020e17',7)+R(18,15,153,70,navy,4)
    if(phone){
     text('26',43,33,ice)
     text(armed?'00':'01',126,56,armed?red:white,34)
     for(let j=0;j<4;j++)art+=R(33+11*j,67-j*6,8,7+j*6,!armed&&(live>=3.32||j<4-Math.floor(live/.55))?aqua:slate+'54')
    }else{
     art+=light(52,38,armed?red:slate,11)+bars(32,69,121,10,armed?red:slate,armed?1:0)
     text(armed?'● REC':'○ MIC',114,38,armed?red:ice,17)
    }
    hot(0,237,50,97,68,phone?'Capture|截屏|截圖':'● REC','pad '+(armed?'ready':''));break
   }
   case 1:case 34:{
    const ferry=n===1
    if(ferry){
     art+=R(9,5,184,38,'#174961',16)+many(40,j=>R(26+(j%10)*10,9+Math.floor(j/10)*8,7,5,'#80cdff',1))
     art+=many(3,j=>C(139+j*18,24,6,red))
    }else{
     art+=many(7,j=>{
      const x=20+j*25
      return C(x,19,6,gold)+R(x-7,27,14,14,ice)+L('M'+(x+6)+' 30l5 -5v-12',gold,3)
     })
    }
    text((ferry?40:0)+sum,246,23,aqua,23)
    for(let j=0;j<3;j++){const x=52+j*98;if(has(j))text('✓  +'+targets[n][j],x,74,aqua,16);else hot(j,x,74,84,44,'+ '+targets[n][j],'pad')}
    break
   }
   case 2:{
    art+=R(2,11,296,78,'#be4024',15)+R(8,24,284,52,'#ffefcb',7)+many(17,j=>R(13+j*16,13,10,2,'#e88969'))
    for(let j=0;j<3;j++){
     const x=62+j*88
     if(j===1||has(j)){text('MEI'[j],x,50,navy,27);continue}
     art+=many(72,k=>C(x+Math.sin(k*2.14)*31,50+Math.cos(k*7.324)*18,3+k%7,['#f3f8f7','#aabecd','#d8e2ea'][k%3]))
     art+=L('M'+(x-17)+' 29l12 11 -4 11 16 3 2 16m-2 -16 14 -11',slate)
     hot(j,x,50,82,69,'','clear')
    }
    break
   }
   case 3:{
    const level=g[0]||0
    const names=['Engine|引擎|偈聲','Child|孩子|細路','Mum|妈妈|媽咪']
    for(let j=0;j<3;j++){
     const x=50+j*100,signal=2+j,cut=level>=signal
     const col=cut?slate:j?aqua:gold
     art+=R(x-48,3,96,45,navy,5)
     text(names[j],x-8,16,cut?ice:white,13)
     text(cut?'×':'♪',x+32,16,cut?(j?red:aqua):col,16)
     for(let k=1;k<=4;k++){
      const bx=x-42+(k-1)*22
      art+=R(bx,30,18,11,k>signal?ink:k<=level?slate:col)
      if(k<=level&&k<=signal)art+=L('M'+(bx+2)+' 39l14 -7',navy,2)
     }
    }
    if(!solved){
     if(level)action=level===1?'Engine still audible. Raise the filter.|还有引擎声。调高一档|仲有偈聲。調高一級':level===2?'Both voices clear. Save the recording.|两个人声都清晰。保存录音|兩把聲都清楚。儲存錄音':'Voice lost. Lower the filter.|人声被滤掉了。调低档位|隔走咗人聲。調低級數'
     for(let j=1;j<=4;j++)hot(j,28+(j-1)*55,75,51,44,String(j),'pad'+(j===level?' ready':''),tr('Filter|滤波|濾音')+' '+j)
     hot(5,260,75,73,44,'Save|保存|儲存','pad'+(level===2?' ready':''))
    }
    break
   }
   case 25:{
    const k=2
    for(let j=0;j<k;j++){
     const w=300/k,x=w*(j+.5)
     const off=has(0)&&!j
     art+=R(x-w*.46,6,w*.92,38,'#03111b')+bars(x-w*.42,25,w*.84,off?1:j&&!solved?6:15,off?slate:j?gold:aqua,1,21+j*5)
     if(off){text('×',x,74,slate,19);continue}
     const cap=j?'Boost +|放大 +|放大 +':'Mute|静音|靜音'
     hot(j,x,73,w*.91,44,cap,'pad')
    }
    break
   }
   case 4:case 17:{
    const ticket=n===4
    const ids=ticket?['040','038','039']:['03:12','03:15','03:11']
    const labels=['HOLD|等待|等候','SOS|警报|警報','×|断线|斷線']
    for(let j=0;j<3;j++){
     const x=51+99*j,y=has(j)?59:46
     let col=has(j)?'#8ad5c0':paper
     art+=R(x-44,y-33,88,66,col,3)+C(x-44,y+2,5,navy)+C(x+44,y+2,5,navy)
     text(ids[j],x,y-13,ink,17)
     if(ticket)art+=many(22,k=>R(x-33+k*3,y+6,k%3?1:2,16,ink))
     else text(labels[j],x,y+14,rust,13)
     if(has(j))text('✓ '+(g.indexOf(j)+1),x,12,aqua,13)
     else hot(j,x,y,90,72,'','clear',ids[j])
    }break
   }
   case 5:{
    const delta=(offset-2)*18
    for(let j=0;j<2;j++){
     let x=119+(j?delta:0),y=j?68:28,col=j?gold:aqua
     art+=L('M65 '+y+'H235',slate,1)
     for(let k=0;k<3;k++)art+=L('M'+(x+k*32-9)+' '+y+'h5 l4 -16 5 28 5 -12',col)
    }
    art+=many(3,j=>R(118+j*32,5,2,87,'#79babb49'))
    pad(0,32,50,'←');pad(1,268,50,'→');break
   }
   case 6:{
    let left=z?Math.max(0,1-(now-q.armed)/3):1
    let angle=z?left*2:0
    art+=metal(54,50,34)+C(54,50,28,'#d75a27')+L('M54 50L'+(54+20*Math.sin(angle))+' '+(50-20*Math.cos(angle)),white,5)
    art+=L('M97 49h94',slate,6)+L('M97 49h'+94*left,z?gold:slate,4)
    if(!z)hot(0,54,50,82,80,'','clear','Wind|拧动|扭')
    else action='Catch it before the spring unwinds|回弹前锁住旋钮|彈返之前扣實個掣'
    hot(1,243,50,94,58,'Catch|锁定|扣實','pad '+(z?'ready':''));break
   }
   case 7:{
    art+=R(18,8,264,84,slate,8)+R(31,12,237,74,paper)+seal(188,48,35)
    art+=L('M45 20h177v24l-40 30H45z','#fcdb89',4)+R(43,18,144,59,'#fde8aa')+R(180,18,44,29,'#fde8aa')
    text('OSAKA',111,46,ink,18)
    art+=L('M184 74V45H222',rust,3)
    if(solved){art=R(18,8,264,84,slate,8)+card(31,12,237,74)+seal(188,48,35);html='';text('HK',188,48,rust,15);text('26',88,48,navy,23);break}
    if(!z){art+=metal(249,55,14)+L('M241 60l16 -10',ice,4);hot(1,256,56,56,68,'','clear')}
    else action='Peel back the folded corner|揭开折角|揭起隻角'
    hot(0,196,53,55,62,'','clear');break
   }
   case 8:{
    text('VHF',40,36,ice,15);text('16',40,65,aqua,21)
    for(let j=0;j<2;j++){
     const x=122+j*91,v=reels[j]
     art+=R(x-40,7,80,86,slate,11)+R(x-37,9,74,82,navy,10)+R(x-36,30,72,40,ink)
     const root=j?4:0; text(root+(v-root+2)%3,x,20,slate,13);text(v,x,50,white,24);text(root+(v-root+1)%3,x,80,slate,13)
     hot(j,x,50,82,88,'','clear','+1')
    }
    break
   }
   case 9:{
    const path='M29 39L104 74L178 26L262 74'
    art+=L(path,slate,13)+L('M29 39L104 26L178 74L262 26',ink,11)+L(path,navy,9)+L(path,gold,2)
    text('HK',25,40,white,14)
    const pts=[[178,26],[104,74],[262,74],[104,26],[178,74],[262,26]]
    pts.forEach(([x,y],j)=>{
     art+=node(x,y,9,has(j)?aqua:j<3?gold:slate)
     if(j===2)art+=R(x-19,y-12,38,20,ice)+R(x+5,y-9,10,9,navy)+C(x-11,y+10,5,ink)+C(x+11,y+10,5,ink)
     if(!has(j))hot(j,x,y,61,44,'','clear')
     else text('✓',x,y,aqua,13)
    })
    break
   }
   case 10:{
    const ready=heat===3
    if(heat>3)action='Too hot. Cool the joint to level 3.|过热，冷却到第3档|太熱喇，降返去第3格'
    else if(ready)action='Solder soft. Clip the bridge.|焊锡已软化。剪断焊锡桥|焊錫軟咗，剪斷錫橋'
    else if(heat)action='Heat the joint to level 3 before clipping.|加热到第3档再剪断|加熱到第3格先剪斷'
    art+=R(3,2,294,45,'#0a302e')
    for(let j=0;j<2;j++){
     const x=18+j*66
     art+=L('M'+x+' 4V45','#b28445',4)+C(x,25,11,gold)+C(x,25,7,slate)
    }
    const metalColor=heat>3?red:ready?gold:ice
    art+=L(solved?'M18 25H38M64 25H84':'M18 25H84',metalColor,6)
    if(!solved&&heat)art+=C(51,25,heat+3,metalColor)
    text(heat,119,25,ready?aqua:heat>3?red:white,20)
    for(let j=1;j<=6;j++){
     const x=140+(j-1)*25
     if(j===3)art+=R(x-3,5,25,39,aqua,4)
     art+=R(x,9,19,31,j>heat?ink:j>3?red:j===3?ice:gold)
    }
    hot(0,49,75,92,44,'Heat +2|加热 +2|加熱 +2','pad')
    hot(1,150,75,92,44,'Cool −1|冷却 −1|降溫 −1','pad')
    hot(2,251,75,92,44,'Clip|剪断|剪斷','pad'+(ready?' ready':''))
    break
   }
   case 11:{
    for(let j=0;j<2;j++){
     let x=103+j*94
     art+=card(x-40,15,80,70)
     let h=!j||did(0)?1:-1,v=!j||did(1)?1:-1
     art+=C(x+h*19,50-v*17,7,blue)+L('M'+x+' 50l'+(-h*15)+' '+(-v*20)+' 0 '+v*36+' '+h*31+' 0',blue,4)
    }
    pad(0,31,50,'↔');pad(1,269,50,'↕');break
   }
   case 12:case 23:{
    const shifts=n===12
    if(shifts)art+=card(3,7,294,86)
    for(let j=0;j<3;j++){
     const x=52+98*j
     if(shifts){
      text(['06–14','22–06','14–22'][j],x,33,ink)
      art+=many(5,k=>C(x-30+15*k,63,5,j===1?'#b7aa91':ink))
     }else{
      art+=card(x-42,10,84,81)
      if(j<2)art+=C(x-30,21,4,navy)+C(x-17,21,4,navy)
      text('0'+(j+1),x,55,ink,20)
     }
     hot(j,x,50,90,80,'','clear')
    }
    break
   }
   case 13:case 28:{
    if(n===13){text('06:00   06:28   08:14',90,23,ice,15);entry(['0','2','6','8'],211)}
    else{art+=R(13,6,144,35,paper);text('N. M.',85,24,rust,19);entry(['M','N','W','V'],211)}
    break
   }
   case 14:{
    for(let j=0;j<4;j++){
     const x=38+75*j,on=!!(lamps&(1<<j))
     art+=R(x-33,3,66,43,navy,6)
     text(String(j+1),x-13,17,ice,15)
     text(on?'!':'✓',x+12,17,on?gold:aqua,16)
     art+=many(3,k=>light(x+(k-1)*17,35,on?gold:aqua,4))
     const caption=j===3?'4':(j+1)+' + '+(j+2)
     hot(j,x,75,68,44,caption,'pad')
    }
    break
   }
   case 35:{
    for(let j=0;j<3;j++){
     const x=51+j*99,id=['03','RUTH','11'][j]
     text(id,x,19,ice,15)
     art+=R(x-19,34,38,59,'#01111f',7)+R(x-14,has(j)?63:40,28,23,has(j)?slate:ice,4)
     if(!has(j))hot(j,x,57,65,73,'','clear',id)
    }
    break
   }
   case 15:{
    const terminal=[red,slate,white]
    for(let j=0;j<3;j++){
     const x=57+j*93
     art+=node(x,29,18,terminal[j]);text(['+','Ω','−'][j],x,29,ice,15)
     if(!has(j))hot(j,x,27,78,50,'','clear')
    }
    art+=L('M47 98 Q85 83 59 '+(solved?29:69),red,6)+L('M250 98 Q210 87 243 '+(z?29:69),z?white:slate,6)
    if(!z)art+=R(229,58,28,20,'#02060a')
    text(solved?'24 V':z?'+':'−',150,72,z?red:white,23)
    break
   }
   case 16:{
    art+=R(5,11,290,78,paper)
    for(let j=0;j<3;j++){
     let x=47+j*69,y=([0,2].includes(j)!==did(j)?30:61)
     art+=R(x,16,67,68,'#d4c19a')+L('M'+x+' '+y+'h19l7 -11 7 26 8 -15h26',ink,2)
     hot(j,x+33,50,65,75,'','clear')
    }
    art+=L('M10 61H46 M253 61H289',rust,3);break
   }
   case 18:{
    art+=metal(82,50,38)+C(82,50,31,'#ae3322')+C(82,48,28,'#da512d')
    text('STOP',82,49,white,15)
    if(!z){
     art=metal(47,24,17)+metal(47,76,17)+L('M65 24H115L181 76H210 M65 76H115L181 24H210',gold,3)+
      L('M139 57L155 44',navy,9)+L('M139 57L155 44',gold,3)
     text('M',47,24,white,17);text('⚠',47,76,gold,17)
     hot(2,250,24,94,44,'A','pad')
     hot(1,250,76,94,44,'B','pad')
    }else{action='Motor circuit selected. Test the stop.|已选电机电路，试按停机键。|揀咗摩打電路，試吓停機掣。';art+=bars(164,51,112,solved?1:24,red,1);hot(0,83,50,92,85,'','clear','STOP')}
    break
   }
   case 29:{
     for(let j=0;j<3;j++){
       let x=50+100*j
       art+=R(x-46,3,92,94,j===1&&solved?'#115745':'#123447',6)
       text(['14','04','01'][j],x,21,gold,16)
       text(tr('Width|宽|闊')+' '+[10,9,7][j]+' m',x,51,white,13)
       text(tr('Depth|深|深')+' '+[4,6,7][j]+' m',x,78,ice,13)
       hot(j,x,50,92,94,'','clear',['14','04','01'][j])
     }
     break
   }
   case 19:{
    const train=n===29
    const a=did(0),b=did(1)
    const sy=train?74:26,oy=100-sy
    art+=L('M15 50H65L111 '+sy+'H177L232 50H281M65 50L111 '+oy+'H177L232 '+oy,slate,5)
    const entryY=a?sy:oy,exitY=b?50:sy
    art+=L('M15 50H65L111 '+entryY+'H177',a?aqua:red,4)
    art+=L('M177 '+sy+'L232 '+exitY+'H276',b?aqua:red,4)
    art+=node(65,50,11,gold)+node(177,sy,11,gold)
    if(!train){text('×',142,oy,red,24);text('M',284,50,white)}
    else {text('14',271,oy,red);text('04',283,50,aqua);text('01',283,sy,red)}
    hot(0,67,50,62,60,'','clear');hot(1,178,sy,62,46,'','clear');break
   }
   case 20:{
    for(let j=0;j<4;j++){
     const x=8+(j%2)*145,y=4+(j>>1)*48
     art+=R(x,y,137,44,paper)
     text('0'+(j+1),x+20,y+22,ink,14)
     if(has(j)){text('✓',x+86,y+22,blue,20);continue}
     art+=L('M'+(x+42)+' '+(y+25)+'q19 -20 17 -6t16 2q15 -18 17 -3t29 4',j%2?'#8c887a':blue,j%2?2:4)
     hot(j,x+68,y+22,136,45,'','clear')
    }
    break
   }
   case 21:{
    art+=card(9,5,126,90)
    if(!has(1))art+=L('M67 11V88',blue,5)
    if(!has(0)){art+=seal(70,48,34);text('RECIFE',70,33,rust,11)}
    if(!has(2))art+=L('M20 56L120 46',navy,7)
    for(let j=0;j<3;j++){
     const x=[172,255,213][j],y=[25,25,75][j]
     if(has(j))continue
     art+=R(x-31,y-20,62,40,paper)
     art+=j===0?seal(x,y,17):j===1?L('M255 10V40',blue,5):L('M190 79L236 71',navy,7)
     hot(j,x,y,71,45,'','clear')
    }
    break
   }
   case 22:{
    for(let j=0;j<3;j++){
     const x=4+99*j
     art+=R(x,9,94,82,has(j)?aqua:paper,4)+L('M'+(x+5)+' 52h84',rust,1)
     many(6,k=>text('RECIFE'[k],x+13+13.5*k,k===(j===1?3:0)?58:39,ink,16))
     text(has(j)?'✓':'ABC'[j],x+47,79,ink,13)
     if(!has(j))hot(j,x+47,50,94,82,'','clear','ABC'[j])
    }
    break
   }
   case 24:{
    const seq=[1,0,1],step=Math.floor(phase/.52)
    for(let j=0;j<3;j++){
     let on=j<z
     if(j<=step)text(seq[j]?'R':'L',102+j*48,18,on?aqua:ice,17)
     else art+=C(102+j*48,18,4,slate)
    }
    for(let j=0;j<2;j++){
     let x=83+134*j,active=step<3&&seq[step]===j
     art+=R(x-62,38,124,56,'#6c332b',13)+R(x-61,34,122,50,active?gold:paper,13)
     text(j?'R':'L',x,60,ink,21)
     hot(j,x,63,124,62,'','clear',j?'R':'L')
    }
    break
   }
   case 26:{
    // The survey grid has separate street and row scales. Picking a
    // street exposes its sightline. The row then fixes the intersection.
    const col=162
    for(let j=0;j<3;j++){
     const x=81+j*81
     if(!z)hot(j,x,50,78,92,'','clear','ABC'[j])
     text('ABC'[j],x,15,z&&j===1?aqua:ice,14)
     for(let k=0;k<2;k++){
      const y=43+34*k
      art+=R(x-37,y-14,74,28,'#cfbe9a')+many(5,l=>R(x-34+14*l,y-11,10,22,'#ab9975'))
     }
    }
    for(let k=0;k<2;k++){
     const y=26+k*48
     text(k+1,23,y,ice,15)
     art+=L('M31 '+y+'L42 '+(43+34*k),slate,1)
     if(z)hot(3+k,24,y,45,45,'','clear',String(k+1))
    }
    if(z){
     action='Select row 2 on the left|在左侧标出第2排|喺左邊揀第二排'
     art+=L('M162 27V94',aqua,4)
    }
    if(solved)art+=C(col,77,22,rust)+C(col,77,19,paper)+L('M151 76l7 7 15 -15',rust,4)
    break
   }
   case 27:{
    const ang=pos*Math.PI/4
    art+=metal(150,50,45)+many(8,k=>{
     let a=k*Math.PI/4
     return C(150+39*Math.sin(a),50-39*Math.cos(a),3,k===1?gold:slate)
    })
    text('N',150,14,white,12);text('E',190,50,white,12);text('NE',185,22,gold,12)
    art+=L('M150 50L'+(150+31*Math.sin(ang))+' '+(50-31*Math.cos(ang)),red,5)+C(150,50,6,gold)
    pad(0,46,50,'↶');pad(1,254,50,'↷');break
   }
   case 31:{
    // One minute hand moves on an enlarged quadrant of a clock face.
    art+=L('M38 20A204 60 0 0 1 242 80',slate,3)
    const points=[[140,28],[204,39],[242,76]]
    const [x,y]=points[solved?2:0]
    art+=L('M38 80L'+x+' '+y,red,4)+C(38,80,8,gold)
    points.forEach(([x,y],j)=>{
     art+=C(x,y,19,ink)
     text(['05','10','15','20'][j],x,y,white,16)
     hot(j,x,y,49,44,'','clear','14:'+['05','10','15','20'][j])
    })
    text(solved?'14:15':'14:05',60,26,aqua,19)
    break
   }
   case 32:{
    const up=did(0),across=did(1)
    art+=L('M18 73H78 M129 26H175 M218 26H278',slate,10)
    art+=L('M18 73H78',aqua,5)
    art+=L(up?'M78 73H104V26H129':'M78 73H104V93',aqua,7)
    if(up)art+=L('M129 26H174',aqua,5)
    art+=L(across?'M174 26H218':'M174 26H196V69',up?aqua:slate,7)
    text('P',274,24,gold,20)
    hot(0,104,64,69,65,'','clear');hot(1,196,41,66,65,'','clear');break
   }
   case 33:{
    const stuck=z&&g[0]!==3
    if(z)action=stuck?'No 3 m gap in A. Tap your plank to undo.|A 路没有3米缺口。点木板取回|A 路冇3米缺口。撳木板攞返':'Now fit the 3 m plank in lane B.|在 B 路铺好3米板|喺 B 路鋪埋3米板'
    for(let row=0;row<2;row++){
     const y=24+row*52
     art+=R(3,y-22,294,44,'#544636',6)+R(36,y-20,235,40,'#aa8461',3)
     text('AB'[row],19,y,white,16)
     text(solved&&row?'✓':'→',282,y,solved&&row?aqua:ice,17)
     for(let col=0;col<2;col++){
      const j=row*2+col,len=j===2?3:2,x=95+118*col,w=len*36
      art+=R(x-w/2,y-20,w,40,'#0f3c55')
      if(has(j)){
       art+=many(3,k=>R(x-w/2,y-19+k*13,w,12,stuck?'#9d4c39':'#19776b'))
       art+=C(x-w/2+6,y,2,ice)+C(x+w/2-6,y,2,ice)
      }else{
       for(let d of [-12,12])art+=L('M'+(x-27)+' '+(y+d)+'q7 -5 14 0t14 0t14 0t14 0',slate,2)
      }
      text(len+' m',x,y,has(j)?white:ice,14)
      const label='AB'[row]+' '+(col?tr('right|右|右'):tr('left|左|左'))+' '+len+' m'
      hot(j,x,y,w,46,'','clear',label)
     }
    }
    break
   }
   case 36:{
    art+=card(12,14,124,72)+L('M12 14L74 59L136 14','#96784a')
    text('§',74,29,ink,20)
    if(solved)text('→ '+tr('Judge|法官|法官'),211,53,gold,18)
    if(!z){hot(0,74,65,86,44,'Seal|封口|封口','pad')}
    else{art+=C(74,56,14,rust);text('✓',74,56,paper,14);action='Who can grant a closed hearing?|谁能批准不公开审理？|邊個有權批准閉門聆訊？'}
    hot(1,218,26,134,44,'Press|媒体|記者','pad')
    hot(2,218,74,134,44,'Judge|法官|法官','pad')
    break
   }
   case 37:{
    art+=card(5,7,290,86)+L('M20 79H278',ink,1)
    const stroke=['M50 68 Q76 -6 135 30','M135 30Q170 94 246 61']
    for(let j=0;j<2;j++)art+='<g stroke-dasharray="'+(z>j?'0':'4 6')+'">'+L(stroke[j],z>j?blue:slate,3)+'</g>'
    for(let j=0;j<3;j++){
     let x=[50,246,135][j],y=[68,61,30][j]
     art+=node(x,y,8,has(j)?blue:ink)
     if(!has(j))hot(j,x,y,61,50,'','clear')
    }
    if(!z)art+=L('M20 21L43 59',navy,10)+L('M42 58L48 66',gold,5)
    break
   }
   case 38:{
    const yes=[1,0,1,1,0,1,0,1,0,1,0],tally=Math.min(11,Math.floor(phase/.36))
    for(let j=0;j<11;j++){
     const x=20+(j%6)*29,y=27+Math.floor(j/6)*35
     art+=C(x,y,11,tally>j?yes[j]?aqua:red:ink)
     if(tally>j)text(yes[j]?'✓':'×',x,y,navy,15)
    }
    text(tr('YES|赞成|贊成')+'  '+yes.slice(0,tally).reduce((a,b)=>a+b,0)+' / 6',96,88,ice,13)
    art+=C(240,54,34,'#c89745')+R(205,57,70,34,navy)+R(201,55,78,8,gold)+R(233,13,14,10,paper)
    hot(0,241,46,96,77,'','clear','Bell|铃|鐘');break
   }
   case 39:{
    art+=card(5,3,290,94)
    text('Market|市场|街市',66,52,ink,17)
    text('Dam|大坝|大壩',224,52,ink,17)
    if(solved)art+=seal(66,52,33)
    if(z){art+=L('M188 62L261 41',rust,5);action='Ratify what remains|盖章确认余下条款|蓋印確認剩低嗰項'}
    else hot(1,225,50,116,68,'','clear')
    hot(0,66,50,116,68,'','clear');break
   }
  }
  const task=find('.desk-instruction')
  task.textContent=tr(action)
  const stage=find('.desk-tools')
  const fragment=document.createElement('template')
  fragment.innerHTML='<svg aria-hidden="true" viewBox="0 0 300 100" preserveAspectRatio="none">'+art+'</svg>'+html
  // Never detach a button during touchstart → click. Safari can discard
  // the gesture if a lamp, count or spring changes before touchend.
  const fresh=fragment.content
  for(const node of Array.from(stage.children)){
   const candidate=node.matches('button')&&fresh.querySelector('[data-pick="'+node.dataset.pick+'"]')
   if(!candidate){node.remove();continue}
   node.className=candidate.className
   node.setAttribute('aria-label',candidate.getAttribute('aria-label'))
   node.style.cssText=candidate.style.cssText
   if(node.textContent!==candidate.textContent)node.textContent=candidate.textContent
   candidate.remove()
  }
  stage.appendChild(fresh)
 }
 function redraw(){
  if(!c||c.settled)return
  const q=setting(c)
  // Live parts swap only when the instrument changes. Fixed controls
  // survive the whole touch, even at a transition between frames.
  const phase=+q.phase.toFixed(4)
  let step=c.n===24?Math.min(3,Math.floor(phase/.52)):c.n===38?Math.min(11,Math.floor(phase/.36)):c.n===0?Math.floor(q.live/.55):0
  const v=step+'-'+q.next.join('')+'-'+c.got.join('.')+'-'+c.hinted+'-'+c.bad
  if(c.n===6&&c.got.length){
   if(now-c.armed>=3){
    c.got=[];c.wrong++;store();fx('miss')
    return redraw()
   }
   step=Math.floor((now-c.armed)*15)
  }
  const key=v+'-'+step
  if(c.draw===key)return
  if(c.n===24&&step<3&&c.tick!==step)fx('tap')
  if(c.n===38&&step>0&&c.tick!==step)fx('tap')
  c.draw=key;c.tick=step
  paint(c)
  const help=find('.desk-help')
  help.disabled=!!c.hinted
  help.textContent=tr(c.hinted?'Assisted|已辅助|有提示':'Hint · ½|提示 · 半分|提示 · 半分')
 }
 function begin(i,b,second,start,end,k,s){
  let idx=2*b+(+second),n=[2,5,8,12].indexOf(i)*10+idx
  const [type,title,report]=exhibits[n]
  const name=fieldNotes[i][idx][0]
  c={i,n,k,name,title,type,report,beat:+second,at:start,last:end,lang:tr('en|zh|hk'),got:[],wrong:0,hinted:false,bad:-1,warn:-1,armed:now}
  if(s.work?.k===k){
   const previous=s.work
   c.wrong=previous.wrong||0;c.hinted=!!previous.hinted
   if(Array.isArray(previous.got)&&previous.got[0]===formatVersion(n)){
    c.got=previous.got.slice(2);c.armed=previous.got[1]
   }
  }
  desk.className='station'+i;desk.dataset.tool=type
  desk.innerHTML='<div class="desk-heading"><div><div class="desk-tag">'+tr(name)+'</div><div class="desk-instruction"></div></div><button class="desk-help"></button></div><div class="desk-tools"></div><div class="desk-run"><div></div></div>'
  c.bar=find('.desk-run div')
  desk.hidden=false
  redraw()
 }
 // A version prefix separates new instrument settings from old saves
 // whose numeric array represented selected answer cards.
 function store(){
  checkpoint(c.k,{got:[formatVersion(c.n),c.armed,...c.got],wrong:c.wrong,hinted:c.hinted})
 }
 function finish(ok){
  if(!c||c.settled)return
  c.settled=true;c.ended=now
  const q=c,remaining=q.last-now
  if(ok){
   desk.classList.add('won')
   paint(q)
   const reveal=find('.desk-tools')
   desk.innerHTML='<div class="desk-note"><strong>✓</strong><span>'+tr(q.report)+'</span></div>'
   if([1,2,3,4,5,7,8,9,10,11,13,14,15,16,17,18,19,20,21,22,25,26,27,28,29,30,31,32,33,34,35,36,37,39].includes(q.n)){
    reveal.classList.add('desk-reveal');desk.appendChild(reveal)
   }
   if(remaining>1.45){
    const next=document.createElement('button')
    next.textContent=tr('Next ›|继续 ›|繼續 ›')
    next.className='desk-next'
    next.onclick=()=>{if(c===q&&now-q.ended>.25)skip(q.beat)}
    find('.desk-note').appendChild(next)
   }
   if(c.n===38)fx('bell')
  }
  done(q.beat,ok,q.hinted,q.report,remaining,q.wrong>0)
 }
 function press(j){
  const q=setting(c)
  if(c.bad===j&&now-c.warn<.18)return
  let valid=q.next.includes(j)
  if(q.mode==='turn'||q.mode==='flip')valid=true
  if(q.mode==='bank')valid=true
  if(q.mode==='solder'&&j!==2){
   if((j===0&&q.heat>4)||(j===1&&!q.heat))return
   valid=true
  }
  if(q.mode==='filter'&&j!==5){c.got=[];valid=true}
  if(q.mode==='bridge'){
   if(c.got.length&&c.got[0]===j){
    c.got=[];c.bad=-1;desk.classList.remove('recheck')
    fx('tap');store();redraw();return
   }
   if(!c.got.length)valid=j!==2
  }
  if(c.n===5&&Math.abs(q.offset+(j===1?1:-1)-2)>3)return
  if(!valid){
   c.bad=j;c.warn=now;c.wrong++
   desk.classList.add('recheck')
   fx('miss');store();redraw();return
  }
  if(c.n===6&&j===0)c.armed=now
  c.got.push(j)
  c.bad=-1
  desk.classList.remove('recheck')
  if(setting(c).complete){finish(true);return}
  fx(({2:'break',7:'pick',10:'close',14:'lock',18:'open',24:'tap',33:'pick',36:'lock'})[c.n]||'tap')
  store();redraw()
 }
 desk.addEventListener('click',e=>{
  if(!c||c.settled||desk.hidden||desk.parentElement.hidden||now>=c.last)return
  if(e.target.closest('.desk-help')){
   c.hinted=true;fx('open');store();redraw();return
  }
  const b=e.target.closest('[data-pick]')
  if(b)press(+b.dataset.pick)
 })
 function frame(i,b,p,s){
  const second=p>=30,at=second?32.2:7.3,end=second?42.9:17.3
  const k=(i*5+b)+'.'+Number(second)
  if(c&&c.k!==k)hide()
  now=p
  if(p<at||p>=end){
   if(c&&!c.settled&&p>=end)finish(false)
   if(c)hide()
   return
  }
  if(c&&c.settled){
   if(p-c.ended>2.35)find('.desk-reveal')?.remove()
   return
  }
  if(s.puzzles?.[k]!=null){hide();return}
  if(!c||c.lang!==tr('en|zh|hk'))begin(i,b,second,at,end,k,s)
  if(c.bad>=0&&p-c.warn>.48){c.bad=-1;desk.classList.remove('recheck')}
  c.bar.style.transform='scaleX('+((end-p)/(end-at))+')'
  redraw()
 }
 function hide(){desk.hidden=true;c=null}
 return {frame,hide}
}
