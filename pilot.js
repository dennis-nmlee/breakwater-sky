'use strict';
(()=>{
const $=id=>document.getElementById(id), show=(id,visible)=>$(id).hidden=!visible, txt=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t}
const diagnostics=new URLSearchParams(location.search).get('stats')==='1'
let frames=[],frameStart=0
function sampleFrames(t,dt){
 if(!frameStart||dt>.45){frameStart=t;frames=[];return}
 frames.push(1000*dt)
 if(t-frameStart<3000)return
 const fps=1000*frames.length/(t-frameStart),canvas=$('screen')
 frames.sort((a,b)=>a-b)
 let info=$('perf')
 if(!info){info=document.createElement('output');info.id='perf';$('hud').appendChild(info)}
 info.textContent=(render.software?'CPU':'GL')+' · '+canvas.width+'×'+canvas.height+' · '+fps.toFixed(1)+' FPS · P95 '+Math.round(frames[Math.floor(frames.length*.95)])+' ms'
 frameStart=t;frames=[]
}
const storage='breakwaterSky.1',B=43.2,L=216,E=66
let saved,savedText=null,volatile=false,stale=false
try{savedText=localStorage.getItem(storage);saved=JSON.parse(savedText)}catch(e){volatile=savedText===null}
const fresh=()=>({i:0,t:0,decisions:{},taps:{},elapsed:0,puzzles:{},streak:0,high:0,boostUntil:-1,rules:6})
let data=Object.assign({language:0,volume:[.68,1,.76],muted:false,reduced:false,quality:0,unlocked:0,seen:[],game:null,records:{},badges:{}},saved)
const objectMap=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{}
data.traces=objectMap(data.traces);data.pins=objectMap(data.pins);data.records=objectMap(data.records);data.badges=objectMap(data.badges)
if(data.game){
 const g=data.game
 if(!Number.isInteger(g.i)||g.i<0||g.i>16||!Number.isFinite(g.t))data.game=null
 else data.game={...fresh(),...g,rules:g.rules===6?6:5,puzzles:objectMap(g.puzzles),t:Math.max(0,Math.min(g.i===16?E:L,g.t)),decisions:objectMap(g.decisions),taps:objectMap(g.taps),done:!!g.done&&g.i===16}
}
if(![0,1,2].includes(data.language))data.language=0
if(!Array.isArray(data.volume)||data.volume.length!==3||data.volume.some(x=>!Number.isFinite(x)||x<0||x>1))data.volume=[.68,1,.76]
data.seen=Array.isArray(data.seen)?[...new Set(data.seen.filter(i=>Number.isInteger(i)&&i>=0&&i<6))]:[]
data.unlocked=Math.min(15,Math.max(data.unlocked|0,data.game?.i||0))
let s=data.game,mode='home',panel='',playing=false,render,scene,camera,update,room=false,last=0,stamp=0,fmt='',phase='',kind='',slot='',current=0,span=0,base=0,hit=-10,miss=-10,choiceAt=-15,lastKind='',hitPhase=0,noticeUntil=0,quality=1,slow=0,fast=0,skip=false,ending=-1,once='',lost=false
const lang=()=>data.language,tr=t=>String(t??'').split('|')[lang()]||String(t||'').split('|')[0]
const roomIndex=i=>[2,5,8,12].includes(i),num=n=>String(n).padStart(2,'0'),sec=t=>num(Math.floor(t/60))+':'+num(Math.floor(t%60))
function changedElsewhere(){
 if(stale)return
 stale=true;playing=false;mode='changed';radio.pause(true)
 $('transition').style.opacity=0;screen('changed')
}
function persist(){
 if(stale)return
 try{
  if(localStorage.getItem(storage)!==savedText){changedElsewhere();return}
  const next=JSON.stringify(data)
  if(next!==savedText){localStorage.setItem(storage,next);savedText=next}
 }catch(e){volatile=true}
}
addEventListener('storage',e=>{
 if(e.key===storage&&e.newValue!==savedText)changedElsewhere()
})
const names=['Kit Lau|刘洁|劉潔','Amal Idrissi|阿玛尔·伊德里西|阿瑪爾·伊德里西','Ruth Keller|露丝·凯勒|露絲·凱勒','Bia Rocha|比娅·罗沙|比婭·羅沙']
function ruling(){
 let e=s.atFiling??'—'
 return 'Filed with '+e+' of 32. Petition denied. Kit opens the market gate alone.|提交时证据只有 '+e+' / 32。请愿被驳回，阿洁只能打开市场闸门。|交表嗰陣得 '+e+' / 32 格證據。申請被拒，阿潔只可以開街市道閘。'
}
const rescue='Rescue|救援|救援',proof='Evidence|证据|證據',back='Back|返回|返回',resume='Resume|继续|繼續',reset='Reset game|重置游戏|重設遊戲',settings='Settings|设置|設定',archive='Flight log|飞行记录|飛行紀錄',replay='Replay mission|重玩本关|重玩呢關'
const soundOn='<svg viewBox="0 0 24 24"><path d="M2 9v6h4l6 5V4L6 9H2zM15 8q4 4 0 8l1 1q5-5 0-10zM18 5q7 7 0 14l1.4 1.4q8.4-8.4 0-16.8z"/></svg>',soundOff='<svg viewBox="0 0 24 24"><path d="M2 9v6h4l6 5V4L6 9H2zM15 8l3 4-3 4 1.5 1 2.7-3.5L22 17l1.4-1-3-4 3-4L22 7l-2.8 3.5L16.5 7z"/></svg>'
const button=(label,act,cls='')=>'<button class="'+cls+'" data-action="'+act+'">'+tr(label)+(cls==='primary'?'<span>→</span>':'')+'</button>'
const cap=(label)=>'<small>'+tr(label)+'</small>'
const languages=()=>'<div class="lang">'+['English','简体中文','香港粵語'].map((v,j)=>button(v,'lang'+j,j===lang()?'on':'')).join('')+'</div>'
const radioText={
 brief:'Dispatch|任务简报|出勤簡報',
 gold:'Perfect|精准|準繩',rush:'Time trial|限时挑战|限時挑戰',mission:'Campaign|主线|主線',
 clean:'Clean run|全中|全中',miss:'Missed|错过|錯過',lock:'Locked|锁定|鎖定',
 wing:'Air rescue|空中救援|空中救援',score:'Score|得分|得分',link:'Streak|连击|連擊',
 best:'Best|最高分|最高分',go:'Launch|出发|出發',marks:'Marks|印记|分數',
 clear:'Course clear|完成航线|飛完全程',out:'Wing recalled|返航检修|返航檢修',again:'Retry|再来一次|再飛一次',
 command:'Tap the target. Time the last tap in gold.|点击目标。最后一下等金色亮起。|撳目標，最後一下等金色先撳。',
 choice:'Route chosen|已选航线|揀咗航線',hit:'Hits|命中|命中',done:'Mission complete|任务完成|完成任務',
 start:'Start flight|开始飞行|起飛',exits:'Title screen|标题画面|主畫面',case:'Deductions|推断正确|推理啱',
 late:'After the call|行动结果|行動結果',repair:'Shield restored|护盾恢复|護盾回復',
 linkNow:'Tap again|继续点击|再撳',record:'Personal best|个人最佳|個人最佳',
 crossed:'Default route|默认路线|預設路線',
 boost:'Slipstream|进入尾流|進入尾流',evade:'Clear|已避开|避開咗',rescue:'Backup sent|支援已出发|已派支援',
 scan:'Signal locked|信号锁定|鎖定訊號',drop:'Recovered|已接收|接住咗',zoom:'Filed|已归档|已記錄',
 time:'Waiting for gold is optional|金色命中有奖励|等金色有獎勵',
 freeze:'Slow motion|慢动作|慢動作',
 failed:'No shields left. Try a clean run to restore them.|护盾耗尽。连续命中可以恢复。|冇晒護盾，連續撳中就可以補返。'
}
const ui=k=>tr(radioText[k])
const rushHint='15 targets. Tap each target, hit gold for double. Lose all three shields and the crew recalls you. Four hits in a row repair one. Halfway, choose repairs or double stakes.|共15个目标，点击目标，金色得双倍分。三格护盾耗尽就返航，连中四次补一格。中途可选维修或双倍攻防。|15個目標。撳目標，撳中金色有雙倍分。三格護盾用晒就要返航，連中四次補返一格。中途揀維修或者雙倍攻防。'
const rushLabels={0:'Neon run|霓虹飞驰|霓虹飛馳',1:'Storm surge|穿越风暴|穿越風暴',3:'The courier|追踪货车|追蹤貨車',4:'Live current|电流危机|電流危機',6:'Bell gorge|钟声峡谷|鐘聲峽谷',7:'Solar slalom|镜阵穿梭|鏡陣穿梭',9:'Crane alley|吊臂迷阵|吊臂迷陣',10:'Sea patrol|海上追击|海上追擊',11:'Black squall|骤雨来袭|暴雨嚟襲',13:'Icefall|冰川俯冲|冰川俯衝',14:'Spillway|泄洪道|排洪道',15:'Last light|最后的灯|最後一盞燈'}
let rush=null,challenge=0,steps=[],chain=0,stageAt=-1,grade=0,slotNow=null,missedKind='',soundTime=0,goldOn=false,initialGold=false,hotUntil=-1,goldGrace=-5,resumeSlot='',resumeTime=0
const bool=n=>!!n
const safeNum=n=>Number.isFinite(n)?n:0
const medals=(hit,perfect,solves,choice,indoor)=>indoor?(hit>=9&&solves>=8?3:hit>=7&&solves>=5?2:hit+solves>=6?1:0):(hit>=18&&perfect>=7?3:hit>=14&&perfect>=3?2:hit>=8?1:0)
function mark(n){return '<span class="medals">'+'★'.repeat(n)+'<i></i>'+'☆'.repeat(3-n)+'</span>'}
function nextStar(i){
 let stars=data.badges[i]||0
 if(stars>=3)return cap('All stars earned|已获三星|攞齊三星')
 let labels=roomIndex(i)?['6 total hits and deductions|命中及推理合计6次|命中同推理共6次','7 inspections · 5 deductions|检查7件 · 解开5题|查7件 · 解5題','9 inspections · 8 deductions|检查9件 · 解开8题|查9件 · 解8題']:['8 hits|命中8次|撳中8次','14 hits · 3 gold|命中14次 · 精准3次|撳中14次 · 準繩3次','18 hits · 7 gold|命中18次 · 精准7次|撳中18次 · 準繩7次']
 return '<p class="nextStar">☆  '+tr(labels[stars])+'</p>'
}
function recap(i){
 let hit=0,gold=0,solves=0,choice=0
 for(let b=5*i;b<5*i+5;b++){
  if(s.decisions[b])choice++
  for(let j=0;j<4;j++){
   let k=b+'.'+j,v=s.taps[k]
   if(v)hit++;if(Math.abs(v)>1)gold++;if(s.puzzles[k]>0)solves++
  }
 }
 return {hit,gold,choice,solves,stars:medals(hit,gold,solves,choice,roomIndex(i))}
}
function emit(text,style='',dur=1.2){
 const a=$('reward');a.className=style;txt('reward',text);a.hidden=false
 a.getAnimations?.().forEach(x=>x.cancel());if(a.animate)a.animate([{opacity:0,transform:'translate(-50%, 8px)'},{opacity:1,offset:.13,transform:'translate(-50%, 0)'},{opacity:1,offset:.79},{opacity:0,transform:'translate(-50%, -7px)'}],{duration:dur*1000,fill:'forwards'})
 hotUntil=s.t+dur
}
function punch(best,stage=false){
 let q=$('impact'),p=$('aim')
 q.hidden=false;q.style.left=p.style.left;q.style.top=p.style.top
 q.style.color=stage?'#abffef':best?'#ffd784':'#66ffe2'
 if(q.animate){q.getAnimations().forEach(v=>v.cancel());q.animate([{transform:'translate(-50%,-50%) scale(.67)',opacity:1},{transform:'translate(-50%,-50%) scale('+ (stage?1.15:1.72)+')',opacity:0}],{duration:stage?225:410,fill:'forwards'})}
 else q.hidden=true
}
function getCallback(id){
 let cb=stakes.callbacks[id]
 if(!cb||s.decisions[cb[0]]==null)return null
 let d=s.decisions[cb[0]]
 return cb[d<0?1:d>0?2:3]
}
const liveScore=(i)=>meter()[i]+(s.rules===6?'.'+meter()[i+2]:'')
const missionCard=(i)=>'<div class="brief">'+cap(radioText.brief)+'<b>'+tr(stakes.objectives[i])+'</b><p>'+tr(stakes.briefs[i])+'</p></div>'
// A different optional medal for each short course. All require a finish.
const goals={
 0:['Hit gold 6 times|精准命中6次|準繩命中6次',r=>r.golds>=6],
 1:['Finish with full shields|满护盾冲线|滿護盾衝線',r=>r.hp===3],
 3:['Chain 10 hits|连中10次|連中10次',r=>r.top>=10],
 4:['Take High and score 4,000|爬升，得4000分|飛高，攞4000分',r=>r.route===1&&r.score>=4000],
 6:['Score 3,500 on Low|低飞，得3500分|低飛，攞3500分',r=>r.route===-1&&r.score>=3500],
 7:['Hit gold 9 times|精准命中9次|準繩命中9次',r=>r.golds>=9],
 9:['Hit every target|全部命中|全部命中',r=>r.hits===15],
 10:['Finish High with full shields|爬升，满护盾冲线|飛高，滿護盾衝線',r=>r.route===1&&r.hp===3],
 11:['Chain 12 hits|连中12次|連中12次',r=>r.top>=12],
 13:['Take High and score 6,000|爬升，得6000分|飛高，攞6000分',r=>r.score>=6000],
 14:['Hit gold 12 times|精准命中12次|準繩命中12次',r=>r.golds>=12],
 15:['Take High and score 7,500|爬升，得7500分|飛高，攞7500分',r=>r.score>=7500]
}
function medalLine(i,won=data.pins[i]){
 return '<div class="trialMedal">'+(won?'★':'☆')+'  '+tr(goals[i][0])+' <b>'+sortie.maps.filter(id=>data.pins[id]).length+' / 12</b></div>'
}
function quickStats(){
 if(!rush)return
 $('stats').innerHTML='<span class="racepts">'+rush.score+'</span><span class="cells">'+[0,1,2].map(n=>'<u class="'+(n<rush.hp?'alive':'')+'"></u>').join('')+'</span>'
}
function runTrial(){
 if(!rush)data.game=s
 const i=sortie.maps[challenge]
 rush={id:i,trace:[],score:0,hp:3,completed:0,safe:0,hits:0,golds:0,top:0,start:sortie.offsets[i]}
 ending=-1;viewing=false;s=fresh();s.i=i;s.t=rush.start
 start()
}
function trialFinish(){
 if(!rush||!playing)return
 playing=false;mode='podium';radio.pause(true);$('transition').style.opacity=0
 rush.previous=data.records[rush.id]||0
 rush.pin=!!rush.hp&&goals[rush.id][1](rush)
 if(rush.pin)data.pins[rush.id]=true
 if(rush.score>rush.previous)data.traces[rush.id]=rush.trace
 data.records[rush.id]=Math.max(rush.previous,rush.score)
 persist();screen('podium')
}
function leaveTrial(){
 if(!rush)return
 s=data.game;rush=null;viewing=false;ending=-1
}
function earn(ok,perfect){
 if(ok){s.streak++;s.high=Math.max(s.high,s.streak)}else{s.streak=0}
 if(rush){
  ++rush.completed
  if(ok){
   rush.hits++;if(perfect)rush.golds++
   rush.top=Math.max(rush.top,s.streak)
   let pts=(100+Math.min(5,s.streak-1)*20)*(perfect?2:1)
   if(rush.route===1)pts*=2
   rush.score+=pts
   if(s.streak%4===0&&rush.hp<3){rush.hp++;emit(ui('repair')+'  ·  +'+pts,'good');radio.fx('chain')}
   else emit((perfect?ui('gold'):'×'+s.streak)+'  +'+pts,perfect?'gold':'good')
  }else{let lost=rush.route===1?2:1;rush.hp=Math.max(0,rush.hp-lost);emit(ui('miss')+'  −'+lost,'hurt')}
  rush.trace.push(rush.score)
  quickStats()
 }else if(!room){
  if(ok)emit((s.coverSlot===slot?tr('Wing assist|僚机协助|僚機幫手'):perfect?ui('gold'):ui(kind))+'   ·   '+tr(rescueKind(kind)?rescue:proof)+(s.rules===6?perfect?' +0.2':' +0.1':perfect?' +2':' +1'),perfect?'gold':'good')
  else emit(tr({boost:'Lost the lead|目标拉远|畀佢甩開',rescue:'Backup delayed|支援延迟|支援遲到',evade:'Emergency climb|紧急爬升|緊急爬升',drop:'Parcel lost|物件掉落|件貨跌咗',scan:'No signal|信号丢失|失去訊號'}[missedKind]||radioText.miss),'hurt')
 }
 if(s.streak>0&&s.streak%5===0&&!room){radio.fx('chain');s.boostUntil=s.t+3.2}
 showCombo()
}
function showCombo(){
 if(rush&&[0,7,14].includes(rush.id)){
  const target={0:6,7:9,14:12}[rush.id]
  show('combo',true);txt('combo',(s.streak>1?'×'+s.streak+'  ·  ':'')+'★ '+rush.golds+'/'+target)
  $('combo').className=rush.golds>=target?'fire':'';return
 }
 let on=!room&&s.i<16&&s.streak>=2
 show('combo',on);if(on){txt('combo','×'+s.streak+'  '+ui('link'));$('combo').className=s.streak>=5?'fire':''}
}
let lastFinding=null,summaryUntil=-1
const inspectGame=detective({tr,fx:(k)=>radio.fx(k),checkpoint(k,c){
   if(!playing||!room)return
   s.work={k,got:c.got.slice(),wrong:c.wrong,hinted:c.hinted};persist()
 },skip(part){
 if(!playing||!room)return
 radio.fx('whoosh');s.t=Math.floor(s.t/B)*B+(part?B-.22:17.54);summaryUntil=-1
 persist()
},done:(part,ok,helped,summary,timeLeft)=>{
 if(!playing||!room)return
 let k=current+'.'+part
 if(s.puzzles[k]!=null)return
 delete s.work
 s.puzzles[k]=ok?(helped?.5:1):0
 if(ok&&timeLeft<3.4){
   lastFinding=summary;summaryUntil=s.t+3.65
   if(current%5===4&&part===1)s.finalClue=[s.i,summary]
 }
 if(ok){
  radio.fx('perfect')
  emit(s.rules===6?tr(helped?'Assisted · Evidence +0.1|辅助 · 证据 +0.1|提示 · 證據 +0.1':'Evidence +0.2|证据 +0.2|證據 +0.2'):ui('case'),'gold',1.4)
 }else emit(tr('Time up · case open|时间到 · 未解|夠鐘 · 未解開'),'hurt',1.35)
 stats();persist()
}})

const meter=()=>{let r=0,e=0,a=0,b=0
 for(let v of Object.values(s.decisions)){if(v<0)r++;if(v>0)e++}
 for(let v of Object.values(s.taps)){if(v<0)a-=v;if(v>0)b+=v}
 if(s.rules===6){
  a+=r*5;b+=e*5+Object.values(s.puzzles).reduce((a,v)=>a+(v===1?2:v===.5?1:0),0)
  return [Math.floor(a/10),Math.floor(b/10),a%10,b%10]
 }
 return [r+Math.floor(a/6),e+Math.floor(b/6),a%6,b%6]
}
let finding=null,readUntil=-1
function finds(i){
 return (fieldNotes[i]||[]).filter((_,j)=>s.taps[(i*5+(j>>1))+'.'+(j%2)]>0)
}
const marketLost=()=>s.rules===6&&!s.petition&&!s.taps['79.2']&&!s.taps['79.3']
function result(){
 let [r,e]=meter()
 if((s.petition??(e>=32))&&s.decisions[79]===-1)return 5
 const goal=s.rules===6?34:28
 return r>=goal&&!marketLost()?e>=goal?0:1:e>=goal?2:r>=12&&e>=12?3:4
}
function stats(){
 if(rush){quickStats();return}
 $('stats').className=s.rules===6?'modern':''
 let [r,e,a,b]=meter()
 if(s.rules===6){
  $('stats').innerHTML='<b style="--value:'+a+'">'+tr(rescue)+'<strong>'+r+'.'+a+'</strong></b><b style="--value:'+b+'">'+tr(proof)+'<strong>'+e+'.'+b+'</strong></b>';return
 }
 $('stats').innerHTML='<b style="--value:'+a+'">+ '+r+'</b><b style="--value:'+b+'">◇ '+e+'</b>'
}
function mix(){radio.volume(...(data.muted?[0,0,0]:data.volume));$('audio').innerHTML=data.muted?soundOff:soundOn;$('audio').setAttribute('aria-label',tr(data.muted?'Unmute|开启声音|開聲':'Mute|静音|靜音'))}
function screen(page){
 if(mode!=='pause')inspectGame.hide()
 if(stale)page='changed'
 panel=page;show('menu',true);show('hud',false);show('ending',false);$('menu').className=page==='home'?'':'panel'
 $('menuinner').className=page==='home'?'home':''
 document.documentElement.lang=['en','zh-CN','yue-HK'][lang()]
 let a='',row=(...bs)=>'<div class="row">'+bs.join('')+'</div>',h=t=>'<h2>'+tr(t)+'</h2>',p=t=>'<p>'+tr(t)+'</p>'
 if(page==='changed'){
  a=h('Newer save in another tab|另一页有更新的存档|另一頁有更新嘅進度')+p('Reload to use the most recent flight.|重新载入以使用最新进度。|重新載入就可以用最新進度。')+button('Reload|重新载入|重新載入','reload','primary')
 }else if(page==='home'){
  a='<div class="kicker"><i></i>'+tr('AIR RESCUE &nbsp; / &nbsp; UNIT 07|空中救援队 &nbsp; / &nbsp; 07机组|空中救援隊 &nbsp; / &nbsp; 07機組')+'</div>'
   +tr('<h1>Breakwater<br><em>Sky</em></h1>|<h1 class="cn">逆风<em>航线</em></h1>|<h1 class="cn">逆風<em>航線</em></h1>')
   +'<p class="pitch">'+tr('The floodgate system says the ferry is empty.<br>There are 43 people on board.|系统显示渡轮上空无一人。<br>船上却有43个人。|系統話架渡輪冇人。<br>但船上明明有43個人。')+'</p>'
   +button(s?(s.done?'View ending|回顾结局|重溫結局':tr(resume)+' · '+num(Math.min(16,s.i+1))):'Start flight|开始飞行|起飛','start','primary')
   +'<button class="arc" data-action="trials"><b>»　'+ui('rush')+'</b><span>72 s</span></button>'
   +row(button(s?archive:'How to play|玩法|玩法',s?'log':'how'),button(settings,'settings'))+languages()
 }else if(page==='trials'){
  let i=sortie.maps[challenge]
  a=cap(tr(radioText.rush)+'　 /　'+num(challenge+1)+'  ·  12')+h(rushLabels[i])+cap(chapters[i].place)+p(rushHint)+medalLine(i)
   +'<div class="routePicker">'+button('‹','earlier')+'<b>'+ui('best')+'　'+(data.records[i]||'—')+'</b>'+button('›','later')+'</div>'
   +button(tr(radioText.go)+'  ·  72 s','launchTrial','primary')+button(back,'home','blank')
 }else if(page==='podium'){
  a=cap(rushLabels[rush.id])+h(!rush.hp?radioText.out:rush.hits===15?radioText.clean:radioText.clear)
  +'<div class="runscore">'+rush.score+'</div>'+cap(rush.previous<rush.score?radioText.record:ui('best')+'　'+rush.previous)
  +p(rush.hits+' / 15 '+ui('hit')+'　·　'+rush.golds+' '+ui('gold')+'　·　×'+rush.top+' '+ui('link'))
  +medalLine(rush.id,rush.pin)+button(radioText.again,'launchTrial','primary')
  +row(button('Change course|选择航线|揀航線','trials'),button(radioText.exits,'home'))
 }else if(page==='pause'&&rush){
  a=cap(radioText.rush)+h(rushLabels[rush.id])+p(rushHint)+medalLine(rush.id)+cap(rush.score+' · '+tr(rush.route===1?'High|爬升|飛高':rush.route===-1?'Low|低飞|低飛':'—')+' · '+rush.hp+'/3 '+tr('shields|护盾|護盾')+' · '+rush.golds+' '+ui('gold')+' · ×'+rush.top)+button(resume,'resume','primary')
    +row(button(radioText.again,'launchTrial'),button(settings,'settings'),button(radioText.exits,'home'))
 }else if(page==='checkpoint'){
  a=cap(chapters[s.i].place)+h('Retry this section?|重试本段？|再試呢段？')+p('Only this section’s actions and answer will be replaced.|只会重置本段的行动和选择。|淨係重設呢段嘅行動同選擇。')
  +row(button(back,'back'),button(radioText.again,'rewind','primary'))
 }else if(page==='pause'){
  const a0=chapters[Math.min(s.i,15)]
  a=cap('Paused|已暂停|暫停中')+h(s.i===16?endings[ending].title:a0.title)+p(tr(a0.place)+' · '+sec(viewing?watchTime:s.t)+' / '+sec(s.i===16?E:L))
  +(s.i<16?missionCard(s.i)+nextStar(s.i)+cap(tr(rescue)+' '+liveScore(0)+' / '+(s.rules===6?34:28)+'　  '+tr(proof)+' '+liveScore(1)+' / '+(s.rules===6?34:28)):'')
  +button(resume,'resume','primary')+row(button(archive,'log'),button(settings,'settings'))+row(s.i<16?button('Retry section|重试本段|再試呢段','checkpoint'):'',button(replay,'repeat'),button('Title screen|标题画面|主畫面','home'))
 }else if(page==='how'){
  a=cap('Flight school|飞行指南|飛行指南')+h('One tap at a time|轻点一下|一撳就得')
  +p('The wing flies itself. Tap the object before the ring closes. A number means tap each new target. Time the final tap in the gold arc or cable gauge for double points.|飞机自动飞行。光圈消失前点击目标。有数字时依次点击新目标，最后一下落在圆环或横表的金色区可得双倍分。|飛機會自己飛。趁個圈未消失撳目標，有數字就逐個撳。最後一下撳中圓圈或者橫錶嘅金色位就有雙倍分。')
  +'<br>'+p(s&&s.rules===5?'Your earlier save keeps its original scoring. Six points earn a mark. Each decision adds one. Aim for 28 in each column.|旧存档保留原计分。六分或一次决定换一格，两项各争取28格。|舊進度跟返原本計分。六分或者一次決定換一格，兩邊各儲28格。':'Aim for 34 each in Rescue and Evidence. A tap earns 0.1, gold or a first-try deduction 0.2 and a choice 0.5. Inspect first. Hints or retries halve deduction credit. A sealed petition needs 32 Evidence when filed.|救援和证据各争取34分。命中得0.1分，金色或首次推理正确得0.2分，回应一次得0.5分。未检查、用提示或重试时推理分减半。提交密封请愿时需32分证据。|救援同證據各儲34分。撳中有0.1分，金色或者一次推理啱有0.2分，答一次有0.5分。冇檢查、用提示或者再試得一半分。交保密申請嗰刻要有32分證據。')
  +button(back,'back','primary')
 }else if(page==='settings'){
  a=cap(settings)+languages()
  for(let j=0;j<3;j++)a+='<div class="volume"><strong>'+tr(['Music|音乐|音樂','Voice|人声|人聲','Effects|音效|音效'][j])+'</strong><div>'+[0,.33,.67,1].map((v,k)=>button(String(k),'vol'+j+k,Math.round(data.volume[j]*3)===k?'on':'')).join('')+'</div></div>'
  a+=row(button(['Auto graphics|自动画质|自動畫質','Battery saver|省电画质|慳電畫質','High detail|高画质|高畫質'][data.quality],'quality'),button(data.reduced?'Gentle banking|减弱倾斜|輕微傾側':'Full banking|正常倾斜|正常傾側','roll'))
  +row(button('How to play|玩法|玩法','how'),button(reset,'reset','danger'))+button(back,'back','primary')
 }else if(page==='log'){
  let [r,e]=meter();a=cap(archive)+h('Your decisions|你的抉择|你嘅抉擇')+p('+ '+tr(rescue)+' '+liveScore(0)+'　◇ '+tr(proof)+' '+liveScore(1))+'<p class="noteCount">'+tr('Field notes|勘查笔记|調查筆記')+'　'+[2,5,8,12].reduce((s,i)=>s+finds(i).length,0)+' / 40</p>'
  +'<div class="list">'+chapters.map((c,i)=>i>data.unlocked?'':'<button data-action="entry'+i+'"><b>'+num(i+1)+'</b><div>'+tr(c.title)+'<br>'+cap(c.place)+(data.badges[i]?mark(data.badges[i]):'')+(roomIndex(i)?'<small>　'+finds(i).length+'/10</small>':'')+'</div></button>').join('')+'</div>'+button(back,'back','primary')
 }else if(page.startsWith('entry')){
  let i=+page.slice(5),c=chapters[i]
  let rr=recap(i)
  a=cap(c.place)+h(c.title)+'<div class="list">'+missionCard(i)+p(c.intro)
   +cap(ui('hit')+' '+rr.hit+'  ·  '+ui('gold')+' '+rr.gold+(roomIndex(i)?'  ·  '+ui('case')+' '+rr.solves+'/10':''))+mark(data.badges[i]||0)+nextStar(i)
  let notes=finds(i)
  if(notes.length)a+='<section class="docket">'+cap('Field notes|勘查笔记|調查筆記')+'　'+notes.length+' / 10'+notes.map(([n,o])=>'<p><em>'+tr(n)+'</em>　'+tr(o)+'</p>').join('')+'</section>'
  c.beats.forEach(([v,line,l,r,lo,ro],j)=>{let d=s.decisions[i*5+j];if(d!==undefined)a+=cap(names[v])+(getCallback(i*5+j)?p(getCallback(i*5+j)):'')+p(line)+'<p><em>'+tr(d<0?l:d>0?r:'No answer|未回应|冇回應')+'</em> '+tr(i===15&&j===4&&d<0&&!s.petition?ruling():d<0?lo:d>0?ro:c.beats[j][6])+'</p>'})
  a+='</div>'+row(button(back,'log'),button('Fly from here|从这里重玩|由呢度再玩','replay'+i))
 }else if(page==='reset'||page.startsWith('replay')){
  a=cap('Confirm|请确认|請確認')+h(page==='reset'?reset:replay)+p(page==='reset'?'Erase all flights and endings on this device?|清除本设备的所有进度和结局？|清除呢部機所有進度同結局？':'Replace this mission and all later decisions? Unlocked chapters and endings stay available.|重写本关和之后的选择？已解锁的章节与结局将保留。|重新選擇呢關同之後嘅決定？已解鎖嘅章節同結局會保留。')
  +row(button('Cancel|取消|取消','back'),button(page==='reset'?reset:replay,'yes'+page,'danger'))
 }else if(page==='causes'){
  let r=liveScore(0),e=liveScore(1),v=s.rules===6?34:28,last=s.decisions[79],filing=s.atFiling??e
  a=cap('Flight log   /   16|飞行记录   /   16|飛行紀錄   /   16')+h('The final call|最后的呼叫|最後嘅呼叫')
    +p(tr(rescue)+'  '+r+' / '+v+'　　 '+tr(proof)+'  '+e+' / '+v)
    +(marketLost()?p('Both final signals were missed. The market crew lost its exit.|最后两个信号都错过了，市场救援队失去出口。|最後兩個訊號都錯過咗，街市救援隊冇咗條出路。'):'')
    +p(last===-1?tr('Sealed petition|密封请愿|保密申請')+'   '+filing+' / 32':last===1?'You broadcast the case.|你公开了案件。|你公開咗單案。':'You left the decision to the crew.|你把决定留给了机组。|你交咗畀機組決定。')
    +'<br>'+p('A petition succeeds with 32 evidence marks when filed. Otherwise, reach both targets and hit one final signal to win a public inquiry. Favouring one side saves people or exposes the board. Below both targets, 12 on each side buys a truce.|请愿时有32格证据即可获批。否则两项达标并命中最后两个信号之一才可公开追责。单项达标能救人或揭发董事会。两项都未达标，各有12格可以换来休战。|申請嗰刻有32格證據就批。否則兩邊達標兼撳中最後兩個訊號其中一個先可以公開追究。得一邊達標可以救人或者揭發董事會。兩邊都未達標，各有12格就可以停戰。')
    +row(button('Replay final call|重选最后一题|再揀最後一題','lastcall'),button(back,'finish'))
 }else if(page==='lastcall'){
  a=h('Rewind to the final call?|回到最后一次呼叫？|返去最後一次呼叫？')+p('Replace the last section only. Keep all unlocked endings.|只重置最后一段，保留已解锁的结局。|淨係重設最後嗰段，保留已解鎖嘅結局。')+row(button(back,'causes'),button(replay,'retryFinal','primary'))
 }else if(page==='finish'){
  a=cap(tr('Ending|结局|結局')+' '+num(ending+1)+' / 06')+h(endings[ending].title)+p(stakes.codas[ending])+(ending===5&&s.petition&&s.rules===6?p(s.taps['79.3']?'You picked up the crew before the steps went under. Kit brings hot tea to the hangar.|台阶被淹前你接走了队员。阿洁把热茶送到机库。|梯級浸之前你接走晒隊員。阿潔拎熱茶去機庫。':'The crew waited on the roof for three hours. Kit stayed on the radio until the rescue boat arrived.|队员在屋顶等了三小时。直到救援船到达，阿洁一直守着电台。|隊員喺天台等咗三個鐘。阿潔守住電台，等到救援船嚟。'):'')+(ending===result()?p('+ '+tr(rescue)+' '+liveScore(0)+'　◇ '+tr(proof)+' '+liveScore(1)):'')
   +(ending===result()?button('What changed the outcome?|什么决定了结局？|點解會係呢個結局？','causes','explain'):'')
   +'<div class="row">'+data.seen.map(n=>button('▶ '+num(n+1),'watch'+n)).join('')+'</div>'
   +button(archive,'log','primary')+row(button('New flight|新航程|新航程','replay0'),button('Title screen|标题画面|主畫面','home'))
 }
 if(volatile)a+='<p class="notice">'+tr('Storage unavailable. Progress lasts until this page closes.|无法保存，进度仅本页有效。|儲存失敗，進度只限今次。')+'</p>'
 $('menuinner').innerHTML=a;$('menu').scrollTop=0
 let list=$('menuinner').querySelector('.list')
 if(list){
  let rack=document.createElement('div'),rail=document.createElement('div')
  rack.className='binder';rail.className='paging';list.replaceWith(rack);rack.append(list,rail)
  for(let d of [-1,1]){
   let key=document.createElement('button');key.textContent=d<0?'↑':'↓'
   key.setAttribute('aria-label',tr(d<0?'Previous page|上一页|上一頁':'Next page|下一页|下一頁'))
   key.onclick=()=>{list.scrollTop+=d*Math.floor(list.clientHeight*.81);fit()}
   rail.append(key)
  }
  function fit(){
   rail.hidden=list.scrollHeight<=list.clientHeight+2
   rail.firstChild.disabled=list.scrollTop<=1
   rail.lastChild.disabled=list.scrollTop+list.clientHeight>=list.scrollHeight-2
  }
  list.onscroll=fit
  fit()
 }

}
function clean(){
 if(!scene)return
 update?.release?.()
 let gs=new Set(),ms=new Set(),ts=new Set()
 scene.traverse(o=>{if(o.geometry)gs.add(o.geometry);if(o.material)for(let m of [o.material].flat()){ms.add(m);for(let v of Object.values(m))if(v?.isTexture)ts.add(v)}})
 if(scene.background?.isTexture)ts.add(scene.background)
 for(let a of [...gs,...ms,...ts])a.dispose()
 scene.clear();render.renderLists.dispose()
}
function resize(){
 let a=innerWidth,b=innerHeight,scale=Math.min(devicePixelRatio||1,Math.sqrt((data.quality===1?190000:data.quality===2?1900000:Math.min(990000,Math.max(450000,a*b*1.5))*quality)/(a*b)))
 render.setSize(Math.round(a*scale),Math.round(b*scale),false);camera.aspect=a/b;camera.updateProjectionMatrix()
}
function build(i,n=-1,shot=0){
 clean();room=roomIndex(i);scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(room?50:70,innerWidth/innerHeight,.035,1600)
 update=i===16&&shot?epilogue(scene,camera,n,shot):room?makeRoom(i,scene,camera):flight(i,scene,camera,render,n);update.shot=shot;resize()
}
let viewing=false,watchTime=0
function start(rebuild=true){
 mode='run';playing=true;panel='';show('menu',false);show('hud',true)
 if(s.i===16){if(!viewing)ending=result();show('ending',true)}else show('ending',false)
 show('nextScene',s.i===16);txt('nextScene',tr('Next  ›|下一幕  ›|下一幕  ›'))
 if(rebuild){
  build(s.i,ending);finding=null;readUntil=-1;summaryUntil=-1;lastKind='';hit=miss=-20;choiceAt=-15;noticeUntil=-1;once='';txt('notify','')
  if(!viewing&&!rush)data.unlocked=Math.max(data.unlocked,Math.min(15,s.i))
  steps=s.i===16?[]:sortie.build(s.i,!!rush)
  chain=0;slotNow=null;grade=0;missedKind='';slot='';soundTime=s.t-.001
  radio.enter(s.i,viewing?0:s.t,lang(),ending,!!rush);persist()
 }else radio.pause(false)
 fmt='';kind='';phase='';mix();stats();last=performance.now();stamp=last;frameStart=0
 $('pause').ariaLabel=tr('Pause|暂停|暫停')
 if(s.i<16){let c=chapters[s.i];txt('place',tr(c.place));txt('mission',num(s.i+1)+' / 16  ·  '+tr(c.title))}
 else{txt('place',tr('Aftermath|余波|餘波'));txt('mission','◇ '+num(ending+1)+' / 06')}
 if(rush){txt('place',tr(rushLabels[s.i]));txt('mission',ui('rush')+'   ·   72 s')}
 if(rebuild)inspectGame.hide();show('assist',false);showCombo();txt('goal','');show('reward',false);show('impact',false);$('wake').className=''
 show('stats',!viewing&&s.i!==16);show('find',false);show('nav',!room&&s.i<16);if(s.i===16)txt("notify","");show('aim',false);show('message',false);show('options',false)
}
function pause(){
 if(!playing)return
 playing=false;$('transition').style.opacity=0;radio.pause(true);persist();mode='pause';screen('pause')
}
function title(){
 leaveTrial();inspectGame.hide()
 viewing=false;playing=false;mode='home';$('transition').style.opacity=0;radio.pause(true);build(0);screen('home');persist()
}
function replayFrom(i,beat=0){
 leaveTrial()
 viewing=false;s=data.game=s||fresh();s.i=i;s.t=beat*B;s.done=false;s.streak=s.high=0;s.boostUntil=-1;s.lastReport=null;s.link=null;if(!i&&!beat)s.rules=6;delete s.work;delete s.finalClue;delete s.cover;delete s.coverSlot;delete s.petition;delete s.atFiling;delete s.lastChoice;ending=-1
 for(let k in s.decisions)if(+k>=i*5+beat)delete s.decisions[k]
 for(let k in s.taps)if(+k.split('.')[0]>=i*5+beat)delete s.taps[k]
 for(let k in s.puzzles)if(+k.split('.')[0]>=i*5+beat)delete s.puzzles[k]
 start()
}
function action(k){
 if(k==='reload'){location.reload();return}
 radio.unlock()
 if(k.startsWith('lang')){data.language=+k[4];screen(panel)}
 else if(k.startsWith('vol')){data.volume[+k[3]]=+k[4]/3;data.muted=false;mix();radio.fx('tap');screen(panel)}
 else if(k==='quality'){data.quality=(data.quality+1)%3;resize();screen(panel)}
 else if(k==='roll'){data.reduced=!data.reduced;screen(panel)}
 else if(k==='home')title()
 else if(k==='trials'){leaveTrial();mode='home';screen('trials')}
 else if(k==='earlier'||k==='later'){challenge=(challenge+(k==='later'?1:11))%12;screen('trials')}
 else if(k==='launchTrial')runTrial()
 else if(k==='retryFinal')replayFrom(15,4)
 else if(k==='rewind')replayFrom(s.i,Math.min(4,Math.floor(s.t/B)))
 else if(k==='back')screen(mode)
 else if(k==='resume')start(false)
 else if(k==='start'){
  if(!s)s=data.game=fresh()
  ending=-1
  if(s.done){ending=result();mode='finish';screen('finish')}else start()
 }else if(k==='yesreset'){
   leaveTrial();s=data.game=null;data.seen=[];data.badges={};data.traces={};data.pins={};data.records={};data.unlocked=0;ending=-1;title()
 }else if(k==='repeat')screen('replay'+Math.min(15,s.i))
 else if(k.startsWith('yesreplay'))replayFrom(+k.slice(9))
 else if(k.startsWith('watch')){viewing=true;watchTime=0;ending=+k.slice(5);start()}
 else screen(k)
 persist()
}
$('menu').addEventListener('click',e=>{let t=e.target.closest('[data-action]');if(t)action(t.dataset.action)})
$('audio').onclick=()=>{radio.unlock();data.muted=!data.muted;mix();persist()}
$('pause').onclick=pause
$('nextScene').onclick=()=>{
 if(!playing||s.i!==16)return
 radio.answer()
 const t=(Math.floor((viewing?watchTime:s.t)/16.5)+1)*16.5
 if(viewing)watchTime=t;else s.t=t
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
addEventListener('pagehide',pause)
addEventListener('keydown',e=>{if(e.key==='Escape'&&playing)pause()})
function notify(t,d=2){txt('notify',tr(t));noticeUntil=s.t+d}
function flash(c){let f=$('flash');f.style.transition='none';f.style.background='radial-gradient(ellipse at center,transparent 25%,'+c+')';f.style.opacity='.64';requestAnimationFrame(()=>{f.style.transition='opacity .5s';f.style.opacity=0})}
const cues={
 scan:['⊙','Scan signal|扫描信号|掃描訊號','Signal logged|信号已存|已記錄訊號'],
 rescue:['+','Send backup|呼叫支援|叫支援','Crew dispatched|已派出支援|已派人支援'],
 evade:['↑','Clear cable|越过缆绳|避開纜索','Cable clear|已越过缆绳|已避開纜索'],
 drop:['↓','Catch recorder|接收记录仪|接住記錄儀','Recorder secured|取得记录仪|已接收記錄儀'],
 boost:['»','Catch up|加速追赶|加速追上','Slipstream|进入尾流|進入尾流'],
 zoom:['+','Inspect|检查|查看','Detail filed|已归档|已存檔']
}
const rescueKind=k=>['rescue','evade','boost'].includes(k)
function commit(d){
 if(playing&&rush&&kind==='fork'&&!rush.route){
  rush.route=d;rush.at=s.t;kind=''
  if(d<0)rush.hp=3
  show('message',false);show('options',false)
  emit(d<0?tr('Shields full|护盾已满|護盾已滿'):tr('Double stakes|双倍攻防|雙倍攻防'),d<0?'good':'gold')
  radio.fx(d<0?'chain':'boost');quickStats();return
 }
 if(!playing||s.i>=16||kind!=='choice'||s.decisions[current]!=null||rush)return
 delete s.cover;delete s.coverSlot
 if(current===79){s.atFiling=liveScore(1);s.petition=d===-1&&s.atFiling>=32}
 radio.answer();s.decisions[current]=d;s.lastChoice=[current,s.t];choiceAt=s.t
 kind='';show('options',false)
 radio.fx(d<0?'rescue':'pick');flash(d<0?'#55fae588':'#ff8e4570')
 stats();show('message',true)
 let v=chapters[s.i].beats[current%5]
 talk(v[0],current===79&&d<0&&!s.petition?ruling():v[d<0?4:5])
 emit((room?'':d<0?'↙  ':'↗  ')+tr(d<0?rescue:proof)+(s.rules===6?' +0.5':' +1'),d<0?'good':'gold',1.66)
 persist()
}
$('left').onclick=()=>commit(-1);$('right').onclick=()=>commit(1)
function tap(){
 if(!playing||!slotNow||!cues[kind]||s.t<stageAt||s.t>=slotNow.end||s.taps[slot]!=null)return
 if(chain+1<slotNow.total){
  chain++;punch(false,true);radio.fx('lock',chain)
  stageAt=Math.min(s.t+.21,slotNow.end-.015)
  initialGold=false;goldOn=false
  s.link=[slot,chain,stageAt]
  show('aim',false);persist();return
 }
 let good=goldOn||s.t-goldGrace<.095,val=good?2:1
 if(s.cover===current&&s.t>choiceAt&&s.coverSlot==null&&!good){
   s.coverSlot=slot;good=true;val=2;radio.fx('flyby')
 }
 s.taps[slot]=rescueKind(kind)?-val:val;hit=s.t;lastKind=kind;hitPhase=phase
 grade=val;s.link=null
 radio.fx(kind==='drop'?'pick':kind==='evade'?'close':kind);if(good)radio.fx('perfect')
 punch(good)
 if(!data.reduced)flash(good?'#ffba67a0':'#66e7fb63')
 if(room){finding=fieldNotes[s.i][(current%5)*2+slotNow.j];readUntil=s.t+3.65}
 earn(true,good)
 stats();show('aim',false);kind='';persist()
}
$('aim').addEventListener('pointerdown',e=>{if(e.isPrimary!==false){e.preventDefault();tap()}})
$('ring').onclick=e=>{if(!e.detail)tap()}
$('hud').addEventListener('pointerdown',e=>{
 if(e.target.closest('button,#aim,#desk,#options,#message,#readouts')||$('aim').hidden||!e.isPrimary)return
 let rc=$('ring').getBoundingClientRect(),r=rc.width*.5+15
 if(Math.hypot(e.clientX-rc.x-rc.width*.5,e.clientY-rc.y-rc.height*.5)<r){e.preventDefault();tap()}
})
function talk(actor,line){
 let key=actor+'/'+line+lang()
 if(key===fmt)return
 fmt=key;show('message',!!line);if(!line)return
 $('face').style.backgroundPosition=(actor%2*100)+'% '+(Math.floor(actor/2)*100)+'%'
 txt('who',tr(names[actor]));txt('words',tr(line))
}
function coverWing(){
 if(!playing||room||rush||$('assist').hidden||s.cover===current)return
 s.cover=current;s.coverSlot=null
 show('assist',false);radio.fx('chain')
 emit(tr('Next regular hit turns gold|下次普通命中升级为精准|下次普通命中變金色'),'gold',1.65)
 persist()
}
$('assist').onclick=coverWing
function reportMiss(o){
 if(s.taps[o.slot]!=null)return
 s.taps[o.slot]=0;miss=s.t;missedKind=o.kind;grade=0;s.link=null
 radio.fx('miss')
 if(o.kind==='evade'&&!data.reduced)flash('#ff432270')
 if(room)notify('Unexamined|未检查|未檢查',.9)
 earn(false,false);persist()
}
function playCue(o){
 if(!o||s.taps[o.slot]!=null){kind='';return}
 if(slot!==o.slot||slotNow!==o){
  slot=o.slot;slotNow=o;chain=0;stageAt=o.start;goldGrace=-5;initialGold=goldOn=false
  if(s.link?.[0]===slot){chain=Math.min(o.total-1,s.link[1]);stageAt=s.link[2]}
  if(once!==slot){radio.fx(o.kind==='evade'?'warning':'open');once=slot}
 }
 kind=o.kind;span=o.end-o.start;base=o.start;phase=Math.max(0,Math.min(1,(s.t-base)/span))
 if(s.t<stageAt){kind='';return}
 let last=chain===o.total-1
 let startAt=(chain?stageAt:base),duration=o.end-startAt
 let u=(s.t-startAt)/Math.max(.001,duration)
 let a=kind==='evade'?.69:kind==='drop'?.56:kind==='boost'?.39:kind==='rescue'?.28:kind==='zoom'?.43:.52
 let w=Math.min(.44,Math.max(.22,.73/duration))
 a=Math.min(a,1-w-.025)
 goldOn=last&&u>=a&&u<a+w
 if(goldOn){goldGrace=s.t;if(!initialGold){if(!room)radio.fx('gold');initialGold=true}}
 $('band').style.strokeDasharray=last?(w*100)+' 100':'0 100'
 $('band').style.strokeDashoffset=-(a*100)
 $('tick').style.strokeDashoffset=-100*u
 $('tick').style.strokeDasharray='2.6 97.4'
 $('aim').style.setProperty('--remain',String(1-u))
 const cross=kind==='evade'&&s.i>=6
 if(cross){
   $('aim').style.setProperty('--bar',100*u+'%')
   $('aim').style.setProperty('--mark',100*a+'%')
   $('aim').style.setProperty('--stop',100*(a+w)+'%')
 }
 $('aim').className=(goldOn?'perfect ':'')+kind+(last?'':' pair')+(cross?' cross':'')
 $('ring').style.setProperty('--angle',u*360+'deg')
 show('part',o.total>1)
 if(o.total>1)txt('part',(chain+1)+' / '+o.total)
}
function mission(){
 let t=s.t,b=Math.min(4,Math.floor(t/B)),p=t-b*B,i=s.i,c=chapters[i],v=c.beats[b]
 current=i*5+b
 const delay=sortie.shift(i,b),cp=p-delay
 let prev=kind,d=rush?0:s.decisions[current]
 if(s.lastChoice?.[0]===current&&d)choiceAt=s.lastChoice[1]
 if(!rush&&cp>=17.55&&cp<27&&d==null&&once!=='line'+current){radio.line(i,b);once='line'+current}
 let card=!!(room&&finding&&t<readUntil&&(p<10.1||p>=28&&p<34.5))
 show('find',card)
 if(card){txt('evidence','◇  '+tr(finding[0]));txt('read',tr(finding[1]))}
 if(cp>=27&&d==null){s.decisions[current]=d=0;persist()}
 let o=steps.find(z=>t>=z.start&&t<z.end)
 if(slotNow&&o!==slotNow&&t>=slotNow.end){reportMiss(slotNow);slotNow=null}
 if(!slotNow){
  let missed=steps.find(z=>t>=z.end&&t-z.end<.52&&s.taps[z.slot]==null)
  if(missed)reportMiss(missed)
 }
 if(rush&&rush.hp===0){show('aim',false);if(t-miss>.72)trialFinish();return}
 phase=0;playCue(o)
 const ask=!rush&&cp>=19&&cp<27&&d==null
 if(ask){
  kind='choice'
  if(prev!=='choice'){
   $('left').innerHTML=cap((room?'':'↙  ')+tr(rescue))+tr(v[2]);$('right').innerHTML=cap((room?'':'↗  ')+tr(proof))+tr(v[3]);radio.fx('open')
  }
  $('clock').style.transform='scaleX('+((27-cp)/8)+')'
 }
 let trialT=rush?t-rush.start:0
 const split=sortie.forkAt(i)
 const fork=rush&&trialT>=split&&trialT<split+5.35&&!rush.route
 show('options',ask||fork)
 if(fork){
  kind='fork'
  if(prev!=='fork'){
   $('left').innerHTML=cap('↙  Low|↙  低飞|↙  低飛')+tr('Refill shields|补满护盾|補滿護盾')
   $('right').innerHTML=cap('↗  High|↗  爬升|↗  爬升')+tr('Double points|双倍积分|雙倍分')
   radio.fx('open')
  }
  $('clock').style.transform='scaleX('+((split+5.35-trialT)/5.35)+')'
  talk(chapters[i].speaker,'Low for repairs. Up high, every hit earns double and a miss costs two shields.|低飞补充护盾。爬升得分翻倍，失手扣两格。|低飛可以補滿護盾。飛高有雙倍分，但係失手扣兩格。')
 }else if(rush)talk(0,'')
 else if(t<(i===0?4.1:5.1))talk(c.speaker,c.intro)
 else if(cp>=17.55&&cp<27&&d==null)talk(v[0],v[1])
 else if(cp>=19&&d!=null&&!o&&cp<(room?29.25:29.9)&&(d===0||t-choiceAt<5.7||choiceAt<0))talk(v[0],d===0?v[6]:current===79&&d<0&&!s.petition?ruling():v[d<0?4:5])
 else if(b>0&&p<4.7)talk(v[0],getCallback(current)||v[7])
 else talk(0,'')
 if(t>noticeUntil)txt('notify',i===15&&b===4&&ask?'◇ '+liveScore(1)+' / 32   '+tr(meter()[1]>=32?'Seal the record|封存记录|封存紀錄':'Petition short|证据不足|證據未夠'):'')
 let objective=rush?(trialT<3?tr(rushLabels[i]):(rush.route===1?'×2   ·   ':'')+sec(Math.ceil(72-trialT))+'   ·   '+Math.min(15,rush.completed+1)+' / 15'):
  (p<4.4||ask&&current!==79&&innerHeight>480)?tr(stakes.objectives[i]):''
 if(rush&&rush.completed&&data.traces[i]?.length>=rush.completed){
  let gap=rush.score-data.traces[i][rush.completed-1]
  objective+='   ·   '+tr(gap>0?'Ahead of best|领先最佳|領先最佳':gap<0?'Behind best|落后最佳|落後最佳':'Level with best|追平最佳|追平最佳')+(gap?' '+Math.abs(gap):'')
 }
 if(!rush&&i>0&&t<2.7&&s.lastReport?.i===i-1) {
  let r=s.lastReport;objective=ui('done')+'  '+num(i)+'   '+'★'.repeat(r.stars)+'☆'.repeat(3-r.stars)+'   ·   '+r.hit+'/'+(roomIndex(i-1)?10:20)
 }
 if(!rush&&s.finalClue?.[0]===i-1&&t<3.9) objective=(s.lastReport?'★'.repeat(s.lastReport.stars)+'☆'.repeat(3-s.lastReport.stars)+'  ·  ':'')+tr(s.finalClue[1])
 if(!rush&&i===15&&b===4&&p>=27.1&&s.rules===6) {
  const signal=s.taps['79.2']||s.taps['79.3']
  objective=tr(s.petition?(s.taps['79.3']?'Crew airborne · bypass open|队员已登机，支路已开|隊員上咗機，支路已開':p>=41.45?'No pickup · crew sheltering on roof|未能接应，队员在屋顶避险|接唔到人，隊員上天台避險':s.taps['79.2']?'Cable clear · pick up the crew|已越过缆线，接应队员|過咗纜索，接隊員上機':'Bypass open · guide the last crew|支路已开，指引最后一队|支路開咗，帶埋最後一隊'):signal?'Market route clear|市场通道已清空|街市條路清咗':p>=41.45?'Market route lost|市场通道已失守|街市條路斷咗':p>=35.63?'Last chance · send a crew|最后机会，派出队员|最後機會，派人去':'Save the market · hit 1 of 2|保住市场，命中一项|保住街市，撳中一個')
 }
 if(!rush&&i===15&&current===79&&t>201&&t<209.8) objective+='   ·   '+Math.max(10,Math.round((210-t)*54/10)*10)+' m'
 txt('goal',objective)
 if(t>hotUntil||ask||fork)show('reward',false)
 if(room){
  inspectGame.frame(i,b,p,s)
  if(t<summaryUntil&&(p<4.1||p>=17.3&&p<21.7))txt('goal','✓  '+tr(lastFinding))
 }
 let heat=Math.min(1,s.streak/5)
 const wingEnd=!rush&&d?(steps.find(st=>st.b===b&&st.start>choiceAt)?.start??(b*B+42))-choiceAt:6
 const wingStart=Math.min(2.1,wingEnd*.255)
 const wingStop=Math.min(wingStart+3.76,wingEnd-.08)
 const info=room?update(t,b,d||0,t-hit,s.puzzles):update(t,{rush:!!rush,wingStart,tracking:o?.kind,side:rush?(rush.route||0):d||0,hit:t-hit,miss:t-miss,choiceAge:rush?t-(rush.at??-100):t-choiceAt,kind,phase,base,lastKind,hitPhase,low:quality<.65||data.quality===1,reduce:data.reduced,grade,chain,total:o?.total||1,heat,prior:s.decisions[current-1]||0,missedKind})
 if(!room){
  const wingUp=!rush&&s.rules===6&&info.wingPoint&&s.cover!==current&&t-choiceAt>=wingStart&&t-choiceAt<wingStop&&!o
  show('assist',!!wingUp)
  if(wingUp){
   const a=$('assist'),[xx,yy]=info.wingPoint
   a.style.left=Math.max(76,Math.min(innerWidth-76,xx*innerWidth))+'px'
   a.style.top=Math.max(101,Math.min(innerHeight-114,yy*innerHeight))+'px'
   a.querySelector('b').textContent=tr('Tap for assist|点僚机支援|撳僚機支援')
   a.style.setProperty('--close',String(Math.max(0,1-(t-choiceAt-wingStart)/(wingStop-wingStart))))
  }
  for(const [at,cue] of sortie.sound[i])if(soundTime<at&&t>=at&&t-at<.55)radio.fx(cue)
  soundTime=t
  radio.fly(info.speed*3.6,info.bank,info.height)
  if($('speed').dataset.n!==''+Math.round(info.speed*3.6)){$('speed').dataset.n=Math.round(info.speed*3.6);$('speed').innerHTML=$('speed').dataset.n+' <small>km/h</small>'}
  txt('alt',Math.round(info.height)+' M AGL')
  $('wake').className=!data.reduced&&(t<s.boostUntil||lastKind==='boost'&&t-hit<1.16)?'speeding':''
 }
 if(cues[kind]){
  let edge=Math.min(innerWidth*.44,room?109:89),x=Math.max(edge,Math.min(innerWidth-edge,info.x*innerWidth))
  let floor=innerHeight-(innerHeight<470?83:110)
  if(i===0&&t<4.1&&!rush)floor-=(innerHeight<470?54:106)
  let safeTop=(rush&&innerHeight>480?158:Math.min(109,innerHeight*.31))+(o.total>1?22:0)
  let y=Math.max(safeTop,Math.min(floor,info.y*innerHeight))
  let a=$('aim');a.style.left=x+'px';a.style.top=y+'px'
  a.style.setProperty('--tone',goldOn?'#ffd76b':kind==='evade'?'#ff7450':'#64fff5')
  let label=info.label&&!room?tr(info.label):tr(cues[kind][1])
  if(i===0&&t<7&&kind==='boost')label=tr('Tap to catch up|轻点追赶|撳圈追上')
  if(i===0&&o.j===1&&t<16&&chain===1&&!rush)label=tr('Tap on gold for ×2|金色时点击得双倍分|金色撳有雙倍分')
  if(o.total>1&&chain+1<o.total)label=tr('Tap now|立即点击|而家撳')+'  ·  '+label
  if(kind==='evade'&&i>=6)label=tr('Tap to clear cable|点击越过缆索|撳掣過纜索')
  if(!rush&&current===79&&o.j>=2)label=tr(o.j===2?'Clear the stair cable|避开楼梯缆线|避開樓梯纜索':chain+1===o.total?(s.petition?'Pick up the crew|接队员上机|接隊員上機':'Send the final crew|派最后一队|派最後一隊'):'Lock stair beacon|锁定楼梯灯|鎖定樓梯燈')
  if(!room&&s.cover===current&&s.coverSlot==null&&s.t>choiceAt&&chain+1===o.total)label+='  ★'
  if(room)label+=' · '+tr(info.label)
  txt('act',label);txt('glyph',cues[kind][0]);$('ring').ariaLabel=label
  show('aim',true)
 }else show('aim',false)
 $('progress').style.transform='scaleX('+(rush?trialT/72:t/L)+')'
}
function finish(){
 playing=false;radio.pause(true);mode='finish'
 if(!viewing){s.done=true;if(!data.seen.includes(ending))data.seen.push(ending);persist()}
 viewing=false;screen('finish')
}
function tick(now){
 requestAnimationFrame(tick)
 if(lost||document.hidden)return
 let dt=(now-last)/1000
 if(!playing){
  if(mode!=='home'||dt<.083)return
  last=now;update(1.1+.45*Math.sin(now*.00027),{menu:true,low:true,reduce:true});render.render(scene,camera);return
 }
 if(diagnostics)sampleFrames(now,dt)
 last=now;dt=Math.min(.35,Math.max(0,dt))
 if(dt>.036){slow++;fast=0}else if(dt<.022){fast++;slow=Math.max(0,slow-1)}
 if(!data.quality&&((slow>7&&quality>.21)||(fast>130&&quality<(render.software?.6:1)))){
   quality=slow>7?Math.max(.20,quality*.64):Math.min(render.software?.6:1,quality*1.19);slow=fast=0;resize()
 }
 if(viewing)watchTime+=dt
 else {s.t+=dt;s.elapsed+=dt}
 let t=viewing?watchTime:s.t
 if(s.i===16){
  if(t>=E){$('transition').style.opacity=0;finish();return}
  let j=Math.min(3,Math.floor(t/16.5)),e=endings[ending]
  if(update.shot!==j)build(16,ending,j)
  if(fmt!==j){soundTime=t-.01;radio.line?.(16,j);$('ending').innerHTML=cap('◇ '+num(ending+1)+'  /  06')+'<h2>'+tr(e.title)+'</h2><p>'+tr(e.lines[j])+'</p>';fmt=j;radio.fx(j===0?'ending':'whoosh')}
  let fxAt=j*16.5+8.24
  if(t>=fxAt&&soundTime<fxAt)radio.fx([['pass','tap','lock','horn'],['pass','scan','bell','rainfall'],['pass','tap','open','flyby'],['pass','rainfall','lock','horn'],['pass','crane','tap','scan'],['pass','rainfall','lock','tape']][ending][j])
  soundTime=t
  txt('nextScene',j<3?tr('Next  ›|下一幕  ›|下一幕  ›'):tr('Finish  ›|结束  ›|完成  ›'))
  $('ending').style.opacity=Math.min(1,(t%16.5)/1.3,(16.5-t%16.5)/1.3)
  update(t,{low:quality<.65,reduce:data.reduced,extracted:s.petition&&s.taps['79.3']});$('progress').style.transform='scaleX('+t/E+')'
 }else{
  if(rush&&t>=rush.start+72){trialFinish();return}
  if(t>=L){
   const report=recap(s.i)
   s.lastReport={...report,i:s.i};data.badges[s.i]=Math.max(report.stars,data.badges[s.i]||0)
   s.i++;s.t=0;s.streak=0;s.high=0;s.boostUntil=-1;s.link=null;start();radio.fx('medal');return
  }
  mission()
 }
 let len=s.i===16?E:rush?rush.start+72:L
 $('transition').style.opacity=String(Math.max(0,1-(len-t)/.7,1-(t-(rush?.start||0))/.5,s.i===16?1-Math.min(t%16.5,16.5-t%16.5)/.72:0))
 render.render(scene,camera)
 if(now-stamp>=2400){persist();stamp=now}
}
try{
 let canvas=$('screen'),opts={alpha:false,antialias:false,powerPreference:'high-performance'}
 let gl=canvas.getContext('webgl2',opts)||canvas.getContext('webgl',opts)
 // Avoid the cost of forwarding a GPU workload through a software GL layer.
 // The renderer string stays local and is never stored or transmitted.
 const ext=gl?.getExtension('WEBGL_debug_renderer_info')
 if(ext&&/SwiftShader/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))){
   const other=canvas.cloneNode(false)
   canvas.replaceWith(other);canvas=other
   gl.getExtension('WEBGL_lose_context')?.loseContext();gl=null
 }
 render=gl?new THREE.WebGLRenderer({canvas,context:gl,...opts}):softwareRenderer(canvas)
 if(!gl){
  document.documentElement.classList.add('cpu')
  quality=.29
 }
 render.outputColorSpace=THREE.SRGBColorSpace
 mix();title();addEventListener('resize',()=>{resize();if(!playing&&panel){let list=$('menuinner').querySelector('.list');if(list){let y=list.scrollTop;screen(panel);$('menuinner').querySelector('.list').scrollTop=y}}})
 $('screen').addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;pause()})
 $('screen').addEventListener('webglcontextrestored',()=>{lost=false;if(mode==='home')title();else build(s.i,ending)})
 requestAnimationFrame(tick)
}catch(e){$('menuinner').innerHTML='<h2>Breakwater Sky</h2><p>'+tr('This browser could not start the 3D engine. Enable WebGL and reload.|无法启动3D引擎。请启用WebGL并刷新。|開唔到3D引擎，請開啟WebGL再重新載入。')+'</p>';console.error(e)}
})()

// A small perspective-correct CPU renderer for browsers without WebGL.
// Uses the same camera, geometry, texture maps and interaction coordinates.
function softwareRenderer(canvas){
 const ctx=canvas.getContext('2d',{alpha:false}),T=THREE,tex=new WeakMap(),mvp=new T.Matrix4(),pv=new T.Matrix4(),frustum=new T.Frustum()
 let w,h,frame,zbuf,px,skip=false,fx,fy,fz,density
 const min=Math.min,max=Math.max,floor=Math.floor
 const rgb=c=>new T.Color(c).convertLinearToSRGB()
 const gamma=new Float32Array(1025)
 for(let i=0;i<=1024;i++)gamma[i]=Math.pow(i/512,.4545)
 function map(t){
  let im=t?.image
  if(!im?.width||!im?.height)return null
  if(tex.has(im))return tex.get(im)
  const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true}),a=c.width=im.width,b=c.height=im.height
  g.drawImage(im,0,0);let data=g.getImageData(0,0,a,b).data
  const obj={a,b,data};tex.set(im,obj);return obj
 }
 // Adjust the fallback pixel budget from completed render times.
 let cap=148000, samples=0, cost=0,desiredW,desiredH,resizeNext=false
 const dataCap=()=>cap
 function resize(a,b){
  desiredW=a;desiredH=b
  let scale=min(1,Math.sqrt((dataCap()||175000)/(a*b)))
  w=canvas.width=max(8,Math.round(a*scale));h=canvas.height=max(8,Math.round(b*scale))
  frame=ctx.createImageData(w,h);px=frame.data;zbuf=new Float32Array(w*h)
 }
 let projected=new Float32Array(5*80000),colorR,colorG,colorB,fog,texture
 function tri(A,B,C){
  const v=projected
  let ax=v[A],ay=v[A+1],bx=v[B],by=v[B+1],cx=v[C],cy=v[C+1],za=v[A+2],zb=v[B+2],zc=v[C+2]
  const x0=max(0,Math.ceil(min(ax,bx,cx))),x1=min(w-1,floor(max(ax,bx,cx)))
  if(x0>x1)return
  const y0=max(0,Math.ceil(min(ay,by,cy))),y1=min(h-1,floor(max(ay,by,cy)))
  if(y0>y1)return
  let D=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay)
  if(Math.abs(D)<.44)return
  let du=(cy-ay)/D,dv=(ay-by)/D,eu=(ax-cx)/D,ev=(bx-ax)/D
  let u0=(x0-ax)*du+(y0-ay)*eu,v0=(x0-ax)*dv+(y0-ay)*ev
  let ua=v[A+3],ub=v[B+3]-ua,uc=v[C+3]-ua,va=v[A+4],vb=v[B+4]-va,vc=v[C+4]-va
  const R=colorR*(1-fog),G=colorG*(1-fog),L=colorB*(1-fog),rf=fx*fog,gf=fy*fog,bf=fz*fog
  const dat=texture?.data,ww=texture?.a,hh=texture?.b
  for(let y=y0;y<=y1;y++,u0+=eu,v0+=ev){
   // Clip long scanlines to the intersection of the three half-planes.
   let start=0,stop=x1-x0
   if(stop>24){
    let k=(u0+.00001)/du
    if(du>0)start=max(start,Math.ceil(-k));else if(du<0)stop=min(stop,floor(-k));else if(u0<-.00001)continue
    k=(v0+.00001)/dv
    if(dv>0)start=max(start,Math.ceil(-k));else if(dv<0)stop=min(stop,floor(-k));else if(v0<-.00001)continue
    let w0=1.00001-u0-v0,dw=-du-dv
    if(dw>0)start=max(start,Math.ceil(-w0/dw));else if(dw<0)stop=min(stop,floor(-w0/dw));else if(w0<0)continue
    if(start>stop)continue
   }
   let u=u0+du*start,q=v0+dv*start,offset=y*w+x0+start
   for(let x=start;x<=stop;x++,offset++,u+=du,q+=dv){
    if(u<-.00002||q<-.00002||u+q>1.00002)continue
    let inv=za+(zb-za)*u+(zc-za)*q
    if(inv<zbuf[offset])continue
    let r=255,g=255,b=255
    if(dat){
     let a=(ua+ub*u+uc*q)/inv,bv=-(va+vb*u+vc*q)/inv
     let j=4*(floor((a-floor(a))*ww)+floor((bv-floor(bv))*hh)*ww)
     if(dat[j+3]<80)continue
     r=dat[j];g=dat[j+1];b=dat[j+2]
    }
    zbuf[offset]=inv;let o=offset*4
    px[o]=r*R+rf;px[o+1]=g*G+gf;px[o+2]=b*L+bf;px[o+3]=255
   }
  }
 }
 function drawObject(obj){
  if(!obj.isMesh||!obj.geometry.index||obj.material.opacity<.88||!frustum.intersectsObject(obj))return
  const geo=obj.geometry,mat=obj.material,idx=geo.index.array,att=geo.attributes
  const pos=att.position.array,col=att.color?.array,uv=att.uv?.array,normal=att.normal?.array,n=pos.length/3
  if(n*5+32>projected.length)projected=new Float32Array(n*5+32)
  const a=mvp.multiplyMatrices(pv,obj.matrixWorld).elements
  const p=projected
  for(let k=0,j=0,i=0;k<n;k++,i+=3,j+=5){
   let x=pos[i],y=pos[i+1],z=pos[i+2],d=a[3]*x+a[7]*y+a[11]*z+a[15],inv=1/(d||.00001)
   p[j]=(1+(a[0]*x+a[4]*y+a[8]*z+a[12])*inv)*w*.5
   p[j+1]=(1-(a[1]*x+a[5]*y+a[9]*z+a[13])*inv)*h*.5
   p[j+2]=inv;p[j+3]=uv?uv[2*k]*inv:0;p[j+4]=uv?uv[2*k+1]*inv:0
  }
  texture=map(mat.map)
  for(let i=0;i<idx.length;i+=3){
   let A=idx[i]*5,B=idx[i+1]*5,C=idx[i+2]*5
   const near=10,za=p[A+2],zb=p[B+2],zc=p[C+2]
   let da=za>0&&za<near,db=zb>0&&zb<near,dc=zc>0&&zc<near
   if(!da&&!db&&!dc)continue
   if(da&&db&&dc){
    const ax=p[A],bx=p[B],cx=p[C]
    if(ax<0&&bx<0&&cx<0||ax>=w&&bx>=w&&cx>=w)continue
    const ay=p[A+1],by=p[B+1],cy=p[C+1]
    if(ay<0&&by<0&&cy<0||ay>=h&&by>=h&&cy>=h)continue
   }
   let l=idx[i]*3,dist=da&&db&&dc?3/(za+zb+zc):0
   fog=density?min(.99,density*density*dist*dist*.64):0
   let gain=normal&&mat.isMeshPhongMaterial?.77+.16*normal[l+1]+.11*normal[l]+.08*normal[l+2]:1
   colorR=col?gamma[min(1024,(col[l]*512+.5)|0)]*gain:1
   colorG=col?gamma[min(1024,(col[l+1]*512+.5)|0)]*gain:1
   colorB=col?gamma[min(1024,(col[l+2]*512+.5)|0)]*gain:1
   if(da&&db&&dc){tri(A,B,C);continue}
   let off=n*5,j=off
   for(let q=0;q<3;q++){
    let k=q===0?A:q===1?B:C,r=q===0?B:q===1?C:A,inA=q===0?da:q===1?db:dc,inB=q===0?db:q===1?dc:da
    if(inA)for(let l=0;l<5;l++)p[j++]=p[k+l]
    if(inA!==inB){
     // Intersect the camera-space edge at z=0.1 before dividing by z.
     let a=1/p[k+2],b=1/p[r+2],t=(1/near-a)/(b-a),left=(1-t)*a*near,right=t*b*near
     for(let l=0;l<5;l++)p[j++]=l===2?near:p[k+l]*left+p[r+l]*right
    }
   }
   tri(off,off+5,off+10);if(j>off+15)tri(off,off+10,off+15)
  }
 }
 function render(scene,camera){
  if(skip)return
  const begun=performance.now();if(resizeNext){resizeNext=false;resize(desiredW,desiredH)}
  scene.updateMatrixWorld();camera.updateMatrixWorld()
  pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);frustum.setFromProjectionMatrix(pv)
  let f=rgb(scene.fog?.color||0x8899bb),bg=rgb(scene.background?.isColor?scene.background:0x172a3d)
  fx=f.r*255;fy=f.g*255;fz=f.b*255;density=scene.fog?.density||0
  zbuf.fill(0)
  let water,sky
  scene.traverseVisible(o=>{
   if(o.material?.isShaderMaterial){water=o;return}
   if(o.renderOrder===4){sky=map(o.material.map);return}
   drawObject(o)
  })
  let mode=water?.material.uniforms.mode.value,clock=water?.material.uniforms.clock.value||0,sand=mode===2&&map(water.material.uniforms.sandMap.value)
  let m=camera.matrixWorld.elements,zoom=camera.projectionMatrix.elements[5],cam=camera.position
  for(let y=0,off=0;y<h;y++){
   let b=(1-y*2/h)/zoom
   for(let x=0;x<w;x++,off++){
    let p=off*4
    if(!water){
     if(!zbuf[off]){px[p]=255*bg.r;px[p+1]=255*bg.g;px[p+2]=255*bg.b;px[p+3]=255}
     continue
    }
    let a=(x*2-w)/h/zoom,dy=m[1]*a+m[5]*b-m[9],inv=-dy/(cam.y-water.position.y)
    if(zbuf[off]>max(inv,0))continue
    let dx=m[0]*a+m[4]*b-m[8],dz=m[2]*a+m[6]*b-m[10],r=fx,g=fy,bl=fz
    if(dy>=0&&sky){
     let u=.48+Math.atan2(dx,-dz)/Math.PI*.57,v=min(.997,max(0,.96-dy*1.03))
     let j=(floor((u-floor(u))*sky.a)+floor(v*sky.b)*sky.a)*4
     const haze=min(1,dy*5.4)
     r+=(sky.data[j]-r)*haze;g+=(sky.data[j+1]-g)*haze;bl+=(sky.data[j+2]-bl)*haze
    }else if(inv>0){
     let z=1/inv,X=cam.x+dx*z,Z=cam.z+dz*z,fog=min(1,z*.0023),ripple=Math.sin(Z*3+clock+X*.42)
     if(sand){
      let u=X*.008,v=Z*.008,j=4*(floor((u-floor(u))*sand.a)+floor((v-floor(v))*sand.b)*sand.a)
      r=sand.data[j];g=sand.data[j+1];bl=sand.data[j+2]
     }else{
      let row=floor(y+dy*zoom*h*m[5]+4*ripple),col=floor(x-dy*zoom*h*m[1]+1.2*ripple)
      let j=4*(min(h-1,max(0,row))*w+min(w-1,max(0,col)))
      let c=mode===1?.26:.39
      r=(mode===1?12:22)+px[j]*c;g=(mode===1?16:56)+px[j+1]*c;bl=(mode===1?30:76)+px[j+2]*c
     }
     r+=(fx-r)*fog;g+=(fy-g)*fog;bl+=(fz-bl)*fog
    }
    px[p]=r;px[p+1]=g;px[p+2]=bl;px[p+3]=255
   }
  }
  ctx.putImageData(frame,0,0)
  cost+=performance.now()-begun
  if(++samples>=32){
   const avg=cost/samples,old=cap
   if(avg>32)cap=max(72000,Math.round(cap*.78))
   else if(avg<19)cap=min(250000,Math.round(cap*1.18))
   cost=samples=0
   if(old!==cap&&desiredW*desiredH>min(old,cap))resizeNext=true
  }
 }
 return {software:true,render,setSize:resize,setRenderTarget(t){skip=!!t},renderLists:{dispose(){}}}
}
