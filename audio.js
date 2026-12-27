/* Breakwater Sky | on-device mixing desk
   The score and the radio dialogue are real recordings. Engine, air pressure,
   proximity, room tone and instrument sounds respond to the simulation. */
const radio=(()=>{
  'use strict'
  // A single progressive download per chapter. Each row is a list of clip
  // boundaries in seconds. The last six rows are the alternate epilogues.
  const cueSheet=[[0,7.02,11.8,16.92,21.44,27.52],[0,5.11,10.52,15.29,20.43,25.59],[0,4.58,10.29,15.37,20.89,27.31],[0,6.15,11.23,16.56,21.52,27.79],[0,5.82,10.62,16.17,22.1,28.34],[0,6.83,11.66,17.9,25.08,31.42],[0,5.63,9.34,13.96,20.13,26.94],[0,6.67,11.92,18.24,23.82,29.42],[0,6.27,12.59,19.06,24.87,30.35],[0,5.07,10.18,15.53,21.89,26.97],[0,4.77,10.03,15.65,21.91,27.99],[0,6.6,12.68,19.26,25.18,30.74],[0,5.93,12.57,18.34,23.93,30.35],[0,6.9,12.4,17.64,23.69,29.89],[0,6.02,11.47,17.88,24.56,32.01],[0,5.49,11.47,16.76,21.87,28.54],[0,5.9,11.68,18.22,24.08],[0,7.02,13.61,20.19,27.06],[0,6.31,12.43,18.03,23.53],[0,6.37,13.32,18.71,26.0],[0,6.65,13.12,18.89,25.98],[0,6.95,13.13,20.23,26.69]]
  let reel=null,reelIndex=0,lastLine=-1,spokenLines=0,locale=0,finale=0
  const cues=[0,3,1,0,2,1,2,2,1,0,2,3,1,2,3,0,3]
  const loopSeconds=[52*240/144,87,49*240/126,50*240/132]
  const airLength=[0,0,0,0,16.85,17.3,17.2,17.32,17.07,17.1,17.15,16.98,16.05,7.96,17.11,14.74]
  const airMix=[0,0,0,0,.28,.52,.38,.28,.78,.48,.39,.54,.43,.34,.44,.32]
  const offsets=[0,0,0,40,9,12,31,0,60,66,46,65,36,60,0,0,40]
  const interiors=[2,5,8,12], weather=[1,2,11,12,14], spray=[1,4,6,9,10,11,14,15]
  const clamp=(v,max=1)=>Math.max(0,Math.min(max,+v||0))
  let ctx,musicBus,voiceBus,fxBus,duck,noise,engine,jet,wind,close,rain,room,stereo,meter
  let paused=true,chapter=-1,clock=0,checkpoint=0,track=null,voice=null,version=0
  let levels=[.67,1,.75],fxCount=0,transitions=0,lastFX='',lastError='',errors=0
  let loadedVoices=0,completedVoices=0,startedMusic=0,previousFly=-1
  let waiting=false,needVoice=false,environment=null,airStarted=0,nextStorm=0
  const tasks=new Map(),fxTimes=Object.create(null)
  const now=()=>ctx?ctx.currentTime:0
  const ramp=(param,value,tau=.015)=>{
    const t=now()
    param.cancelScheduledValues(t)
    param.setTargetAtTime(value,t,tau)
  }
  function bus(parent,vol){
    const g=ctx.createGain()
    g.gain.value=vol
    g.connect(parent)
    return g
  }
  function retire(a,seconds){
    if(!a)return
    a.node.onended=()=>{a.node.disconnect();a.gain.disconnect()}
    ramp(a.gain.gain,0,seconds/6)
    try{a.node.stop(now()+seconds)}catch{}
  }
  function bed(type,frequency,q=1,rate=1,dest=fxBus){
    const g=bus(dest,0)
    let src,f
    if(type==='sine'||type==='triangle'){
      src=ctx.createOscillator()
      src.type=type
      src.frequency.value=frequency
      src.connect(g)
      f=src.frequency
    }else{
      src=ctx.createBufferSource()
      src.buffer=noise
      src.loop=true
      src.playbackRate.value=rate
      const filter=ctx.createBiquadFilter()
      filter.type=type
      filter.frequency.value=frequency
      filter.Q.value=q
      src.connect(filter)
      filter.connect(g)
      f=filter.frequency
    }
    src.start()
    return {gain:g.gain,f}
  }
  function init(){
    const Audio=window.AudioContext||window.webkitAudioContext
    if(!Audio)return
    ctx=new Audio({latencyHint:'interactive'})
    const limiter=ctx.createDynamicsCompressor()
    limiter.threshold.value=-5
    limiter.knee.value=5
    limiter.ratio.value=14
    limiter.attack.value=.002
    limiter.release.value=.13
    meter=ctx.createAnalyser()
    meter.fftSize=1024
    meter.connect(ctx.destination)
    limiter.connect(meter)
    const master=bus(limiter,.95)
    musicBus=bus(master,levels[0])
    duck=bus(musicBus,1)
    voiceBus=bus(master,levels[1])
    fxBus=bus(master,levels[2])
    noise=ctx.createBuffer(1,Math.round(ctx.sampleRate*2.71),ctx.sampleRate)
    const r=noise.getChannelData(0)
    for(let i=0;i<r.length;i++)r[i]=2*Math.random()-1
    stereo=ctx.createStereoPanner?ctx.createStereoPanner():bus(fxBus,1)
    if(stereo.pan)stereo.connect(fxBus)
    engine=bed('triangle',80)
    jet=bed('sine',180)
    wind=bed('lowpass',460,.7,.86,stereo)
    close=bed('bandpass',1200,1.3,1.45,stereo)
    rain=bed('highpass',3600,.8,1.15)
    room=bed('bandpass',220,.65,.69)
    ctx.onstatechange=()=>{
      if(ctx.state==='interrupted'&&!paused&&!document.hidden)resume()
    }
  }
  function error(e){
    if(e?.name==='AbortError')return
    lastError=String(e?.message||e).slice(0,150)
    errors++
  }
  function resume(){
    if(!ctx||ctx.state==='closed'||document.hidden)return
    if(ctx.state!=='running')ctx.resume().catch(error)
  }
  function unlock(){
    try{
      if(!ctx){
        init()
        if(!ctx){lastError='Web Audio unavailable';return}
        try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
        const src=ctx.createBufferSource()
        src.buffer=ctx.createBuffer(1,1,ctx.sampleRate)
        src.connect(ctx.destination)
        src.start(0)
        src.onended=()=>src.disconnect()
        if(chapter>=0)enter(chapter,checkpoint,locale,finale)
      }
      if(!paused||chapter<0)resume()
    }catch(e){error(e)}
  }
  function volume(m,v,s){
    levels=[m,v,s].map(x=>clamp(x))
    if(!ctx)return
    ;[musicBus,voiceBus,fxBus].forEach((b,i)=>ramp(b.gain,levels[i]))
    ramp(duck.gain,voice&&levels[1]>.01?.36:1,.05)
  }
  // One current request per layer (score, dialogue and environment). A new chapter can reuse
  // an in-flight request. Generation checks keep belated replies off the bus.
  function sample(key){
    if(tasks.has(key))return tasks.get(key).promise
    const controller=new AbortController()
    const task={controller}
    task.promise=fetch(''+key+'.mp3',{signal:controller.signal})
      .then(r=>{if(!r.ok)throw Error(key+' HTTP '+r.status);return r.arrayBuffer()})
      .then(raw=>ctx.decodeAudioData(raw))
      .finally(()=>{if(tasks.get(key)===task)tasks.delete(key)})
    tasks.set(key,task)
    return task.promise
  }
  function play(buffer,busNode,offset,fade,index,loop=false,length=loopSeconds[index]){
    const node=ctx.createBufferSource(), g=bus(busNode,0)
    node.buffer=buffer
    node.loop=loop
    const t=now()
    let start=0,end=buffer.duration
    if(loop){
      // Some decoders leave the LAME padding in the PCM.
      const lag=end-length
      if(lag>.018&&lag<.085){
        start=Math.min(lag,1105/48000)
        end=start+length
        node.loopStart=start
        node.loopEnd=end
      }
    }
    offset%=end-start
    node.connect(g)
    node.start(t,start+offset)
    g.gain.setValueAtTime(0,t)
    g.gain.linearRampToValueAtTime(1,t+fade)
    return {node,gain:g,index,start:t-offset,length:end-start}
  }
  function speak(buffer,index,offset=0,length=buffer.duration){
    retire(voice,.045)
    if(levels[1]>.01)ramp(duck.gain,.36,.025)
    const active=voice=play(buffer,voiceBus,offset,.018,index)
    active.start=now()
    active.node.stop(now()+length)
    active.node.onended=()=>{
      active.node.disconnect()
      active.gain.disconnect()
      if(voice!==active)return
      voice=null
      completedVoices++
      ramp(duck.gain,1,.25)
    }
  }
  function line(i,beat){
    if(!ctx||paused||i!==chapter||!reel||lastLine===beat)return
    const marks=cueSheet[reelIndex]
    if(!Number.isInteger(beat)||beat<0||beat+1>=marks.length)return
    const token=version,requested=now()
    lastLine=beat
    reel.then(buffer=>{
      if(!buffer||token!==version||lastLine!==beat||now()-requested>4)return
      loadedVoices++
      spokenLines++
      speak(buffer,i,marks[beat],marks[beat+1]-marks[beat]-.05)
    }).catch(error)
  }
  function answer(){
    lastLine=-2
    if(!ctx)return
    retire(voice,.13);voice=null
    ramp(duck.gain,1,.17)
  }
  function enter(i,t=0,language=0,ending=0,rush=false){
    i=clamp(Math.floor(i),16)
    const token=++version
    chapter=i
    locale=language
    finale=clamp(Math.floor(ending),5)
    reel=null
    lastLine=-1
    reelIndex=i===16?16+finale:i
    checkpoint=Math.max(0,Number(t)||0)
    clock=now()
    paused=false
    if(!ctx)return
    resume()
    transitions++
    previousFly=-1
    const cue=cues[i], indoor=interiors.includes(i)
    const song='score'+cue, line='vo'+i, air='air'+i
    const lines=i===16?'ep'+finale:'call'+i
    for(const [key,task] of tasks){
      if(key!==song&&key!==line&&key!==air&&key!==lines){task.controller.abort();tasks.delete(key)}
    }
    retire(voice,.055)
    voice=null
    ramp(duck.gain,1,.06)
    for(const b of [wind,engine,jet,close])ramp(b.gain,0,.12)
    ramp(rain.gain,weather.includes(i)?(indoor?.008:.021):0,.3)
    ramp(room.gain,indoor?.105:i===16?.06:.022,.24)
    ramp(room.f,[238,344,187,278][i%4],.4)
    needVoice=!rush&&i<16&&checkpoint<2
    if(needVoice){
      sample(line).then(buffer=>{
        if(token!==version)return
        needVoice=false
        loadedVoices++
        if(now()-clock>4||lastLine>=0)return
        speak(buffer,i)
      }).catch(e=>{if(token===version){needVoice=false;error(e)}})
    }
    reel=rush?null:sample(lines).catch(e=>{if(token===version)error(e);return null})
    retire(environment,.83)
    environment=null
    nextStorm=now()+12
    if(airLength[i]){
      sample(air).then(buffer=>{
        if(token!==version)return
        const mix=bus(fxBus,airMix[i])
        environment=play(buffer,mix,checkpoint+now()-clock,1.32,i,true,airLength[i])
        environment.level=mix.gain
        airStarted++
      }).catch(e=>{if(token===version)error(e)})
    }
    waiting=true
    const musicReady=buffer=>{
      if(token!==version)return
      waiting=false
      const fade=track?.75:.24
      retire(track,fade+.04)
      track=play(buffer,duck,offsets[i]+checkpoint+now()-clock,fade,cue,true)
      startedMusic++
    }
    if(track?.index===cue)musicReady(track.node.buffer)
    else sample(song).then(musicReady).catch(e=>{if(token===version){waiting=false;error(e)}})
  }
  function pause(value){
    paused=Boolean(value)
    if(!ctx)return
    if(paused)ctx.suspend().then(()=>{if(!paused)resume()}).catch(error)
    else resume()
  }
  function fly(kmh,bank,height){
    if(paused||!ctx||now()-previousFly<.032)return
    previousFly=now()
    const speed=clamp(kmh/355), turn=clamp(Math.abs(bank)*2.5), low=1-clamp(height/25)
    const g=chapter===16?.24:1
    const power=Math.sqrt(speed), wet=spray.includes(chapter)
    if(environment){
      ramp(environment.level,airMix[chapter]*(.45+.55*low+.12*Math.sin((now()-clock)*.38)),.41)
      ramp(environment.node.playbackRate,.925+.12*speed+.035*turn,.35)
    }
    if((chapter===1||chapter===11||chapter===14)&&now()>nextStorm){
      nextStorm=now()+27+Math.random()*24
      fx('thunder')
    }
    ramp(engine.gain,g*(.014+power*.029),.15)
    ramp(engine.f,46+speed*71+turn*6,.12)
    ramp(jet.gain,g*(.002+speed*.007),.13)
    ramp(jet.f,165+power*285+turn*23,.15)
    ramp(wind.gain,g*(.07+power*.13),.11)
    ramp(wind.f,240+speed*700+turn*270,.095)
    ramp(close.gain,g*(low*(wet?.087:.058)+turn*.035),.1)
    ramp(close.f,720+low*(wet?1880:870)+speed*320,.075)
    if(stereo.pan)ramp(stereo.pan,Math.max(-.8,Math.min(.8,Number(bank)*1.7||0)),.13)
  }
  // Short contacts share envelope and cleanup but have independent pitch,
  // material, attack, decay and Doppler sweeps.
  function strike(t,type,lo,hi,duration,vol,attack=.005,q=1,pan=0,tail=false){
    const g=ctx.createGain(), tonal=type==='sine'||type==='triangle'
    const src=tonal?ctx.createOscillator():ctx.createBufferSource()
    let f,filter,p
    if(tonal){
      src.type=type
      src.connect(g)
      f=src.frequency
    }else{
      filter=ctx.createBiquadFilter()
      filter.type=type
      filter.Q.value=q
      src.buffer=noise
      src.loop=true
      src.connect(filter)
      filter.connect(g)
      f=filter.frequency
    }
    if(pan&&ctx.createStereoPanner){
      p=ctx.createStereoPanner()
      p.pan.setValueAtTime(pan,t)
      p.pan.linearRampToValueAtTime((tail?.35:-1)*pan,t+duration)
      g.connect(p)
      p.connect(fxBus)
    }else g.connect(fxBus)
    f.setValueAtTime(lo,t)
    f.exponentialRampToValueAtTime(hi,t+duration)
    g.gain.setValueAtTime(0,t)
    g.gain.linearRampToValueAtTime(vol,t+attack)
    if(tail)g.gain.exponentialRampToValueAtTime(.19*vol,t+duration*.38)
    g.gain.exponentialRampToValueAtTime(.00001,t+duration)
    src.onended=()=>{src.disconnect();filter?.disconnect();g.disconnect();p?.disconnect()}
    if(tonal)src.start(t)
    else src.start(t,Math.random()*2)
    src.stop(t+duration+.01)
  }
  // Fire on the tap, then leave a short gap before the impact. Reflections
  // arrive from the opposite side. All layers use the existing FX fader.
  let volley=0,lastVolley=-1
  function gun(kind,pan=0){
    if(!ctx||paused||levels[2]===0)return
    const nowAt=now(),key='gun/'+kind
    if(nowAt-(fxTimes[key]??-1)<(kind==='danger'?.34:kind==='boss'?.17:.043))return
    if(nowAt-lastVolley>.097){lastVolley=nowAt;volley=0}
    if(volley>=5)return
    const left=Math.max(-1,Math.min(1,Number(pan)||0))*.75
    const pitch=.94+Math.random()*.12,level=(voice&&levels[1]>.01?.73:1)/Math.sqrt(1+.32*volley)
    const t=nowAt+(['shot','danger','damage'].includes(kind)?0:.032)
    const boom=(type,from,to,life,gain,delay=0,rise=.002,side=left,q=.71)=>
      strike(t+delay,type,from*pitch,to*pitch,life,gain*level,rise,q,side,true)
    const band=(...args)=>boom('bandpass',...args)
    const sub=(...args)=>boom('sine',...args)
    switch(kind){
      case 'shot':
        band(4100,560,.118,.33,0,.001,left*.5)
        boom('triangle',292,54,.189,.198,.001,.003,left*.29)
        band(1150,127,.29,.27,.014,.006,-left*.56,.43)
        band(3440,1240,.064,.088,.075,.002,-.32,2.1)
        break
      case 'hit':
        band(2490,490,.147,.37,0,.001,left,.58)
        sub(1710,1360,.23,.044)
        sub(423,335,.176,.073,.004)
        break
      case 'miss':
        band(1710,740,.129,.157)
        sub(963,472,.22,.033,.008,.006)
        break
      case 'boss':case 'fuel':case 'fire':{
        const big=kind==='boss',spill=kind!=='fire',d=big?1.45:spill?1.18:1
        band(3620,140,.24,.42,0,.002,left,.45)
        boom('triangle',134,39,.37,.135,.005,.004,left*.65)
        band(524,83,d*.98,.52,.017,.009,left,.39)
        sub(86,31,d*.98,.205,.024,.017,left*.28)
        band(239,58,d*1.19,.45,.114,.069,-left*.63,.41)
        for(let i=0;i<(big?3:spill?2:1);i++){
          const a=.146+.094*i+Math.random()*.032,b=i%2===0?-.42:.48
          band(spill?1700:3510,spill?120:1540,spill?.51:.26,spill?.25:.139,a,.004,b,.59)
          if(spill)sub(125-i*14,47,.363,.12,a,.012,b*.6)
        }
        break
      }
      case 'shock':case 'electric':case 'data':{
        const dig=kind==='data',shock=kind==='shock'
        band(5500,350,.264,.292)
        boom('triangle',dig?1080:480,68,.362,.108)
        sub(shock?140:101,37,shock?.81:.46,shock?.237:.158,.01,.01,left*.41)
        for(let j=0;j<4;j++){
          const dt=.058+.049*j+Math.random()*.02,s=j%2?.46:-.46
          if(dig)sub(1700-j*263,1350-j*246,.071,.044,dt,.002,s)
          else band(4200,166,.118,.166,dt,.002,s,.52)
        }
        if(shock)band(140,450,.56,.31,.081,.089,-left)
        break
      }
      case 'ice':case 'water':{
        const ice=kind==='ice'
        band(ice?4900:1220,530,.36,.34)
        sub(154,46,.362,.156,.009)
        band(310,2440,.85,.279,.055,.097,-left*.47,.47)
        band(2400,235,.73,.21,.23,.088,left,.57)
        for(let i=0;i<4;i++){
          const f=(ice?1970:260)*(1+Math.random())
          sub(f,ice?.95*f:1.73*f,ice?.31:.144,ice?.033:.055,.075+i*.067,.004,i%2?.51:-.42)
        }
        break
      }
      case 'danger':
        for(const d of [0,.153])boom('triangle',684,506,.138,.092,d,.012)
        band(520,2180,.349,.15,.013,.048)
        break
      case 'damage':
        band(1650,129,.44,.453,0,.002,left,.39)
        boom('triangle',191,36,.52,.179,.006)
        sub(89,47,.61,.173,.093,.024,-left*.51)
        band(530,121,.49,.312,.123,.028,-left*.58,.54)
        break
      default:return
    }
    fxTimes[key]=nowAt
    volley++;lastFX=kind;fxCount++
  }
  function fx(kind,step=0){
    if(!ctx||paused||levels[2]===0)return
    const t=now()
    if(t-(fxTimes[kind]??-1)<.06)return
    fxTimes[kind]=t
    const ping=(lo,hi,len,g,dt=0,a=.005,type='sine')=>strike(t+dt,type,lo,hi,len,g,a)
    const hit=(lo,hi,len,g,a=.004,dt=0,q=1,p=0)=>strike(t+dt,'bandpass',lo,hi,len,g,a,q,p)
    switch(kind){
      case 'lock':{
        let p=710+step*190
        ping(p,p*1.72,.16,.105);hit(2100,800,.13,.17,.005,0,2,.3);break
      }
      case 'gold':hit(5200,3700,.16,.19);ping(1800,2210,.084,.032);break
      case 'chain':hit(330,9500,.71,.28,.07,0,.52,-.54);ping(104,53,.54,.135);hit(7300,1300,.46,.32,.045,.14,1,.73);break
      case 'pass':hit(1670,110,1.15,.63,.14,0,.42,-.93);hit(4600,180,.64,.43,.073,.19,.67,.85);ping(170,54,.93,.119,0,.08,'triangle');break
      case 'flyby':hit(370,2210,1.55,.53,.12,0,.4,.91);hit(4400,96,1.8,.58,.18,.25,.6,-.8);ping(515,49,1.88,.096,.11,.12,'triangle');break
      case 'horn':hit(320,198,2.3,.2,.38);[129,133,258,389].forEach((f,k)=>ping(f,f*.987,2.6,.089/(k+1),0,.26,'triangle'));break
      case 'rainfall':hit(3700,2280,3.9,.2,.7,0,.38,.41);hit(770,138,2.55,.32,.43,.39,.86,-.31);break
      case 'tape':hit(610,7570,1.4,.26,.33,0,.74);hit(2200,190,.24,.25,.006,1.02);break
      case 'bell':[418,536,886,1289,1791,2710].forEach((f,k)=>ping(f,f*.996,2.3-k*.22,.083/(1+k*.33),0,.003));hit(2410,90,.2,.25);break
      case 'crane':hit(420,113,1.35,.47,.04,0,.55,.7);for(let j=0;j<7;j++)hit(1950-j*72,230,.15,.24,.005,.103*j,3.4);ping(475,357,.82,.047,.08,.03,'triangle');break
      case 'crash':hit(630,75,1.6,.8,.04,0,.39);ping(127,33,1.2,.168,.02);hit(1210,148,1.18,.51,.06,.21,.57,.25);break
      case 'break':hit(2650,180,2.8,.71,.06,0,.49);ping(91,37,2.46,.196,.1);for(let j=0;j<9;j++)hit(1100+340*j,154,.68,.34,.018,.19*j,1.35,Math.sin(j));break
      case 'sand':hit(382,3250,3.5,.4,.51,0,.36,-.51);hit(2700,237,2.5,.4,.24,1,.25,.61);break
      case 'burst':hit(260,5120,2.3,.57,.093,0,.34,.38);hit(4170,330,1.8,.56,.12,.27,.92,-.52);ping(106,37,1.8,.145);break
      case 'medal':hit(1520,81,.46,.61);ping(127,48,.74,.14);hit(1550,7688,.54,.33,.015,.16,.92);break
      case 'tap':hit(4200,1100,.075,.32);ping(400,221,.075,.09);break
      case 'miss':hit(480,100,.36,.49);ping(169,67,.34,.17);break
      case 'pick':hit(2200,520,.15,.27);ping(390,782,.17,.13);break
      case 'scan':hit(1300,5800,.32,.18,.08);ping(930,1730,.23,.061,.02,.02);break
      case 'close':hit(1350,200,.18,.36);ping(330,170,.175,.12);break
      case 'open':hit(630,1900,.21,.26,.024);ping(170,388,.18,.09);break
      case 'boost':hit(170,3100,1.8,.37,.36,0,.68,.32);ping(72,220,1.1,.1,0,.2,'triangle');break
      case 'warning':ping(761,713,.21,.102);ping(761,713,.21,.102,.225);break
      case 'rescue':ping(440,534,.36,.12);ping(797,798,.62,.091,.085,.012);hit(3300,430,.29,.17);break
      case 'zoom':hit(2400,420,.47,.28,.075,0,.72);ping(340,119,.29,.082);break
      case 'ending':ping(122,55,2.5,.16,0,.08);hit(3100,110,3,.29,.22,0,.4,.35);break
      case 'whoosh':hit(1450,290,.86,.45,.174,0,.6,.9);ping(210,60,.67,.074,0,.149);break
      case 'thunder':hit(1700,280,.52,.44,.008,0,.55,-.37);hit(270,65,3.7,.84,.17,0,.43,.49);ping(72,38,2.15,.15,.095,.043);hit(390,80,2.7,.6,.15,.8,.55);break
      case 'perfect':hit(3800,2400,.18,.23);ping(540,1100,.2,.084);ping(1320,1320,.52,.063,.072);break
      default:return
    }
    lastFX=kind
    fxCount++
  }
  function status(){
    let peak=0
    if(meter&&ctx.state==='running'){
      const b=new Float32Array(meter.fftSize)
      meter.getFloatTimeDomainData(b)
      for(const s of b)peak=Math.max(peak,Math.abs(s))
    }
    return {state:ctx?.state||'locked',chapter,paused,track:track?.index??-1,position:track?(now()-track.start)%track.length:0,
      speech:voice?.index??-1,speechTime:voice?now()-voice.start:0,peak,levels:levels.slice(),duck:duck?.gain.value,
      ambience:environment?.index??-1,airStarted,waiting,needVoice,pending:tasks.size,transitions,startedMusic,spokenLines,lastLine,loadedVoices,completedVoices,lastFX,fxCount,lastError,errors}
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!paused)resume()})
  return {unlock,enter,line,answer,pause,volume,fly,fx,gun,status}
})()
