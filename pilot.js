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
const fresh=()=>({i:0,t:0,decisions:{},taps:{},elapsed:0})
let data=Object.assign({language:0,volume:[.68,1,.76],muted:false,reduced:false,quality:0,unlocked:0,seen:[],game:null},saved)
const objectMap=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{}
if(data.game){
 const g=data.game
 if(!Number.isInteger(g.i)||g.i<0||g.i>16||!Number.isFinite(g.t))data.game=null
 else data.game={...fresh(),...g,t:Math.max(0,Math.min(g.i===16?E:L,g.t)),decisions:objectMap(g.decisions),taps:objectMap(g.taps),done:!!g.done&&g.i===16}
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
const meter=()=>{let r=0,e=0,a=0,b=0
 for(let v of Object.values(s.decisions)){if(v<0)r++;if(v>0)e++}
 for(let v of Object.values(s.taps)){if(v<0)a-=v;if(v>0)b+=v}
 return [r+Math.floor(a/6),e+Math.floor(b/6),a%6,b%6]
}
let finding=null,readUntil=-1
function finds(i){
 return (fieldNotes[i]||[]).filter((_,j)=>s.taps[(i*5+(j>>1))+'.'+(j%2)]>0)
}
function result(){
 let [r,e]=meter()
 if((s.petition??(e>=32))&&s.decisions[79]===-1)return 5
 return r>=28?e>=28?0:1:e>=28?2:r>=12&&e>=12?3:4
}
function stats(){
 let [r,e,a,b]=meter();$('stats').innerHTML='<b style="--value:'+a+'">+ '+r+'</b><b style="--value:'+b+'">◇ '+e+'</b>'
}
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
   +'<p class="pitch">'+tr('The floodgate system says the ferry is empty.<br>There are 43 people on board.|系统显示渡轮上空无一人。<br>船上却有43个人。|系統話架渡輪冇人。<br>但船上明明有43個人。')+'</p>'
   +button(s?(s.done?'View ending|回顾结局|重溫結局':tr(resume)+' · '+num(Math.min(16,s.i+1))):'Start flight|开始飞行|起飛','start','primary')
   +row(button(s?archive:'How to play|玩法|玩法',s?'log':'how'),button(settings,'settings'))+languages()
 }else if(page==='pause'){
  const a0=chapters[Math.min(s.i,15)]
  a=cap('Paused|已暂停|暫停中')+h(s.i===16?endings[ending].title:a0.title)+p(tr(a0.place)+' · '+sec(viewing?watchTime:s.t)+' / '+sec(s.i===16?E:L))
  +button(resume,'resume','primary')+row(button(archive,'log'),button(settings,'settings'))+row(button(replay,'repeat'),button('Title screen|标题画面|主畫面','home'))
 }else if(page==='how'){
  a=cap('Flight school|飞行指南|飛行指南')+h('One tap at a time|轻点一下|一撳就得')
  +p('You’re the rescue pilot. Your wing flies itself. Tap each marked object before its ring runs out. Hit the final third for a double score.|你是救援飞行员。飞机会自动飞行。光圈消失前轻点目标，最后三分之一时间内点中可得双倍分数。|你係救援機師，飛機會自己飛。趁個圈未消失撳目標，最後三分一時間撳中有雙倍分。')
  +'<br>'+p('Each call you answer adds a full rescue or evidence mark. Six action points also earn one mark. Aim for 28 of each. A court petition needs 32 evidence marks when filed. Let a call pass and the crew follows standard procedure.|每次回应呼叫可得一格救援或证据。每六个行动分也能换一格。两项各争取28格。向法官请愿时需有32格证据。未回应时，机组会按常规行动。|每次答機組都攞到一格救援或者證據。六個行動分都換到一格。兩邊都盡量儲到28格。向法官申請嗰刻要有32格證據。唔答就照原定程序飛。')
  +button(back,'back','primary')
 }else if(page==='settings'){
  a=cap(settings)+languages()
  for(let j=0;j<3;j++)a+='<div class="volume"><strong>'+tr(['Music|音乐|音樂','Voice|人声|人聲','Effects|音效|音效'][j])+'</strong><div>'+[0,.33,.67,1].map((v,k)=>button(String(k),'vol'+j+k,Math.round(data.volume[j]*3)===k?'on':'')).join('')+'</div></div>'
  a+=row(button(['Auto graphics|自动画质|自動畫質','Battery saver|省电画质|慳電畫質','High detail|高画质|高畫質'][data.quality],'quality'),button(data.reduced?'Gentle banking|减弱倾斜|輕微傾側':'Full banking|正常倾斜|正常傾側','roll'))
  +row(button('How to play|玩法|玩法','how'),button(reset,'reset','danger'))+button(back,'back','primary')
 }else if(page==='log'){
  let [r,e]=meter();a=cap(archive)+h('Your decisions|你的抉择|你嘅抉擇')+p('+ '+tr(rescue)+' '+r+'　◇ '+tr(proof)+' '+e)+'<p class="noteCount">'+tr('Field notes|勘查笔记|調查筆記')+'　'+[2,5,8,12].reduce((s,i)=>s+finds(i).length,0)+' / 40</p>'
  +'<div class="list">'+chapters.map((c,i)=>i>data.unlocked?'':'<button data-action="entry'+i+'"><b>'+num(i+1)+'</b><div>'+tr(c.title)+'<br>'+cap(c.place)+(roomIndex(i)?'<small>　'+finds(i).length+'/10</small>':'')+'</div></button>').join('')+'</div>'+button(back,'back','primary')
 }else if(page.startsWith('entry')){
  let i=+page.slice(5),c=chapters[i]
  a=cap(c.place)+h(c.title)+'<div class="list">'+p(c.intro)
  let notes=finds(i)
  if(notes.length)a+='<section class="docket">'+cap('Field notes|勘查笔记|調查筆記')+'　'+notes.length+' / 10'+notes.map(([n,o])=>'<p><em>'+tr(n)+'</em>　'+tr(o)+'</p>').join('')+'</section>'
  c.beats.forEach(([v,line,l,r,lo,ro],j)=>{let d=s.decisions[i*5+j];if(d!==undefined)a+=cap(names[v])+p(line)+'<p><em>'+tr(d<0?l:d>0?r:'No answer|未回应|冇回應')+'</em> '+tr(i===15&&j===4&&d<0&&!s.petition?ruling():d<0?lo:d>0?ro:c.beats[j][6])+'</p>'})
  a+='</div>'+row(button(back,'log'),button('Fly from here|从这里重玩|由呢度再玩','replay'+i))
 }else if(page==='reset'||page.startsWith('replay')){
  a=cap('Confirm|请确认|請確認')+h(page==='reset'?reset:replay)+p(page==='reset'?'Erase all flights and endings on this device?|清除本设备的所有进度和结局？|清除呢部機所有進度同結局？':'Replace this mission and all later decisions? Unlocked chapters and endings stay available.|重写本关和之后的选择？已解锁的章节与结局将保留。|重新選擇呢關同之後嘅決定？已解鎖嘅章節同結局會保留。')
  +row(button('Cancel|取消|取消','back'),button(page==='reset'?reset:replay,'yes'+page,'danger'))
 }else if(page==='finish'){
  a=cap(tr('Ending|结局|結局')+' '+num(ending+1)+' / 06')+h(endings[ending].title)+p(endings[ending].lines[3])+(ending===result()?p('+ '+tr(rescue)+' '+meter()[0]+'　◇ '+tr(proof)+' '+meter()[1]):'')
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
 if(rebuild){
  build(s.i,ending);finding=null;readUntil=-1;lastKind='';hit=miss=-20;choiceAt=-15;noticeUntil=-1;once='';txt('notify','')
  if(!viewing)data.unlocked=Math.max(data.unlocked,Math.min(15,s.i))
  radio.enter(s.i,viewing?0:s.t,lang(),ending);persist()
 }else radio.pause(false)
 fmt='';kind='';phase='';mix();stats();last=performance.now();stamp=last;frameStart=0
 $('pause').ariaLabel=tr('Pause|暂停|暫停')
 if(s.i<16){let c=chapters[s.i];txt('place',tr(c.place));txt('mission',num(s.i+1)+' / 16  ·  '+tr(c.title))}
 else{txt('place',tr('Aftermath|余波|餘波'));txt('mission','◇ '+num(ending+1)+' / 06')}
 show('stats',!viewing);show('find',false);show('nav',!room&&s.i<16);if(s.i===16)txt("notify","");show('aim',false);show('message',false)
}
function pause(){
 if(!playing)return
 playing=false;$('transition').style.opacity=0;radio.pause(true);persist();mode='pause';screen('pause')
}
function title(){
 viewing=false;playing=false;mode='home';$('transition').style.opacity=0;radio.pause(true);build(0);screen('home');persist()
}
function replayFrom(i){
 viewing=false;s=data.game=s||fresh();s.i=i;s.t=0;s.done=false;delete s.petition;delete s.atFiling;delete s.lastChoice;ending=-1
 for(let k in s.decisions)if(+k>=i*5)delete s.decisions[k]
 for(let k in s.taps)if(+k.split('.')[0]>=i*5)delete s.taps[k]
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
 else if(k==='back')screen(mode)
 else if(k==='resume')start(false)
 else if(k==='start'){
  if(!s)s=data.game=fresh()
  ending=-1
  if(s.done){ending=result();mode='finish';screen('finish')}else start()
 }else if(k==='yesreset'){
   s=data.game=null;data.seen=[];data.unlocked=0;ending=-1;title()
 }else if(k==='repeat')screen('replay'+Math.min(15,s.i))
 else if(k.startsWith('yesreplay'))replayFrom(+k.slice(9))
 else if(k.startsWith('watch')){viewing=true;watchTime=0;ending=+k.slice(5);start()}
 else screen(k)
 persist()
}
$('menu').addEventListener('click',e=>{let t=e.target.closest('[data-action]');if(t)action(t.dataset.action)})
$('audio').onclick=()=>{radio.unlock();data.muted=!data.muted;mix();persist()}
$('pause').onclick=pause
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
 if(!playing||s.i>=16||kind!=='choice'||s.decisions[current]!=null)return
 if(current===79){s.atFiling=meter()[1];s.petition=d===-1&&s.atFiling>=32}
 s.decisions[current]=d;s.lastChoice=[current,s.t];choiceAt=s.t;kind='';show('options',false)
 radio.fx(d<0?'rescue':'pick');flash(d<0?'#55fae588':'#ff8e4570');stats();persist()
}
$('left').onclick=()=>commit(-1);$('right').onclick=()=>commit(1)
function tap(){
 if(!playing||!cues[kind]||s.t<base||s.t>base+span||s.taps[slot]!=null)return
 let good=phase>=.67,val=good?2:1
 s.taps[slot]=rescueKind(kind)?-val:val;hit=s.t;lastKind=kind;hitPhase=phase
 radio.fx(kind==='drop'?'pick':kind==='evade'?'close':kind);if(good)radio.fx('perfect')
 flash(good?'#ffba67aa':'#66e7fb88')
 if(room){finding=fieldNotes[s.i][(current%5)*2+Number(slot.split('.')[1])];readUntil=s.t+4.75}
 else notify(tr(cues[kind][2])+'  '+(rescueKind(kind)?tr(rescue):tr(proof))+' +'+val,1.5)
 stats();show('aim',false);kind='';persist()
}
$('aim').addEventListener('pointerdown',e=>{e.preventDefault();tap()});$('ring').onclick=tap
function talk(actor,line){
 let key=actor+'/'+line+lang()
 if(key===fmt)return
 fmt=key;show('message',!!line);if(!line)return
 $('face').style.backgroundPosition=(actor%2*100)+'% '+(Math.floor(actor/2)*100)+'%'
 txt('who',tr(names[actor]));txt('words',tr(line))
}
const order=[['boost','scan','evade','drop'],['rescue','drop','boost','scan'],['scan','rescue','evade','boost'],['drop','evade','scan','rescue'],['evade','boost','drop','scan']]
function mission(){
 let t=s.t,b=Math.min(4,Math.floor(t/B)),p=t-b*B,i=s.i,c=chapters[i],v=c.beats[b]
 current=i*5+b
 let prev=kind,prevKey=slot,d=s.decisions[current],key=-1
 if(s.lastChoice?.[0]===current&&d)choiceAt=s.lastChoice[1]
 if(p>=17.55&&p<29&&d==null&&once!=='line'+current){radio.line?.(i,b);once='line'+current}
 const inspect=!!(room&&finding&&t<readUntil&&!((p>=17.55&&p<32)||(p<5.3&&b>0)))
 show('find',inspect)
 if(inspect){txt('evidence','◇  '+tr(finding[0]));txt('read',tr(finding[1]))}
 if(p>=29&&d==null){s.decisions[current]=d=0;persist()}
 let cuts=room?[[6.4,12.6],[32.6,39.1]]:[[6.1,10.7],[13.5,17.4],[32.1,36.25],[38.35,42.25]]
 if(!room&&current>0){
  cuts=cuts.map(([lo,hi],k)=>{
   let a=.5+.5*Math.sin(7.73*current+k*2.17),h=.5+.5*Math.cos(current*9.03-k*4.1)
   return [lo+Math.min(.75,.72*a+i*.014),hi-.09-.35*h-i*.018]
  })
 }
 for(let j=0;j<cuts.length;j++)if(p>=cuts[j][0]&&p<cuts[j][1])key=j
 slot=current+'.'+key
 if(prevKey!==slot&&cues[prev]&&s.taps[prevKey]==null){
  s.taps[prevKey]=0;miss=t;radio.fx('miss');if(prev==='evade')flash('#ff432270')
  notify(prev==='evade'?'Auto climb|自动爬升|自動爬升':room?'Filed unread|未查看|未查看':'Signal lost|信号丢失|失去訊號',1.2)
 }
 kind='';phase=0
 if(key>=0&&s.taps[slot]==null){
  kind=room?'zoom':order[(i*3+b)%5][key]
  base=b*B+cuts[key][0];span=cuts[key][1]-cuts[key][0];phase=(t-base)/span
  if(once!==slot){radio.fx(kind==='evade'?'warning':'open');once=slot}
 }
 const ask=p>=19&&p<29&&d==null
 if(ask){
  kind='choice'
  if(prev!=='choice'){
   $('left').innerHTML=cap('+ '+tr(rescue))+tr(v[2]);$('right').innerHTML=cap('◇ '+tr(proof))+tr(v[3]);radio.fx('open')
  }
  $('clock').style.transform='scaleX('+((29-p)/10)+')'
 }
 show('options',ask)
 if(t<6.1)talk(c.speaker,c.intro)
 else if(p>=17.55&&p<29&&d==null)talk(v[0],v[1])
 else if(d!=null&&p<32&&(d===0||t-choiceAt<6.4||choiceAt<0))talk(v[0],d===0?v[6]:current===79&&d<0&&!s.petition?ruling():v[d<0?4:5])
 else if(b>0&&p<5.3)talk(v[0],v[7])
 else talk(0,'')
 if(t>noticeUntil)txt('notify',i===15&&b===4&&ask?'◇ '+meter()[1]+' / 32   '+tr(meter()[1]>=32?'Seal the record|封存记录|封存紀錄':'Petition short|证据不足|證據未夠'):'')
 const info=room?update(t,b,d||0,t-hit):update(t,{side:d||0,hit:t-hit,miss:t-miss,choiceAge:t-choiceAt,kind,phase,base,lastKind,hitPhase,low:quality<.65||data.quality===1,reduce:data.reduced})
 if(!room){
  radio.fly(info.speed*3.6,info.bank,info.height)
  if($('speed').dataset.n!==''+Math.round(info.speed*3.6)){$('speed').dataset.n=Math.round(info.speed*3.6);$('speed').innerHTML=$('speed').dataset.n+' <small>km/h</small>'}
  txt('alt',Math.round(info.height)+' M AGL')
 }
 if(cues[kind]){
  let edge=room?Math.min(113,innerWidth*.46):83,x=Math.max(edge,Math.min(innerWidth-edge,info.x*innerWidth)),y=Math.max(Math.min(119,innerHeight*.36),Math.min(innerHeight-101,info.y*innerHeight))
  let a=$('aim');a.style.left=x+'px';a.style.top=y+'px'
  a.style.setProperty('--tone',phase>=.67?'#ffd76b':kind==='evade'?'#ff7450':'#64fff5')
  $('tick').style.strokeDashoffset=phase*100
  let label=tr(cues[kind][1])
  if(i===0&&t<11)label=tr('Tap to catch up|轻点追赶|撳圈追上')
  if(room)label+=' · '+tr(info.label)
  txt('act',label);txt('glyph',cues[kind][0]);$('ring').ariaLabel=label
  show('aim',true)
 }else show('aim',false)
 $('progress').style.transform='scaleX('+(t/L)+')'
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
  if(fmt!==j){radio.line?.(16,j);$('ending').innerHTML=cap('◇ '+num(ending+1)+'  /  06')+'<h2>'+tr(e.title)+'</h2><p>'+tr(e.lines[j])+'</p>';fmt=j;radio.fx(j===0?'ending':'whoosh')}
  $('ending').style.opacity=Math.min(1,(t%16.5)/1.3,(16.5-t%16.5)/1.3)
  update(t,{low:quality<.65,reduce:data.reduced});$('progress').style.transform='scaleX('+t/E+')'
 }else{
  if(t>=L){s.i++;s.t=0;start();return}
  mission()
 }
 let len=s.i===16?E:L
 $('transition').style.opacity=String(Math.max(0,1-(len-t)/.7,1-t/.5,s.i===16?1-Math.min(t%16.5,16.5-t%16.5)/.72:0))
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
     r=sky.data[j];g=sky.data[j+1];bl=sky.data[j+2]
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
