// The gun camera carries the blasts for a fraction of a second after impact.
// Coordinates are CSS pixels, and all animation uses the simulation clock.
function makePyro(canvas){
 const c=canvas.getContext('2d',{alpha:true})
 const {sin,cos,exp,floor,min,max,PI,sqrt}=Math,T=PI*2
 const sat=x=>min(1,max(0,x)),sqr=x=>x*x,fade=(t,start,end)=>sat((end-t)/(end-start))
 let W=0,H=0,scale=1,dpr=1,dirty=false,seed=4142,small=false,calm=false,lod=0
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const bursts=[],guns=[],clouds=[],flares={}
 canvas.style.pointerEvents='none'
 function resize(w,h,ratio=1){
  if(!(w>0&&h>0))return
  dpr=ratio
  const pixels=lod===2?370000:lod?760000:1400000
  const factor=min(ratio,lod?.8:1.2,sqrt(pixels/(w*h)))
  if(W===w&&H===h&&scale===factor)return
  if(W&&H)for(let p of bursts.concat(guns)){p.x*=w/W;p.y*=h/H}
  W=w;H=h;scale=factor
  canvas.width=Math.ceil(w*scale);canvas.height=Math.ceil(h*scale)
  canvas.style.width=w+'px';canvas.style.height=h+'px'
  c.setTransform(scale,0,0,scale,0,0)
 }
 const sheet=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a}
 const ramps=[
  // Particle temperature from spent soot to white-hot metal.
  [[17,17,24],[42,34,35],[90,43,27],[184,51,7],[253,88,8],[255,159,25],[255,226,101],[255,252,220],[255,255,254]],
  [[12,14,21],[21,19,22],[36,29,30],[65,45,38],[102,60,43],[162,70,31],[239,108,28],[255,170,53],[255,223,136]],
  [[12,16,25],[24,26,36],[35,36,46],[44,45,54],[60,59,67],[78,78,86],[101,100,107],[116,110,112],[142,132,130]],
  [[5,55,92],[23,80,139],[34,122,168],[53,168,200],[81,210,237],[138,232,255],[189,246,255],[238,253,255],[255,255,255]]
 ].map(a=>Array.from({length:256},(_,i)=>{
   let n=i>>5,u=(i%32)/32
   return a[n].map((k,j)=>k+(a[n+1][j]-k)*u)
 }))
 // Sample coherent noise at several scales once. Angular warping and an
 // irregular density edge keep rotating plumes from resembling flat discs.
 const field=Float32Array.from({length:16384},()=>rand()*2-1)
 function noise(x,y){
  const a=floor(x),b=floor(y),i=a&127,j=(a+1)&127,k=(b&127)<<7,l=((b+1)&127)<<7
  let u=x-a,v=y-b;u*=u*(3-2*u);v*=v*(3-2*v)
  return (field[k+i]*(1-u)+field[k+j]*u)*(1-v)+(field[l+i]*(1-u)+field[l+j]*u)*v
 }
 function bake(){
  const n=152,size=n*2,src=sheet(size,size),g=src.getContext('2d'),pixels=g.createImageData(size,size),d=pixels.data
  const q=rand()*109,p=rand()*98
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const a=x*2/n-1,b=y*2/n-1,r2=a*a+b*b
   if(r2>1)continue
   const U=q+5.8*a,V=p+5.8*b
   const u=U+noise(.57*U,.57*V)*.88,v=V+noise(.58*V,.51*U)*.83
   const f=noise(u,v)*.57+noise(u*2,v*2)*.30+noise(v*4,u*4)*.18+noise(u*8,v*8)*.11+noise(v*16,u*16)*.08
   const rim=1-sqrt(r2)*1.26+.39*f+.15*noise(V*.45,U*.45)
   if(rim<=0)continue
   const alpha=sat(rim*10)*sat((1-r2)*9)
   const H=.24+rim*.49+.48*f-.10*b
   for(let j=0;j<4;j++){
    const color=ramps[j][sat(j===2?.40+.44*f-b*.21+rim*.06:H)*255|0]
    let k=((y+(j>1?n:0))*size+x+(j&1)*n)*4
    d[k]=color[0];d[k+1]=color[1];d[k+2]=color[2]
    d[k+3]=alpha*(j===3?151+102*f:j===2?187+65*f:255)
   }
  }
  g.putImageData(pixels,0,0);clouds.push(src)
 }
 function halo(color){
  if(flares[color])return flares[color]
  const a=sheet(100,100),ctx=a.getContext('2d'),s=ctx.createRadialGradient(50,50,0,50,50,50)
  for(let [v,o] of [[0,'ff'],[.15,'e2'],[.33,'8a'],[.56,'35'],[.81,'0b'],[1,'00']])s.addColorStop(v,color+o)
  ctx.fillStyle=s;ctx.fillRect(0,0,100,100)
  return flares[color]=a
 }
 // Split warmup across idle callbacks. A missed deadline only costs one tile.
 function prewarm(){
  if(clouds.length===0)bake()
  if(clouds.length<3&&typeof requestIdleCallback==='function')requestIdleCallback(()=>{if(clouds.length<3)bake();if(clouds.length<3)prewarm()},{timeout:1300})
  else if(clouds.length<3)setTimeout(()=>{if(clouds.length<3)bake();if(clouds.length<3)prewarm()},180)
 }
 if(typeof requestIdleCallback==='function')requestIdleCallback(prewarm,{timeout:950});else setTimeout(prewarm,60)
 function glow(x,y,w,h,color,alpha){
  if(alpha<.015)return
  c.globalAlpha=min(1,alpha);c.drawImage(halo(color),x-w,y-h,2*w,2*h)
 }
 function puff(index,step,x,y,r,z,rot,alpha){
  if(alpha<.02||r<1)return
  const cs=cos(rot)*scale,sn=sin(rot)*scale
  c.setTransform(cs,sn,-sn,cs,x*scale,y*scale)
  c.globalAlpha=min(1,alpha)
  c.drawImage(clouds[index%clouds.length],(step&1)*152,(step>1?152:0),152,152,-r,-z,2*r,2*z)
  c.setTransform(scale,0,0,scale,0,0)
 }
 function clear(){
  bursts.length=guns.length=0;dirty=small=false
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height)
  c.setTransform(scale,0,0,scale,0,0)
 }
 function shot(x,y,kind='fire'){
  if(guns.length>=5)guns.shift()
  const life=kind==='swarm'?.319:kind==='rail'?.246:kind==='sun'?.214:.178
  guns.push({x,y,kind,t:0,kick:rand()-.5,life})
 }
 function burst(x,y,size,kind='fire',dx=0,dy=0){
  const soft=kind==='hit'||kind==='miss',emp=kind==='data'||kind==='electric'||kind==='shock',wet=kind==='water'||kind==='ice',big=kind==='boss',hot=!emp&&!wet&&!soft
  const secondary=hot&&!big&&bursts.some(p=>p.big&&p.t<.92)
  const r=max(8,min(size*(big?1.48:kind==='fuel'?1.15:1),min(W,H)*(big?.15:.121)))*(secondary?.78:1)
  if(bursts.length>=(lod?8:12)){
   // Ricochets must not knock a boss detonation off the screen.
   const weak=bursts.findIndex(v=>v.soft)
   if(soft&&weak<0)return
   const oldest=bursts.findIndex(v=>!v.big)
   bursts.splice(weak<0?max(0,oldest):weak,1)
  }
  const p={x,y,kind,dx,dy,r,t:0,soft,emp,wet,big,hot,secondary,life:soft?.39:big?1.85:secondary?.93:wet?1.21:emp?.92:1.44,
   accent:kind==='data'?'#1ef2df':kind==='shock'?'#9470ff':emp?'#45a9ff':wet?'#61d6ff':kind==='miss'?'#adc5de':'#ff840c',
   wh:emp||wet?'#d3fdff':kind==='miss'?'#cad5ee':'#fff5b6',theta:rand()*T,bits:[],heads:[]}
  const n=soft?12:emp?38:wet?60:big?83:47
  for(let j=0;j<n;j++){
   const a=wet?PI*(1.03+.95*rand()):(j+rand())/n*T,v=(soft?4:wet?8:6)*(1+rand()*2.1)
   const heavy=!soft&&j%(kind==='ice'?3:7)===1
   p.bits.push({u:cos(a)*v,v:sin(a)*v-(wet?1:heavy?1.3:0),size:.42+rand()*.94,delay:soft?0:rand()*.068,
    life:(soft?.12:heavy?.75:.24)+(soft?.20:heavy?.54:.47)*rand(),f:rand()*6,heavy})
  }
  if(hot||wet){
   const m=big?15:10
   for(let j=0;j<m;j++){
    const a=j/m*T+p.theta,len=!j?0:.42+rand()*1.22
    p.heads.push({u:cos(a)*len,v:sin(a)*len*.89,r:!j?1.53:.62+rand()*.8,
      a:rand()*T,spin:(rand()-.5)*3,delay:j===m-1?0:rand()*.12,lift:.41+rand()*.83})
   }
  }
  bursts.push(p)
 }
 function beam(x,y,X,Y,width,col,alpha){
  if(alpha<=0)return
  c.globalAlpha=min(1,alpha);c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
 }
 // All traces end on the same impact point used by the gunner. The
 // remaining light decays independently of the hit and its damage.
 function trace(g){
  const {x,y,kind,kick}=g,u=g.t/g.life
  if(u>=1)return
  const a=(calm?.43:1)*(1-u),unit=min(1.55,max(.82,min(W,H)/440))
  const sparse=small||calm||lod===2||guns.length>2
  const X=W*(.5+kick*.046),Y=H*1.025,dx=x-X,dy=y-Y
  c.globalCompositeOperation='lighter'
  if(kind==='rail'){
   const cold='#10bfea',ice='#bdfbff',tilt=Math.atan2(-dx,dy)
   beam(X,Y,x,y,unit*16,cold,.24*a)
   beam(X,Y,x,y,unit*5,cold,.8*a)
   beam(X,Y,x,y,unit*1.8,ice,a)
   // Pressure rings are perpendicular to the bore, narrower at distance.
   const n=sparse?3:6
   for(let j=0;j<n;j++){
    const v=(j+.29)/n+u*.63
    if(v>=1)break
    const r=unit*(23-16*v)*(1+u*.64)
    c.beginPath();c.ellipse(X+dx*v,Y+dy*v,r,r*.38,tilt,0,T)
    c.lineWidth=unit*3.5;c.strokeStyle=cold;c.globalAlpha=.39*a;c.stroke()
    c.lineWidth=unit*1.18;c.strokeStyle=ice;c.globalAlpha=.88*a;c.stroke()
   }
   glow(x,y,103*unit,19*unit,cold,a)
  }else if(kind==='swarm'){
   // A leading rocket arrives instantly. Its wingmen curve in behind.
   const n=sparse?3:5
   for(let j=0;j<n;j++){
    const lane=(j-(n-1)*.5)/((n-1)*.5)
    const sx=X+lane*W*.13,sy=Y
    const cx=min(W*.98,max(W*.02,(x+sx)*.5+lane*W*.46))
    const cy=y+(Y-y)*(.76-.56*lane*lane)
    const v=j===(n>>1)?1:sat(.37+u*1.16+cos(j*4+kick)*.14)
    const b=1-v,m=2*v*b,px=sx*b*b+cx*m+x*v*v,py=sy*b*b+cy*m+y*v*v
    // Exact prefix of the quadratic flight path, ending at the exhaust.
    const tx=sx*b+cx*v,ty=sy*b+cy*v
    c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo(tx,ty,px,py)
    c.globalAlpha=.19*a;c.strokeStyle='#83bbec';c.lineWidth=unit*(3+u*6);c.stroke()
    c.globalAlpha=.66*a;c.strokeStyle='#ffd6a3';c.lineWidth=unit*1.5;c.stroke()
    if(v<1){
     const f=unit*18/max(1,Math.hypot(px-tx,py-ty))
     beam(px,py,px+(tx-px)*f,py+(ty-py)*f,3.3*unit,'#ff8431',a)
     beam(px,py,px+(tx-px)*f*.46,py+(ty-py)*f*.46,2*unit,'#fff5dd',a)
     glow(px,py,unit*17,unit*17,'#ff8421',a)
    }
   }
  }else if(kind==='sun'){
   const mx=W*.21,my=H*.98
   const white='#fffbb1',gold='#ffae19'
   // The bright point coincides with the mirror array's reflected ray.
   beam(W*.04,H*.67,mx,my,unit*2.3,white,.46*a)
   beam(mx,my,x,y,unit*22,gold,.18*a)
   beam(mx,my,x,y,unit*7,gold,.65*a)
   beam(mx,my,x,y,unit*2.6,white,a)
   glow(mx,my,unit*88,unit*88,gold,a)
   glow(mx,my,unit*146,unit*7,white,a)
   glow(x,y,unit*181,unit*5,white,.92*a)
   if(!sparse)for(let i=1;i<4;i++){
    const v=i*.21+.35*u
    glow(mx+(x-mx)*v,my+(y-my)*v,unit*(41+i*18),unit*4,gold,a*.74)
   }
  }else{
   const n=sparse?3:6
   for(let j=-n;j<=n;j++){
    const phase=sin(j*8.1+kick*9),v=j/n
    const sx=X+unit*22*v,tx=x+unit*24*v,ty=y+unit*15*phase*Math.abs(v)
    const head=sat(1.56*u+.58+.4*phase),tail=sat(u*1.26+.07*phase)
    const ax=sx+(tx-sx)*tail,ay=Y+(ty-Y)*tail,bx=sx+(tx-sx)*head,by=Y+(ty-Y)*head
    beam(ax,ay,bx,by,unit*4.2,'#ff5a0a',.42*a)
    beam(ax,ay,bx,by,unit*1.4,'#ffb03c',a)
    if(!sparse)glow(bx,by,unit*10,unit*10,'#ff8732',a)
   }
   beam(X,Y,x,y,unit*2.4,'#ffdfa3',a)
   glow(X,H,unit*145,unit*88,'#ff7505',a)
  }
 }
 function cannons(g){
  if(g.kind==='rail'||g.kind==='swarm'||g.kind==='sun'||g.kind==='flak')return trace(g)
  const k=g.t/.178,a=1-k,blue=['data','electric','shock'].includes(g.kind)
  if(a<=0)return
  const col=blue?'#26dfed':'#ff9a24',gl=blue?'#ceffff':'#fff6c8'
  c.globalCompositeOperation='lighter'
  for(let d of [-1,1]){
   const X=W*(.5+d*(.42-.113*k))+g.kick*14,Y=H*(1+.06*sin(k*PI))
   const vx=X-g.x,vy=Y-g.y
   const x=g.x+vx*k*k*.29,y=g.y+vy*k*k*.29
   const tx=g.x+vx*(1-.55*k),ty=g.y+vy*(1-.55*k)
   beam(tx,ty,x,y,9,col,.24*a)
   beam(tx,ty,x,y,3.2,col,.81*a)
   beam(tx,ty,x,y,1.35,gl,a)
   if(!small&&!calm)glow(X,H,70,66,col,.86*a)
  }
  glow(g.x,g.y,61,33,gl,.8*a)
 }
 function corona(x,y,r,age,p){
  const amp=calm?.35:1,life=p.emp?.52:.42,u=age/life
  if(u>1)return
  const R=r*(.6+2.94*(1-sqr(1-u))),a=amp*sqr(1-u)
  c.globalCompositeOperation='lighter'
  if(!p.soft&&!p.secondary){
   c.beginPath()
   c.ellipse(x,y,R,R*(p.wet?.28:.72),p.wet?0:.07*sin(p.theta),0,T)
   c.lineWidth=max(.8,r*.054);c.strokeStyle=p.wh;c.globalAlpha=.65*a;c.stroke()
   c.lineWidth=5+r*.15;c.strokeStyle=p.accent;c.globalAlpha=.17*a;c.stroke()
   if(p.kind==='shock'){
    c.beginPath();c.ellipse(x,y,R*.88,R*.32,-.26,0,T)
    c.lineWidth=max(1,r*.086);c.globalAlpha=.63*a;c.stroke()
   }
  }
  glow(x,y,r*3.93,r*3.32,p.accent,.78*a)
  const flash=amp*fade(age,.035,.225)
  glow(x,y,r*2,r*1.45,'#fff7d3',flash)
  glow(x,y,r*5,r*.072,p.wh,.86*flash)
  glow(x,y,r*6.4,r*.34,p.accent,.73*flash)
 }
 function electricity(x,y,r,t,p){
  const a=fade(t,.21,.67)
  if(a<=0)return
  c.globalCompositeOperation='lighter'
  const count=small?4:p.kind==='shock'?8:6,clock=floor(t*21)
  c.beginPath()
  for(let j=0;j<count;j++){
   const angle=p.theta+T*j/count+.18*sin(j*23)
   c.moveTo(x,y)
   for(let i=1;i<=12;i++){
    const n=field[(i*281+clock*118+j*671)&16383]
    const u=i/12,v=u*r*(1.42+1.1*sin(t*6)+.26*sin(j)),arc=angle+n*.147+.109*sin(i*.82+j)
    const X=x+cos(arc)*v,Y=y+sin(arc)*v
    c.lineTo(X,Y)
    if(i===8&&!small){
     const b=arc+(n>0?.61:-.61)
     c.lineTo(X+r*cos(b)*.42,Y+r*sin(b)*.42)
     c.lineTo(X+r*cos(b+.24)*.64,Y+r*sin(b+.24)*.64)
     c.lineTo(X+r*cos(b+.14)*.95,Y+r*sin(b+.14)*.95)
     c.moveTo(X,Y)
    }
   }
  }
  c.lineWidth=4.2;c.strokeStyle=p.accent;c.globalAlpha=.24*a;c.stroke()
  c.lineWidth=1.14;c.strokeStyle=p.wh;c.globalAlpha=.9*a;c.stroke()
  glow(x,y,r*2.7,r*2.2,p.accent,a)
  glow(x,y,r*.85,r*.85,p.wh,a)
 }
 function vaporTrails(x,y,r,t,p){
  c.globalCompositeOperation='source-over'
  for(let j=1;j<p.bits.length;j+=7){
   const f=p.bits[j],u=t-f.delay,a=fade(u,f.life*.47,f.life)
   if(u<=0||u>=f.life)continue
   for(let k=1;k<=5;k++){
    const b=u-.025*k
    if(b<0)break
    const drag=(1-exp(-2.5*b))/2.5,z=r*(.119+.04*k)
    puff(j,2,x+f.u*r*drag,y+r*(f.v*drag+3.22*sqr(b)),z,z,k+f.f,(.74-.106*k)*a)
   }
  }
 }
 function debris(x,y,r,t,p){
  c.globalCompositeOperation='lighter'
  let n=small?Math.ceil(p.bits.length*.6):p.bits.length
  for(let j=0;j<n;j++){
   let f=p.bits[floor(j*p.bits.length/n)],u=t-f.delay
   if(u<=0||u>=f.life)continue
   const air=f.heavy?2.5:p.wet?5:4,d=(1-exp(-air*u))/air,g=p.wet?6.46:p.emp?1.1:3.22
   const X=x+r*d*f.u,Y=y+r*(d*f.v+g*u*u),a=fade(u,f.life*.48,f.life)
   const dt=min(u,.022+f.size*.009),l=(1-exp(-air*(u-dt)))/air
   const tx=x+r*l*f.u,ty=y+r*(l*f.v+g*sqr(u-dt)),s=f.size*max(1,r/34)
   if(p.kind==='data'&&j%2){
    c.fillStyle=p.wh;c.globalAlpha=a;c.fillRect(X,Y,2.4*s,2.4*s);continue
   }
   if(f.heavy&&!p.emp){
    if(!small&&p.hot)glow(X,Y,s*10,s*10,p.accent,.92*a)
    const rot=f.f+u*13,extent=s*(p.kind==='ice'?6.7:3.72),cs=cos(rot)*extent,sn=sin(rot)*extent
    c.globalCompositeOperation='source-over'
    c.globalAlpha=a;c.fillStyle=p.wet?'#89dfff':'#291714';c.beginPath();c.moveTo(X+cs,Y+sn);c.lineTo(X-.4*sn,Y+.4*cs);c.lineTo(X-cs,Y-sn);c.lineTo(X+.31*sn+.62*cs,Y-.31*cs+.62*sn);c.fill()
    if(p.kind==='ice'){
     c.fillStyle='#e4fcff';c.beginPath();c.moveTo(X+cs,Y+sn);c.lineTo(X-.4*sn,Y+.4*cs);c.lineTo(X-cs,Y-sn);c.fill()
    }
    c.globalCompositeOperation='lighter'
    beam(X+cs,Y+sn,X+.65*sn,Y-.65*cs,s,p.wh,a)
   }else{
    if(!small&&j%3===0)beam(tx,ty,X,Y,s*3.5,p.accent,.29*a)
    beam(tx,ty,X,Y,s,j%3===0?p.accent:p.wh,a*(.9+.1*sin(35*u+f.f)))
   }
  }
 }
 function fire(x,y,r,t,p){
  if(!clouds.length)bake()
  const wet=p.wet,life=p.life
  c.globalCompositeOperation='source-over'
  const step=p.secondary?4:small?2:1
  for(let j=p.heads.length-1-(p.heads.length-1)%step;j>=0;j-=step){
   const f=p.heads[j],u=t-f.delay
   if(u<=0)continue
   const lifeRatio=u/life,ease=1-exp(-11*u),offset=r*(ease+u*.33)
   if(wet&&p.kind==='water'){
    const arc=.23*(j-4.5)+.15*f.u,reach=(.89+.77*f.lift)*r*ease
    const X=x+reach*sin(arc),Y=y-reach*cos(arc)+r*2.9*u*u
    const w=r*(.22+u*.93),height=r*(.28+ease*1.34)
    puff(j,3,X,Y,w,height,arc,fade(lifeRatio,.12,.55))
    if(!small||j%4===0)puff(j+1,3,x+offset*f.u,y+u*r*.31,r*ease*1.63,r*ease*.85,0,fade(lifeRatio,.16,.72))
    continue
   }
   const X=x+offset*f.u,Y=y+offset*f.v-r*f.lift*(wet?3.42*u-3.98*u*u:1.01*u)
   const size=f.r*r*(.33+ease*.62+u*.37)
   const rot=f.a+f.spin*u,sz=size*(wet?1.32:1.11),a=fade(lifeRatio,wet?.14:.26,.88)
   if(wet){puff(j,3,X,Y,size,sz,rot,a);continue}
   const cool=sat((lifeRatio-.09)*4.7+.076*sin(j)),soot=sat((lifeRatio-.314)*4+.116*cos(j))
   if(soot>.97){puff(j,2,X,Y,size,sz,rot,a);continue}
   puff(j,cool>.93?1:0,X,Y,size,sz,rot,a)
   if(soot>.01)puff(j,2,X,Y,size,sz,rot,a*soot)
   else if(cool>.03&&cool<=.93)puff(j,1,X,Y,size,sz,rot,a*cool)
  }
  c.globalCompositeOperation='lighter'
  if(wet){
   glow(x,y-r*.55,r*1.81,r*1.82,p.wh,.67*fade(t,.13,.54))
  }else{
   glow(x,y,r*2.82,r*2.18,p.accent,.76*fade(t,.07,.5))
   glow(x,y,r*.91,r*.75,'#fff1a2',fade(t,.034,.42))
   if(p.big||p.kind==='fuel')for(let j=0;j<3;j++){
    const a=t-.13-j*.092
    if(a<0||a>.37)continue
    const X=x+cos(p.theta+j*T/3)*r*1.36,Y=y+sin(p.theta+j*T/3)*r*.87
    glow(X,Y,r*1.85,r*1.54,'#ff7505',fade(a,0,.37))
    glow(X,Y,r*.91,r*.82,'#fff2b6',fade(a,0,.26))
    glow(X,Y,r*2.58,r*.092,p.wh,fade(a,0,.16))
   }
  }
 }
 function frame(dt,low=false,reduced=false){
  if(!dirty&&!bursts.length&&!guns.length)return
  if(!(W&&H))resize(innerWidth,innerHeight,1)
  // Latch a lower resolution for the entire cascade. Only the translucent
  // particle layer changes. The gun sights and world keep their own scale.
  const crowded=bursts.some(p=>p.big)||bursts.length>4
  const budget=crowded?2:low?1:0
  if(budget>lod||(!dirty&&lod!==budget)){lod=budget;resize(W,H,dpr)}
  small=!!low;calm=!!reduced
  dt=max(0,min(.4,dt||0))
  c.clearRect(0,0,W+1,H+1)
  dirty=!!(bursts.length||guns.length)
  for(let j=0;j<bursts.length;){
   const p=bursts[j],t=p.t,r=p.r*(calm?.75:1)*(p.soft?.51:1)
   if(!t)p.sparse=!p.big&&(crowded||j>=3)
   small=!!low||p.sparse
   const drift=.14*(1-exp(-4*t)),x=p.x+drift*p.dx,y=p.y+drift*p.dy
   if(t>=p.life){bursts.splice(j,1);continue}
   if(p.hot&&!small&&clouds.length)vaporTrails(x,y,r,t,p)
   if(p.hot||p.wet)fire(x,y,r,t,p)
   if(p.emp)electricity(x,y,r,t,p)
   debris(x,y,r,t,p)
   corona(x,y,r,t,p)
   p.t+=dt;j++
  }
  small=!!low
  for(let j=0;j<guns.length;){
   const g=guns[j]
   if(g.t>g.life){guns.splice(j,1);continue}
   cannons(g);g.t+=dt;j++
  }
  c.globalAlpha=1;c.globalCompositeOperation='source-over'
 }
 return {resize,shot,burst,frame,clear}
}
