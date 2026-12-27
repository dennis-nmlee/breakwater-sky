/* Breakwater Sky. Right-handed metres, forward along -Z.
   Each 160m sector owns its meshes. Shared materials live for one flight. */
function flight(id,scene,cam,renderer,finale=-1){
 const T=THREE, V=T.Vector3, {sin,cos,PI,abs,min,max,floor,pow}=Math, tau=2*PI
 const sat=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t, ease=x=>sat(x)**2*(3-2*sat(x)), bell=x=>sin(PI*sat(x))**2
 const color=c=>new T.Color(c), pick=(a,n)=>a[Math.abs(n)%a.length], vec=(x,y,z)=>new V(x,y,z)
 const last=finale>=0,bypass=finale===5
 if(last) id=15
 const sky=last?[2,2,3,3,1,0][finale]:[0,1,1,0,2,2,3,2,2,2,3,1,1,3,1,2][id],night=sky===0,storm=sky===1
 const fog=[0x674f83,0x819eac,0xe8b497,0x8cb9d3][sky], top=[0x11132e,0x324860,0x526d95,0x1162a4][sky]
 const pace=last?14:[48,65,0,60,52,0,62,76,0,53,70,62,0,78,65,54][id]
 const themes=last?['town','town','town','town','town']:{0:'city tower port bridge bay',1:'bay port bay bay ship',3:'bridge casino bridge tower cause',4:'factory port factory town factory',6:'rift pine falls rift falls',7:'sand solar oasis solar sand',9:'port ship port town ship',10:'cliff ship cliff bay cliff',11:'town bay town pine bay',13:'snow rift ice snow ice',14:'ice dam pine dam rift',15:'town town town bay town'}[id].split(' ')
 const timeAt=s=>s/pace, section=s=>min(4,max(0,floor(timeAt(s)/43.2)))
 const theme=s=>themes[section(s)],districtAt=s=>theme(160*floor(s/160)+80)
 const road=k=>['city','tower','casino','bridge','cause'].includes(k)
 const alpine=k=>['ice','falls','snow','pine','rift','cliff','dam'].includes(k)
 const dry=k=>['sand','oasis','solar'].includes(k)
 const width=k=>({city:13,tower:18,town:26,casino:18,bridge:17,port:30,factory:23,ship:72,bay:105,cliff:38,oasis:46,solar:25,sand:62,rift:17,ice:34,pine:30,falls:24,dam:33,snow:44,cause:14})[k]
 let seed=76
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const noise=n=>{let k=sin(n*773.41+id)*7103.43;return k-floor(k)}
 // Horizontal curvature is kept continuous in metres, including at scenery cuts.
 // Low passes leave enough clearance for moving road vehicles.
 const bends={
  0:[.72,.77,.58],1:[.54,.66,.63],3:[.68,.75,.65],4:[.77,.82,.79],
  6:[1,.98,.76],7:[.87,.84,.54],9:[.73,.87,.62],10:[.64,1.06,.8],
  11:[.74,.74,.54],13:[1,1.12,.97],14:[.94,1,.84],15:[.81,.74,.68]
 }[id]
 const x=s=>bends[0]*86*sin(s*.0058+id)+bends[1]*14*sin(s*.017-id)+bends[2]*2.9*sin(s*.034)+115*sin(s*.00296)
 // Each flight has its own vertical route. Controls are spaced 10.8 seconds
 // apart and joined with monotone Hermite splines to avoid snapping on crests.
 const levels={
  0:[6.7,5.45,9,6.4,9,18,62,13,9,35,16,6,9,6,16,47,12,8,41,22,10],
  1:[27,8,24,6,13,57,13,5,9,7,29,12,8,19,53,12,6,15,10,6,15],
  3:[8,5.8,8,19,51,12,6,11,6,7,14,9,13,66,18,6,8,19,6,10,34],
  4:[12,9,7,16,57,28,6,9,13,28,7,8,11,9,37,53,16,6,28,10,7],
  6:[66,21,6,13,32,64,16,9,38,22,6,12,48,116,13,6,27,53,14,7,46],
  7:[8,34,53,15,9,7,18,6,12,38,17,6,35,67,21,8,6,40,29,8,23],
  9:[16,36,12,9,45,23,11,6,8,23,13,29,8,11,17,51,23,10,22,7,12],
  10:[33,13,5.8,9,63,26,7,18,29,11,5.8,22,13,7,23,6,8,14,68,21,9],
  11:[72,22,8,14,38,13,8,18,10,6,15,33,9,12,44,11,8,38,15,6,21],
  13:[129,49,8,17,75,94,22,12,35,17,6,37,84,116,36,8,7,49,21,9,5.7],
  14:[18,66,25,6,9,16,10,6,32,28,9,6,43,117,61,11,7,39,77,24,14],
  15:[17,7,5.8,9,14,22,7,11,21,7,11,5.9,12,34,11,6,15,10,6,8,7]
 }[id]
 function rise(s){
   const t=timeAt(s)
   if(last)return 16+29*bell(t/64)+5*cos(t*.15)
   let j=min(19,max(0,floor(t/10.8))),f=sat(t/10.8-j),a=levels[j],b=levels[j+1]
   const slope=(u,v)=>u*v>0?2*u*v/(u+v):0
   let m=slope(a-(levels[j-1]||a),b-a),n=slope(b-a,(levels[j+2]||b)-b)
   let y=mix(a,b,ease(f))+f*(1-f)*((1-f)*m-f*n)
   // Sequence peaks are timed against local architecture. Fewer manoeuvres in
   // the van chase leave the taillights in sight between casino flyovers.
   if(id===0)y+=18*bell((t-10.9)/8.4)+28*bell((t-75)/10)
   if(id===1)y+=14*bell((t-76)/9)+21*bell((t-120)/11)
   if(id===3)y+=13*bell((t-71)/7.4)+9*bell((t-116)/8.7)
   if(id===4)y+=20*bell((t-73)/7)+23*bell((t-178)/8)
   if(id===6)y+=26*bell((t-112)/8)+25*bell((t-154)/11.5)
   if(id===7)y+=19*bell((t-82)/10)+25*bell((t-172)/8.5)
   if(id===9)y+=32*bell((t-71)/9.7)+27*bell((t-117)/9)
   if(id===10)y+=25*bell((t-27)/7)+32*bell((t-154)/9.7)
   if(id===11)y+=24*bell((t-103)/8)+22*bell((t-154)/9)
   if(id===13)y+=47*bell((t-30)/10.6)+30*bell((t-174)/9.6)
   if(id===14)y+=54*bell((t-38)/12)+30*bell((t-119)/10)
   if(id===15)y+=16*bell((t-35)/7)+28*bell((t-114)/9)
   return y
 }
 scene.background=color(top);scene.fog=new T.FogExp2(fog,night?.00365:storm?.00385:.0029)
 cam.near=.16;cam.far=1550
 const mats=[],maps=[],free=[],loader=new T.TextureLoader();T.Cache.enabled=true
 // The generated base layer keeps terrain and buildings legible before a
 // network texture has decoded. TextureLoader replaces the canvas in place.
 function tex(name){
  const t=loader.load(name+'.webp',t=>{t.dispose();t.needsUpdate=true})
  if(!t.image){
   const c=document.createElement('canvas');c.width=96;c.height=96
   let g=c.getContext('2d')
   if(name.startsWith('sky')){
    const grad=g.createLinearGradient(0,0,0,96)
    grad.addColorStop(0,'#'+color(top).getHexString());grad.addColorStop(1,'#'+color(fog).getHexString());g.fillStyle=grad
   }else if(name.startsWith('rock'))g.fillStyle=['#837571','#add3e3','#827c64','#cea372'][+name.slice(-1)]
   else g.fillStyle=night?'#25314d':'#bfb9aa'
   g.fillRect(0,0,96,96)
   if(name.startsWith('wall'))for(let j=0;j<8;j++)for(let l=0;l<8;l++){
    g.fillStyle=night?(noise(j*31+l)>.75?'#e7bb83':'#415072'):'#577486'
    g.fillRect(l*12+2,j*12+2,9,7)
   }
   t.image=c;t.needsUpdate=true
  }
  t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=1;maps.push(t);return t
 }
 function mat(opts){let m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,...opts});mats.push(m);return m}
  // Painted masonry replaces the commercial facade atlas in Geneva.
 function genevaFacade(n){
  return surface(512,512,g=>{
    const ground=night?['#89736a','#897b73','#897773','#8b8175']:['#d7b6a4','#bda893','#d5c6ac','#cdac97']
    g.fillStyle=ground[n];g.fillRect(0,0,512,512)
    for(let r=0;r<7;r++){
     g.fillStyle=night?'#bfac98':'#eeecd5';g.fillRect(0,r*73+62,512,5)
     g.fillStyle='#5f564f';g.fillRect(0,r*73+67,512,3)
     for(let c=0;c<8;c++){
      const x=c*64+14,y=r*73+9
      g.fillStyle=night?'#c9b6a0':'#ece3cc';g.fillRect(x-2,y-3,40,52)
      g.fillStyle='#1a2635';g.fillRect(x,y,36,45)
      g.fillStyle=night&&noise(c*74+r+n)>.38?'#ffce83':night?'#435674':'#586983'
      g.fillRect(x+3,y+3,30,40)
      g.fillStyle='#342e30';g.fillRect(x+16,y,3,45);g.fillRect(x,y+14,35,3)
      g.fillStyle=n%2?'#365454':'#494450'
      for(let j of [-1,1])g.fillRect(x+13+j*25,y,10,46)
     }
    }
  })
 }
 mat({});for(let i=0;i<4;i++)mat({map:last?genevaFacade(i):tex('wall'+i)})
 const sm=tex('sky'+sky);sm.wrapT=T.ClampToEdgeWrapping;sm.wrapS=T.MirroredRepeatWrapping;sm.repeat.set(sky===2?1.16:1.64,1);sm.offset.x=sky===2?.055:-.09
 const dome=new T.Mesh(new T.CylinderGeometry(820,820,870,64,1,true),new T.MeshBasicMaterial({map:sm,side:T.BackSide,fog:false,depthWrite:false}))
 dome.renderOrder=4;scene.add(dome)
 dome.material.onBeforeCompile=shader=>{
  shader.uniforms.haze={value:scene.fog.color}
  shader.fragmentShader='uniform vec3 haze;\n'+shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb=mix(haze,diffuseColor.rgb,smoothstep(.034,.204,vMapUv.y));')
 }
 const signs=['九龍','飛行','天星','夜航','南風','茶座','東亞','海運','雲端','電器','緊急','風雨','OSAKA','SOL','GENÈVE','新港']
 function surface(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d',{willReadFrequently:w===1024}));let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;maps.push(t);return t}
 const logo=surface(last?16:1024,last?16:1024,g=>{
  if(last)return
  for(let j=0;j<16;j++){let a=j%8*128,b=floor(j/8)*512,ink=pick(['#ff345e','#03f9ff','#ffb348','#f563ff','#affff9'],j)
  g.fillStyle='#15162e';g.fillRect(a,b,128,512);g.strokeStyle=ink;g.shadowColor=ink;g.lineWidth=6;g.shadowBlur=15;g.strokeRect(a+7,b+7,114,498)
  let word=signs[j],latin=['KOWLOON','AIR','STAR','NIGHT','WIND','TEA','EAST','PORT','CLOUD','VOLT','S.O.S','RAIN','OSAKA','SOL','GENÈVE','PIER'][j]
  g.fillStyle='#fff8e9';g.font='bold 87px sans-serif';g.textAlign='center';g.textBaseline='middle'
  let cjk=j<12||j===15
  // Test an actual glyph raster. Missing fonts can render a zero-width box.
  let supported=false
  if(cjk){
   if(g.getImageData){
    g.shadowBlur=0;g.fillText(word[0],a+64,b+150)
    let p=g.getImageData(a+27,b+109,74,82).data,n=0
    if(p)for(let m=0;m<p.length;m+=4)if(p[m]>195)n++
    supported=n>500
    g.fillStyle='#15162e';g.fillRect(a+14,b+92,100,122);g.fillStyle='#fff8e9';g.shadowBlur=15
   }
  }
  let label=supported?word:latin
  g.font='bold '+min(85,350/label.length)+'px sans-serif'
  ;[...label].forEach((v,i)=>{g.fillText(v,a+64,b+82+(i+.5)*337/label.length)})
  g.fillStyle=ink;g.fillRect(a+26,b+69,76,4);g.fillRect(a+26,b+434,76,4)
  g.font='bold 24px sans-serif';g.fillText(supported?latin:'HK '+(j+1),a+64,b+466,104)
  for(let i of [-1,0,1])g.fillRect(a+57+i*24,b+33,13,13)
  }
 });mat({map:logo})
 // Indexed batches keep thousands of architectural details out of the draw loop.
 const cache=new Map()
 function rgb(c){if(!cache.has(c))cache.set(c,color(c));return cache.get(c)}
 function batch(){
  const parts={}
  function quad(A,B,C,D,c,sh=1,m=0,u=1,v=1,ox=0,oy=0){
   let a=parts[m]||(parts[m]={p:[],c:[],u:[],i:[]}),n=a.p.length/3,Q=rgb(c)
   a.p.push(...A,...B,...C,...D);for(let k=0;k<4;k++)a.c.push(Q.r*sh,Q.g*sh,Q.b*sh)
   a.i.push(n,n+1,n+2,n,n+2,n+3);a.u.push(ox,oy,ox+u,oy,ox+u,oy+v,ox,oy+v)
  }
  function box(X,Y,Z,w,h,d,c,m=0,sh=1){
   let a=X-w/2,b=X+w/2,l=Y-h/2,r=Y+h/2,j=Z-d/2,k=Z+d/2,H=max(.25,h/36)
   quad([a,l,k],[b,l,k],[b,r,k],[a,r,k],c,.88*sh,m,w/23,H)
   quad([b,l,j],[a,l,j],[a,r,j],[b,r,j],c,.65*sh,m,w/23,H)
   quad([a,l,j],[a,l,k],[a,r,k],[a,r,j],c,.59*sh,m,d/23,H)
   quad([b,l,k],[b,l,j],[b,r,j],[b,r,k],c,.78*sh,m,d/23,H)
   quad([a,r,j],[a,r,k],[b,r,k],[b,r,j],m?steel:c,1.15*sh)
   quad([b,l,j],[b,l,k],[a,l,k],[a,l,j],m?steel:c,.35*sh)
  }
  function beam(A,B,w,c){
   let a=new V(...A),b=new V(...B),n=b.clone().sub(a).normalize(),u=n.clone().cross(abs(n.y)>.93?vec(1,0,0):vec(0,1,0)).normalize().multiplyScalar(w/2),v=n.clone().cross(u)
   const q=(p,i,j)=>p.clone().addScaledVector(u,i).addScaledVector(v,j).toArray()
   for(let k of [-1,1]){
    quad(q(a,k,-1),q(b,k,-1),q(b,k,1),q(a,k,1),c,k===1?.76:.62)
    quad(q(a,-1,k),q(b,-1,k),q(b,1,k),q(a,1,k),c,k===1?.51:1)
   }
  }
  function done(parent=scene){
   let obj=new T.Group()
   for(let [k,p] of Object.entries(parts)){
    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p.p,3));g.setAttribute('color',new T.Float32BufferAttribute(p.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(p.u,2));g.setIndex(p.i)
    obj.add(new T.Mesh(g,mats[k]))
   }parent?.add(obj);return obj
  }return {box,quad,beam,done,offset:()=>parts[0]?.p.length||0}
 }
 const steel=night?0x28334e:storm?0x455965:0x687984, white=night?0x95aaca:0xdce1d7,red=0xff4827,amber=0xffbd58,cyan=0x49f7ff,navy=0x142131
 const lamp=night?cyan:amber,shipRed=0xb4412e,goldTint=0xffb736,ironTint=0x475364
 const bright=night?.85:storm?.7:1
 function tower(B,X,Z,w,d,h,n,k){
  let {box,quad,beam}=B,mt=night?1+n%2:3+(k==='town'?0:n%2),trim=pick([cyan,red,0xff7bd1,amber,0xacf7ff],n)
  box(X,h/2-1,Z,w,h+2,d,0xffffff,mt,bright*(.73+rand()*.28))
  if(h>28){
   box(X,h+1.5,Z,w*.6,3,d*.5,steel)
   if(n%3===0){
    box(X,h+3.5,Z,w*.33,1.4,d*.24,navy)
    for(let r of [-1,1])box(X+w*r*.12,h+4.5,Z,1,.38,2,white)
   }
  }
  if(h>72){box(X,h+8,Z,.26,14,.26,steel);box(X,h+15,Z,.58,.45,.58,red)}
  if(n%2===1)box(X,h-.3,Z,w+.25,.48,d+.25,night&&!last?trim:white)
  if(k==='town'){
    box(X,.48,Z,w+1,.65,d+1,0x62554d)
    for(let side of [-1,1]){
     let edge=X+side*(w*.5+.7),u=Z-d*.5-.7,v=Z+d*.5+.7
     quad([edge,h,u],[edge,h,v],[X,h+4.7,v],[X,h+4.7,u],pick([0x904435,0x9c654c,0x574847],n),side===1?.72:1)
     for(let z of [u,v])quad([edge,h,z],[X,h,z],[X,h+4.7,z],[X,h+4.7,z],white)
    }
    box(X+w*.24,h+3,Z,1,5,1,steel)
  }
  if(night&&!last&&n%4!==0){
   let j=(n+id)%12,y=min(h-11,rand()*18+5),u=X-w*.42,b=Z+d/2+.36
   quad([u,y,b],[u+3.7,y,b],[u+3.7,y+14,b],[u,y+14,b],0xffffff,1.4,5,.123,.494,j%8/8+.001,j<8?.502:.002)
   box(X+w*.48,h*.5,Z+d*.501,.25,h,.25,trim)
   if(n%3===1)for(let v=1;v<5;v++)box(X,2*v,Z+d*.5,w,.15,.4,trim)
  }
 }
 function tree(B,X,Y,Z,h,palm){
  let {box,beam,quad}=B
  box(X,Y+h*.38,Z,.33,h*.76,.33,0x443937)
  for(let n=0;n<6;n++){
   let a=n*tau/6,dx=cos(a)*h*.47,dz=sin(a)*h*.47
   if(palm)quad([X,Y+h*.73,Z],[X+dx*.6-dz*.2,Y+h,Z+dz*.6+dx*.2],[X+dx,Y+h*.56,Z+dz],[X+dx*.6+dz*.2,Y+h*.9,Z+dz*.6-dx*.2],0x445c42,.6+n*.12)
   else for(let t=0;t<3;t++){
    let v=Y+h*(.22+.22*t),z=.71-t*.13,c=pick([0x284e49,0x3e614d,0x52785d],t)
    quad([X+dx*z,v,Z+dz*z],[X+cos(a+1.048)*h*.47*z,v+.02*h,Z+sin(a+1.048)*h*.47*z],[X+dx*.035,v+.39*h,Z+dz*.035],[X,v+.39*h,Z],c,.69+.3*sin(a))
   }
  }
 }
 function freighter(B,X,Z,q){
  let {box,beam}=B
  box(X,1,Z,20,5,86,navy);box(X,3.8,Z,20,.8,86,shipRed)
  for(let j=0;j<7;j++)for(let l=-1;l<=1;l++)for(let n=0;n<2;n++)box(X+l*5,5.7+3*n,Z-35+j*8,4.9,2.9,7.6,pick([0xa45437,0x2a6366,0xacada6,0x884135,0x315177],j+q+4*l+n))
  box(X,9,Z+30,15,11,13,white);box(X,14,Z+30,16,2,14,navy);box(X,15.6,Z+30,16,1,14,white)
  box(X,20,Z+30,.5,9,.5,steel);box(X,24,Z+30,4,.3,.4,red)
 }
 function crane(B,X,Z,dir,h){
  let {box,beam}=B,c=storm?0xbf4329:0xec7730
  for(let i of [-1,1]){
   for(let j of [-1,1])beam([X+i*7,0,Z+j*6],[X+i*5,h,Z+j*4],1.2,c)
   beam([X-7,3,Z+i*6],[X+5,h-1,Z+i*4],.65,c)
   beam([X+dir*5,h,Z+i*4],[X+dir*6,h+12,Z+i*4],1,c)
   beam([X+dir*6,h+12,Z+i*4],[X-dir*22,h,Z+i*4],.3,steel)
   box(X-dir*7,h,Z+i*4,40,1.6,1.4,c)
  }box(X-dir*21,h-3,Z,4,4,6,white);box(X-dir*22,h-10,Z,.18,15,.18,steel)
 }
 for(let j=0;j<4;j++)mat({map:tex('rock'+j)})
 // One repeating city block, including the clear-zone hatch and crosswalk.
 const street=surface(512,512,g=>{
  g.fillStyle=night?'#293043':'#858986';g.fillRect(0,0,512,512)
  g.fillStyle=night?'#121a2c':'#565e62';g.fillRect(0,179,512,149);g.fillRect(125,0,178,512)
  g.fillStyle=night?'#31384d':'#9b9a91'
  for(let l=0;l<16;l++)for(let q=0;q<16;q++){
   if(l>3&&l<10||q>4&&q<11)continue
   g.fillRect(l*32,q*32,30,30)
  }
  g.fillStyle=night?'#8b8994':'#dad4c7'
  for(let j=0;j<16;j++){
   g.fillRect(211,j*32,3,14);g.fillRect(j*32,252,14,3)
  }
  for(let j=0;j<8;j++)for(let k of [0,1]){
   g.fillRect(145+j*18,146+198*k,8,22)
   g.fillRect(96+215*k,192+j*17,20,9)
  }
  for(let l=0;l<1100;l++){
   g.fillStyle=l%2?'#00000012':'#ffffff14';g.fillRect(510*rand(),510*rand(),2,4)
  }
 })
 street.wrapS=street.wrapT=T.RepeatWrapping;mat({map:street})
 const panel=surface(256,256,g=>{
  g.fillStyle='#b8d4e6';g.fillRect(0,0,256,256)
  for(let j=0;j<4;j++)for(let l=0;l<8;l++){
   let grad=g.createLinearGradient(j*64,l*32,j*64+58,l*32+28)
   grad.addColorStop(0,'#719abd');grad.addColorStop(1,'#f2f6ff');g.fillStyle=grad
   g.fillRect(j*64+1,l*32+1,62,30)
  }
 })
 mat({map:panel})
 function ridge(B,i,d,k,f){
  let ice=id===13||k==='ice',sand=dry(k),cliff=k==='cliff', sc=sand?.42:f?1.7:1,mt=sand?9:ice?7:id===6||cliff||k==='pine'?8:6
  function node(l,h){
   let s=l*20,delta=(noise(l+20)-.5)*18,y=sc*(45+50*noise(floor(l/3))+18*sin(s/40)+delta)
   return [x(s)+d*(f?155:width(theme(s))+5)+d*([0,6,32,68,155][h]+noise(l+h)*10),[-3,y*.43,y*.7,y,y*.47][h],-s]
  }
  for(let l=i*8;l<(i+1)*8;l++)for(let h=0;h<4;h++){
   B.quad(node(l,h),node(l+1,h),node(l+1,h+1),node(l,h+1),0xffffff,(d===-1?.76:.99)*(.67+.1*h),mt,.21,.4,l*.21,h*.4)
  }
 }
 // Turned profiles keep the polygon count bounded even for curved objects.
 function lathe(B,X,Z,profile,c,n=10,m=0){
  for(let a=0;a<n;a++){
   let pt=(q,j)=>[X+cos(q*tau/n)*profile[j][1],profile[j][0],Z+sin(q*tau/n)*profile[j][1]]
   for(let j=0;j<profile.length-1;j++)
    B.quad(pt(a,j),pt(a+1,j),pt(a+1,j+1),pt(a,j+1),profile[j][2]||c,.73+.26*sin((a+.5)*tau/n),m,1.4/n,.4,a*1.4/n,j*.4)
  }
 }
 function district(B,i,k,moving){
  const {box,quad,beam}=B,s=i*160+88,Z=-s,a=x(s),d=(i%2?1:-1),r=width(k),X=a+d*r
  const stone=0xdbccb1,iron=0x354756,ink=0x253449,ice=0xd7fbff,gold=0xffb85d,clay=0xb75431
  const ring=(b,x,y,z,r,w,c,n=20)=>{
   for(let j=0;j<n;j++){
    let p=(l,q)=>[x+cos(l*tau/n)*q,y+sin(l*tau/n)*q,z]
    b.quad(p(j,r),p(j+1,r),p(j+1,r-w),p(j,r-w),c)
   }
  }
  const make=(b,x,y,z,step,limit=335)=>{
   const obj=b.done(null);obj.position.set(x,y,z);moving.push({obj,step,limit})
  }
  function turbine(x0,h,z0){
   lathe(B,x0,z0,[[-2,2],[h,1]],white,7)
   box(x0,h,z0,3,3,6,white);box(x0,h,z0-3,1,.6,1,red)
   let b=batch()
   for(let l=0;l<3;l++){
    let p=(r,q)=>[r*cos(l*tau/3)-q*sin(l*tau/3),r*sin(l*tau/3)+q*cos(l*tau/3),0]
    b.quad(p(0,-.5),p(7,-1.8),p(28,-.3),p(0,.9),white)
    b.quad(p(26,-.5),p(29,-.45),p(29,.1),p(26,.26),red)
   }
   make(b,x0,h,z0+3,(o,t)=>o.rotation.z=i+.91*t)
  }
  function beacon(x0,z0,y){
   lathe(B,x0,z0,[[-3,11,iron],[3,10],[5,6],[15,5,red],[20,4.5],[26,4,iron],[26.6,5],[27.2,5],[27.3,3.6,0xffdc87],[31,3.6,red],[31.5,5,red],[35,.3]],stone,12)
   box(x0,36,z0,.25,4,.25,iron)
   for(let j=0;j<8;j++)box(x0+3.55*cos(j*PI/4),29.2,z0+3.55*sin(j*PI/4),.37,4,.37,iron)
  }
  if(k==='city'||k==='tower'){
   // Cross-braced towers and stepped observation spires.
   let U=a+d*61
   if(i%3===0){
    for(let l=0;l<3;l++)box(U+10*d*l,52+18*l,Z-6*l,17,104+36*l,29,0xffffff,night?1:4)
    for(let l=0;l<5;l++){
     beam([U-8*d,l*26,Z+15],[U+8*d,(l+1)*26,Z+15],.87,cyan)
     beam([U+8*d,l*26,Z+15],[U-8*d,(l+1)*26,Z+15],.68,white)
    }
    for(let q=0;q<2;q++)box(U+19*d,191,Z-17+9*q,.57,32,1,white)
   }else{
    lathe(B,U,Z,[[0,13],[81,9],[82,16,night?cyan:amber],[84,16],[91,12],[99,5]],white,12,night?2:3)
    lathe(B,U,Z,[[98,4],[117,2,red],[119,2],[144,.4]],white,8)
   }
   if(k==='city'&&i%4===0){
    const b=batch()
    for(let l of [-1,1]){
     b.box(4*l,0,0,7,3.25,2.6,0x317e73)
     b.box(4*l,.56,0,7.1,1.22,2.66,ink)
     for(let j=-3;j<4;j++)b.box(4*l+j,.5,0,.83,.86,2.7,j===3?amber:0x7fadb9)
     b.beam([3*l,1.6,0],[4*l,2.6,0],.12,navy)
     b.beam([4*l,2.6,0],[3*l,3.6,0],.12,navy)
    }
    let H=alt(s)+20
    box(a,H,Z,45,1.3,5,steel);box(a,H+5.95,Z,47,.12,.12,steel)
    for(let l of [-1,1])box(a+18*l,H/2,Z,1.2,H,3.1,steel)
    make(b,a,H+2.4,Z,(o,t)=>o.position.x=a+31*sin((t-timeAt(s)+.91)*.49))
   }
  }
  if(k==='casino'){
   const U=a+d*45
   if(i%7===1){
    for(let v of [-1,1])beam([U+v*19,0,Z],[U,48,Z],2,stone)
    const b=batch()
    for(let z of [-3,3])ring(b,0,0,z,36,1.3,0xffb269,32)
    for(let j=0;j<16;j++){
     let L=j*PI/8,u=cos(L)*35,v=sin(L)*35
     b.beam([0,0,0],[u,v,0],.34,0xffde93)
     b.box(u,v,0,3.5,3.5,7,0xff4683);b.box(u,v,0,3.68,2.52,7.05,navy)
    }
    make(b,U,48,Z,(o,t)=>o.rotation.z=.078*t)
   }else{
    lathe(B,U,Z,[[0,16],[35,10],[57,14],[82,25],[86,23],[96,15]],white,14,2)
    for(let j=0;j<12;j++){
     const p=(r,y)=>[U+r*cos(j*PI/6),y,Z+r*sin(j*PI/6)]
     beam(p(10.5,35),p(26,83),1.1,gold);beam(p(26,83),p(2,109),.64,0xff63a7)
    }
   }
  }
  if((k==='bay'||k==='bridge'||k==='cause')&&id<4&&i%5===2){
   let U=a+d*64
   if(i%3===1)beacon(U,Z)
   else{
    // Island convention centre with overlapping shell roofs.
    box(U,2,Z,61,6,40,iron);box(U,8,Z,56,7,35,0xffffff,night?1:4)
    for(let q=-1;q<2;q++)for(let j=0;j<7;j++){
     let pt=(u,v)=>[U+q*13+u*20-10,12+sin(u*PI)*(v?19:6),Z+(v?22:-22)]
     quad(pt(j/7,0),pt((j+1)/7,0),pt((j+1)/7,1),pt(j/7,1),white,.8+.25*sin(j*.55))
    }
   }
  }
  if((k==='factory'||k==='port')&&i%3!==1){
   const U=a+d*(r+26)
   if(k==='factory'){
    lathe(B,U,Z,[[-3,18],[10,16],[36,9],[49,10],[63,13,red],[66,13,white],[66,11,navy],[59,10]],stone,14)
    for(let j of [-1,1]){
     beam([U+j*9,7,Z+14],[U+j*9,26,Z+14],2.4,steel)
     beam([U+j*9,26,Z+14],[U,26,Z+8],2.4,steel)
    }
   }
   // Suspended spreader with trolley, wire rope and cargo.
   let b=batch(),h=40
   box(a+d*27,h,Z,37,2,6,clay)
   for(let q of [-1,1]){
    beam([a+d*41,0,Z+q*10],[a+d*41,h,Z+q*2],2,clay)
    beam([a+d*41,h+11,Z+q*2],[a+d*9,h,Z+q*2],.6,steel)
    b.beam([q*2.8,0,0],[q*2.8,13,0],.16,iron)
   }
   box(a+d*41,44,Z,2,15,5,clay)
   b.box(0,13.6,0,7,1.7,6,iron);b.box(0,0,0,11.6,4,4.8,0x228b92)
   for(let j=-5;j<=5;j++)b.box(j,0,2.45,.16,3.8,.13,0x51acaf)
   make(b,a,25,Z,(o,t)=>{o.position.x=a+d*(22+6.8*sin(t*.76));o.rotation.z=.065*sin(2*t)})
  }
  if(id===6&&i%3!==0){
   let U=a+d*max(15,r-5)
   box(U,2,Z,12,6,17,iron)
   if(i%3===1){
    for(let j of [-1,1]){
     lathe(B,U,Z+j*5,[[4,1.12],[7,1.12,clay],[18,.77,ink],[19,.92]],ink,8)
     beam([U,14,Z+j*4],[U,18,Z+j*10],.85,clay)
    }
    box(U,17,Z,1.7,1.5,20,red);box(U,18.2,Z,2.3,.8,22,ink)
    box(U,14,Z,1,1,16,clay);box(U,15.75,Z,1.25,2.4,2.3,gold)
   }else{
    for(let j of [-1,1])for(let q of [-1,1])box(U+j*3,10,Z+q*4,.65,11,.65,clay)
    for(let l=0;l<3;l++)for(let j of [-1,1]){
     const p=(n,f)=>[U+j*(6-l-n),14+5*l+n*.86+(n?0:1),Z+f*(6-l-n*.4)]
     for(let n=0;n<4;n++)quad(p(n,-1),p(n,1),p(n+1,1),p(n+1,-1),n?ink:clay,j>0?1:.62)
     box(U,18+l*5,Z,5-l,3,5-l,clay)
    }
    lathe(B,U,Z,[[7,2.3],[8,1.7],[11,1.5],[12,.33],[15,.3]],0xaf8548,10)
   }
  }
  if(dry(k)){
   if(i%3!==0)turbine(a+d*58,49,Z)
   else{
    let U=a+d*31
    box(U,10,Z,15,21,14,0xb87242)
    for(let l=-3;l<=3;l++)box(U+l*2,21,Z,1.1,2,14,0xc98950)
    lathe(B,U,Z,[[21,6],[23,6],[25,4],[27,1],[29,.25]],0x438d91,12)
    for(let l=-2;l<=2;l++)box(U+l*2,14,Z+7.1,.7,4,.2,iron)
   }
   if(k==='solar'){
    let b=batch()
    for(let l=0;l<5;l++){
     let u=9+l*4
     b.box(u*d,0,0,3.85,.19,12,0x5384b3)
     b.box(u*d,.12,0,.12,.1,12,white)
    }
    make(b,a,6,Z,(o,t)=>{o.rotation.x=.67*sin(t*.7+i)})
   }
  }
  if(k==='cliff'&&i%4===0){
   if(i%3===1)beacon(a+54,Z)
   else{
    let U=a+65
    for(let j=0;j<16;j++){
     const p=(l,n,z)=>[U+cos(l*PI/16)*(n?37:20),-2+sin(l*PI/16)*(n?58+6*sin(l*5):35),Z+z*(n?11:7)]
     for(let q of [-1,1])quad(p(j,0,q),p(j+1,0,q),p(j+1,1,q),p(j,1,q),stone,.9+.11*sin(j),8,.34,.5,j*.34,0)
     for(let n of [0,1])quad(p(j,n,-1),p(j+1,n,-1),p(j+1,n,1),p(j,n,1),stone,n?1:.39,8,.34,.5,j*.34,.51)
    }
   }
  }
  if((k==='ship'||k==='bay')&&id>=9&&i%5===0){
   let U=a-d*42
   if(id===11||id===15){
    lathe(B,U,Z,[[-1,6],[1,6],[1.2,1],[36,1.7],[61,4],[73,.3]],ice,8)
    for(let j=0;j<17;j++){
     const p=v=>[U+v*v*12*cos(j*2.4),67-68*v*v+sin(j)*5,Z+v*11*sin(j*2.4)]
     for(let l=0;l<3;l++)beam(p(l/3),p((l+1)/3),.55,ice)
    }
   }else turbine(U,53,Z)
  }
  if(k==='town'&&id>=11&&i%5===2){
   let U=a+d*36
   if(i%3===0){
    box(U,19,Z,12,39,12,stone)
    lathe(B,U,Z,[[38,9],[39,9],[47,5],[50,5],[66,.2]],0x3f625f,8)
    ring(B,U,31,Z+6.15,4.9,.7,ink)
    for(let j=0;j<12;j++)box(U+3.6*sin(j*PI/6),31+3.6*cos(j*PI/6),Z+6.12,.38,.38,.22,navy)
    beam([U,31,Z+6.3],[U+3,32,Z+6.3],.38,ink);beam([U,31,Z+6.3],[U-1,33,Z+6.3],.52,ink)
    box(U,66,Z,.33,6,.3,gold)
   }else{
    box(U,10,Z,26,21,26,stone);box(U,20,Z,29,2,29,white)
    lathe(B,U,Z,[[21,10],[24,10],[29,8],[32,5],[34,1],[37,1]],0x55958c,12)
    for(let j=-4;j<=4;j++){
     box(U+j*3,11,Z+13,1.3,19,2.4,white)
     box(U+j*3,17,Z+13,2,1.6,3,stone)
    }
   }
  }
  if(k==='snow'&&i%3===2){
   // Survey station anchored to a snow shelf, with an anemometer mast.
   let U=a+d*26
   lathe(B,U,Z,[[-2,16],[6,11],[7,10],[7,.01]],ice,10)
   box(U,9,Z,9.5,4,7,0xff6741);box(U,10,Z,9.7,1.4,7.3,ink)
   box(U,11.4,Z,10,.9,7.9,white);box(U,18,Z,.23,13,.23,steel)
   for(let q of [-1,1])beam([U+q*4.2,11.6,Z],[U,20,Z],.11,steel)
   let b=batch()
   for(let j=0;j<3;j++){
    let r=cos(j*tau/3),z=sin(j*tau/3)
    b.beam([0,0,0],[r*2,0,z*2],.11,steel);b.box(r*2,0,z*2,.68,.63,.68,amber)
   }
   make(b,U,24.5,Z,(o,t)=>o.rotation.y=t*4,215)
  }
  if(k==='ice'&&id===13&&section(s)===4){
   // The uphill face shears away in slabs as the pilot approaches.
   let U=a+d*41
   for(let j=0;j<3;j++){
    let b=batch(),h=13+j*4
    for(let l=0;l<5;l++){
     let p=(n,r)=>[cos(n*tau/5)*(r?3:5),r?h*(.96+.18*sin(n*tau/5)):0,sin(n*tau/5)*4]
     b.quad(p(l,0),p(l+1,0),p(l+1,1),p(l,1),ice,1,7,.24,.51,l*.24,.01)
     b.quad(p(l,1),p(l+1,1),[.8,h+3,0],[.8,h+3,0],ice,.72+.09*l)
    }
    make(b,U,16,Z+7*j,(o,t)=>{
     let f=ease((t-timeAt(s)+2.8-j*.38)/2.3)
     o.position.y=16-26*f*f;o.rotation.z=d*.53*f;o.rotation.x=.33*f
    },265)
   }
  }
  if(k==='dam'||k==='falls'){
   // A recirculating sheet of spray drifts away from the impact basin.
   let b=batch(),U=a+d*(k==='dam'?14:24)
   for(let j=0;j<22;j++){
    let r=rand()*4,h=rand()*2.5,z=rand()*10-5
    b.quad([r,h,z],[r+.96,h,z],[r+.71,h+.82,z],[r+.36,h+.92,z],ice,.66+.31*rand())
   }
   if(k==='dam'||i%2===Number(d>0))make(b,U,.63,Z,(o,t)=>{
    o.position.x=U+sin(t*3.2);o.scale.y=1+.49*sin(t*5+i);o.rotation.y=.3*sin(t*4)
   },170)
  }
  if(k==='town'&&id===15&&i%2===0){
   // Rotating warning beacons mark the near quay.
   const U=a-d*21
   box(U,3,Z,.26,6,.26,iron)
   for(let q of [-1,1])beam([U,5.4,Z],[U+q*1.4,6.3,Z],.17,iron)
   let b=batch()
   b.box(0,0,0,3.22,.44,.5,amber)
   for(let q of [-1,1])b.box(q*1.31,.31,0,.44,.36,.44,red)
   make(b,U,6.43,Z,(o,t)=>{o.rotation.y=t*1.94;o.position.y=6.43+.14*sin(t*4.2)},235)
  }
  if(id===13&&i%4===0){
   let H=alt(s)+45
   for(let v of [-1,1]){
    const line=x=>H+8*(x/36)**2
    for(let j=-4;j<4;j++)beam([a+j*9,line(j*9),Z+v],[a+(j+1)*9,line((j+1)*9),Z+v],.14,iron)
    box(a+36*v,(H+8)/2,Z,2,H+8,4,steel)
   }
   let b=batch()
   b.box(0,-4,0,5,2,4,red);b.box(0,-2,0,5,2,4,ink);b.box(0,-.75,0,5.4,.5,4.4,white)
   for(let j=-2;j<=2;j++)b.box(j,-2,0,.16,2,4.1,white)
   for(let v of [-1,1])b.beam([v*1.8,-1,0],[0,4,0],.25,iron)
   make(b,a,H-4,Z,(o,t)=>{let v=31*sin(t*.24);o.position.x=a+v;o.position.y=H-4+8*(v/36)**2;o.rotation.z=.1*sin(t*2)})
  }
  if(k==='dam'){
   const U=a+d*22
   for(let j=0;j<7;j++){
    let p=(n,q)=>[U-d*(10*(n/7)**2),43*(1-(n/7)**1.5),Z+q*(6+n*.32)]
    quad(p(j,-1),p(j,1),p(j+1,1),p(j+1,-1),0x93d8e6,.66+j*.067)
    beam(p(j,1),p(j+1,1),.7,ice)
   }
   box(U,49,Z,12,11,16,white);box(U,52,Z,12.5,3,16.6,ink);box(U,55,Z,14,.75,17,clay)
   box(U,60,Z,.22,12,.22,steel);box(U,66,Z,.65,.6,.65,red)
  }
 }
 function segment(i){
  if(bypass){
   const empty=new T.Group()
   empty.userData={fine:{visible:false},moving:[]}
   return empty
  }
  seed=(i*4439+id*971+66734)>>>0
  let B=batch(),detail=batch(),moving=[],{box,beam,quad}=B,S=i*160,k=theme(S+80),w=width(k)
  const wet=road(k),harbor=['port','ship','factory'].includes(k),sand=dry(k),hill=alpine(k)
  function strip(s,r,l,y,c,L=10){quad([x(s)+l,y,-s],[x(s)+r,y,-s],[x(s+L)+r,y,-s-L],[x(s+L)+l,y,-s-L],c)}
  for(let j=0;j<16;j++){
   let s=S+j*10,X=x(s)
   if(wet){
    for(let d of [-1,1]){
     if(k==='bridge'||k==='cause'){
      box(X+d*10.3,-1.07,-s,.48,2.16,.6,steel)
      beam([X+10.4*d,-.32,-s],[x(s+10)+10.4*d,-.32,-s-10],.6,steel)
     }
     strip(s,9.8*d,9.45*d,.06,amber);strip(s,4.75*d,4.59*d,.07,white,5)
     beam([X+10.3*d,.5,-s],[x(s+10)+10.3*d,.5,-s-10],.65,steel)
     beam([X+10.3*d,.96,-s],[x(s+10)+10.3*d,.96,-s-10],.11,j%2?lamp:red)
     if(j%4===0){
      box(X+10.6*d,4,-s,.2,8,.2,steel);beam([X+10.6*d,8,-s],[X+8*d,9,-s],.2,steel);box(X+8*d,8.95,-s,1,.21,.5,lamp)
     }
    }strip(s,.09,-.09,.1,white)
   }
   if(k==='town'||harbor||k==='city'||k==='tower'||k==='casino'){
    for(let d of [-1,1]){
     let bank=wet?11:k==='ship'?97:w-6
     quad([X+d*bank,.15,-s],[X+d*340,.15,-s],[x(s+10)+d*340,.15,-s-10],[x(s+10)+d*bank,.15,-s-10],0xffffff,1,10,(340-bank)/40,.25,0,j*.25)
     beam([X+d*bank,.3,-s],[x(s+10)+d*bank,.3,-s-10],.46,white)
     if(k==='city'||k==='tower'){
      const {box,quad}=detail
      let L=X+d*(bank+4.5),col=pick([0xff993f,0x65f3ff,0xff4778,0xe6c9ff],i+j+2*d)
      box(L,1.92,-s,4,3.7,9.87,steel)
      box(L,1.96,-s,4.12,2.3,8.6,0xffffff,2,.45)
      box(L,3.34,-s,5.15,.35,9.4,col)
      box(L,4.04,-s,4.8,.7,9.97,navy)
      if(j%3===1){
        let q=1+((j+i*7+90+5*d)%11),r=X+d*12.9
        quad([r-1.16,3,-s+1],[r+1.16,3,-s+1],[r+1.16,12,-s+1],[r-1.16,12,-s+1],0xffffff,1.3,5,.123,.494,q%8/8+.001,q<8?.502:.002)
        box(r,7.5,-s+.8,2.45,9.1,.25,navy)
      }
     }else if(k==='town'&&id===15){
      const {box,quad}=detail
      let H=X+d*(bank+2.5),fabric=pick([0xb32124,0xee4936,0xd87832,0x27625a],j+i)
      box(H,.82,-s,3.76,1.5,7.6,0xa46847)
      for(let r of [-1,1])for(let a of [-1,1])box(H+1.65*r,2,-s+a*3.57,.12,4,.12,steel)
      for(let r of [-1,1]){
       quad([H,4.92,-s-4],[H,4.92,-s+4],[H+2.37*r,3.73,-s+4],[H+2.37*r,3.73,-s-4],fabric)
       box(H+2.37*r,3.56,-s,.12,.38,8,fabric)
      }
      for(let a of [-1,0,1])box(H-1.87*d,3.21,-s+a*2.53,.28,.39,.39,finale===4?steel:0xffde7c)
      for(let l=0;l<6;l++)box(H,1.7,-s+1.1*l-2.76,2,.4,.95,pick([amber,0xb34524,0x628940,0xcd8437],l+j))
     }else if(k==='town')tree(B,X+d*(bank+1.2),.5,-s,5+rand()*4,id===9)
    }
   }
   if((k==='bridge'||k==='cause'||k==='bay')&&id!==10){
    let r=k==='bay'?126:110
    for(let d of [-1,1]){
     strip(s,d*340,d*r,.14,steel)
     beam([X+d*r,.5,-s],[x(s+10)+d*r,.5,-s-10],.78,white)
    }
   }
   if(k==='bridge'||k==='cause'){
    for(let d of [-1,1]){
     let H=j=>6+47*((j-8)/8)**2
     beam([X+d*13,H(j),-s],[x(s+10)+d*13,H(j+1),-s-10],.62,white)
     box(X+d*13,H(j)/2,-s,.18,H(j),.18,white)
     box(X+d*13,H(j),-s,.48,.48,.48,amber)
     if(!j){box(X+d*13,30,-s,3.6,64,4.2,white);box(X+d*13,63,-s,1,.6,1,red)}
    }
    if(!j&&(alt(s)<30||alt(s)>66)){
      box(X,54,-s,26,2,4,white)
      for(let d of [-1,1])beam([X+13*d,62,-s],[X,54,-s],.81,white)
     }
   }
  }
  for(let d of [-1,1]){
   if((hill||sand)&&!(k==='cliff'&&d>0)){
    ridge(B,i,d,k,false);ridge(B,i,d,k,true)
    if(k==='pine'||k==='falls'||k==='oasis'||k==='rift'){
     for(let l=0;l<16;l++){
      let p=(q,r)=>{
       let z=S+q*10
       return [x(z)+d*(w-7+[0,5,36][r]+1.2*sin(z*.15)),[-1.3,1.9+noise(z)*1.6,5][r],-z]
      }
      for(let j of [0,1])quad(p(l,j),p(l+1,j),p(l+1,j+1),p(l,j+1),0xffffff,.67+j*.2,k==='oasis'?9:8,.31,j?.54:.24,l*.31,0)
     }
    }
    if(k==='falls'&&i%2===Number(d>0)){
     let s=S+70,X=x(s)+d*24
     for(let m=0;m<13;m++){
      let y=40+rand()*13,z=-s-m*1.35
      beam([X,.1,z],[X+9*d,y,z],1.65,pick([0xe8ffff,0xaedaea,0xcce9ed],m));box(X-1*d,1,z,6,rand()*3,2,0xe3fafa)
     }
    }
    if(k==='pine'||k==='falls'||k==='oasis'||k==='rift'){
     for(let j=0;j<25;j++){
      let s=S+160*rand();tree(j%2?detail:B,x(s)+d*(w-4+rand()*7),-1,-s,5+rand()*20,sand)
     }
    }
    if(k==='solar'){
     for(let j=0;j<10;j++)for(let l=0;l<5;l++){
      let s=S+j*16,X=x(s+7)+d*(20+l*7)
      box(X,2,-s,.6,5,.6,steel)
      quad([X-3,3,-s],[X+3,6,-s],[X+3,6,-s-14],[X-3,3,-s-14],pick([0x8bc6f2,0x4e608f,0xffcc9e,0x527aa3],j+l),1,11)
     }
     if(i%2===0){
      let s=S+70,X=x(s)+d*39
      lathe(B,X,-s,[[-1,5.5],[55,3.4],[80,3.2,steel],[82,6,0xffedb2],[93,5.5,amber],[94,6,steel],[95,.1]],white,8)
      box(X,99,-s,.48,9,.48,white)
      for(let q of [-1,1])beam([X+4.5*q,77,-s],[X+6*q,85,-s],.6,steel)
     }
    }
    if(k==='dam'||k==='ice'||k==='snow'){
     let s=S+82,X=x(s)+d*18
     if(k==='dam'){
      box(X+20*d,22,-s,45,46,18,steel)
      for(let j=0;j<6;j++){box(X+j*d*6,24,-s,2,53,24,white);box(X+j*d*6,51,-s,.6,.6,.6,red)}
      beam([X,46,-s],[X+30*d,46,-s],2,amber)
     }else{
      for(let j=0;j<17;j++){
       let z=S+rand()*160,l=x(z)+(w*.76+rand()*12)*d,h=4+rand()*23
       let r=2+rand()*5
       for(let m=0;m<5;m++){
        const point=(n,v)=>[l+r*cos(n*tau/5)*(v?.46:1)+v*1.75,v?h*(.75+.21*sin(n*tau/5)):-3,-z+r*sin(n*tau/5)]
        quad(point(m,0),point(m+1,0),point(m+1,1),point(m,1),0xbbeaff,.65+m*.12,7,.19,.44,m*.18,.12)
        quad(point(m,1),point(m+1,1),[l+1,h,-z],[l+1,h,-z],0xe4f8ff,.82+m*.05,7,.12,.24)
       }
      }
     }
    }
    if(k==='dam'||k==='rift'||k==='snow'){
     let s=S+60,X=x(s)+d*19
     for(let j of [-1,1]){
      beam([X+5*j,0,-s],[X,53,-s],1,steel)
      for(let l=0;l<4;l++)beam([X+j*(5-l),l*10,-s],[X-j*(4-l),l*10+10,-s],.42,steel)
     }box(X,46,-s,14,1,1,steel);box(X,53,-s,9,.8,.8,red)
     for(let j=0;j<8;j++){let z=s+j*20;beam([x(z)+d*19,46-8*sin(j*PI/8),-z],[x(z+20)+d*19,46-8*sin((j+1)*PI/8),-z-20],.14,navy)}
    }
   }else if(!hill){
    if(harbor&&k!=='ship'){
     for(let j=0;j<7;j++){
      let s=S+j*23,X=x(s)+d*(w+8)
      if(k==='port'){
       for(let l=0;l<3;l++)for(let h=0;h<2+(j%3);h++)box(X+l*d*6,h*3+1.5,-s,5.8,2.94,20,pick([0xbd482e,0x344d66,0x448686,0xa49f87,0xaf7c3e],j+l*2+h+i))
      }else{
       for(let h=0;h<3;h++){box(X+h*d*6,8,-s,5.8,16,16,white);box(X+h*d*6,11,-s,6,2,16.2,red);box(X+h*d*6,7,-s,6.17,4,16.25,0xe1dccc,4,.5);box(X+h*d*6,2,-s,6.05,3,16.15,steel)}
       if(j%3===0){box(X,28,-s,4,57,4,steel);for(let h=0;h<5;h++)box(X,56-h*5,-s,4.2,2,4.2,red)}
      }
     }
     crane(B,x(S+50)+d*(w+22),-S-50,d,34+rand()*12)
    }
    if((k==='ship'&&i%3===0||k==='bay'&&i%5===0&&id<11)&&d!==(i%2?1:-1))freighter(B,x(S+80)+d*(71+rand()*7),-S-80,i)
    if(['tower','town','city','casino'].includes(k)){
     for(let j=0;j<7;j++){
      let s=S+j*23+9,n=floor(rand()*400),wide=13+rand()*12,h=k==='town'?8+rand()*20:22+rand()*(k==='tower'?134:74)
      if(!last&&d===(i%2?1:-1)&&abs(j-3)<2&&(k==='casino'||k==='town'||i%3===0))continue
      tower(B,x(s)+d*(w+wide/2+5),-s,wide,18,h,n,k)
     }
    }
    if(!(id===10&&k==='bay'))for(let j=0;j<7;j++){
     let s=S+rand()*160,h=15+rand()*(k==='town'?48:146),r=k==='ship'?136:harbor?64:k==='town'?61:wet&&k!=='bridge'&&k!=='cause'?55:165
     tower(B,x(s)+d*(r+rand()*137),-s,16+rand()*26,20+rand()*18,h,floor(rand()*60),k)
    }
   }
  }
  if(!last&&!hill&&!sand&&i%4===1&&k!=='bridge'&&k!=='city'&&k!=='bay'&&k!=='ship'){
   let s=S+80,X=x(s),Y=alt(s)+24
   if(k==='bay'||k==='ship')Y+=15
   for(let d of [-1,1]){
    box(X+d*19,Y*.5,-s,2,Y,3,steel);beam([X+d*19,Y-9,-s],[X+d*10,Y,-s],1.4,white)
   }
   box(X,Y,-s,44,3,5,steel);box(X,Y+.5,-s+2.6,39,.38,.2,lamp);box(X,Y-1.2,-s+2.6,31,.24,.2,red)
  }
  if(!last)district(B,i,k,moving)
  const group=B.done(),fine=detail.done(group)
  for(const m of moving)group.add(m.obj)
  group.userData={fine,moving};return group
 }
 // Mirrored scene on wet surfaces, displaced by two wind-driven wave fields.
 const rt=new T.WebGLRenderTarget(288,162,{depthBuffer:true}),mirror=new T.PerspectiveCamera(),pm=new T.Matrix4()
 let uniforms={mirrorMap:{value:rt.texture},projector:{value:pm},clock:{value:0},mode:{value:0},tint:{value:color(night?0x181e36:storm?0x264958:0x327187)},mist:{value:color(fog)},sandMap:{value:mats[9].map}}
 let sea=new T.Mesh(new T.PlaneGeometry(2800,2800),new T.ShaderMaterial({uniforms,vertexShader:`
 varying vec3 P;varying vec4 Q;uniform mat4 projector;
 void main(){vec4 a=modelMatrix*vec4(position,1.);P=a.xyz;Q=projector*a;gl_Position=projectionMatrix*viewMatrix*a;}`,
 fragmentShader:`uniform sampler2D mirrorMap,sandMap;uniform float clock,mode;uniform vec3 tint,mist;varying vec4 Q;varying vec3 P;
 float h(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
 void main(){vec2 s=P.xz;float dist=length(cameraPosition-P);
 float a=sin(s.y*3.2+s.x*.56+clock*2.)+sin(s.y*6.8+s.x*.8-clock*1.7)+sin(s.y*1.3-s.x*.46+clock);
 float grain=h(floor(s*vec2(4.,37.)));
 vec2 uv=Q.xy/Q.w*.5+.5;float rip=(a*.009+grain*.014)*(mode==1.?.095:1.);
 vec3 ref=texture2D(mirrorMap,clamp(uv+vec2(rip*.42,rip),.003,.997)).rgb;
 vec3 col=mix(tint,ref,.46+.31*smoothstep(0.,80.,dist))+pow(max(0.,a*.31),8.)*.19+grain*.015;
 float z=-s.y;
 float route=${(86*bends[0]).toFixed(4)}*sin(z*.0058+${id}.0)+${(14*bends[1]).toFixed(4)}*sin(z*.017-${id}.0)+${(2.9*bends[2]).toFixed(5)}*sin(z*.034)+115.*sin(z*.00296);
 if((${id}==3||(${id}==0&&(z<4160.||(z>=6240.&&z<8320.))))&&abs(route-s.x)<10.86){
  float section=step(.988,fract(s.y*.12));
  float tarmac=h(floor(s*vec2(87.,109.)));
  float puddle=smoothstep(-.2,1.2,sin(s.x*.66+2.3*sin(s.y*.31))+sin(s.y*.94));
  col=ref*(.24+.19*puddle)+vec3(.013,.017,.03)+grain*.01+tarmac*.014-section*.016;
 }
 if(mode==2.)col=texture2D(sandMap,s*.008).rgb;
 col=mix(col,mist,smoothstep(80.,510.,dist));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}))
 sea.renderOrder=3;sea.rotation.x=-PI/2;scene.add(sea)
 const bloom=surface(96,96,g=>{let v=g.createRadialGradient(48,48,0,48,48,48);v.addColorStop(0,'white');v.addColorStop(.14,'#ffffff88');v.addColorStop(.4,'#ffffff33');v.addColorStop(1,'#ffffff00');g.fillStyle=v;g.fillRect(0,0,96,96)})
 function glow(o,x,y,z,c,d){
  let a=new T.Sprite(new T.SpriteMaterial({map:bloom,color:c,depthWrite:false,transparent:true,blending:T.AdditiveBlending}));a.position.set(x,y,z);a.scale.set(d,d,1);o.add(a);return a
 }
 function wing(c){
  let B=batch(),{box,quad,beam}=B
  for(let j=0;j<12;j++)for(let m=0;m<5;m++){
   const point=(q,n)=>[cos(q*tau/12)*[.08,.66,.97,.84,.46,.15][n],sin(q*tau/12)*[.08,.63,.84,.65,.4,.16][n]+.08*n,[-3.9,-2.8,-1,1,2.65,3.72][n]]
   quad(point(j,m),point(j+1,m),point(j+1,m+1),point(j,m+1),j<6&&m===1?0x304a59:m===3?white:c,.67+.37*sin(j*tau/12))
  }
  box(0,.38,3.74,.18,.1,.05,red)
  for(let d of [-1,1]){
   for(let y of [-.1,.1])quad([0,y,-1],[5*d,y,1.3],[5*d,y,2.1],[0,y,1.6],c,y>0?1:.46)
   beam([d*.55,0,-.7],[d*4.95,0,1.4],.19,white)
   for(let j=0;j<8;j++){
    const pt=(q,z,r)=>[d*2.6+cos(q*tau/8)*r,sin(q*tau/8)*r,z]
    quad(pt(j,-1,.32),pt(j+1,-1,.32),pt(j+1,1.73,.58),pt(j,1.73,.58),c,.66+.36*sin(j*tau/8))
    quad(pt(j,1.73,.58),pt(j+1,1.73,.58),pt(j+1,2.19,.43),pt(j,2.19,.43),navy)
    quad(pt(j,2.19,.32),pt(j+1,2.19,.32),[d*2.6,0,2.24],[d*2.6,0,2.24],cyan)
   }
   beam([d*2.6,0,1.6],[d*3.15,1.6,2.3],.5,c)
   box(d*4.95,.1,1.58,.25,.34,.7,d===1?red:cyan)
   box(d*.78,.02,1,.22,.2,2.3,white)
   // Canted winglets, split rudders, cooling vanes and exhaust lips.
   quad([d*3.7,.096,1.32],[d*4.93,.096,1.43],[d*4.93,.096,1.84],[d*3.7,.096,1.68],white)
   quad([d*4.96,.02,1.22],[d*5.32,1.03,1.96],[d*5.32,1.01,2.22],[d*4.96,.04,2.09],c)
   quad([d*.38,.47,1.66],[d*1.1,1.25,2.78],[d*1.13,1.19,3.48],[d*.39,.41,2.92],c)
   beam([d*.5,.58,2.85],[d*1.13,1.19,3.48],.07,white)
   for(let l=0;l<4;l++)box(d*1.53,.118,.26+l*.255,.57,.039,.11,navy)
   for(let j=0;j<8;j++){
    const pt=(q,z,r)=>[d*2.6+cos(q*tau/8)*r,sin(q*tau/8)*r,z]
    quad(pt(j,2.19,.43),pt(j+1,2.19,.43),pt(j+1,2.19,.32),pt(j,2.19,.32),steel)
   }
  }
  let o=B.done();for(let d of [-1,1])glow(o,d*2.6,0,2.55,cyan,2.9);return o
 }
 // Axial tyres, tapered coachwork, windscreen pillars and lamps.
 function car(n){
  let B=batch(),{box,quad,beam}=B,c=pick([white,0xff4929,0xffaf32,0x377481,0xe1ddd4,0xbf5960],n)
  const a=n===0,med=a&&id===0,van=a||n===6,bus=n===9,taxi=n===1||n===5,glass=0x23394a,tire=0x0d1220
  if(bus)c=0xcb4636
  if(med)c=0xfff6cf
  const L=bus?4.4:van?2.85:2.51,R=bus||van?1.23:1.04,r=bus?.51:van?.44:.366
  const body=(lo,hi,w,v,b,f,B,F,C)=>{
   for(let s of [-1,1]){
    quad([s*w,lo,b],[s*w,lo,f],[s*v,hi,F],[s*v,hi,B],C,s<0?.55:.8)
    let q=s<0?f:b,Q=s<0?F:B
    quad([-w,lo,q],[w,lo,q],[v,hi,Q],[-v,hi,Q],C,s<0?.78:.9)
   }
   quad([-v,hi,B],[v,hi,B],[v,hi,F],[-v,hi,F],C,1.21)
  }
  body(.21,.4,R*.88,R,L-.1,-L+.12,L,-L,navy)
  body(.4,1.02,R,R,L,-L,L,-L+.08,c)
  body(1.02,1.19,R,R*.94,L,-L+.08,L-.18,-L+.52,c)
  for(let d of [-1,1]){
   for(let j of [-1,1]){
    let z=(L-.89)*j
    let p=(i,u,v)=>[u*d,r+v*cos(i*PI/4),z+v*sin(i*PI/4)]
    for(let l=0;l<8;l++){
     let q=R+.04
     quad(p(l,q,r),p(l+1,q,r),p(l+1,q-.27,r),p(l,q-.27,r),tire)
     quad(p(l,q,r),p(l+1,q,r),p(l+1,q,r*.56),p(l,q,r*.56),tire)
     quad(p(l,q,r*.56),p(l+1,q,r*.56),[q*d,r,z],[q*d,r,z],l%2?steel:white)
    }
   }
   box(d*R,1.28,-1.19,.38,.16,.24,c)
   box(d*.74,.84,-L,.51,.2,.13,0xfff6df)
   box(d*.83,.87,L,.42,.18,.09,a&&!med&&d<0?0x773b35:red)
   box(d*.85,.74,L,.33,.06,.1,goldTint)
  }
  box(0,.68,-L,.79,.35,.06,navy)
  box(0,.69,L+.02,.6,.19,.05,amber)
  if(bus){
   for(let j=0;j<2;j++){
    body(1.16+j*1.62,2.39+j*1.62,R,R,L,-L,L,-L,glass)
    box(0,2.57+j*1.62,0,2*R+.15,.4,2*L,c)
    for(let m=-3;m<4;m++)box(0,1.75+j*1.62,m*1.24,2*R+.06,1.23,.074,steel)
   }
   box(0,3.72,L+.01,1.55,.34,.09,amber)
  }else if(van){
   body(1.16,2.36,R*.94,R*.9,L,-L+.35,L,-L+.96,glass)
   box(0,1.97,.87,2*R,2.05,3.96,c)
   box(0,2.53,-1.48,2.24,.36,.89,c)
   box(0,1.26,.86,2*R+.04,.29,4,med?red:steel)
   box(0,3.07,.37,1.71,.17,1.65,steel)
   for(let j=-3;j<=3;j++)box(0,3.174,.37+j*.2,1.32,.04,.09,navy)
   for(let d of [-1,1]){
    box(d*.53,2.11,L+.045,.94,.74,.08,glass)
    box(d*1.1,2.87,L+.08,.18,.13,.12,med?(d>0?red:cyan):amber)
    box(d*1.07,1.67,L+.06,.1,.95,.08,steel)
    box(d*.29,1.55,L+.07,.28,.06,.05,steel)
    if(med){
     box(d*.73,2.8,-1.5,.71,.22,.41,d>0?red:cyan)
     box(d*1.25,2.11,.9,.04,.98,.27,red)
     box(d*1.25,2.11,.9,.04,.27,.98,red)
    }
   }
   box(0,1.82,L+.091,.037,2.3,.045,steel)
   if(med){
    // Amber rescue chevrons, two pairs of alternate LED strobes.
    for(let d of [-1,1])for(let j=0;j<2;j++)beam([0,1.01+j*.21,L+.112],[d*.89,1.29+j*.21,L+.112],.11,goldTint)
    box(0,2.7,L+.1,1.52,.15,.14,red)
   }else if(a){
    beam([-1.03,.9,L+.061],[-.85,.78,L+.061],.034,white)
    box(0,3.14,1.77,1.26,.2,.83,white)
   }
  }else{
   body(1.19,1.79,.95,.78,1.92,-1.6,1.04,-.69,glass)
   body(1.79,1.85,.8,.75,1.07,-.69,.98,-.59,taxi?white:c)
   for(let d of [-1,1]){
    beam([.96*d,1.18,1.95],[.78*d,1.8,1.05],.11,c)
    beam([.96*d,1.18,-1.61],[.78*d,1.8,-.69],.09,c)
    beam([.96*d,1.18,.26],[.78*d,1.8,.18],.08,steel)
   }
   box(0,.88,L+.02,1.24,.054,.05,red)
   if(taxi)box(0,1.99,.22,.79,.27,.3,0xffdc72)
  }
  let o=B.done()
  if(med)for(let d of [-1,1])glow(o,d*1.01,2.91,L+.22,d>0?red:cyan,5.5)
  else if(n%2===0)for(let d of [-1,1])glow(o,d*.74,.84,-L-.21,0xffefd0,2.9)
  return o
 }
 // Geometry ranges give a single-mesh articulated walk cycle, with the same
 // poses on fixed-function CPU and GPU renderers.
 function walker(j){
  const B=batch(),{beam,box}=B,c=pick([0xeb6854,white,amber,0x3f777d,0x6662a6],j),skin=pick([0xdfa268,0xb47453,0xc88962,0x8e5641],j)
  const dark=0x271f25,coat=j%3===1
  lathe(B,0,0,[[.82,.17],[1.11,.17],[1.35,.22],[1.47,.11]],c,6)
  lathe(B,0,0,[[1.42,.068],[1.52,.075],[1.6,.129],[1.72,.122,dark],[1.79,.045]],skin,6)
  if(coat){box(0,1.76,0,.32,.107,.31,amber);box(0,1.24,0,.45,.06,.414,0xffefa7)}
  else box(0,1.66,.095,.24,.25,.12,dark)
  box(0,1.23,.2,.31,.43,.14,j%2?navy:0x6d4a3c)
  let joints=[]
  for(let d of [-1,1]){
   let start=B.offset()
   beam([d*.094,.89,0],[d*.1,.47,0],.157,navy)
   let knee=B.offset()
   beam([d*.1,.47,0],[d*.11,.087,.012],.132,navy)
   box(d*.11,.059,-.044,.159,.116,.26,0x181f2a)
   let upper=B.offset()
   beam([d*.22,1.38,0],[d*.26,1.09,.05],.143,c)
   let elbow=B.offset()
   beam([d*.26,1.09,.05],[d*.25,.84,-.06],.12,c)
   box(d*.25,.8,-.06,.103,.139,.104,skin)
   joints.push({start,knee,upper,elbow,end:B.offset(),d})
  }
  let o=B.done(),geometry=o.children[0].geometry,p=geometry.attributes.position,A=p.array,rest=A.slice()
  p.setUsage(T.DynamicDrawUsage)
  function rotate(start,end,y,z,angle){
   let c=cos(angle),s=sin(angle)
   for(let k=start;k<end;k+=3){
    let a=A[k+1]-y,b=A[k+2]-z
    A[k+1]=y+c*a-s*b;A[k+2]=z+s*a+c*b
   }
  }
  o.userData.animate=t=>{
   A.set(rest)
   for(let {start,knee,upper,elbow,end,d} of joints){
    let a=d*sin(t*6.7+j),b=d*cos(t*6.7+j)
    rotate(knee,upper,.47,0,-max(0,b)*.67)
    rotate(start,upper,.89,0,a*.47)
    rotate(elbow,end,1.09,.05,.47+.13*b)
    rotate(upper,end,1.38,0,-a*.62)
   }
   p.needsUpdate=true
  }
  return o
 }
 function ferry(){
  let B=batch(),{box,beam}=B
  box(0,.4,0,8,2.1,23,navy);box(0,1.5,0,8.2,.44,23,red)
  for(let j=0;j<2;j++){
   box(0,2.4+j*2.5,0,7.5,1.6,20-j*3,white);box(0,3.55+j*2.5,0,7.6,1.2,20.4-j*3,navy)
   for(let l=-4;l<=4;l++)box(0,3.55+j*2.5,l*1.85,7.63,.96,1.4,amber)
   box(0,4.23+j*2.5,0,8.3,.29,21-j*3,white)
  }
  box(0,8,0,.2,5,.2,steel);box(0,10.54,0,.4,.36,.4,red)
  for(let l of [-1,1]){
   beam([0,.5,-15],[l*4,1.6,-11],.9,shipRed)
   beam([0,8,0],[l*3,6.7,2],.1,steel)
   box(l*2.7,6.96,2,1.4,.77,4,red);box(l*2.7,7.37,2,1.3,.1,3.6,white)
   for(let j=0;j<8;j++)box(l*3.73,4,1.7*j-6,.14,5,.18,white)
  }
  box(0,7.3,-6,6,1.6,4,white);box(0,7.71,-6,6.26,.67,4.3,navy)
  box(0,8.2,-6,6.7,.25,4.72,white)
  for(let d of [-1,1])for(let j=0;j<23;j++){
    let z=9+rand()*21;box((2.6+(z-8)*.2+rand()*1.4)*d,.17,z,.1+rand()*.46,.09,.2+rand()*1.55,0xb5dbe2)
   }
  return B.done()
 }
 const lead=wing(({0:0xb9dcf1,1:0xf47b3a,3:0xdbddd9,4:0x307a93,6:0xc93126,7:0x43b5ac,9:0xc43840,10:0x5c6890,11:0xda3432,13:0xec632b,14:0xdf4519,15:0x2e95a6})[id]),escort=wing(white),ambulance=car(0),traffic=Array.from({length:!last&&themes.some(road)?12:0},(_,j)=>car(1+j)),boat=ferry()
 const pedestrian=Array.from({length:themes.some(v=>['town','city','tower','port','factory'].includes(v))?12:0},(_,j)=>walker(j))
 // Split target rigs let the sight move between real nacelles, the scanner
 // gimbal and the hoist. Rotor positions are shared with the targeting code.
 function quadrotor(c,span,role){
  const b=batch(),{box,beam}=b
  const med=role==='med',sensor=role==='eye'
  for(let d of [-1,1]){
   for(let f of [-1,1]){
    beam([0,.13,.71*f],[d*span,.42,f*1.52],.26,steel)
    lathe(b,d*span,f*1.52,[[-.24,.4],[-.11,.64,c],[.53,.58],[.66,.33],[.8,.23]],navy,8)
    box(d*span,.21,f*1.52,1.19,.11,1.19,white)
    box(d*span,.07,f*1.52+.6,.34,.18,.08,d===1?red:cyan)
   }
   if(med){
    beam([d*.79,-.5,-1.48],[d*1.2,-1.28,-1],.118,steel)
    beam([d*.79,-.5,1.3],[d*1.2,-1.28,1],.118,steel)
    box(d*1.2,-1.28,0,.19,.16,4,steel)
   }
  }
  box(0,0,0,med?2.3:1.42,1.24,3.23,c)
  box(0,.37,0,med?2.34:1.48,.55,3.3,navy)
  box(0,.73,.19,1.43,.22,2.6,c)
  for(let j=-1;j<=1;j++)box(j*.44,.88,0,.18,.09,1.8,steel)
  if(med){
   box(0,.05,1.68,1.6,1.59,.17,0xeceae4)
   box(0,.05,1.8,.37,1.29,.14,red)
   box(0,.05,1.8,1.31,.37,.14,red)
  }else if(sensor){
   for(let j=-1;j<=1;j++)box(j*.53,-.18,1.67,.32,.32,.32,cyan)
   lathe(b,0,.88,[[-1.5,.31],[-1.22,.57],[-.55,.51]],ironTint,8)
   box(0,-1.04,1.44,.67,.4,.22,cyan)
   beam([0,.5,-.88],[.5,1.89,-1.4],.097,white)
  }
  const root=b.done(),rotors=[]
  for(let d of [-1,1])for(let f of [-1,1]){
   let q=batch()
   q.box(0,0,0,2.56,.05,.17,navy);q.box(0,0,0,.17,.051,2.56,navy)
   for(let j of [-1,1])q.box(j*1.21,0,0,.14,.07,.17,white)
   const part=q.done(root)
   part.position.set(span*d,.84,f*1.52)
   rotors.push(part)
  }
  root.userData.spin=t=>{for(let j=0;j<4;j++)rotors[j].rotation.y=j+t*(j===1||j===2?-42:42)}
  return root
 }
 const medic=quadrotor(white,3.4,'med'),relay=quadrotor(0x238497,2.79,'eye')
 const response=glow(medic,0,.15,2,red,6),lens=glow(relay,0,-1.13,1.83,cyan,4)
 // Orange crash recorder in a reinforced sling.
 const box=batch()
 box.box(0,0,0,1.72,1.21,1.61,0xec581c)
 box.box(0,.13,0,1.77,.32,1.69,white)
 for(let d of [-1,1]){
  box.box(d*.66,0,0,.13,1.38,1.82,navy)
  box.box(0,d*.61,0,1.85,.11,1.7,amber)
  for(let l of [-1,1])box.box(.88*d,.11,.86*l,.15,1.21,.112,steel)
 }
 box.box(.22,.03,.84,.29,.16,.08,red)
 const parcel=box.done();glow(parcel,.22,.03,.9,amber,3)
 const canopy=batch()
 for(let j=0;j<12;j++){
  let pt=(k,h)=>[cos(k*PI/6)*[2.82,2.17,.18][h],4.62+h*.78,sin(k*PI/6)*[2.82,2.17,.18][h]]
  for(let h=0;h<2;h++)canopy.quad(pt(j,h),pt(j+1,h),pt(j+1,h+1),pt(j,h+1),j%2?red:white)
  if(j%2===0)canopy.beam(pt(j,0),[0,.5,0],.037,white)
 }
 const chute=canopy.done(parcel)
 // The low safety cable is being moved between two rigging drones.
 const bars=batch()
 for(let d of [-1,1]){
  bars.beam([6.2*d,1.38,0],[0,0,0],.127,steel)
  for(let j=0;j<7;j++)bars.box((j+.5)*d*.88,(j+.5)*.195,0,.73,.23,.2,j%2?white:red)
  for(let j=1;j<4;j++)bars.quad([1.7*j*d,.36*j,0],[(1.7*j+.57)*d,.36*j+.13,0],[(1.7*j+.37)*d,.36*j-.78,-.29],[(1.7*j+.32)*d,.36*j-.77,-.29],amber)
 }
 bars.box(0,0,0,.88,.82,.88,red)
 const hazard=bars.done(),riggers=[]
 for(let d of [-1,1]){
  const r=quadrotor(0xc05022,2.34,'lift')
  r.scale.setScalar(.84);r.position.set(d*6.18,1.61,0)
  hazard.add(r);riggers.push(r)
  glow(hazard,d*5.5,1.43,1,red,4)
 }
 const blink=glow(hazard,0,0,.51,red,5)
 // A lattice of data passes through the transponder when a scan completes.
 const sweep=batch()
 for(let j=-6;j<=6;j++)sweep.box(0,j*.42,0,6-abs(j)*.48,.037,.08,j===0?white:cyan)
 const dataPlane=sweep.done(relay)
 const ripples=batch()
 for(let j=0;j<28;j++){
  let pt=l=>[sin(l*tau/28)*4,cos(l*tau/28)*4,0]
  ripples.beam(pt(j),pt(j+1),.073,j%7<2?white:cyan)
 }
 const pulse=ripples.done()
 const labels={
   scan:['Scan signal|扫描信号|掃描訊號','Tune relay|调谐中继|調校中繼','Copy data|复制数据|複製數據'],
   rescue:['Call backup|呼叫支援|叫支援','Send position|发送位置|傳送位置','Dispatch|立即出发|即刻出發'],
   drop:['Catch recorder|接收记录仪|接住記錄儀'],
   evade:['Clear cable|越过缆绳|避開纜索'],
   boost:['Catch up|加速追赶|加速追上','Take the draft|进入尾流|進入尾流','Overtake|超越目标|超越目標']
 }
 function launch(police){
  let b=batch(),{beam,box,quad}=b
  const hull=police?navy:0xce563b
  for(let side of [-1,1]){
   let point=(i,l)=>[side*[.02,1.1,1.72,1.62][i]*(l?1:.63),l?(i===0?1.5:1.17):-.48,[-5,-3.2,-.4,4][i]]
   for(let i=0;i<3;i++){
    quad(point(i,0),point(i+1,0),point(i+1,1),point(i,1),hull,side>0?.83:.61)
    beam(point(i,1),point(i+1,1),.28,white)
   }
   box(side*.76,1,4.3,.8,1.2,.9,steel)
   beam([side*1.2,1.25,.2],[side*1.2,2.7,2.2],.12,ironTint)
   for(let q=0;q<12;q++){
    let z=4+rand()*11
    box((.45+rand()*.8+z*.17)*side,.177,z,.32,.09,1.3,0xcaf0f1)
   }
  }
  box(0,1,.37,2.82,.36,7,white)
  box(0,1.57,.3,2.4,.78,2.8,steel)
  box(0,2.08,.35,2.4,.56,2.3,navy)
  box(0,2.49,1,2.7,.21,3,white)
  box(0,3,1,.17,1,.23,steel)
  box(0,3.5,1,1,.28,.45,police?cyan:amber)
  return b.done()
 }
 function flock(){
  let b=batch()
  for(let j=0;j<15;j++){
   let x=(j-7)*2.7,y=rand()*6,z=abs(j-7)*2+rand()*5
   for(let d of [-1,1]){
    b.quad([x,y,z-.6],[x+d*.77,y+.24,z],[x+d*1.1,y+.12,z+.22],[x,y-.12,z+.17],white)
    b.quad([x+d*1.1,y+.12,z+.22],[x+d*.77,y+.24,z],[x+d*1.38,y+.45,z+.54],[x+d*1.38,y+.45,z+.54],navy)
   }
  }
  return b.done()
 }
 const launches=[launch(true),launch(false)],birds=flock()
 const snow=id===13||id===14,sandAir=id===7
 const particles=new T.BufferGeometry(),pa=[],rp=[],count=storm?610:snow?380:sandAir?280:124
 for(let j=0;j<count;j++){
  let x=rand()*100-50,y=rand()*68,z=rand()*110
  rp.push(x,y,z);pa.push(x,y,z,x+.06,y-(storm?1.24:.02),z+(storm?2:1.8))
 }
 particles.setAttribute('position',new T.Float32BufferAttribute(pa,3).setUsage(T.DynamicDrawUsage))
 const rain=new T.LineSegments(particles,new T.LineBasicMaterial({color:sandAir?0xffce8f:0xf3fcff,transparent:true,opacity:storm?.31:snow?.69:.19,depthWrite:false}))
 rain.frustumCulled=false;scene.add(rain)
 function atmosphere(t,s,low,reduce){
  let pos=particles.attributes.position,p=pos.array,w=storm?17:snow?3.6:1.2,total=low?count>>1:count
  particles.setDrawRange(0,total*2)
  for(let j=0;j<total;j++){
   let k=j*6,q=j*3,z=(rp[q+2]+s)%110-107,X=rp[q]+(storm?3:sandAir?9:1)*sin(t*.83+q),y=((rp[q+1]+t*w)%68)-34
   p[k]=X;p[k+1]=-y;p[k+2]=z
   p[k+3]=X+(snow?.078:storm?.22:.09);p[k+4]=-y-(storm?1.4:snow?.092:.04);p[k+5]=z+(snow?.26:reduce?.57:1.77)
  }
  pos.needsUpdate=true
  let wave=sin(t*.28+id),v=storm?.5+.28*wave:sandAir?.46+.35*cos(t*.32):.38+.12*wave
  let flash=storm&&!reduce?bell(((t+id*.72)%29)/.88)*.21:0
  scene.fog.color.copy(rgb(fog)).lerp(rgb(sandAir?0xf6c38b:0xe3f7ff),flash+v*(sandAir?.32:.11))
  uniforms.mist.value.copy(scene.fog.color)
  dome.material.color.setScalar(.87+.16*wave+flash)
  scene.fog.density*=.89+v*(sandAir?.72:storm?.32:.19)
  rain.position.copy(cam.position);rain.visible=!last
 }
 // A modest foreground canopy. Struts stay in pilot space during rolls.
 const cabin=batch()
 for(let d of [-1,1]){
  cabin.beam([d*.26,-.49,-.75],[d*.85,-.39,-.75],.061,navy)
  cabin.beam([d*.26,-.456,-.75],[d*.85,-.357,-.75],.011,steel)
  for(let j=0;j<13;j++)cabin.box(d*(.31+j*.024),-.457+.004*j,-.741,.015,.008,.012,j>9?amber:cyan)
 }
 const trim=cabin.done(cam);scene.add(cam);trim.visible=!last
 let gate
 if([1,14,15].includes(id)&&!last){
  const g=batch()
  for(let d of [-1,1]){
   g.box(d*15,14,0,5,28,11,steel)
   for(let j=0;j<5;j++)g.box(d*15,4+j*5,0,5.25,.7,11.3,j===4?red:white)
   g.box(d*15,31,0,1,6,1,white)
   g.box(d*15,34,0,1.3,.58,1.3,red)
   for(let a of [-1,1])g.beam([d*15,32,a*3],[d*7,20,a*3],.34,steel)
  }
  gate=g.done()
  for(let d of [-1,1]){
   let q=batch()
   q.box(d*6.32,5,0,12.6,10,.8,0x4f7174)
   for(let l=0;l<6;l++)q.box(d*(1+l*2.1),5,0,.37,10.36,1.16,white)
   q.box(d*6.32,10.38,0,12.6,.51,1.26,amber)
   q.done(gate)
  }
 }
 let closing
 if(last&&!bypass){
   closing=[]
   for(let j=0;j<4;j++){
    let z=175+j*226,A=x(z),b=batch(),c=finale===4?steel:0xda6640
    for(let d of [-1,1]){
     let offset=finale===3&&d<0?7:0
     b.box(A+10*d,6-offset,-z,20,2.1,8,0xc0ac8e)
     b.box(A+19*d,3,-z,2,12,9,steel)
     for(let k=0;k<6;k++){
       let a=A+d*(k*3+1)
       b.box(a,8.1-offset,-z,2.8,2.4,4,pick([c,white,0x46b4aa],k))
       b.box(a,9.45-offset,-z,3, .33,4.6,white)
       b.box(a,8-offset,-z+2.05,2,1.5,.13,navy)
       b.box(a,8-offset,-z+2.15,1.5,.25,.13,finale===4?steel:amber)
     }
    }
    closing.push(b.done())
   }
 }
 // The sealed ruling diverts the surge around a stone island and into
 // an evacuated riverside parking apron. Both gates rise independently.
 let divert
 if(bypass){
  const b=batch(),{box,quad,beam}=b,stone=0xad9f93,iron=0x324557,lime=0xebe4cd,slate=0x454456
  const island=z=>16*ease((z-68)/52),bank=z=>15+island(z),mid=z=>island(z)+7.5
  const crown=(side,z,inner)=>side*(inner?island(z):bank(z))
  for(let side of [-1,1]){
   for(let j=-4;j<85;j++){
    const z=j*4,end=z+4
    for(let inside of [false,true]){
     if(inside&&z<68)continue
     const a=crown(side,z,inside),e=crown(side,end,inside),h=inside?2.1:side>0&&z>=120&&z<204?.34:1.42
     quad([a,-1,-z],[e,-1,-end],[e,h,-end],[a,h,-z],stone,inside?.81:.65)
     const W=inside?0:side*215
     quad([a,h,-z],[e,h,-end],[W,h,-end],[W,h,-z],inside?0x767f6f:slate)
     if(h>1)beam([a,h,-z],[e,h,-end],.36,lime)
     if(j%3===1&&h>1){
      box(a,h+1.67,-z,.13,3.36,.13,iron)
      box(a,h+3.42,-z,.51,.76,.52,0xffd793)
      box(a,h+3.85,-z,.77,.15,.77,iron)
     }
    }
   }
   // Slate roofs, chimneys, warm shutters and a sloping row of shops.
   for(let n=0;n<19;n++){
    const z=7+n*17,X=side*(bank(z+9)+(side>0&&z>118&&z<214?44:16))
    tower(b,X,-z,14+3*noise(n),16.7,11+14*noise(n+60+side),n+2,'town')
    tower(b,X+side*(20+8*noise(n)),-z-5,21,20,19+21*noise(n+123),n+5,'town')
    if(n%2===0&&!(side>0&&z>117&&z<208))tree(b,side*(bank(z)+5.1),1,-z,7,false)
   }
   for(let n=0;n<7;n++)tree(b,side*10.8,2,-134-n*12,6+n%3,false)
   for(let n=0;n<3;n++)tower(b,side*6.1,-187-n*35,10,19,8+4*n,n+12,'town')
  }
  // A narrow promenade travels down the middle of the island.
  for(let j=0;j<22;j++){
   let z=89+j*2.16
   box(0,2.137,-z,3.22,.075,2.07,j%2?0xb8a894:0xc5b399)
   if(j%4===1)for(let d of [-1,1]){
    let x=d*min(10,island(z)-1.55)
    box(x,2.41,-z,2.19,.61,2.19,0x9b6955)
    lathe(b,x,-z,[[2.72,1.3],[3.68,.96],[4,.04]],0x2b5546,7)
   }
  }
  for(let d of [-1,1])for(let j=0;j<4;j++){
   const z=109+6*j
   box(3.7*d,2.64,-z,.9,.19,3,0x754633)
   box(4.1*d,2.98,-z,.16,.79,3,0x956341)
   for(let r of [-1,1])box(3.7*d,2.37,-z+r,.66,.51,.11,iron)
  }
  // Painted spaces disappear one row at a time under the right outlet.
  for(let j=0;j<24;j++)for(let x of [34,50]){
   const z=125+j*3
   box(x+3,.422+j*.008,-z,6,.03,.15,lime)
   box(x,.426+j*.008,-z, .13,.04,3,lime)
   if(j%3===1)box(x+5.72,.73,-z, .27,.66,.27,amber)
  }
  const signs=surface(512,128,g=>{
   g.fillStyle='#183d65';g.fillRect(0,0,512,128);g.fillStyle='#fbf6de'
   g.font='bold 88px sans-serif';g.textBaseline='middle';g.textAlign='center'
   g.fillText('P   ·   QUAI',256,69,470)
  })
  mat({map:signs})
  for(let z of [129,176]){
   box(41,3,-z,.16,6,.16,iron);box(41,6,-z,8,2.12,.14,iron)
   quad([37,5,-z+.11],[45,5,-z+.11],[45,7,-z+.11],[37,7,-z+.11],0xffffff,1,12)
  }
  const gates=[]
  for(let d of [-1,1]){
   const z=120,X=mid(z)*d
   for(let a of [-1,1]){
    const U=X+7.7*a
    box(U,5,-z,2.42,11.5,4,stone)
    box(U,11,-z,2.7,.52,4.63,lime)
    box(U,12,-z,.16,2,.17,iron)
    box(U,13,-z,.57,.68,.61,amber)
   }
   box(X,10.23,-z,16.5,.84,2.44,iron)
   const q=batch()
   q.box(0,2,0,14.1,4.32,.72,0x2b666b)
   for(let j=-4;j<=4;j++)q.box(j*1.5,2,.42,.23,4.21,.31,steel)
   q.box(0,4.15,0,14.16,.37,1.1,amber)
   for(let a of [-1,1])q.box(a*5,5.4,0,.2,3,.22,iron)
   const o=q.done();o.position.set(X,0,-z);gates.push(o)
  }
  // Geneva flag above the old lock keeper's lodge on the island.
  tower(b,0,-145,12,15,12,7,'town')
  box(0,10,-137,.24,20,.24,white)
  box(1.5,18.5,-137,3,3,.12,0xc62c2b)
  box(1.5,18.5,-136.91,2,.59,.08,0xfff8e6)
  box(1.5,18.5,-136.91,.59,2,.08,0xfff8e6)
  b.done()
  // Streamlines bend along each side of the divider. Dynamic vertices
  // keep the split visible on the CPU renderer without a water shader.
  const foam=batch(),tracks=[]
  for(let d of [-1,1])for(let j=0;j<240;j++){
   const width=.06+.18*noise(j+881),length=.8+3.4*noise(j+221)
   tracks.push({d,j,width,length,seed:noise(j+50)*176,lateral:noise(j*1.67)*13+.9})
   const origin=[0,0,0]
   foam.quad(origin,origin,origin,origin,pick([0xa7f6ff,0x85bdcc,0x6d9fb3,0xe1f6f2],j))
  }
  const stream=foam.done().children[0],pos=stream.geometry.attributes.position
  stream.frustumCulled=false
  divert=t=>{
   const stage=ease(t/12),level=.16+.38*stage
   gates.forEach((g,j)=>g.position.y=6*ease((t-1-j*.36)/3.6))
   let i=0
   for(const {j,d,width,length,seed,lateral} of tracks){
    const flow=(seed+14*t+j%4*t*.64)%176
    const z=flow-max(0,flow-119)*(1-ease((t-1-(d>0?.36:0))/3.6))
    const pt=(q,r)=>{
     const X=island(q)+lateral+.32*sin(q*.53+j)
     const spill=d===1?ease((q-120)/46):0
     const Y=level+.043+.04*sin(q*3+t*4)+.4*bell((q-117)/16)
     pos.setXYZ(i++,d*(X+spill*lateral*1.58+r),Y,-q)
    }
    pt(z,-width*.44);pt(z,width*.44);pt(z+length,width);pt(z+length,-width)
   }
   pos.needsUpdate=true
  }
 }
 // Landmark sequences are built once, metres from the route origin. All
 // animation is a pure function of simulation time, including on resume.
 const shows=[]
 function cue(time,root,animate=()=>{},early=7,late=1.1){
   const z=pace*time
   root.position.set(x(z),0,-z)
   root.visible=false
   shows.push({time,root,animate,early,late})
 }
 function frameBridge(b,y,w,c){
   for(let d of [-1,1]){
    b.box(w*d,y/2,0,1.6,y,2,c)
    b.beam([w*d,y-6,0],[(w-6)*d,y,0],.8,white)
    b.box(w*d,y+2,0,.6,4,.6,c)
    b.box(w*d,y+4,0,.7,.45,.7,red)
   }
   b.box(0,y,0,w*2+3,1,2.2,c)
 }
 if(!last&&id===0){
   // The airport express cuts the view open for the first climbing turn.
   const pass=11.9,h=rise(pass*pace)+6.6,b=batch()
   frameBridge(b,h,13,ironTint)
   for(let j=-7;j<=7;j++){
    b.beam([j*3,h,.95],[j*3+1.5,h+1.55,.95],.2,steel)
    b.beam([j*3+3,h,.95],[j*3+1.5,h+1.55,.95],.2,white)
    b.box(j*3,h-.5,1.2,.9,.23,.22,amber)
   }
   b.box(0,h+1.59,1,54,.29,.29,red)
   const root=b.done(),q=batch()
   for(let j=-4;j<=4;j++){
    const X=j*13
    q.box(X,2,0,12.68,3.6,2.9,white)
    q.box(X,2.4,0,12.64,1.44,3,navy)
    q.box(X,1.2,0,12.72,.44,3.1,red)
    q.box(X,3.91,0,9.4,.27,2.16,steel)
    for(let n=-2;n<=2;n++){
     q.box(X+n*2.32,2.4,1.52,1.94,1.16,.1,n?0xffcc78:cyan)
     q.box(X+n*2.32+.23,2.18,1.6,.48,.8,.1,ironTint)
    }
   }
   const rail=q.done(root);rail.position.y=h+.6
   cue(pass,root,dt=>rail.position.x=dt*34+28)
 }
 if(!last&&id===3){
   const pass=124.3,z=pace*pass,b=batch(),shell=0xdbdedb
   // Four turbofans, tapered swept wings and the belly of a freighter.
   for(let n=0;n<20;n++){
    const p=(j,k)=>[[32,29,22,-12,-21,-29][j],sin(k*PI/10)*[.1,2.7,3.4,3.4,2.3,.54][j]+(j>3?j-3:0),cos(k*PI/10)*[.1,2.7,3.4,3.4,2.3,.54][j]]
    for(let i=0;i<5;i++)b.quad(p(i,n),p(i+1,n),p(i+1,n+1),p(i,n+1),n===1||n===8?i===1?navy:red:shell,.75+.25*sin(n*PI/10))
   }
   b.quad([-29,2,0],[-15,2,0],[-25,13,0],[-29,13,0],red)
   for(let d of [1,-1]){
    b.quad([9,-1,0],[-8,-1,0],[-14,2,d*31],[-12,2,d*31],shell,.7)
    b.quad([-19,2,0],[-27,2,0],[-31,3,d*11],[-28,3,d*11],shell)
    b.box(-13,2,d*31,.48,.7,.68,d>0?red:cyan)
    for(let j=0;j<2;j++){
     let X=4-6*j,Y=-3+j,Z=d*(10+9*j)
     b.box(X,Y+1,Z,.8,4,.7,steel)
     for(let l=0;l<12;l++){
      let p=(n,f)=>[X+f,Y+1.54*sin(n*PI/6),Z+1.54*cos(n*PI/6)]
      b.quad(p(l,3),p(l,-3),p(l+1,-3),p(l+1,3),red,.66+.33*sin(l*PI/6))
      b.quad(p(l,3),p(l+1,3),[X+3,Y,Z],[X+3,Y,Z],navy)
     }
    }
   }
   const o=b.done()
   cue(pass,o,dt=>{o.position.x=x(z)+dt*59;o.position.y=rise(z)+19-2*dt;o.rotation.x=.12},5)
 }
 // Directional jets from a burst valve, or the sheet of foam at the sill.
 function spray(pass,Y,W,industrial){
   const b=batch(),root=new T.Group()
   scene.add(root)
   for(let d of [-1,1]){
    if(industrial){
     lathe(b,d*W,0,[[-1,2],[Y,2],[Y+1,2.7],[Y+2,2.7],[Y+3,1.2]],0xa66735)
     for(let l=1;l<Y;l+=2.8)b.box(d*W,l,0,4.15,.31,4.18,amber)
     b.beam([d*W,Y,0],[d*(W-4),Y+2,0],2.2,steel)
    }
   }
   b.done(root)
   const plumes=[]
   for(let n=0;n<6;n++){
    const q=batch()
    for(let d of [-1,1])for(let j=0;j<25;j++){
     let f=j/25,dx=industrial?d*(W-4-1.3*f+cos(j*5+n)*f*1.1):d*(1.6+9*noise(j+8*n))
     let y=(industrial?2+f*(15-10*f)+f*sin(n+j*9)*4:f*(7-6*f)+.71*sin(j*n))
     let w=.08+.34*noise(j+n*7)
     let z=3*f*sin(j*13+n)+3.2*f
     const tint=j%3?0xddffff:0x89d7e6
     q.quad([dx-w,y,z],[dx+w,y,z],[dx+w*.2,y+w*2,z+w],[dx-w*.2,y+w*2,z+w],tint)
     q.quad([dx-w,y,z],[dx+w,y,z],[dx+w*.2,y-w*2,z-w],[dx-w*.2,y-w*2,z-w],tint)
    }
    plumes.push(q.done(root))
   }
   cue(pass,root,dt=>plumes.forEach((o,j)=>{
    const a=dt+2.32-j*.086,f=(a*1.4+10)%1
    o.visible=a>0
    o.position.y=Y+f*(industrial?4:2)
    o.position.z=f*6
    o.scale.y=.5+.67*f
   }))
 }
 if(!last&&id===4)spray(108.5,7,15,true)
 if(!last&&gate)spray(id===1?28.8:id===14?162:210,.32,11,false)
 if(!last&&id===6)for(let pass of [59.2,60.65]){
   let b=batch(),h=rise(pace*pass)+13.4
   frameBridge(b,h,14,0xa33626)
   for(let d of [-1,1])b.box(14*d,-13,0,1.6,26,2,0xa33626)
   b.box(0,h+1.8,0,34,.9,4,navy)
   b.box(0,h+1.2,0,34,.35,4.1,red)
   for(let n=-6;n<=6;n++)if(abs(n)>1){
    b.box(2*n,h-1.48,0,.04,2.92,.04,steel)
    lathe(b,2*n,0,[[h-4,.5],[h-3.76,.75],[h-3,.75],[h-2.7,.44]],red,7)
    b.box(2*n,h-4.39,0,.13,1,.13,amber)
   }
   let root=b.done(),q=batch()
   lathe(q,0,0,[[-8,3.3],[-7.6,3.4,amber],[-7.4,2.8],[-6,2.15],[-3,1.93],[-2.5,1.96,amber],[-2,1.8],[-1,1],[-.3,.62]],0xad7c42,16)
   q.box(0,-6,0,.24,6,.24,steel);q.box(0,-8.3,0,.94,1.2,.94,amber)
   const bell=q.done(root)
   bell.position.y=h
   cue(pass,root,(dt,rush)=>{
    // In the timed route a climb can coincide with the bell tower.
    // The higher span is built at route entry, before it is in view.
    root.position.y=rush?25:0
    bell.rotation.z=.53*sin(dt*3.6)*ease((dt+3)/2)
   })
 }
 if(!last&&id===7)for(let j=-1;j<13;j++){
  const p=70.1+j*.22,z=pace*p,b=batch()
  for(let d of [1,-1]){
   b.box(d*13,5,0,.52,11,.5,steel)
   b.box(d*13,10,0,1,1,1,amber)
  }
  const root=b.done(),parts=[]
  for(let d of [1,-1]){
   let q=batch()
   q.quad([-5,-.1,-5],[-5,-.1,5],[5,-.1,5],[5,-.1,-5],0xb5e4ff,1,11)
   for(let k of [1,-1])q.box(k*5,0,0,.25,.38,10,white)
   let panel=q.done(root)
   panel.position.set(d*13,10,0)
   parts.push([panel,d,glow(panel,0,0,0,0xffda7d,16)])
  }
  cue(p,root,dt=>parts.forEach(([o,d,g])=>{
   o.rotation.z=d*(.22+1.46*ease((dt+1.65)/1.64))
   g.material.opacity=bell((dt+1.47)/.83)
  }),4)
 }
 if(!last&&id===9){
  const p=64.3,b=batch()
  frameBridge(b,46,37,shipRed)
  b.box(0,48,0,79,1.6,8,red)
  for(let j=-8;j<=8;j++)b.beam([j*4,46,0],[j*4+2,48,0],.41,shipRed)
  const root=b.done(),q=batch()
  q.box(0,-13,0,16,6,6,0x99361b)
  for(let i=-10;i<=10;i++)q.box(i*.74,-13,3,.37,5.8,.32,0xc04c24)
  for(let d of [-1,1]){
    q.box(0,-13+2.95*d,3.1,16,.21,.37,amber)
    for(let u of [-1,1])q.beam([0,4,0],[7.84*d,-10,2.9*u],.13,steel)
  }
  const crate=q.done(root)
  crate.position.y=42
  cue(p,root,dt=>{crate.position.x=dt*4;crate.rotation.z=.38*sin(dt*2.3)})
 }
 if(!last&&id===11){
   const p=63.4,b=batch()
   for(let j=0;j<11;j++){
    let y=j*5,c=j%2?white:red
    for(let d of [-1,1]){
     b.beam([d*1.3,y,0],[d*1.3,y+5,0],.46,c)
     b.beam([d*1.3,y,0],[-d*1.3,y+5,0],.23,c)
    }
   }
   b.box(0,48,0,8,.56,.58,white)
   b.box(0,56,0,.39,5,.39,red)
   const o=b.done();glow(o,0,58,0,red,9)
   cue(p,o,dt=>{o.position.x=x(p*pace)+31;o.rotation.z=.085+1.48*ease((dt+1.7)/2.02)})
   spray(p+.21,.51,8,false)
 }
 if(!last&&id===13){
   let p=65.8,b=batch(),y=rise(p*pace)+15
   frameBridge(b,y,20,steel)
   const root=b.done(),q=batch()
   q.box(0,-3,0,.38,6,.38,steel)
   q.box(0,-7.4,0,6,4,3.2,red)
   q.box(0,-7.2,0,6.1,1.93,3.24,navy)
   q.box(0,-5.3,0,6.4,.27,3.42,white)
   for(let d=-2;d<=2;d++)q.box(d,-7.2,1.65,.86,1.66,.09,d===0?0xffcb79:0x89c4d1)
   const car=q.done(root);car.position.y=y
   cue(p,root,dt=>{car.position.x=5.6*dt;car.rotation.z=.18*sin(dt*4)})
   const shards=[]
   let slope=new T.Group()
   scene.add(slope)
   for(let n=0;n<20;n++){
    let b=batch(),h=6+16*noise(n+12),r=1.6+noise(n+333)*3
    lathe(b,0,0,[[-2,r],[h*.3,r*1.3],[h*.8,r*.76],[h,.02]],n%3?0xa7dcfc:0xdbfaff,5)
    shards.push(b.done(slope))
   }
   cue(194,slope,dt=>shards.forEach((o,j)=>{
    let f=ease((dt+2.6-j*.08)/2.4),d=j%2?1:-1
    o.position.set(d*(23+3*cos(j)-5*f),18*(1-f*f),3-j*2.3)
    o.rotation.z=d*(.11+f*1.29)
   }))
 }

 let chunks=new Map(),frame=0,lastAim=null
 function at(o,s,y,dx=0){
   o.position.set(x(s)+dx,y,-s);o.rotation.order='YXZ';o.rotation.y=-Math.atan((x(s+1)-x(s-1))*.5)
 }
 function alt(s){return rise(s)}
 const look=vec(0,0,0),up=vec(0,1,0),down=vec(0,-1,0)
 function update(t,state={}){
  let {side=0,hit=99,miss=99,choiceAge=99,kind='',phase=0,base=0,lastKind='',hitPhase=0,low=false,menu=false,reduce=false}=state
  const {chain=0,total=1,grade=1,missedKind='',prior=0,heat=0}=state
  const beat=min(4,max(0,floor(t/43.2))),local=t-beat*43.2
  const power=bell(hit/2.8),burst=h=>lastKind==='boost'?ease(h/.88)*(1-ease((h-.88)/3.9))*(grade===2?21:15):0
  const scan=lastKind==='scan'?bell(hit/1.76):0,clear=lastKind==='evade'?ease(hit/.72)*(1-ease((hit-.72)/2.27)):0,drop=lastKind==='drop'&&hit<.79
  const back=h=>missedKind==='boost'||missedKind==='evade'?ease(h/1.04)*(1-ease((h-1.04)/3.65))*12:0
  const advance=h=>burst(h)-back(miss+h-hit)
  const s=t*pace+advance(hit),idx=floor(s/160),k=districtAt(s),isRoad=road(k),q=low?2:4
  for(let [n,o] of chunks)if(n<idx-1||n>idx+q){scene.remove(o);o.traverse(a=>a.geometry?.dispose());chunks.delete(n)}
  for(let n=idx-1;n<=idx+q;n++)if(!chunks.has(n))chunks.set(n,segment(n))
  // Hide backtracking sectors and omit fine street signs in the far tier.
  for(let [n,o] of chunks){
   let f=n*160-s,lim=low?94:310
   o.visible=f>-183
   o.userData.fine.visible=f<lim
   if(!o.visible)continue
   for(let m of o.children)if(m.material===mats[5])m.visible=f<lim
   for(let m of o.userData.moving){
    m.obj.visible=f+88<(low?215:m.limit)
    if(m.obj.visible)m.step(m.obj,t)
   }
  }
  scene.fog.density=(night?.00365:storm?.00385:.0029)*(low?1.58:1)
  
  if(gate){
   const pass=id===15?210:id===1?28.8:162,z=pass*pace
   gate.visible=abs(s-z)<400;at(gate,z,0)
   for(let j=1;j<=2;j++)gate.children[j].position.y=-11*ease((t-pass+1.98)/1.61)
  }
  // Keep left of the tower for a low rescue pass. The survey route banks
  // right, climbs above roofs, then carries the line into the next sector.
  let deflect=side*ease(choiceAge/3.8)*(state.rush?1-ease((choiceAge-12)/8):1-ease((local-34.5)/8.7))
  let lane=deflect+(state.rush?0:prior*.31*bell(local/6.6))
  let drift=(1.24*sin(t*.96)+.78*sin(t*1.58))*(1-.55*abs(lane))+(last?5.9:4.72)*lane
  
  let A=alt(s),y=A+.22*sin(t*2.84)+(lastKind==='rescue'?-1.3:lastKind==='boost'?1.2:0)*power+7.3*clear
  
  // Smooth out changes between districts while the climb is held.
  const climbGain=state.rush?([6,7,10,13,14].includes(id)?20:11.5):alpine(theme((beat*43.2+25)*pace))||dry(theme((beat*43.2+25)*pace))?23:11.5
  y+=max(0,lane)*climbGain+min(0,lane)*min(max(0,A-5.7)*.57,18)
  let fall=bell(miss/1.4),climb=kind==='evade'?ease((phase-.68)/.32)*1.6:0
  if(!last)y=max(5.33,y)
  if(lastKind==='evade'&&hit<.6)climb+=1.6*ease((hitPhase-.68)/.32)*(1-ease(hit/.6))
  if(missedKind==='evade'&&miss<2.7)climb+=1.6*(1-ease(miss/.66))+2.4*bell(miss/2.7)
  let speed=(pace+(advance(hit+.01)-advance(hit-.01))*50)*Math.hypot(1,(x(s+1)-x(s-1))/2,(alt(s+1)-alt(s-1))/2)
  const zBank=s+(last?8:14)
  const curvature=(x(zBank+23)+x(zBank-23)-x(zBank)*2)
  const maxLean=alpine(k)?.49:dry(k)?.43:.35
  let angle=max(-maxLean,min(maxLean,curvature*.096+side*.31*sin(PI*sat(choiceAge/4.5))-.134*lane))
  let bank=(angle+.022*sin(t*2.4)+fall*(missedKind==='evade'?.115:.034)*sin(t*24)+(lastKind==='evade'?clear*.155*sin(hit*2.36):0))*(reduce?.25:1)
  let D=last?31:22+3.6*ease((A-12)/48)
  cam.position.set(x(s)+drift,y+climb+fall*(reduce?.036:.149)*sin(t*23),-s)
  let pitch=min(.205,max(-.26,(alt(s+D)-A)/D))
  look.set(x(s+D)+drift*.65,y+pitch*D-1.32-A*.119+climb*.65,-s-D)
  if(last){
   let dir=finale%2?1:-1
   cam.position.x+=dir*7*cos(t*.16);look.x+=dir*7*sin(t*.22);bank*=.4;look.y-=y*.32
   cam.position.y+=[8,1,5,7,-2,2][finale]*bell(t/33)
   if(finale===2){
     cam.position.y+=4*bell(t/15);look.y=sea.position.y+1
     look.x=x(s+D)+7*sin(t*.69)
   }
  }
  if(bypass){
   const u=sat(t/16.5),portrait=cam.aspect<.8
   const rise=ease(u*1.34)
   cam.position.set(-6+18*u,23+rise*32+(portrait?17:0),-8-79*u)
   look.set(2+8*ease((u-.48)/.52),1.4,-77-44*u)
   bank=.034*sin(u*PI*2)
   divert(t)
  }
  cam.up.copy(up);cam.lookAt(look);cam.rotateZ(bank)
  let surge=(lastKind==='boost'?power*(grade===2?13:10):0)-scan*10+clear*3+(missedKind==='boost'?-7*fall:0)+3*heat
  cam.fov=(last?bypass?59:54:menu?66:69+min(9,(speed-43)*.185)+surge*(reduce?.35:1))+(cam.aspect<.8?9:0);cam.updateProjectionMatrix();cam.updateMatrixWorld()
  trim.scale.x=cam.aspect*.75;trim.position.y=-.116-(cam.fov-70)*.008;trim.visible=!(last||menu)
  dome.visible=!!sm.image;dome.position.copy(cam.position);dome.position.y+=398;dome.rotation.y=-.44+.0018*t
  sea.position.z=-s;sea.position.y=last?(.16+[5.3,7,3,4.5,8,.38][finale]*ease(t/12)):-.02
  atmosphere(t,s,low,reduce)
  uniforms.clock.value=t;uniforms.mode.value=dry(k)&&k!=='oasis'?2:isRoad?1:0
  // Ambulance and van have a visible independent life before a catch-up
  // cue, with an opening lane left clear for them on the bridge.
  let chase=t*pace+24+4.2*sin(t*.7),carLead=(id===0||id===3)&&road(districtAt(chase))&&road(districtAt(chase+6))&&road(districtAt(chase-6))&&!last
  if(carLead&&lastKind==='boost')chase+=13*ease((hit-.22)/1.6)
  if(carLead&&missedKind==='boost')chase+=14*bell(miss/2.9)
  if(carLead&&!road(districtAt(chase+6)))carLead=false
  ambulance.visible=carLead
  if(carLead){
   at(ambulance,chase,.04,1.43*cos(t*.6))
   if(id===0){ambulance.children[1].visible=sin(t*16)>0;ambulance.children[2].visible=sin(t*16)<0}
  }
  lead.visible=escort.visible=last&&!bypass
  if(last&&!bypass){
   let u=s+24+4*cos(.23*t)
   at(lead,u,y-2+2*cos(t*.32),6*sin(t*.3))
   at(escort,u+8,y+1+4*sin(t*.42),-6*cos(t*.31))
   lead.rotation.z=.14*sin(t*.5);escort.rotation.z=-.13*sin(t*.5)
   if(finale===4||finale===2)escort.visible=false
  }
  if(bypass&&state.extracted&&t<5){
    const frac=ease(t/5)
    escort.visible=true
    escort.position.set(3-21*frac,14+frac*45,-30-48*frac)
    escort.rotation.z=-.41*sin(t*.83);escort.rotation.x=.25
  }
  traffic.forEach((o,j)=>{
   let dir=j%2?1:-1,v=(j*33+18*dir*t-s)%396,z=s+((v+396)%396)-15
   o.visible=road(districtAt(z))&&road(districtAt(z+6))&&road(districtAt(z-6))&&(!low||j<8)&&z-s<(low?103:225)
   if(carLead&&abs(chase-z)<9)o.visible=false
   if(o.visible){at(o,z,.04,dir*(j%3?6.92:3.16));if(dir<0)o.rotation.y+=PI}
  })
  pedestrian.forEach((o,j)=>{
   let z=s+((j*17+((1.8*t-s)%183+183))%183),a=districtAt(z)
   o.visible=!last&&['town','city','tower','port','factory'].includes(a)&&z-s<(low?39:87)
   if(o.visible){
    at(o,z,.19+.025*abs(sin(6.7*t+j)),(j%2?-1:1)*(road(a)?11.8:width(a)-5.12))
    if(j%3===0)o.rotation.y+=PI
    o.userData.animate(t)
   }
  })
  // A ferry doing 12 m/s enters view and is overtaken. The wake and bridge
  // are kept outside the camera route, including on the rescue approach.
  const ferryTime=({0:204,1:13.5,9:59,10:146,11:70,15:151})[id]
  boat.visible=!last&&abs(t-ferryTime)<10
  if(boat.visible){
   const u=ferryTime*pace+12*(t-ferryTime)
   at(boat,u,.15*sin(t*1.63),id===1?-17:17)
   boat.rotation.z=.047*sin(t*1.36)
  }
  launches.forEach((o,j)=>{
   if(finale===2){
    const z=55+6.15*t+j*27
    at(o,z,sea.position.y+.13*sin(3*t+j),(j?-1:1)*(5+2.7*cos(t*.67+j)))
    o.visible=true;o.rotation.y+=.26*sin(t*.72+j)
    o.rotation.z=.056*sin(t*3.6+j)
    return
   }
   const p=({1:30.5,4:63,9:194,10:109.3,11:189.5,15:146})[id]+j*.48
   o.visible=!last&&abs(t-p)<6.2
   if(o.visible){
    const dir=j?1:-1,dt=t-p,u=pace*p+dt*23
    at(o,u,.15*sin(t*3+j),dir*(3.31+min(16,dt*dt*8)))
    o.rotation.y+=dir*(dt<0?.51:-.33)*min(1,abs(dt)*1.7)
    o.rotation.z=.08*cos(t*3);o.rotation.x=.065*sin(t*5)
   }
  })
  birds.visible=!last&&['ice','cliff','falls','bay','oasis','snow','ship'].includes(k)&&t%28<9
  if(birds.visible){
   let q=t%28,u=s+198-21*q
   at(birds,u,A+8+8*sin(t*.3),31-5*q)
   birds.rotation.z=.25*sin(t*.76)
  }
  for(const event of shows){
   const dt=t-event.time
   event.root.visible=dt>=-event.early&&dt<=event.late
   if(event.root.visible)event.animate(dt,state.rush)
  }
  // Before a choice, leave a clear view of the city. On dispatch a second
  // rescue craft skims the low line, or a survey aircraft climbs out.
  const dispatch=side!==0&&choiceAge>=0&&choiceAge<(state.rush?4.5:7.65)&&!last&&!menu
  let wingPoint=null
  if(dispatch){
    const f=choiceAge,z=s-7+f*29
    escort.visible=true;escort.scale.setScalar(.81)
    at(escort,z,max(4.4,alt(z)+(side===1?2.5+6*f:-1.3)),side*(5.5+2.2*sin(f*1.45)))
    escort.rotation.z=side*.37*cos(1.63*f);escort.rotation.x=side>0?.18:-.08
    if(!state.rush){
     // Ease the dispatched wing alongside us, then send it off on its job.
     const align=ease((f-.15)/max(.3,(state.wingStart||2.1)-.15)),exit=ease((f-5.88)/1.77)
     let arc=sin((f-1.9)*.94+beat*1.35)
     const ndc=vec(side*(.24+arc*.21+1.35*exit),.09*arc+.09+.42*side*exit,0)
     let pos=ndc.clone().unproject(cam).sub(cam.position).normalize().multiplyScalar(18+3.17*f+114*exit).add(cam.position)
     escort.position.lerp(pos,align)
     escort.rotation.z+=.36*exit*side
     wingPoint=[.5+.5*ndc.x,.5-.5*ndc.y]
    }
  }
  // Keep the target, its light and the sight together during hard banks.
  // The rig steers to maintain visual contact in portrait orientations.
  const hold=!kind&&chain>0
  if(hold&&state.tracking&&labels[state.tracking]&&lastAim?.base===base&&(lastAim.chain<chain||lastAim.hold&&lastAim.t>=t-.35))kind=state.tracking
  const active=!!labels[kind],won=lastKind&&hit>=0&&hit<(lastKind==='drop'?.76:1.82),lost=missedKind&&miss>=0&&miss<1.57
  const task=active?kind:won&&(!lost||hit<miss)?lastKind:lost?missedKind:''
  const success=task&&!active&&task===lastKind&&won&&(!lost||hit<miss)
  const h=active?0:success?hit:miss,ph=active?phase:success?hitPhase:1
  const aim=vec(0,0,0),point=vec(0,0,0)
  let label=labels[kind]?.[min(chain,2)],target=null
  hazard.visible=medic.visible=relay.visible=parcel.visible=pulse.visible=false
  if(task&&!last&&!menu){
    // Follow the road vehicle whenever it stays in frame during the tap.
    const streetLock=task==='boost'&&carLead&&chase-s>8
     &&max(alt(base*pace),alt((base+2)*pace),alt((base+4.75)*pace))<14.5&&abs(lane)<.46
    if(streetLock){
      target=ambulance
      aim.copy(target.position);aim.y+=2.07;aim.x+=chain%2?.65:-.65
      point.copy(aim).project(cam)
      if(active&&abs(point.x)>.55)target=null
    }
    if(!target){
     target=task==='evade'?hazard:task==='drop'?parcel:task==='rescue'?medic:task==='scan'?relay:lead
     const front=task==='evade'?16+67*(1-ph):task==='drop'?12+26*(1-ph):task==='boost'?21+13*(1-ph):17+7*(1-ph)
     let z=s+front
     const steer=sin(base*.38+t*1.68+id),off=task==='evade'?-.9:task==='drop'?1.9-3*ph:task==='rescue'?-1.55:task==='scan'?.73:1.2
     let aimY=alt(z)+y-A+off+steer*.98
     if(task==='evade')aimY=alt(z)+y-A-1.33
     let move=task==='evade'?0:sin(t*1.15+id)*3.42
     at(target,z,max(3.31,aimY),drift*.81+move)
     target.rotation.x=task==='drop'?.15:task==='evade'?0:.052*sin(t*.84)
     target.rotation.z=task==='evade'?.04*sin(t*1.6):.51*bank+.19*cos(1.48*t+id)
     if(target===parcel){
       target.rotation.y+=t*1.48
       chute.visible=active||!success
       chute.rotation.z=sin(t)*.15
     }
     if(target===hazard){
       blink.material.opacity=.64+.33*sin(t*13)
       for(let r of riggers)r.userData.spin(t)
     }
     if(target===medic){
       medic.userData.spin(t)
       response.material.color.setHex(success?cyan:red)
       response.material.opacity=success?1:.5+.48*sin(t*12)
     }
     if(target===relay){
       relay.userData.spin(t)
       lens.material.opacity=success?1:.68+.29*sin(t*7)
       dataPlane.visible=success&&h<1
       dataPlane.position.z=3-6*h
     }
     target.visible=true
     // Rescue tiltrotors, survey pods and jets each have a different span.
     const gap=task==='boost'?2.6:task==='rescue'?3.4:2.79
     const px=active&&total>1?(chain===0?-gap:chain===1?gap:0):0
     aim.set(px,px?.36:0,px?1.5:0).applyQuaternion(target.quaternion).add(target.position)
     point.copy(aim).project(cam)
     let a=point.x,b=point.y
     const u=cam.aspect<.8?.42:.51,v=cam.aspect>1.3?.28:.4
     point.x=max(-u,min(u,point.x));point.y=max(-v,min(v,point.y))
     // Apply acceleration limiting in screen space to the craft itself.
     if(active&&lastAim?.base===base&&lastAim.t<t&&lastAim.chain===chain){
       const dt=t-lastAim.t,dx=point.x-lastAim.x,dy=point.y-lastAim.y
       const frac=min(1,dt*cam.aspect*1.34/max(.00001,Math.hypot(dx*cam.aspect,dy)))
       point.x=lastAim.x+dx*frac;point.y=lastAim.y+dy*frac
     }
     if(a!==point.x||b!==point.y)target.position.add(point.clone().unproject(cam).sub(aim))
     if(!active){
      const f=ease(h/.78),dir=sin(base+id)<0?-1:1
      if(task==='drop'){
       if(success){
        const socket=vec(.23,-.36,-1.33).applyQuaternion(cam.quaternion).add(cam.position)
        target.position.lerp(socket,ease(h/.74));target.scale.setScalar(1-.89*ease(h/.74))
       }else{
        target.position.y-=h*12;target.position.z+=h*2
        target.rotation.x+=h*.32
       }
      }else if(task==='evade'){
       // Stay low as the camera crosses the cable. On a miss, spring
       // the rig upwards behind the emergency climb and break the line.
       target.position.z+=front*f*1.28
       target.position.x=mix(target.position.x,x(s+front*(1-f))+drift,f)
       target.position.y=mix(target.position.y,max(1.46,y-(success?6.85:5.27)),ease(h/.41))
       target.rotation.z+=(success?.11:.25)*f
       if(h>.74)target.visible=false
      }else{
       const turn=ease(h/1.64)
       let dist=task==='boost'&&success?front-(front+12)*turn:front+(success?38:91)*turn
       const laneOffset=task==='boost'&&success?7:task==='scan'?6:4
       let climbOut=task==='boost'&&success?4:task==='rescue'&&success?-3:success?11:22
       let dst=s+dist
       target.position.x+=x(dst)-x(z)+dir*laneOffset*turn
       target.position.y=max(4.2,target.position.y+(alt(dst)-alt(z))+climbOut*turn)
       if(task==='boost'&&success){
        const safe=ease((h-.18)/.54)
        target.position.x=mix(target.position.x,x(dst)+drift+dir*6.9,safe)
        target.position.y=mix(target.position.y,alt(dst)+y-A+7.7,safe)
       }
       target.position.z=-dst
       target.rotation.z+=dir*turn*.63
       target.rotation.x+=turn*(climbOut<0?-.21:.3)
      }
     }else target.scale.setScalar(1)
    }
    if(success&&h<.76&&(task==='rescue'||task==='scan')){
     pulse.visible=true;pulse.position.copy(target.position)
     pulse.rotation.copy(target.rotation);pulse.scale.setScalar(.48+h*2.66)
    }
  }
  if(active)lastAim={base,x:point.x,y:point.y,t,chain,hold}
  if(!renderer.software&&frame++%(low?5:2)===0){
   mirror.copy(cam,false);mirror.position.y=sea.position.y*2-cam.position.y;mirror.up.copy(down)
   let p=cam.getWorldDirection(new V());p.y*=-1;mirror.lookAt(mirror.position.clone().add(p));mirror.rotateZ(-bank);mirror.updateMatrixWorld()
   pm.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
   sea.visible=false;trim.visible=false;rain.visible=false;renderer.setRenderTarget(rt);renderer.render(scene,mirror);renderer.setRenderTarget(null)
   sea.visible=true;trim.visible=!(menu||last);rain.visible=!last
  }
  return {x:point.x*.5+.5,y:.5-point.y*.5,speed,bank,height:y,theme:k,label,wingPoint}
 }
 update.release=()=>{rt.dispose();mats.forEach(m=>m.dispose());maps.forEach(t=>t.dispose())}
 return update
}
