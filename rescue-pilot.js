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
const storage='breakwaterSky.response.1',B=43.2,L=216,E=66
let saved,savedText=null,volatile=false,stale=false
try{savedText=localStorage.getItem(storage);saved=JSON.parse(savedText??localStorage.getItem('breakwaterSky.1'))}catch(e){volatile=savedText===null}
const fresh=()=>({i:0,t:0,decisions:{},taps:{},elapsed:0,puzzles:{},streak:0,high:0,boostUntil:-1,rules:6,edition:7,gun:8})
let data=Object.assign({language:0,volume:[.68,1,.76],muted:false,reduced:false,quality:0,unlocked:0,seen:[],game:null,records:{},badges:{}},saved)
const objectMap=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{}
data.traces=objectMap(data.traces);data.pins=objectMap(data.pins);data.records=objectMap(data.records);data.badges=objectMap(data.badges)
if(data.trialEdition!==8){
 data.pastScores={records:data.records,pins:data.pins};data.records={};data.traces={};data.pins={};data.trialEdition=8
}
if(data.game){
 const g=data.game
 if(g.gun!==8){delete g.coast;delete g.work;delete g.job;g.streak=0;g.high=0;g.gun=8}
 if(!Number.isInteger(g.i)||g.i<0||g.i>16||!Number.isFinite(g.t))data.game=null
 else data.game={...fresh(),...g,edition:g.edition||6,rules:g.rules===6?6:5,puzzles:objectMap(g.puzzles),t:Math.max(0,Math.min(g.i===16?E:L,g.t)),decisions:objectMap(g.decisions),taps:objectMap(g.taps),done:!!g.done&&g.i===16}
}
if(![0,1,2].includes(data.language))data.language=0
if(!Array.isArray(data.volume)||data.volume.length!==3||data.volume.some(x=>!Number.isFinite(x)||x<0||x>1))data.volume=[.68,1,.76]
data.seen=Array.isArray(data.seen)?[...new Set(data.seen.filter(i=>Number.isInteger(i)&&i>=0&&i<6))]:[]
data.unlocked=Math.min(15,Math.max(data.unlocked|0,data.game?.i||0))
let fastRun=false
if(data.fast){
 const g=data.fast
 if(!Number.isInteger(g.i)||g.i<0||g.i>16||!Number.isFinite(g.t))data.fast=null
 else data.fast={...fresh(),...g,marks:objectMap(g.marks),t:Math.max(0,Math.min(g.i===16?E:firstSlots(g.i)[2].until,g.t))}
}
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
 clear:'Waves missed|部分波次失守|有幾批守唔住',out:'Wing recalled|返航检修|返航檢修',again:'Retry|再来一次|再飛一次',
 choice:'Route chosen|已选航线|揀咗航線',hit:'Waves|波次|批次',done:'Mission complete|任务完成|完成任務',
 start:'Start flight|开始飞行|起飛',exits:'Title screen|标题画面|主畫面',case:'Recovered|已追回|已搶救',
 late:'After the call|行动结果|行動結果',repair:'Shield restored|护盾恢复|護盾回復',
 linkNow:'Tap again|继续点击|再撳',record:'Personal best|个人最佳|個人最佳',
 crossed:'Default route|默认路线|預設路線',
 boost:'Slipstream|进入尾流|進入尾流',evade:'Clear|已避开|避開咗',rescue:'Backup sent|支援已出发|已派支援',
 scan:'Signal locked|信号锁定|鎖定訊號',drop:'Recovered|已接收|接住咗',zoom:'Filed|已归档|已記錄',
 freeze:'Slow motion|慢动作|慢動作',
 failed:'No shields left. Try a clean run to restore them.|护盾耗尽。连续命中可以恢复。|冇晒護盾，連續撳中就可以補返。'
}
const ui=k=>tr(radioText[k])
const rushHint='Tap enemy drones. Clear half of each wave to keep your shields. Four wins repair one shield. A flawless wave scores double.|点击敌机开火。每波至少消灭一半才能保住护盾，连胜四次补一格。完美过关分数翻倍。|撳敵機開火。每批至少打低一半先保得住護盾，連贏四次補一格。完美過關雙倍分。'
// Only two flights stop for a fork. The other ten award the second half
// according to what the pilot achieved on that particular route.
const splitRules={
 1:['The tug refills your shields at halfway.|拖船在中途补满护盾。|拖船中途幫你補滿護盾。',r=>false],
 3:['Link three hits to unlock double stakes.|连中三次，后半程双倍攻防。|連中三次，下半場雙倍攻防。',r=>r.top>=3],
 6:['Fly low for the whole valley. Repairs at halfway.|全程沿河低飞。中途维修。|成段河谷低飛。中途維修。',r=>false],
 7:['Three gold hits before the oasis unlock double stakes.|到绿洲前精准命中三次，后半程双倍攻防。|到綠洲前準繩命中三次，下半場雙倍攻防。',r=>r.golds>=3],
 9:['Reach the crane with two shields for double stakes.|到达吊机时保留两格护盾，后半程双倍攻防。|到吊機嗰陣有兩格護盾，下半場雙倍攻防。',r=>r.hp>=2],
 10:['Reach the strait undamaged for double stakes.|完好抵达海峡，后半程双倍攻防。|齊晒護盾到海峽，下半場雙倍攻防。',r=>r.hp===3],
 11:['Hit 900 by halfway for double stakes.|半程前得到900分，后半程双倍攻防。|半場有900分，下半場雙倍攻防。',r=>r.score>=900],
 13:['Perfect the opening wave to unlock double stakes.|第一波完美过关，后半程双倍攻防。|第一批完美過關，下半場雙倍攻防。',r=>r.trace[0]===200],
 14:['Complete both opening waves for double stakes.|完成开场两波，后半程双倍攻防。|做好開頭兩批，下半場雙倍攻防。',r=>r.trace[0]>0&&r.trace[1]>r.trace[0]],
 15:['Finish the first five without a miss for double stakes.|连续完成前五项，后半程双倍攻防。|連中頭五次，下半場雙倍攻防。',r=>r.hits===5]
}
const briefing=i=>tr(rushHint)+' '+tr(splitRules[i]?.[0]||'Halfway, tap to repair or double the stakes.|中途可选维修或双倍攻防。|中途揀維修或者雙倍攻防。')

const rushLabels={0:'Neon run|霓虹飞驰|霓虹飛馳',1:'Storm surge|穿越风暴|穿越風暴',3:'The courier|追踪货车|追蹤貨車',4:'Live current|电流危机|電流危機',6:'Bell gorge|钟声峡谷|鐘聲峽谷',7:'Solar slalom|镜阵穿梭|鏡陣穿梭',9:'Crane alley|吊臂迷阵|吊臂迷陣',10:'Sea patrol|海上追击|海上追擊',11:'Black squall|骤雨来袭|暴雨嚟襲',13:'Icefall|冰川俯冲|冰川俯衝',14:'Spillway|泄洪道|排洪道',15:'Last light|最后的灯|最後一盞燈'}
let rush=null,challenge=0,steps=[],grade=0,missedKind='',soundTime=0,hotUntil=-1
const bool=n=>!!n
const safeNum=n=>Number.isFinite(n)?n:0
const medals=(hit,perfect,solves,choice,indoor)=>indoor?(solves>=9?3:solves>=6?2:solves>=4?1:0):(hit>=9&&perfect>=7?3:hit>=7&&perfect>=2?2:hit>=4?1:0)
function mark(n){return '<span class="medals">'+'★'.repeat(n)+'<i></i>'+'☆'.repeat(3-n)+'</span>'}
function nextStar(i){
 let stars=data.badges[i]||0
 if(stars>=3)return cap('All stars earned|已获三星|攞齊三星')
 let labels=roomIndex(i)?[4,6,9].map(n=>n+' records|保护记录'+n+'次|保住'+n+'份紀錄'):['4 waves|完成4项|完成4項','7 waves · 2 perfect|7项 · 完美2项|7項 · 完美2項','9 waves · 7 perfect|9波 · 完美7波|9批 · 完美7批']
 return '<p class="nextStar">☆  '+tr(labels[stars])+'</p>'
}
function recap(i){
 let hit=0,gold=0,solves=0,choice=0
 for(let b=5*i;b<5*i+5;b++){
  if(s.decisions[b])choice++
  for(let j=0;j<4;j++){
   let k=b+'.'+j,v=s.taps[k]
   if(v)hit++;if(Math.abs(v)===4)gold++;if(s.puzzles[k]>0)solves++
  }
 }
 let stars=medals(hit,gold,solves,choice,roomIndex(i))
 if([1,4,6,7,9,10,11,13,14,15].includes(i)&&s.taps[(5*i+4)+'.3']===0)stars=Math.min(stars,2)
 return {hit,gold,choice,solves,stars}
}
function emit(text,style='',dur=1.2){
 const a=$('reward');a.className=style;txt('reward',text);a.hidden=false
 a.getAnimations?.().forEach(x=>x.cancel());if(a.animate)a.animate([{opacity:0,transform:'translate(-50%, 8px)'},{opacity:1,offset:.13,transform:'translate(-50%, 0)'},{opacity:1,offset:.79},{opacity:0,transform:'translate(-50%, -7px)'}],{duration:dur*1000,fill:'forwards'})
 hotUntil=s.t+dur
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
 0:['Perfect the last two waves|最后两波完美过关|最後兩批完美過關',r=>r.finishPair===2],
 1:['Finish with full shields|满护盾冲线|滿護盾衝線',r=>r.hp===3],
 3:['Chain 10 hits|连中10次|連中10次',r=>r.top>=10],
 4:['Take High and score 3,000|爬升，得3000分|飛高，攞3000分',r=>r.route===1&&r.score>=3000],
 6:['Score 2,700 on Low|低飞，得2700分|低飛，攞2700分',r=>r.route===-1&&r.score>=2700],
 7:['Hit gold 6 times|精准命中6次|準繩命中6次',r=>r.golds>=6],
 9:['Win all ten waves|击退全部十波|打低晒十批',r=>r.hits===10],
 10:['Finish High with full shields|爬升，满护盾冲线|飛高，滿護盾衝線',r=>r.route===1&&r.hp===3],
 11:['Chain 8 hits|连中8次|連中8次',r=>r.top>=8],
 13:['Win the first wave and score 4,200|击退第一波，得4200分|擊退第一批，攞4200分',r=>r.trace[0]>0&&r.score>=4200],
 14:['Hit gold 8 times|精准命中8次|準繩命中8次',r=>r.golds>=8],
 15:['Save the market and score 4,800|保住市场，得4800分|保住街市，攞4800分',r=>r.trace[9]>r.trace[8]&&r.score>=4800]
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
   rush.hits++;if(perfect){rush.golds++;if(rush.completed>8)rush.finishPair=(rush.finishPair||0)+1}
   rush.top=Math.max(rush.top,s.streak)
   let pts=(100+Math.min(5,s.streak-1)*20)*(perfect?2:1)
   pts+=Math.round((rush.volley||0)/25)*5
   if(rush.route===1)pts*=2
   rush.score+=pts
   if(s.streak%4===0&&rush.hp<3){rush.hp++;emit(ui('repair')+'  ·  +'+pts,'good');radio.fx('chain')}
   else emit((perfect?ui('gold'):'×'+s.streak)+'  +'+pts,perfect?'gold':'good')
  }else{let lost=rush.route===1?2:1;rush.hp=Math.max(0,rush.hp-lost);emit(ui('miss')+'  −'+lost,'hurt')}
  rush.trace.push(rush.score)
  quickStats()
 }
 if(s.streak>0&&s.streak%5===0&&!room){radio.fx('chain');s.boostUntil=s.t+3.2}
 showCombo()
}
function showCombo(){
 if(fastRun){show('combo',false);return}
 if(rush&&[7,14].includes(rush.id)){
  const target={0:4,7:6,14:8}[rush.id]
  show('combo',true);txt('combo',(s.streak>1?'×'+s.streak+'  ·  ':'')+'★ '+rush.golds+'/'+target)
  $('combo').className=rush.golds>=target?'fire':'';return
 }
 const n=s.battle?.chain||0
 let on=s.i<16&&n>=2
 show('combo',on)
 if(on){txt('combo','×'+n+'   '+s.battle.points.toLocaleString());$('combo').className=n>=5?'fire':''}
}
let summaryUntil=-1,lastFinding=null
const battery=makeStrike({tr,bank:()=>s.battle,onFire(ok,pts,combo,boss){
 const tally=s.battle||(s.battle={chain:0,top:0,points:0,hits:0})
 if(ok){
   tally.hits++;tally.points+=pts;tally.chain++;tally.top=Math.max(tally.top,tally.chain)
   if(tally.chain%5===0){radio.fx('chain');s.boostUntil=s.t+2.1}
 }else{
   tally.chain=0
   if(pts<0&&!data.reduced)flash('#ff371875')
 }
 showCombo()
 return tally.chain
}})
$('sights').addEventListener('pointerdown',e=>{
 if(!playing||mode!=='run'||s.i===16||e.button!==0)return
 if(!exercise){
  if(fastRun){
   const o=steps.find(v=>s.t<v.until)
   if(o&&o.slot===s.lastSlot&&s.t-s.cutTime>.14&&!(s.i===15&&o.scene===1)){
    const boundary=o.until-.26
    if(s.t<boundary){s.t=boundary;radio.fx('whoosh')}
   }
  }
  return
 }
 e.preventDefault();battery.fire(e.clientX,e.clientY)
})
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
 return (fieldNotes[i]||[]).filter((_,j)=>s.puzzles[(i*5+(j>>1))+'.'+(j%2)]>0||s.edition!==7&&s.taps[(i*5+(j>>1))+'.'+(j%2)]>0)
}
const marketLost=()=>s.rules===6&&!s.petition&&(!s.taps['79.2']&&!s.taps['79.3']||!!s.commandLost)
function corroboration(){
 const n=[2,5,8,12].filter(i=>finds(i).length>=2).length
 return n<3&&finds(12).length>=7?n+1:n
}
const verified=()=>s.edition!==7||corroboration()>=3
function caseLine(){
 return tr('Save two records at each of three sites|在三地各保住两份记录|喺三個地方各保住兩份紀錄')+'  ·  '+Math.min(3,corroboration())+'/3'
}
function result(){
 if(fastRun)return firstVerdict(s)
 let [r,e]=meter()
 if((s.petition??(e>=32))&&s.decisions[79]===-1)return 5
 const goal=s.rules===6?34:28
 return r>=goal&&!marketLost()?e>=goal&&verified()?0:1:e>=goal&&verified()?2:r>=12&&e>=12?3:4
}
function stats(){
 if(fastRun){
  $('stats').className='firstStats'
  $('stats').innerHTML=[rescue,proof].map((label,j)=>'<span>'+tr(label)+' <b>'+([s.lives,s.files][j]>=10?'✓ '+[s.lives,s.files][j]:[s.lives,s.files][j]+'/10')+'</b></span>').join('')
  return
 }
 $('stats').className=''
 if(rush){quickStats();return}
 $('stats').className=s.rules===6?'modern':''
 let [r,e,a,b]=meter()
 $('stats').innerHTML=[-1,1].map((d,j)=>'<button class="weight" data-weight="'+d+'" aria-pressed="'+(d===(s.priority||-1))+'">'+tr(j?proof:rescue)+'<strong>'+[r,e][j]+(s.rules===6?'.'+[a,b][j]:'')+'</strong></button>').join('')
}
$('stats').addEventListener('click',e=>{
 const button=e.target.closest('[data-weight]')
 if(!playing||!button||rush||s.i>=16)return
 const weight=+button.dataset.weight
 s.expanded=current;s.priority=weight;stats();persist();radio.fx('tap')
 if(!battery.status()&&kind!=='choice'&&current>0&&current<79&&s.decisions[current]==null)emit(tr(chapters[s.i].beats[current%5][weight<0?2:3]),weight<0?'good':'gold',1.9)
})
function mix(){radio.volume(...(data.muted?[0,0,0]:data.volume));$('audio').innerHTML=data.muted?soundOff:soundOn;$('audio').setAttribute('aria-label',tr(data.muted?'Unmute|开启声音|開聲':'Mute|静音|靜音'))}
function screen(page){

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
   +'<p class="pitch">'+tr('Tideglass marked Ferry 26 empty.<br>Fight through its drones to reach the 43 aboard.|潮镜说26号渡轮上没人。<br>击落无人机，救出船上43人。|潮鏡話26號渡輪冇人。<br>打低無人機，救返船上43個人。')+'</p>'
   +button(data.fast?.done?'Rescue report|救援报告|救援報告':data.fast&&!data.fast.done?'Resume rescue · '+num(Math.min(16,data.fast.i+1))+'|继续救援 · '+num(Math.min(16,data.fast.i+1))+'|繼續救援 · '+num(Math.min(16,data.fast.i+1)):'First response|紧急救援|緊急救援','sortie','primary')
   +'<div class="row launches">'+button(s?(s.done?'View ending|回顾结局|重溫結局':tr(resume)+' · '+num(Math.min(16,s.i+1))):'Full story|完整故事|完整故事','start')+button(ui('rush'),'trials')+'</div>'
   +row(button(s?archive:'How to play|玩法|玩法',s?'log':'how'),button(settings,'settings'))+languages()
 }else if(page==='trials'){
  let i=sortie.maps[challenge]
  a=cap(tr(radioText.rush)+'　 /　'+num(challenge+1)+'  ·  12')+h(rushLabels[i])+cap(chapters[i].place)+p(briefing(i))+medalLine(i)
   +'<div class="routePicker">'+button('‹','earlier')+'<b>'+ui('best')+'　'+(data.records[i]||'—')+'</b>'+button('›','later')+'</div>'
   +button(tr(radioText.go)+'  ·  72 s','launchTrial','primary')+button(back,'home','blank')
 }else if(page==='podium'){
  a=cap(rushLabels[rush.id])+h(!rush.hp?radioText.out:rush.hits===10?radioText.clean:radioText.clear)
  +'<div class="runscore">'+rush.score+'</div>'+cap(rush.previous<rush.score?radioText.record:ui('best')+'　'+rush.previous)
  +p(rush.hits+' / 10 '+ui('hit')+'　·　'+rush.golds+' '+ui('gold')+'　·　×'+rush.top+' '+ui('link'))
  +medalLine(rush.id,rush.pin)+button(radioText.again,'launchTrial','primary')
  +row(button('Change course|选择航线|揀航線','trials'),button(radioText.exits,'home'))
 }else if(page==='pause'&&fastRun){
  a=cap(tr(firstName)+'  /  '+num(Math.min(16,s.i+1))+' · 16')+h(s.i===16?endings[ending].title:chapters[s.i].title)
  +(s.i===16?'':p(dispatch[s.i][4])+p('Save people and protect their records. A clean third win can recover one loss. Win it to get cover for your next shot. Reach 10 of each and stop the flagship.|保护市民与证据。第三战可赢得下场掩护，全中挽回一次损失。两项各得10分，击毁旗舰。|保住市民同證據。第三戰贏到下場掩護，全中可以補救一次。兩樣各攞10分，打低旗艦。'))
  +button(resume,'resume','primary')+row(s.i<16?button('Replay shot|重试本场|再試呢場','cutback'):'',button(settings,'settings'),button('Title screen|标题画面|主畫面','home'))
 }else if(page==='finish'&&fastRun){
  a=cap(tr(firstName)+'  /  '+num(ending+1)+' · 06')+h(endings[ending].title)+p(stakes.codas[ending])
  +cap('★  '+Object.values(s.shots||{}).reduce((a,b)=>a+b,0).toLocaleString()+'   ·   '+tr(rescue)+' '+s.lives+' / 10   ·   '+tr(proof)+' '+s.files+' / 10')
  +retakeCard()
  +button('Replay the finale|重玩最终战|再玩最終戰','finalCut',secondChance()?'':'primary')
  +row(button('New rescue|重新救援|重新救援','another'),button('Title screen|标题画面|主畫面','home'))
 }else if(page==='pause'&&rush){
  a=cap(radioText.rush)+h(rushLabels[rush.id])+p(briefing(rush.id))+medalLine(rush.id)+cap(rush.score+' · '+tr(rush.route===1?'High|爬升|飛高':rush.route===-1?'Low|低飞|低飛':'—')+' · '+rush.hp+'/3 '+tr('shields|护盾|護盾')+' · '+rush.golds+' '+ui('gold')+' · ×'+rush.top)+button(resume,'resume','primary')
    +row(button(radioText.again,'launchTrial'),button(settings,'settings'),button(radioText.exits,'home'))
 }else if(page==='checkpoint'){
  a=cap(chapters[s.i].place)+h('Retry this section?|重试本段？|再試呢段？')+p('Only this section’s actions and answer will be replaced.|只会重置本段的行动和选择。|淨係重設呢段嘅行動同選擇。')
  +row(button(back,'back'),button(radioText.again,'rewind','primary'))
 }else if(page==='pause'){
  const a0=chapters[Math.min(s.i,15)]
  a=cap('Paused|已暂停|暫停中')+h(s.i===16?endings[ending].title:a0.title)+p(tr(a0.place)+' · '+sec(viewing?watchTime:s.t)+' / '+sec(s.i===16?E:L))
  +(s.i<16?cap(ui('score')+' '+(s.battle?.points||0)+'   ·   '+ui('best')+' '+(data.bestRuns?.[s.i]||0))+missionCard(s.i)+nextStar(s.i)+cap(tr(rescue)+' '+liveScore(0)+' / '+(s.rules===6?34:28)+'　  '+tr(proof)+' '+liveScore(1)+' / '+(s.rules===6?34:28)):'')
  +button(resume,'resume','primary')+row(button(archive,'log'),button(settings,'settings'))+row(s.i<16?button('Retry section|重试本段|再試呢段','checkpoint'):'',button(replay,'repeat'),button('Title screen|标题画面|主畫面','home'))
 }else if(page==='how'){
  a=cap('Flight school|飞行指南|飛行指南')+h('One tap at a time|轻点一下|一撳就得')
  +p('First response · Three fights per stop. Protect the crew and their evidence. A clean third win can save a loss. Reach 10 of each and destroy the flagship. The full story has a separate save.|紧急救援 · 每站三战，保护市民与证据，第三战全中可挽回一次损失。两项各得10分，击毁旗舰。完整故事独立存档。|緊急救援 · 每站三戰，保住市民同證據，第三戰全中可以補救一次。兩樣各攞10分，打低旗艦。完整故事獨立儲存。')
  +cap('Full story|完整故事|完整故事')
  +p('Tap a drone to shoot. Aim for the bright core to punch through armour. Hit orange tanks to blow up a group. Five kills bank a salvo for the next group. In a building your gun switches to an electrical pulse.|点敌机开火，瞄准发光的核心可以穿甲。打橙色油罐引发连爆，连击五次为下一组蓄力齐射。室内自动切换电磁脉冲。|撳敵機開火，瞄準發光核心就可以穿甲。打橙色油缸會連爆，連中五次就儲到一次齊射。入到室內會自動轉做電磁脈衝。')
  +'<br>'+p('Stop half a wave for 0.2. For 0.4, never miss and shoot fuel tanks first. Bring down every flagship you face. Tap Rescue or Evidence above to direct the crew. Records go straight to your flight log.|击退一半得0.2分，先打油罐、全中无失误得0.4分。旗舰必须击毁。点上方救援或证据指挥机组。记录自动归档。|打低一半有0.2分，先射油缸、全中冇失手有0.4分。旗艦一定要擊落。撳上面救援或者證據指揮機組。紀錄自動存檔。')
  +'<br>'+p(s&&s.rules===5?'Earlier saves keep the original target of 28.|旧存档仍以28分为目标。|舊進度仍以28分為目標。':'Reach 34 in both columns. Keep the market exit open. An inquiry takes two saved records at three sites. Seven in Geneva can replace one missing site. A sealed petition needs 32 Evidence.|两项各得34分，保住市场出口。公开调查要在三地各保住两份记录。日内瓦核实七条可弥补一地，密封请愿需32分证据。|兩邊各儲34分，保住街市出口。公開調查要喺三地各保住兩份紀錄。日內瓦查實七條可以補返一地。保密申請要32分證據。')
  +button(back,'back','primary')
 }else if(page==='settings'){
  a=cap(settings)+languages()
  for(let j=0;j<3;j++)a+='<div class="volume"><strong>'+tr(['Music|音乐|音樂','Voice|人声|人聲','Effects|音效|音效'][j])+'</strong><div>'+[0,.33,.67,1].map((v,k)=>button(String(k),'vol'+j+k,Math.round(data.volume[j]*3)===k?'on':'')).join('')+'</div></div>'
  a+=row(button(['Auto graphics|自动画质|自動畫質','Battery saver|省电画质|慳電畫質','High detail|高画质|高畫質'][data.quality],'quality'),button(data.reduced?'Gentle banking|减弱倾斜|輕微傾側':'Full banking|正常倾斜|正常傾側','roll'))
  +row(button('How to play|玩法|玩法','how'),button(reset,'reset','danger'))+button(back,'back','primary')
 }else if(page==='log'){
  let [r,e]=meter();a=cap(archive)+h('Your decisions|你的抉择|你嘅抉擇')+p('+ '+tr(rescue)+' '+liveScore(0)+'　◇ '+tr(proof)+' '+liveScore(1))+'<p class="noteCount">'+tr('Records saved|已保住的记录|保住嘅紀錄')+'　'+[2,5,8,12].reduce((s,i)=>s+finds(i).length,0)+' / 40</p>'
  +'<div class="list">'+chapters.map((c,i)=>i>data.unlocked?'':'<button data-action="entry'+i+'"><b>'+num(i+1)+'</b><div>'+tr(c.title)+'<br>'+cap(c.place)+(data.badges[i]?mark(data.badges[i]):'')+(roomIndex(i)?'<small>　'+finds(i).length+'/10</small>':'')+'</div></button>').join('')+'</div>'+button(back,'back','primary')
 }else if(page.startsWith('entry')){
  let i=+page.slice(5),c=chapters[i]
  let rr=recap(i)
  a=cap(c.place)+h(c.title)+'<div class="list">'+missionCard(i)+p(c.intro)+(roomIndex(i)?p(caseLine()):'')
   +cap(roomIndex(i)?ui('case')+' '+rr.solves+'/10':ui('hit')+' '+rr.hit+'  ·  '+ui('gold')+' '+rr.gold)+mark(data.badges[i]||0)+nextStar(i)
  let notes=finds(i)
  if(notes.length)a+='<section class="docket">'+cap('Records saved|已保住的记录|保住嘅紀錄')+'　'+notes.length+' / 10'+notes.map(([n,o])=>'<p><em>'+tr(n)+'</em>　'+tr(o)+'</p>').join('')+'</section>'
  c.beats.forEach(([v,line,l,r,lo,ro],j)=>{let d=s.decisions[i*5+j];if(d!==undefined)a+=cap(names[v])+(getCallback(i*5+j)?p(getCallback(i*5+j)):'')+p(line)+'<p><em>'+tr(d<0?l:d>0?r:'No answer|未回应|冇回應')+'</em> '+tr(i===15&&j===4&&d<0&&!s.petition?ruling():d<0?lo:d>0?ro:c.beats[j][6])+'</p>'})
  a+='</div>'+row(button(back,'log'),button('Fly from here|从这里重玩|由呢度再玩','replay'+i))
 }else if(page==='reset'||page.startsWith('replay')){
  a=cap('Confirm|请确认|請確認')+h(page==='reset'?reset:replay)+p(page==='reset'?'Erase all flights and endings on this device?|清除本设备的所有进度和结局？|清除呢部機所有進度同結局？':'Replace this mission and all later decisions? Unlocked chapters and endings stay available.|重写本关和之后的选择？已解锁的章节与结局将保留。|重新選擇呢關同之後嘅決定？已解鎖嘅章節同結局會保留。')
  +row(button('Cancel|取消|取消','back'),button(page==='reset'?reset:replay,'yes'+page,'danger'))
 }else if(page==='causes'){
  let r=liveScore(0),e=liveScore(1),v=s.rules===6?34:28,last=s.decisions[79],filing=s.atFiling??e
  a=cap('Flight log   /   16|飞行记录   /   16|飛行紀錄   /   16')+h('The final call|最后的呼叫|最後嘅呼叫')
    +p(tr(rescue)+'  '+r+' / '+v+'　　 '+tr(proof)+'  '+e+' / '+v)
    +p(caseLine())+(!verified()?p('Too few independent sources to prove the board knew.|独立证据不足，无法证明董事会知情。|獨立證據未夠，證明唔到董事會知情。'):'')
    +(marketLost()?p('The market crew lost its exit. Bring down the command ship to keep it open.|市场救援队失去出口。击落指挥舰才能守住出口。|街市救援隊冇咗條出路。擊落指揮艦先可以守住出口。'):'')
    +p(last===-1?tr('Sealed petition|密封请愿|保密申請')+'   '+filing+' / 32':last===1?'You broadcast the case.|你公开了案件。|你公開咗單案。':'You left the decision to the crew.|你把决定留给了机组。|你交咗畀機組決定。')
    +'<br>'+p('A petition succeeds with 32 evidence marks when filed. Otherwise, reach both targets and bring down the command ship to win a public inquiry. Favouring one side saves people or exposes the board. Below both targets, 12 on each side buys a truce.|请愿时有32格证据即可获批。否则两项达标并击毁指挥舰才可公开追责。单项达标能救人或揭发董事会。两项都未达标，各有12格可以换来休战。|申請嗰刻有32格證據就批。否則兩邊達標兼打低指揮艦先可以公開追究。得一邊達標可以救人或者揭發董事會。兩邊都未達標，各有12格就可以停戰。')
    +row(button('Replay final call|重选最后一次通话|再揀最後一份紀錄','lastcall'),button(back,'finish'))
 }else if(page==='lastcall'){
  a=h('Rewind to the final call?|回到最后一次呼叫？|返去最後一次呼叫？')+p('Replace the last section only. Keep all unlocked endings.|只重置最后一段，保留已解锁的结局。|淨係重設最後嗰段，保留已解鎖嘅結局。')+row(button(back,'causes'),button(replay,'retryFinal','primary'))
 }else if(page==='finish'){
  a=cap(tr('Ending|结局|結局')+' '+num(ending+1)+' / 06')+h(endings[ending].title)+p(stakes.codas[ending])+(ending===5&&s.petition&&s.rules===6?p(s.taps['79.3']?'You picked up the crew before the steps went under. Kit brings hot tea to the hangar.|台阶被淹前你接走了队员。阿洁把热茶送到机库。|梯級浸之前你接走晒隊員。阿潔拎熱茶去機庫。':'The crew waited on the roof for three hours. Kit stayed on the radio until the rescue boat arrived.|队员在屋顶等了三小时。直到救援船到达，阿洁一直守着电台。|隊員喺天台等咗三個鐘。阿潔守住電台，等到救援船嚟。'):'')+(ending===result()?p('+ '+tr(rescue)+' '+liveScore(0)+'　◇ '+tr(proof)+' '+liveScore(1)):'')
   +(ending===result()&&s.edition===7?p(caseLine()):'')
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
 battery.detach();update?.release?.()
 let gs=new Set(),ms=new Set(),ts=new Set()
 scene.traverse(o=>{if(o.geometry)gs.add(o.geometry);if(o.material)for(let m of [o.material].flat()){ms.add(m);for(let v of Object.values(m))if(v?.isTexture)ts.add(v)}})
 if(scene.background?.isTexture)ts.add(scene.background)
 for(let a of [...gs,...ms,...ts])a.dispose()
 scene.clear();render.renderLists.dispose()
}
function resize(){
 let a=innerWidth,b=innerHeight,scale=Math.min(devicePixelRatio||1,Math.sqrt((data.quality===1?190000:data.quality===2?1900000:Math.min(990000,Math.max(450000,a*b*1.5))*quality)/(a*b)))
 battery.resize();render.setSize(Math.round(a*scale),Math.round(b*scale),false);camera.aspect=a/b;camera.updateProjectionMatrix()
}
function build(i,n=-1,shot=0){
 clean();room=roomIndex(i);scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(room?50:70,innerWidth/innerHeight,.035,1600)
 update=i===16&&shot?epilogue(scene,camera,n,shot):room?makeRoom(i,scene,camera):flight(i,scene,camera,render,n);update.shot=shot;resize();if(i<16)battery.init(scene,camera)
}
let viewing=false,watchTime=0
function start(rebuild=true){
 $('hud').classList.toggle('first',fastRun)
 $('message').classList.remove('dispatch')
 $('hud').classList.remove('feedback')
 mode='run';playing=true;panel='';show('menu',false);show('hud',true)
 if(s.i===16){if(!viewing)ending=result();show('ending',true)}else show('ending',false)
 show('nextScene',s.i===16);txt('nextScene',tr('Next  ›|下一幕  ›|下一幕  ›'))
 if(rebuild){
  build(s.i,ending);finding=null;readUntil=-1;summaryUntil=-1;lastKind='';hit=miss=-20;choiceAt=-15;noticeUntil=-1;once='';txt('notify','')
  if(!viewing&&!rush&&!fastRun)data.unlocked=Math.max(data.unlocked,Math.min(15,s.i))
  steps=s.i===16?[]:fastRun?firstSlots(s.i):sortie.build(s.i,!!rush)
  grade=0;missedKind='';slot='';soundTime=s.t-.001
  radio.enter(s.i,viewing?0:s.t,lang(),ending,!!rush||!!s.remix);persist()
 }else radio.pause(false)
 fmt='';kind='';phase='';mix();stats();last=performance.now();stamp=last;frameStart=0
 $('pause').ariaLabel=tr('Pause|暂停|暫停')
 if(s.i<16){let c=chapters[s.i];txt('place',tr(c.place));txt('mission',num(s.i+1)+' / 16  ·  '+tr(c.title))}
 else{txt('place',tr('Aftermath|余波|餘波'));txt('mission','◇ '+num(ending+1)+' / 06')}
 if(fastRun&&s.remix)txt('mission',tr('Second chance|第二次机会|第二次機會')+'  /  '+tr(chapters[s.i].title))
 if(rush){txt('place',tr(rushLabels[s.i]));txt('mission',ui('rush')+'   ·   72 s')}
 releaseTask();if(rebuild){s.battle=s.battle?.i===s.i?s.battle:{i:s.i,chain:0,top:0,hits:0,points:0}}showCombo();txt('goal','');show('reward',false);$('wake').className=''
 show('stats',!viewing&&s.i!==16);show('find',false);show('nav',!room&&s.i<16);if(s.i===16)txt("notify","");show('message',false);show('options',false);txt('attack','')
}
function pause(){
 if(!playing)return
 playing=false;$('transition').style.opacity=0;radio.pause(true);persist();mode='pause';screen('pause')
}
function title(){
 if(fastRun){s=data.game;fastRun=false;ending=-1}
 releaseTask()
 leaveTrial()
 viewing=false;playing=false;mode='home';$('transition').style.opacity=0;radio.pause(true);build(0);screen('home');persist()
}
function replayFrom(i,beat=0){
 leaveTrial()
 viewing=false;s=data.game=s||fresh();s.i=i;s.t=beat*B;s.done=false;s.streak=s.high=0;s.boostUntil=-1;s.lastReport=null;s.link=null;if(!i&&!beat){s.rules=6;s.edition=7};delete s.battle;s.priority=s.decisions[5*i+beat-1]||-1;delete s.coast;delete s.job;delete s.work;delete s.finalClue;delete s.cover;delete s.coverSlot;delete s.commandLost;delete s.petition;delete s.atFiling;delete s.lastChoice;ending=-1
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
 else if(k==='sortie'||k==='another'){
  leaveTrial();fastRun=true;viewing=false;ending=-1
  if(k==='sortie'&&data.fast?.done){
   s=data.fast;countResponse();ending=result();playing=false;mode='finish';screen('finish');return
  }
  if(!data.fast||data.fast.done)data.fast={...fresh(),lives:0,files:0,marks:{}}
  s=data.fast;countResponse();start()
 }
 else if(k==='retake'&&fastRun&&s.done)changeShot()
 else if(k==='cutback'||k==='finalCut'){
  if(!fastRun)return
  if(s.i===16){s.i=15;s.t=0}
  const list=firstSlots(s.i),shot=list.find(v=>s.t<v.until)||list[2]
  s.done=false;ending=-1;s.t=shot.at
  for(let q of s.remix?[shot]:list.slice(shot.scene)){delete s.marks[q.slot];if(s.shots)delete s.shots[q.slot]}
  s.lastSlot=''
  if(!s.remix&&s.i===15&&shot.scene<2){delete s.sealPicked;delete s.seal}
  delete s.job;delete s.coast;countResponse();start()
 }
 else if(k==='start'){
  if(!s)s=data.game=fresh()
  ending=-1
  if(s.done){ending=result();mode='finish';screen('finish')}else start()
 }else if(k==='yesreset'){
   leaveTrial();s=data.game=data.fast=null;data.seen=[];data.bestRuns={};data.badges={};data.traces={};data.pins={};data.records={};data.unlocked=0;ending=-1;title()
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
function commit(d){
 if(fastRun){
  if(playing&&kind==='filing'&&!s.sealPicked){
   s.sealPicked=true;s.seal=d<0&&s.files>=10;radio.answer();radio.fx(s.seal?'lock':'pick')
   show('options',false);kind='';persist()
  }
  return
 }
 if(playing&&rush&&kind==='fork'&&!rush.route){
  rush.route=d;rush.at=s.t;kind='';s.coast=[s.t+.75,rush.start+sortie.forkAt(s.i)+5.35,1]
  if(d<0)rush.hp=3
  show('message',false);show('options',false)
  emit(d<0?tr('Shields full|护盾已满|護盾已滿'):tr('Double stakes|双倍攻防|雙倍攻防'),d<0?'good':'gold')
  radio.fx(d<0?'chain':'boost');quickStats();return
 }
 if(!playing||s.i>=16||kind!=='choice'||s.decisions[current]!=null||rush)return
 delete s.cover;delete s.coverSlot
 s.priority=d;if(current===0||current===79)s.coast=[s.t+.86,Math.floor(s.t/B)*B+27.35,1]
 if(current===0&&!s.taps['0.2']){
   s.decisions[0]=0;kind='';radio.answer();stats();show('options',false);choiceAt=s.t
   talk(0,chapters[0].beats[0][6]);emit(tr('Link lost • Backup route|失联 · 启用备用路线|斷線 · 用後備路線'),'hurt',1.6);persist();return
 }
 if(current===79){s.atFiling=liveScore(1);s.petition=d===-1&&s.atFiling>=32}
 radio.answer();s.decisions[current]=d;s.lastChoice=[current,s.t];choiceAt=s.t
 kind='';show('options',false);txt('attack','')
 radio.fx(d<0?'rescue':'pick');flash(d<0?'#55fae588':'#ff8e4570')
 stats();show('message',true)
 let v=chapters[s.i].beats[current%5]
 talk(v[0],current===79&&d<0&&!s.petition?ruling():v[d<0?4:5])
 emit((room?'':d<0?'↙  ':'↗  ')+tr(d<0?rescue:proof)+(s.rules===6?' +0.5':' +1'),d<0?'good':'gold',1.66)
 persist()
}
$('left').onclick=()=>commit(-1);$('right').onclick=()=>commit(1)
function talk(actor,line){
 let key=actor+'/'+line+lang()
 if(key===fmt)return
 fmt=key;show('message',!!line);if(!line)return
 $('face').style.backgroundPosition=(actor%2*100)+'% '+(Math.floor(actor/2)*100)+'%'
 txt('who',tr(names[actor]));txt('words',tr(line))
}
let exercise=null
function releaseTask(){
 exercise=null;txt('attack','')
}
function beginTask(o){
 slot=o.slot;base=o.start;span=o.end-base
 if(s.job?.slot!==slot)s.job={slot,state:{}}
 const x=exercise={o,info:s.job.state}
 battery.begin(s.i,o,!!rush,x.info,s.t)
 x.finish=()=>{
  if(!playing||exercise!==x||s.taps[o.slot]!=null)return
  let q=battery.finish(),id=5*s.i+o.b,key=id+'.'+o.part
  grade=q
  if(!rush&&slot==='79.3')s.commandLost=!x.info.bossKill
  const right=(s.priority||-1)>0,points=q===2?4:q?2:0
  if(room&&!rush){
   if(s.puzzles[key]==null)s.puzzles[key]=q*.5
   if(q){
    lastFinding=fieldNotes[s.i][o.b*2+o.part];summaryUntil=s.t+4
    if(o.b===4&&o.part===1)s.finalClue=[s.i,lastFinding[1]]
   }
   s.taps[slot]=0
  }else s.taps[slot]=(right?1:-1)*points
  if(q){
   hit=s.t
   radio.fx(q===2?'perfect':'lock')
  }else{miss=s.t;radio.fx('miss')}
  if(!rush){
   const msg=q?(q===2?'★  ':'✓  ')+tr(room?proof:right?proof:rescue)+' +0.'+(room?q:points):tr(room?'Record erased|记录被删|紀錄被刪':'Defence breached|防线被突破|失守')
   emit(msg,q===2?'gold':q?'good':'hurt',1.42)
  }
  if(s.t<o.end-.8)s.coast=[s.t,o.end,q]
  if(rush)rush.volley=x.info.points
  delete s.job
  earn(!!q,q===2);releaseTask();stats();persist()
 }
}
// Ask the ending rules which single event would have mattered most.
function secondChance(){
 const before=firstVerdict(s)
 let candidate=null
 for(let i=0;i<16;i++)for(const q of firstSlots(i)){
  if(s.marks[q.slot]!==0)continue
  const next={...s,marks:{...s.marks,[q.slot]:2}}
  countResponse(next)
  const verdict=firstVerdict(next)
  const rescueDelta=next.lives-s.lives,proofDelta=next.files-s.files
  const boss=next.escape&&!s.escape
  const merit=100*Number(verdict!==before)+10*Number(boss)+
    Math.max(0,13-s.lives)*rescueDelta+Math.max(0,13-s.files)*proofDelta+
    2*(rescueDelta+proofDelta)+Number(q.scene<2)
  if(merit&&(!candidate||merit>candidate.merit))candidate={i,q,merit,boss,proofDelta,rescueDelta,verdict}
 }
 return candidate
}
function retakeCard(){
 const option=secondChance()
 if(!option)return ''
 const {i,q,verdict,boss,rescueDelta,proofDelta}=option
 const change=verdict!==ending?tr('A different ending is possible|有机会改变结局|有機會改寫結局'):boss?tr('Free the boats|解救船队|救出船隊'):rescueDelta?tr(rescue)+' +1':proofDelta?tr(proof)+' +1':tr('Repair the record|修复档案|修復檔案')
 return '<div class="shot-change">'+cap(change)+'</div>'+button(tr('Change one shot|改写一枪|重打一槍')+'  ·  '+num(i+1)+'  /  '+tr(chapters[i].title),'retake','primary')
}
function changeShot(){
 const option=secondChance()
 if(!option)return
 const {i,q}=option
 s.remix={slot:q.slot,at:q.at,scene:q.scene,ending,points:s.shots?.[q.slot]||0}
 s.i=i;s.t=q.at;s.lastSlot='';s.done=false;ending=-1
 delete s.marks[q.slot];delete s.job;delete s.coast;start()
}
function settleShot(){
 if(exercise)exercise.finish()
 const {slot:key,ending:was,points}=s.remix
 if(!s.marks[key]){
  s.marks[key]=0
  s.shots=s.shots||{};s.shots[key]=points
 }
 delete s.remix;delete s.job;delete s.coast
 countResponse();s.i=16;s.t=0;ending=result()
 if(was!==ending){radio.fx('medal');start()}
 else {s.done=true;playing=false;mode='finish';radio.pause(true);$('transition').style.opacity=0;screen('finish');persist()}
}
function countResponse(run=s){
 run.lives=run.files=0
 for(let i=0;i<16;i++){
  const [a,b,c]=[0,1,2].map(j=>run.marks['R'+i+'.'+j])
  const [r,e]=roomIndex(i)||i===0?[b,a]:[a,b]
  if(r||c===2&&i!==0&&i!==9)run.lives++
  if(e||i!==0&&i!==9&&r&&c===2)run.files++
 }
 run.escape=!!run.marks['R15.2']
}
function firstFlight(dt){
 const {i,t}=s,o=steps.find(q=>t<q.until)||steps[2],j=o.scene,p=t-o.at
 const d=dispatch[i],c=chapters[i],call=c.beats[d[0]]
 const reel=firstReels[i][j],film=Math.min(215.96,reel+p*(i===15&&j===2?1:i===0&&j===2?1.32:1.13))
 if(exercise&&(exercise.o!==o||t>=o.end))exercise.finish()
 if(t>=o.start&&t<o.end&&s.marks[o.slot]==null&&!exercise){
  slot=o.slot;base=o.start;span=o.end-o.start
  if(s.job?.slot!==slot)s.job={slot,state:{cover:j===0&&!!s.marks['R'+(i-1)+'.2']}}
  const x=exercise={o,info:s.job.state}
  battery.begin(i,o,false,x.info,t)
  x.finish=()=>{
   if(exercise!==x)return
   const q=s.marks[o.slot]=battery.finish()
   grade=q
   s.cutTime=s.t
   s.lastSlot=o.slot
   s.shots=s.shots||{}
   s.shots[o.slot]=x.info.points
   s.turns=s.turns||{}
   s.turns[o.slot]=x.info.side||-1
   if(q){hit=s.t;radio.fx(q===2?'perfect':'lock')}else{miss=s.t;radio.fx('miss')}
   const until=i===15&&j===1?o.end:i===0&&j===2||i===15&&j===2?o.until-.8:o.until-.4
   if(s.t<until-1)s.coast=[s.t,until,q]
   delete s.job;releaseTask();countResponse();stats();persist()
  }
 }
 const a=s.marks['R'+i+'.0'],b=s.marks['R'+i+'.1'],win=s.marks[o.slot]
 const prev=j?'R'+i+'.'+(j-1):'R'+(i-1)+'.2'
 const side=s.marks[prev]?s.turns?.[prev]||-1:0
 let view
 if(room)view=update(film,Math.min(4,Math.floor(film/B)),side,t-hit,s.puzzles)
 else{
  view=update(film,{evacuating:i===15&&j===2&&(win==null||win>0),tow:o.name==='wire',rush:false,early:!!a,medic:!!a,late:!!win,dispatch:j===2,side,hit:t-hit,miss:t-miss,choiceAge:p,kind:'',phase:0,base:0,lastKind:'',hitPhase:0,low:quality<.65||data.quality===1,reduce:data.reduced,grade,chain:0,total:1,heat:Math.min(1,s.battle.chain/5),prior:0,missedKind:''})
  for(const [at,cue] of sortie.sound[i])if(soundTime<at&&film>=at&&film-at<.55)radio.fx(cue)
  soundTime=film
  radio.fly(view.speed*3.6,view.bank,view.height)
  $('speed').innerHTML=Math.round(view.speed*3.6)+' <small>km/h</small>'
  txt('alt',Math.round(view.height)+' M AGL')
 }
 battery.frame(t,dt,render.software||quality<.58||data.quality===1,data.reduced,view)
 if(exercise&&battery.done)exercise.finish()
 const hearing=i===15&&j===1&&t>=o.end&&!s.remix
 const filing=hearing&&!s.sealPicked&&s.files>=10
 if(filing&&kind!=='filing'){
  $('options').className='';$('left').className=$('right').className=''
  txt('left',tr('Seal with judge|交法官封存|交畀法官封存'));txt('right',tr('Broadcast|公开|公開'))
  radio.fx('open')
 }
 kind=filing?'filing':'';show('options',filing)
 if(filing)$('clock').style.transform='scaleX('+((o.until-t)/(o.until-o.end))+')'
 if(!s.remix&&j===1&&i!==15&&once!==o.slot){once=o.slot;radio.line(i,d[0])}
 if(filing&&once!==o.slot){once=o.slot;radio.line(i,d[0])}
 const resultShown=j===2&&s.marks[o.slot]!=null&&(i!==0||film>=181.7)&&(i!==3||film>=189)&&(i!==15||film>=211.8)
 const bridge=j===0&&p>=4.2||resultShown
 $('message').classList.toggle('dispatch',bridge)
 if(s.remix)talk(c.speaker,s.marks[o.slot]!=null?(result()===s.remix.ending?'The ending holds.|结局不变。|結局冇變。':'You changed the ending.|你改写了结局。|你改寫咗結局。'):dispatch[i][4])
 else if(filing)talk(call[0],call[1])
 else if(hearing)talk(c.speaker,s.seal?'The judge has the file. Get the boats out.|法官收到档案了。掩护船队撤离。|法官收到檔案喇。掩護啲船走。':s.files<10?'The judge needed ten records. We’ll put what we have on air.|法官需要十份记录。我们会公开现有证据。|法官要十份紀錄。我哋會公開手頭嘅證據。':'We’re live. Get those boats through.|正在直播。护送救生艇通过。|直播緊。掩護啲船走。')
 else if(j===1&&i===15)talk(c.speaker,d[4])
 else if(j===0&&p<4.2)talk(c.speaker,c.intro)
 else if(j===1&&i===0&&win&&p>=3.9)talk(0,'They cut us loose. Straight to the pier!|拖缆断了。直奔码头！|拖纜斷咗。直去碼頭！')
 else if(j===1&&p<7.8)talk(call[0],call[1])
 else if(j===0&&p<12.6||resultShown){
  const ok=s.marks[o.slot]&&(i===0?b:i===9?a:!room||a||s.marks[o.slot]===2)
  talk(c.speaker,d[j===0?1:ok?2:3]);txt('who',tr('Dispatch|调度|調度'))
 }else talk(0,'')
 const goal=battery.status()||tr(d[4])
 const q=s.marks[o.slot]??(exercise?.info.done&&!exercise.info.reward?battery.rating:null),intel=room||i===0,r=intel?b:a,e=intel?a:b,award=j!==2?tr((j===0)!==intel?rescue:proof):q===2&&(!r||!e)?tr(!r?rescue:proof):''
 const link=i===15?tr('Escape lane clear|撤离通道已打通|撤離通道通咗'):tr('Air cover ready|空中掩护就绪|空中掩護就緒')
 let feedback=q?(q===2?'★  ':'✓  ')+(award?award+' +1':link):tr(j===2?'Patrol broke through|巡逻机突破防线|巡邏機突破防線':'Defence breached|防线失守|防線失守')
 if(j<2&&q)feedback=tr(payoffs[i][j])+'  ·  '+feedback
 if(i===0&&j===2&&q&&b)feedback=film<174.4?tr('Ambulance approaching the pier|救护车即将到达码头|救護車就到碼頭'):film<181.7?tr('Medics at pier|医护已到码头|醫護到咗碼頭'):tr('Eyes on Ferry 26|发现26号渡轮|見到26號渡輪')
 if(j===2&&q===2&&award){
  if(i===9)feedback=link
  else if(i===0){if(!b)feedback=tr('Missiles diverted|导弹已引开|引開咗導彈')}
  else feedback=tr(payoffs[i][!r?(intel?1:0):(intel?0:1)])+' · '+award+' +1'
 }
 if(i===0&&j===2&&q&&!b)feedback=tr('Missiles diverted • Ambulance delayed|导弹引开，救护车仍受阻|引開咗導彈，救護車仲受阻')
 if(j<2&&q===0)feedback=tr((j===0)!==intel?'Rescue missed|未能救援|救援失敗':'Record lost|记录遗失|失去紀錄')
 if(hearing&&q!=null)feedback=s.seal?tr('Testimony sealed|证词已封存|證詞已封存'):s.files<10?tr('Insufficient evidence to seal|证据不足，无法封存|證據唔夠封存'):tr('Broadcast unless sealed|默认公开证词|預設公開證詞')
 txt('goal',q==null?goal:feedback)
 txt('attack',exercise?.info.resolved?'':exercise?(exercise.info.cover?'⬡  ':'')+Math.max(1,Math.ceil((exercise.info.until||o.end)-t))+'s':q!=null&&t-s.cutTime>.38&&!filing&&!(i===15&&j===1)?tr('Tap to fly on ›|轻点继续 ›|撳一下繼續 ›'):q>0?'+'+(s.shots?.[o.slot]||0):'')
 $('progress').style.transform='scaleX('+(t/steps[2].until)+')'
}

function partOfExit(t){return t>199.9&&(s.taps['79.3']==null||!!s.taps['79.3'])}
function mission(dt){
 const i=s.i,t=s.t,b=Math.min(4,Math.floor(t/B)),p=t-b*B,c=chapters[i],v=c.beats[b],trialT=rush?t-rush.start:0
 current=i*5+b
 let d=rush?0:s.decisions[current],prev=kind
 const o=steps.find(z=>t>=z.start&&t<z.end)
 if(exercise&&o!==exercise.o){
   if(t>=exercise.o.end)exercise.finish()
   else releaseTask()
 }
 if(rush&&!rush.hp){if(t-miss>.74)trialFinish();return}
 if(o&&!exercise&&s.taps[o.slot]==null&&(!room||s.puzzles[current+'.'+o.part]==null))beginTask(o)
 if(s.lastChoice?.[0]===current&&d)choiceAt=s.lastChoice[1]
 const roof=current===3&&!rush
 const airAt=roof?3.1:17.55,offerAt=roof?14:19
 if(!rush&&p>=airAt&&p<27&&d==null&&once!=='line'+current){radio.line(i,b);once='line'+current}
 const direct=current===0||current===79
 const earned=room?s.puzzles[current+'.0']:s.taps[current+'.2']
 const closing=roof?20.55:direct?27:25.55
 const order=s.priority||-1
 if(!rush&&p>=closing&&d==null){
   if(!direct&&earned){kind='choice';commit(order);d=order}
   else{s.decisions[current]=d=0;persist()}
 }
 const ask=!rush&&p>=offerAt&&p<closing&&d==null
 const needsDetour=current===0&&!earned
 const split=sortie.forkAt(i)
 if(rush&&trialT>=split&&!rush.route&&splitRules[i]){kind='fork';commit(splitRules[i][1](rush)?1:-1)}
 if(rush&&trialT>=split+5.35&&!rush.route){kind='fork';commit(-1)}
 const fork=rush&&trialT>=split&&trialT<split+5.35&&!rush.route
 const startCard=room&&lastFinding&&t<summaryUntil&&!(p>=airAt&&p<29.1&&p>=17.3)
 show('find',!!startCard)
 if(startCard){txt('evidence',tr(lastFinding[0]));txt('read',tr(lastFinding[1]))}
 phase=exercise?Math.min(1,Math.max(0,(t-o.start)/(o.end-o.start))):0
 kind=ask&&direct?'choice':fork?'fork':''
 show('options',ask&&direct&&!needsDetour||fork)
 if(ask&&direct&&!needsDetour){
  if(prev!=='choice'||$('options').dataset.call!==current+'/'+lang()){
   $('options').dataset.call=current+'/'+lang()
   $('left').innerHTML=cap(rescue)+tr(v[2]);$('right').innerHTML=cap(proof)+tr(v[3])
   radio.fx('open')
  }
  $('clock').style.transform='scaleX('+((closing-p)/(closing-offerAt))+')'
 }
 if(fork){
  kind='fork'
  if(prev!=='fork'){
   $('options').className='';$('left').className=$('right').className=''
   $('left').innerHTML=cap('↙  Low|↙  低飞|↙  低飛')+tr('Refill shields|补满护盾|補滿護盾')
   $('right').innerHTML=cap('↗  High|↗  爬升|↗  爬升')+tr('Double points|双倍积分|雙倍分')
   radio.fx('open')
  }
  $('clock').style.transform='scaleX('+((split+5.35-trialT)/5.35)+')'
  talk(c.speaker,'Low for repairs. Up high, every hit earns double and a miss costs two shields.|低飞补充护盾。爬升得分翻倍，失手扣两格。|低飛可以補滿護盾。飛高有雙倍分，但係失手扣兩格。')
 }else if(rush||startCard)talk(0,'')
 else if(t<(room?4:i===0?3.63:4.91))talk(c.speaker,c.intro)
 else if(p>=airAt&&p<27&&d==null)talk(v[0],v[1])
 else if(p>=offerAt&&d!=null&&p<(roof?26.38:room?29.1:29.94)&&(d===0||t-choiceAt<6.8||choiceAt<0))talk(v[0],d===0?v[6]:current===79&&d<0&&!s.petition?ruling():v[d<0?4:5])
 else if(b>0&&p<(room?4:4.85))talk(v[0],getCallback(current)||v[7])
 else talk(0,'')
 txt('notify',i===15&&b===4&&ask?'◇ '+liveScore(1)+' / 32   '+tr(meter()[1]>=32?'Seal the record|封存记录|封存紀錄':'Petition short|证据不足|證據未夠'):'')
 let objective=rush?((rush.route===1?tr('×2 risk  ·  |双倍攻防 · |雙倍攻防 · '):'')+sec(Math.ceil(72-trialT))+'   ·   '+Math.max(1,Math.min(10,rush.completed+(o&&s.taps[o.slot]==null?1:0)))+' / 10'):
  (p<3.92||ask&&current!==79&&innerHeight>480)?tr(stakes.objectives[i]):''
 if(fork)objective=tr('Repair or double? · 5 / 10|维修还是双倍？ · 5 / 10|維修定雙倍？ · 5 / 10')
 if(rush&&!fork&&rush.completed&&data.traces[i]?.length>=rush.completed){
  let gap=rush.score-data.traces[i][rush.completed-1]
  objective+='   ·   '+(gap>0?'+':'')+gap
 }
 if(!rush&&ask&&(!direct||needsDetour))objective=earned?tr('Order|指令|指令')+'  ›  '+tr(v[order<0?2:3]):tr('Link lost • Crew deciding|失联 · 机组自行决定|斷線 · 機組自己決定')
 if(!rush&&i===0&&b===4&&p<3.92)objective=tr('Ambulance at pier · Find Ferry 26|救护车已到码头 · 找到26号渡轮|救護車到咗碼頭 · 搵26號渡輪')
 if(!rush&&i>0&&t<2.7&&s.lastReport?.i===i-1) {
  let r=s.lastReport;objective=ui('done')+'  '+num(i)+'   '+'★'.repeat(r.stars)+'☆'.repeat(3-r.stars)+'   ·   '+(roomIndex(i-1)?r.solves:r.hit)+'/10'
 }
 if(!rush&&s.finalClue?.[0]===i-1&&t<3.9)objective=(s.lastReport?'★'.repeat(s.lastReport.stars)+'☆'.repeat(3-s.lastReport.stars)+'  ·  ':'')+tr(s.finalClue[1])
 if(!rush&&current===79&&p>=29.95){
  objective=s.commandLost?tr(s.petition?'Pickup delayed • Crew on roof|接应延迟 · 机组滞留屋顶|接應延遲 · 機組留咗喺天台':'Command ship broke through • Exit lost|指挥舰突破防线 · 出口失守|指揮艦突破防線 · 出口失守'):tr(s.petition?(s.taps['79.3']?'Crew aboard|队员已登机|隊員上咗機':'Roof pickup|屋顶接应|上天台接人'):s.taps['79.2']||s.taps['79.3']?'Market exit open|市场出口已开|街市出口已開':'Last chance to clear the market|疏散市场的最后机会|最後機會疏散街市')
 }
 if(!rush&&current===79&&p>=37&&s.taps['79.3']){
  objective=tr('Both rescue boats are clear|两艘救生艇都已脱险|兩隻救生艇都安全喇')
  if(once!=='clear'){once='clear';radio.fx('horn')}
  if(p>=39.3)talk(0,'I can see them waving. Everyone’s aboard.|我看到他们挥手了。所有人都上船了。|我見到佢哋揮手喇。全部人都上咗船。')
 }
 txt('goal',objective)
 if(t>hotUntil||ask||fork||battery.status())show('reward',false)
 $('hud').classList.toggle('feedback',!$('reward').hidden)
 let view
 if(room){
  view=update(t,b,d||0,t-hit,s.puzzles)
 }else{
  const info=view=update(t,{evacuating:i===15&&!rush&&b===4&&partOfExit(t),tow:o?.scene!=null&&firstScenes[i][o.scene]==='wire',rush:!!rush,early:!!earned,medic:s.decisions[1]<0&&!!s.taps["1.3"],late:!!s.taps[current+'.3'],dispatch:!rush&&b===4,side:rush?(rush.route||0):d||0,hit:t-hit,miss:t-miss,choiceAge:rush?t-(rush.at??-100):t-choiceAt,kind,phase,base,lastKind,hitPhase,low:quality<.65||data.quality===1,reduce:data.reduced,grade,chain:0,total:1,heat:Math.min(1,s.streak/5),prior:s.decisions[current-1]||0,missedKind})
  for(const [at,cue] of sortie.sound[i])if(soundTime<at&&t>=at&&t-at<.55)radio.fx(cue)
  soundTime=t
  radio.fly(info.speed*3.6,info.bank,info.height)
  if($('speed').dataset.n!==''+Math.round(info.speed*3.6)){$('speed').dataset.n=Math.round(info.speed*3.6);$('speed').innerHTML=$('speed').dataset.n+' <small>km/h</small>'}
  txt('alt',Math.round(info.height)+' M AGL')
  $('wake').className=!data.reduced&&(t<s.boostUntil||lastKind==='boost'&&t-hit<1.16)?'speeding':''
 }
 battery.frame(t,dt,render.software||quality<.58||data.quality===1,data.reduced,view)
 if(exercise&&battery.done)exercise.finish()
 if(exercise){
  const hint=battery.status()
  if(hint){
   txt('goal',hint);show('reward',false);$('hud').classList.remove('feedback')
  }
  let a=exercise.info
  txt('attack',(room?'ϟ  ':s.battle.ready?tr('Salvo ready|齐射就绪|可以齊射')+'  ':'')+(a.optional?'★  '+s.battle.points.toLocaleString():a.kills+' / '+a.total))
 }else txt('attack','')
 $('progress').style.transform='scaleX('+(rush?trialT/72:t/L)+')'
}
function finish(){
 playing=false;radio.pause(true);mode='finish'
 if(!viewing){s.done=true;if(!fastRun&&!data.seen.includes(ending))data.seen.push(ending);persist()}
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
 else {
  let rate=!rush&&!data.reduced&&battery.slow>0?.46:1
  // Quicken the trip after the squadron falls without skipping any
  // frames of story, controls, hand-off, or timed challenge.
  if(fastRun&&s.i<16){
   const o=steps.find(v=>s.t<v.until)
   if(o&&s.lastSlot===o.slot&&s.t-s.cutTime>.37){
    const end=s.i===15&&o.scene===1?o.end:o.until
    // Montage on the next cut after the shot, preserving the choice window.
    const f=o.scene===0?4.7:o.scene===1?4.15:1.19
    if(o.scene!==2&&s.t-o.at>(o.scene===0?8.4:6.2)&&s.t-s.cutTime>2.5&&s.t<end-.27)s.t=end-.27
    if(o.scene===2&&![0,3,15].includes(s.i)&&s.t-s.cutTime>5.3&&s.t<end-.27)s.t=end-.27
    if(!data.reduced&&s.t<end-.29)rate+=Math.min(1,(s.t-s.cutTime-.37)*2.85,(end-s.t)*1.8)*(s.t-o.at<f?1.49:o.scene===0?2.55:o.scene===1?3.9:4.25)
    if(data.reduced&&s.t-o.at>f+1.8&&s.t-s.cutTime>2.72&&s.t<end-.31&&o.scene!==2)s.t=end-.31
   }
   if(exercise?.info.cover&&exercise.info.until-s.t<2.26&&!data.reduced)rate=Math.min(.57,rate)
  }else if(!data.reduced&&s.coast&&s.i<16&&!(s.i===15&&!rush&&s.t>=208.3)&&(rush||!(s.i===0&&s.t>149.9&&s.t<178))){
    const [when,until,rank]=s.coast,span=until-when
    const a=s.t-when-(rush?.32:room?1.85:.70),left=until-s.t
    if(a>0&&left>0&&span>(rush?1.6:3.4)){
     const drive=rush?2.8:room?3.05:[0,3].includes(s.i)?2.60:rank===2?3.05:2.48
     const e=Math.min(1,a/(rush?.52:1.06),left/(rush?.64:1.35))
     rate+=drive*e*e*(3-2*e)
    }
  }
  s.t+=Math.min(.35,dt*rate);s.elapsed+=dt
 }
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
  update(t,{low:quality<.65,reduce:data.reduced,extracted:fastRun?s.seal&&s.escape:s.petition&&s.taps['79.3']});$('progress').style.transform='scaleX('+t/E+')'
 }else if(fastRun){
  if(s.remix&&(t>=steps[s.remix.scene].until-.03||s.lastSlot===s.remix.slot&&t-s.cutTime>3.35)){settleShot();return}
  if(t>=steps[2].until){
   if(exercise)exercise.finish()
   delete s.coast;delete s.job;s.i++;s.t=0;start();radio.fx('medal');return
  }
  firstFlight(dt)
 }else{
  if(rush&&t>=rush.start+72){if(exercise)exercise.finish();trialFinish();return}
  if(t>=L){
   if(exercise)exercise.finish()
   const report=recap(s.i)
   if(s.battle){
    data.bestRuns=data.bestRuns||{}
    data.bestRuns[s.i]=Math.max(data.bestRuns[s.i]||0,s.battle.points)
    report.points=s.battle.points;report.hits=s.battle.hits
   }
   s.lastReport={...report,i:s.i};data.badges[s.i]=Math.max(report.stars,data.badges[s.i]||0)
   delete s.coast;s.i++;s.t=0;s.streak=0;s.high=0;s.boostUntil=-1;s.link=null;start();radio.fx('medal');return
  }
  mission(dt)
 }
 let len=s.i===16?E:fastRun?steps[2].until:rush?rush.start+72:L
 $('transition').style.opacity=String(Math.max(0,fastRun&&s.i<16?1-Math.min(...steps.slice(1).map(o=>Math.abs(t-o.at)))/.23:0,1-(len-t)/.7,1-(t-(rush?.start||0))/.5,s.i===16?1-Math.min(t%16.5,16.5-t%16.5)/.72:0))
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
 let w,h,frame,zbuf,px,skip=false,fx,fy,fz,density,outdoor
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
  let scale=min(1,Math.sqrt((dataCap()||148000)/(a*b)))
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
   const q2=density*density*dist*dist
   fog=outdoor?.71*q2/(1+.81*q2):min(.99,q2*.64)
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
  // Retain ridge detail through the mist. Only distant pixels need a
  // second pass to blend the silhouettes into the sky at their depth.
  outdoor=scene.children.some(o=>o.renderOrder===4)
  const horizon=outdoor?density/.66:0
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
    const depth=zbuf[off]
    let blend=1
    if(depth>max(inv,0)){
     if(depth>=horizon||dy<=0||!sky)continue
     let a=min(1,(density/depth-.66)*.7)
     blend=a*a*(3-2*a)
    }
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
    if(blend<1){r=px[p]+(r-px[p])*blend;g=px[p+1]+(g-px[p+1])*blend;bl=px[p+2]+(bl-px[p+2])*blend}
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
