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
 const pace=last?14:[36,65,0,40,52,0,62,76,0,53,70,62,0,78,65,54][id]
 const themes=last?['town','town','town','town','town']:{0:'city tower port bridge bay',1:'bay port bay bay ship',3:'bridge casino bridge tower cause',4:'factory port factory town factory',6:'rift pine falls rift falls',7:'sand solar oasis solar sand',9:'port ship port town ship',10:'cliff ship cliff bay cliff',11:'town bay town pine bay',13:'snow rift ice snow ice',14:'ice dam pine dam rift',15:'town town town town town'}[id].split(' ')
 const timeAt=s=>s/pace, section=s=>min(4,max(0,floor(timeAt(s)/43.2)))
 const theme=s=>themes[section(s)],districtAt=s=>theme(160*floor(s/160)+80)
 // A district changes the buildings. It never changes the traffic surface.
 const convoy=!last&&(id===0||id===3),tide=convoy?-5.4:-.02
 const road=k=>convoy&&k!=='bay'
 const quay=convoy?160*Math.round((id===0?172.8:188)*pace/160):Infinity
 const stop=quay-103
 const roadDeck=s=>road(districtAt(s))&&s<quay
 const bridge=k=>k==='bridge'||k==='cause'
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
 // Highway radii permit a continuous chase without snapping the van sideways.
 const x=s=>convoy?64*sin(s*.0044+id)+10*sin(s*.009-id)+82*sin(s*.0029):bends[0]*86*sin(s*.0058+id)+bends[1]*14*sin(s*.017-id)+bends[2]*2.9*sin(s*.034)+115*sin(s*.00296)
 // Each flight has its own vertical route. Controls are spaced 10.8 seconds
 // apart and joined with monotone Hermite splines to avoid snapping on crests.
 const levels={
  0:[6.15,5.45,9,6.4,9,18,46,13,9,27,16,6,9,6,16,32,7,8,41,22,10],
  1:[27,8,24,6,13,57,13,5,9,7,29,12,8,19,53,12,6,15,10,6,15],
  3:[8,5.8,8,19,34,12,6,11,6,7,14,9,13,46,18,6,8,19,6,7,38],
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
  if(id===9&&!last){
   h=Math.min(47,9+h*.35+(n%4)*2)
   const paint=pick([0xf5bd92,0xf4ebe0,0xffdea4,0xd3dbc4,0xffc399],n)
   box(X,h/2-1,Z,w,h+2,d,paint,mt,.82+rand()*.18)
   box(X,h,Z,w+.7,1.34,d+.5,0xffedc1)
   const door=0x245a79
   if(n%4===0){
    box(X,h+6,Z,4,12,4,0xf5dab8)
    box(X,h+11,Z,4.6,1,4.6,door)
    box(X,h+13,Z,2.5,3,2.5,0xe1ad77)
    box(X,h+16,Z,.28,4,.28,amber)
   }
   for(let j of [-1,1]){
    box(X+j*w*.47,h*.48,Z+d*.5,.67,h,.73,paint)
    box(X,h*.73,Z+j*d*.52,w*1.02,.78,1.5,door)
   }
   return
  }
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
 // Opaque, aggregate-textured tarmac with worn wheel paths and soft,
 // baked pools of lamplight. Shared by software and WebGL rendering.
 if(convoy){
   const asphalt=surface(512,512,g=>{
    g.fillStyle='#293044';g.fillRect(0,0,512,512)
    for(let k=0;k<5;k++)for(let d of [-1,1]){
     const a=256+(k-2)*97+d*20
     const f=g.createLinearGradient(a-17,0,a+17,0)
     f.addColorStop(0,'#121b2d00');f.addColorStop(.5,'#10172875');f.addColorStop(1,'#10172800')
     g.fillStyle=f;g.fillRect(a-17,0,34,512)
    }
    for(let d of [-1,1]){
     const a=256+d*170
     const f=g.createRadialGradient(a,256,0,a,256,202)
     f.addColorStop(0,id===3?'#ffa25c65':'#79e4ff54');f.addColorStop(1,'#bbcfff00')
     g.fillStyle=f;g.fillRect(0,0,512,512)
    }
    for(let i=0;i<16000;i++){
     g.fillStyle=i%2?'#04091428':'#adc4e91f'
     g.fillRect(rand()*512,rand()*512,.66+rand()*2,1+rand()*5)
    }
    // Wet tar under the lamps. Worn aggregate breaks the reflection into
    // shallow pools. Use a separate seed to leave the route unchanged.
    for(let n=0;n<8;n++){
     let X=[48,455,91,424,297,216,153,369][n],Y=64+370*noise(73*n+51)
     g.save();g.translate(X,Y);g.scale(n<4?.28:.12,1)
     const hue=['#fc3776','#ff9641','#56cfff','#b658ed','#7380fb','#6296ed','#9ecdea','#bfbaff'][n]
     const l=g.createRadialGradient(0,0,0,0,0,146)
     l.addColorStop(0,hue+(n<4?'80':'4a'));l.addColorStop(1,hue+'00')
     g.fillStyle=l;g.fillRect(-150,-150,300,300)
     for(let j=0;j<122;j++){
      let p=noise(j+173*n)-.5,b=noise(j*84+n)-.5
      g.globalAlpha=(.5-abs(p))*(.5-abs(b))*(n<4?1.95:.9)
      g.fillStyle=j%6?'#c3f5ff':'#040817'
      g.fillRect(p*122,b*233,12+noise(n+j)*43,.53+noise(j*4)*2)
     }
     g.restore()
    }
    g.fillStyle='#151827';g.fillRect(0,50,512,1.4)
   })
   asphalt.wrapS=asphalt.wrapT=T.RepeatWrapping;asphalt.anisotropy=2;mat({map:asphalt})
 }
 // A single shopfront atlas carries four different interiors, illuminated
 // awnings and a separate van livery. It is only built for road missions.
 const retail=mats.length
 if(convoy)mat({map:surface(512,512,g=>{
  function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
  const names=['LOTUS   ·   24H','KOI   MARKET','MEI   TEA','KWUN   PHOTO']
  for(let n=0;n<4;n++){
   g.save();g.translate(0,n*100)
   let hue=['#ff7634','#26dbf7','#ff3656','#ae70ed'][n]
   let lit=['#ffc98a','#9febff','#ffac81','#ffaaef'][n]
   rect(0,0,512,100,'#0b1628')
   let wash=g.createLinearGradient(0,22,0,96)
   wash.addColorStop(0,lit);wash.addColorStop(.36,hue);wash.addColorStop(1,'#172033')
   rect(10,30,492,65,wash)
   for(let i=0;i<10;i++){
    let X=i*50+16
    if(noise(n*12+i)<.38){
      rect(X,30,37,55,'#18223c')
      for(let j=0;j<7;j++)rect(X+1,33+6*j,35,2,'#303754')
    }else{
     for(let j=0;j<4;j++){
      rect(X+1,38+6*j,33,2,'#42123452')
      rect(X+4,41+6*j,15,1,'#ffffcc94')
     }
    }
   }
   rect(0,29,512,64,'#0c123a33')
   for(let i=0;i<22;i++){
    let a=i*23,b=48+noise(188*n+i)*22
    rect(a,b,19,30,'#452f35')
    for(let j=0;j<5;j++)rect(a+j*4,b-5*noise(i*j),3,7,(i+j)%3?lit:'#411827')
   }
   for(let i=0;i<10;i++){
    let a=i*50+3
    rect(a,34,13,58,'#1c2739');rect(a+13,34,3,58,'#203440b0')
    if(i%3===2){rect(a+22,31,22,34,'#172139');rect(a+25,33,16,25,lit);rect(a+28,36,10,13,hue)}
    rect(a+8,23,46,2,lit)
    rect(a+8,26,46,4,hue)
   }
   rect(0,77,512,5,'#21263f');rect(0,85,512,11,'#172339')
   rect(3,2,506,20,'#22243e');rect(70,9,114,3,hue);rect(328,9,114,3,hue)
   g.textAlign='center';g.fillStyle='#fff4dc';g.font='bold 18px sans-serif'
   g.fillText(names[n],256,18,136);g.restore()
  }
  rect(0,400,512,112,'#172030');rect(4,404,236,104,'#ed3928')
  g.textAlign='center';g.fillStyle='#fffac8';g.font='bold 83px sans-serif'
  g.fillText('AMBULANCE',122,486,225)
  for(let i=0;i<4;i++)rect(255,407+i*27,249,10,'#ffc229')
 })})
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
   lathe(B,x0,z0,[[-6,11,iron],[3,10],[5,6],[15,5,red],[20,4.5],[26,4,iron],[26.6,5],[27.2,5],[27.3,3.6,0xffdc87],[31,3.6,red],[31.5,5,red],[35,.3]],stone,12)
   box(x0,36,z0,.25,4,.25,iron)
   for(let j=0;j<8;j++)box(x0+3.55*cos(j*PI/4),29.2,z0+3.55*sin(j*PI/4),.37,4,.37,iron)
  }
  if(k==='city'||k==='tower'){
   // Cross-braced towers and stepped observation spires.
   let U=a+d*61
   if(i%7===0){
    for(let l=0;l<3;l++)box(U+10*d*l,52+18*l,Z-6*l,17,104+36*l,29,0xffffff,night?1:4)
    for(let l=0;l<5;l++){
     beam([U-8*d,l*26,Z+15],[U+8*d,(l+1)*26,Z+15],.87,cyan)
     beam([U+8*d,l*26,Z+15],[U-8*d,(l+1)*26,Z+15],.68,white)
    }
    for(let q=0;q<2;q++)box(U+19*d,191,Z-17+9*q,.57,32,1,white)
   }else if(i%9===3){
    lathe(B,U,Z,[[0,13],[81,9],[82,16,night?cyan:amber],[84,16],[91,12],[99,5]],white,12,night?2:3)
    lathe(B,U,Z,[[98,4],[117,2,red],[119,2],[144,.4]],white,8)
   }
   if(k==='city'&&i===7){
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
   if(i===15){
    for(let v of [-1,1])beam([U+v*19,0,Z],[U,48,Z],2,stone)
    const b=batch()
    for(let z of [-3,3])ring(b,0,0,z,36,1.3,0xffb269,32)
    for(let j=0;j<16;j++){
     let L=j*PI/8,u=cos(L)*35,v=sin(L)*35
     b.beam([0,0,0],[u,v,0],.34,0xffde93)
     b.box(u,v,0,3.5,3.5,7,0xff4683);b.box(u,v,0,3.68,2.52,7.05,navy)
    }
    make(b,U,48,Z,(o,t)=>o.rotation.z=.078*t)
   }else if(i===12||i===19){
    lathe(B,U,Z,[[0,16],[35,10],[57,14],[82,25],[86,23],[96,15]],white,14,2)
    for(let j=0;j<12;j++){
     const p=(r,y)=>[U+r*cos(j*PI/6),y,Z+r*sin(j*PI/6)]
     beam(p(10.5,35),p(26,83),1.1,gold);beam(p(26,83),p(2,109),.64,0xff63a7)
    }
   }
  }
  if((k==='bay'||k==='bridge'||k==='cause')&&id<4&&[3,31,42].includes(i)){
   let U=a+d*82
   if(i%3===1)beacon(U,Z)
   else{
    // Island convention centre with overlapping shell roofs.
    box(U,-.63,Z,61,11.74,40,iron);box(U,8,Z,56,7,35,0xffffff,night?1:4)
    for(let q=-1;q<2;q++)for(let j=0;j<7;j++){
     let pt=(u,v)=>[U+q*13+u*20-10,12+sin(u*PI)*(v?19:6),Z+(v?22:-22)]
     quad(pt(j/7,0),pt((j+1)/7,0),pt((j+1)/7,1),pt(j/7,1),white,.8+.25*sin(j*.55))
    }
   }
  }
  if((k==='factory'||k==='port')&&i%9===1){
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
  if(id===6&&[4,14,47,67].includes(i)){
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
   if(i%7!==0){if(i%8===3)turbine(a+d*58,49,Z)}
   else{
    let U=a+d*31
    box(U,10,Z,15,21,14,0xb87242)
    for(let l=-3;l<=3;l++)box(U+l*2,21,Z,1.1,2,14,0xc98950)
    lathe(B,U,Z,[[21,6],[23,6],[25,4],[27,1],[29,.25]],0x438d91,12)
    for(let l=-2;l<=2;l++)box(U+l*2,14,Z+7.1,.7,4,.2,iron)
   }
   if(k==='solar'&&[29,76].includes(i)){
    let b=batch()
    for(let l=0;l<5;l++){
     let u=13+l*4;box(a+d*u,2.99,Z,.47,6,.47,white)
     b.box(u*d,0,0,3.85,.19,12,0x5384b3)
     b.box(u*d,.12,0,.12,.1,12,white)
    }
    make(b,a,6,Z,(o,t)=>{o.rotation.x=.67*sin(t*.7+i)})
   }
  }
  if(k==='cliff'&&[4,41,81].includes(i)){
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
  // Gibraltar, Tangier and Lake Geneva have different working waterfronts.
  if(id===10&&k==='cliff'&&[2,7,15,40,51,79,84].includes(i)){
   const U=a+(i%3?30:51)
   lathe(B,U,Z,[[-2,13],[2,10],[5,6],[9+i%5,3],[10+i%5,.05]],stone,8,8)
   if(i===7||i===84){
    box(U,13,Z,.56,10,.56,navy)
    box(U,18,Z,2,1.72,2,red)
   }
  }
  if((k==='bay'||k==='ship'||k==='cliff')&&id>=9&&[9,10,11,15].includes(id)&&i%4!==0){
   const dir=k==='cliff'?1:d
   const marina=id===11||id===15
   const U=a+dir*(24+11*noise(i))
   const col=pick([0xca4d2f,0x27687d,0xe7b549,0x459eac],i)
   if((i%4===1||marina&&i%5===2)&&i%7<=2){
    const platform=batch()
    for(let j of [-1,1]){
     platform.box(j*3,1,0,2.7,2.7,19,col)
     platform.beam([j*3,1,-9],[j*3,3,-11],1.78,white)
     platform.box(j*3,1,7,1.42,1.56,6,navy)
     platform.box(j*2.8,4,0,.45,4,7,white)
    }
    platform.box(0,2.87,0,9,1.5,15,white)
    platform.box(0,4.15,0,6.8,2.37,9,navy)
    platform.box(0,5.5,0,7.5,.56,10,col)
    make(platform,U,.07,Z,(o,t)=>{o.position.y=.14*sin(t*1.6+i);o.rotation.y=.38*dir;o.rotation.z=.044*cos(t*2.1)},370)
   }else if((i%4===1||marina&&i%5===2)&&!(id===11&&i===24)){
    // Sloop with a tapered bow and two taut panels.
    const hull=batch(),{beam,quad,box}=hull
    for(let u of [-1,1]){
     quad([0,-.52,-10],[u*2.5,-.5,7],[u*2.72,1.34,7],[0,1.82,-10],col)
     quad([0,1.82,-10],[u*2.72,1.34,7],[0,1.3,7],[0,1.3,0],white)
    }
    box(0,.5,6.88,5.25,1.85,.35,ink)
    box(0,1.74,2.66,3,.95,5,white);box(0,2.05,2.66,3.08,.43,5.1,ink)
    beam([0,1,0],[0,21,0],.26,iron)
    beam([0,3,0],[dir*6,3,6],.18,iron)
    quad([0,3,0],[dir*6,3,6],[0,20,0],[0,20,0],i%3?0xfff4dc:col)
    quad([0,2,-9],[dir*2,3,-.8],[0,16,0],[0,16,0],i%3?col:white)
    make(hull,U,.14,Z,(o,t)=>{o.rotation.z=.091*sin(2*t+i);o.position.y=.16*sin(t*2.3+i);o.rotation.y=dir*.36},360)
   }else if(i%5===2&&id!==11){
    const U=a+dir*32
    box(U,1,Z,9,3.88,27,navy)
    box(U,2.25,Z,9.3,.44,27.2,col)
    box(U,5,Z,8,6,13,white);box(U,6,Z,8.2,2.55,13.2,ink)
    box(U,9,Z,4.7,3.2,5.54,col)
    for(let n=0;n<6;n++)box(U-dir*4.5,1.5,Z+4*n-10,1,2,1.6,steel)
   }else if(marina&&i%3===0){
    // Small boat club reached by a continuous jetty to the wooded shore.
    for(let l of [-1,1])box(U+dir*48,1,Z+l*10,96,2.4,2,0x997a55)
    box(U,1,Z,14,3,28,iron)
    box(U,5,Z,10,7,22,0xf8eacb);box(U,6,Z,10.2,2.7,22.2,ink)
    for(let r of [-1,1])quad([U+6*r,8,Z-12],[U+6*r,8,Z+12],[U,12,Z+12],[U,12,Z-12],0xb85932)
   }
  }
  if((k==='ship'||k==='bay')&&id>=9&&i%19===5){
   let U=a-d*42
   if(id===11||id===15){
    lathe(B,U,Z,[[-1,6],[1,6],[1.2,1],[36,1.7],[61,4],[73,.3]],ice,8)
    for(let j=0;j<17;j++){
     const p=v=>[U+v*v*12*cos(j*2.4),67-68*v*v+sin(j)*5,Z+v*11*sin(j*2.4)]
     for(let l=0;l<3;l++)beam(p(l/3),p((l+1)/3),.55,ice)
    }
   }else turbine(U,53,Z)
  }
  if(k==='town'&&id>=11&&[2,12,36,71].includes(i)){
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
  if(k==='snow'&&[8,71].includes(i)){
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
  if(k==='ice'&&id===13&&[89,94].includes(i)){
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
  if(k==='dam'&&i===22||k==='falls'&&[38,77].includes(i)){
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
  if(k==='town'&&id===15&&[4,60].includes(i)){
   // Rotating warning beacons mark the near quay.
   const U=a-d*21
   box(U,3,Z,.26,6,.26,iron)
   for(let q of [-1,1])beam([U,5.4,Z],[U+q*1.4,6.3,Z],.17,iron)
   let b=batch()
   b.box(0,0,0,3.22,.44,.5,amber)
   for(let q of [-1,1])b.box(q*1.31,.31,0,.44,.36,.44,red)
   make(b,U,6.43,Z,(o,t)=>{o.rotation.y=t*1.94;o.position.y=6.43+.14*sin(t*4.2)},235)
  }
  if(id===13&&[2,68].includes(i)){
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
  if(k==='dam'&&[19,27,56,63].includes(i)){
   // Pump houses on alternating sides of the reservoir, with intake pipes.
   const U=a+d*32
   box(U,2,Z,26,6,42,iron)
   box(U,12,Z,20,15,32,white)
   box(U,15,Z,20.5,5,32.5,ink)
   box(U,20,Z,21,1.55,33,red)
   for(let h=-1;h<=1;h++){
    let z=Z+9*h
    beam([U-d*19,-1,z],[U-d*16,5,z],2.25,0x72898e)
    beam([U-d*16,5,z],[U-d*8,7,z],2.25,0x8fa5ab)
    box(U-d*16,5,z,2.5,2.4,2.4,amber)
   }
  }
  if(k==='dam'&&i===22){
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
 // The whole main span is authored once. Each streaming sector builds
 // just its part of the cables at the same station as the deck below.
 function spanDetails(B,s){
  const {beam,box}=B
  const center=id===0?5250:s<2000?810:4170
  const offset=s-center
  if(abs(offset)>300)return
  for(let d of [-1,1]){
   const P=(dz,height,w=12.95)=>[x(s+dz)+w*d,height,-s-dz]
   const tie=()=>beam(P(0,-.63,10.5),P(0,-.63,13.6),.84,ironTint)
   if(id===0){
    const h=t=>abs(t)<160?9+55*(t/160)**2:64-64*(abs(t)-160)/140
    if(offset<300)beam(P(0,h(offset)),P(10,h(offset+10)),.54,white)
    if(abs(offset)===160){
     box(...P(0,31),3.34,74,5.4,white)
     beam(P(0,2,11.7),P(0,61,11.7),.31,cyan)
     beam(P(0,55),P(0,61,0),1.27,ironTint)
     box(...P(0,68.4),1,.78,2,red)
     if(d===1)box(...P(0,55,0),26,1.91,4.4,white)
    }else if(abs(offset)%20===0||abs(offset)===300){
     tie()
     beam(P(0,-.72),P(0,h(offset)),.14,steel)
     box(...P(0,h(offset)),.43,.35,.52,amber)
    }
   }else if(center===810){
    if(abs(offset)>160)continue
    const h=t=>49*(1-(t/160)**2)
    if(offset<160){
     beam(P(0,h(offset)),P(10,h(offset+10)),1.8,0xce473d)
     beam(P(0,h(offset)+.96),P(10,h(offset+10)+.96),.17,amber)
    }
    if(abs(offset)%20===0){
     tie()
     if(abs(offset)<160)beam(P(0,-.6),P(0,h(offset)),.31,0xeec8a2)
     else box(...P(0,-2.6),4.4,7,6,steel)
    }
    if(abs(offset)===60&&d===1)box(...P(0,h(offset),0),26,1.48,2,0xce473d)
   }else{
    if(!offset){
      beam(P(0,-6,14),P(0,90,7),3.3,0xffbe75)
      beam(P(0,15,13.5),P(0,90,8.45),.32,0xff7731)
      beam(P(0,72,8),P(0,72,0),2.4,white)
      box(...P(0,90.4,7),1.7,.92,1.7,red)
    }
    if(offset&&abs(offset)%30===0&&abs(offset)<240){
     tie()
     // Cantilever stays broken along the deck spline to retain clearance.
     for(let dz=0;dz<10;dz++){
      const p=i=>P(-offset*i/10,-.6+i*(6.1+abs(offset)*.012),12.95-i*.5)
      beam(p(dz),p(dz+1),.24,white)
     }
    }
   }
  }
 }
 // The final pier and the air-freight apron are real, walled platforms.
 // The rear service bay is at the convoy's world-space stopping point.
 function landing(B,s,j){
  const {box,beam,quad}=B,X=x(s),N=x(s+10)
  const freight=id===3,W=freight?137:45
  if(s>=quay&&freight)
    quad([X-W,.01,-s],[X+W,.01,-s],[N+W,.01,-s-10],[N-W,.01,-s-10],steel)
  for(let d of [-1,1]){
   const U=X+d*W,V=N+d*W
   quad([X+d*11.2,-.035,-s],[U,-.035,-s],[V,-.035,-s-10],[N+d*11.2,-.035,-s-10],s>=quay-160?ironTint:steel)
   quad([U,-7,-s],[U,0,-s],[V,0,-s-10],[V,-7,-s-10],ironTint)
   beam([U,.14,-s],[V,.14,-s-10],.44,white)
   if(s===quay-320||s===quay-10){
    const z=s===quay-10?quay:s,A=x(z)
    quad([A,-7,-z],[A,0,-z],[A+d*W,0,-z],[A+d*W,-7,-z],ironTint)
   }
   if(s<quay&&j%3===1){
    box(X+d*14,1,-s,.4,2,.4,white)
    box(X+d*14,2.1,-s,.5,.2,.5,freight?cyan:amber)
   }
   // Reflective apron markings lead into the actual treatment / freight
   // bays. All stop short of the loading lane and the emergency vehicle.
   if(s>=quay-160&&s<quay){
    const line=(a,b,h,f,c)=>quad([X+d*a,.018,-s-h],[X+d*b,.018,-s-h],[N+d*b,.018,-s-f],[N+d*a,.018,-s-f],c)
    line(11.25,11.45,0,10,amber)
    line(15.77,15.9,0,10,white)
    if(j%2===0)line(11.45,15.77,4,4.28,white)
    if(s>=quay-80&&s<quay-20){
     line(8.9,10.35,2,4,amber)
     line(8.9,10.35,5,7,amber)
    }
    if(!freight&&s<quay-125){
     box(X+14*d,1.1,-s,.28,2.2,.28,navy)
     box(X+14*d,1.93,-s,.3,.27,.3,cyan)
    }
   }
   if(s===quay-110){
    const A=X+29*d
    if(d<0){
     if(!freight){
      // Open quay canopy, lit treatment bays and equipment cases.
      for(let h of [-1,1])for(let u of [-1,1])
       box(A+h*11,3,-s+u*17,.51,6,.51,white)
      box(A,6.1,-s,24,.52,36,0x2b7d90)
      box(A,5.87,-s+18,24,.4,.7,cyan)
      for(let u of [-1,0,1]){
       box(A,1.05,-s+u*8,9.8,2.1,4.6,white)
       box(A,1.25,-s+u*8,10,.49,4.8,red)
       for(let h of [-1,1])box(A+7,4,-s+u*8+h*1.5,.6,.18,1.75,0xffe694)
       box(A+7,5,-s+u*8,.12,2,.12,ironTint)
       box(A+7,4,-s+u*8,.12,.12,4,steel)
      }
     }else{
      for(let m=0;m<4;m++)for(let n=0;n<=m;n++)for(let h=0;h<3;h++){
        const T=A-m*6.2,L=-s+h*13-13,H=n*3.5+1.68
        box(T,H,L,6,3.4,12,pick([0xbb3631,0xb98038,0x527d81],m+h+n))
        for(let q=-2;q<=2;q++)box(T+q,H,L+6,.18,3.37,.24,ironTint)
        box(T,H+1.67,L,6,.08,12,white)
      }
     }
     continue
    }
    box(A,4,-s,22,8,49,freight?steel:0xe3e9f1)
    box(A,7,-s,22.35,.63,49.6,freight?amber:0x297487)
    box(A,8.35,-s,23,.74,50,navy)
    box(A-d*11,3,-s,.45,5,41,navy)
    for(let n=-2;n<=2;n++)box(A-d*11.4,3,-s+n*9,.44,5,.5,white)
    if(!freight){
     for(let n=-4;n<=4;n++){
      let Z=-s+n*4.5
      box(A-11.38,3.53,Z,.23,2.2,3.91,n%2?0x89cedd:0xffda92)
      box(A-11.58,3.57,Z,.15,2.26,.11,navy)
      box(A-11.51,4.76,Z,.51,.13,4.2,cyan)
     }
     box(A-11.43,6.13,-s,.33,2,7,navy)
     box(A-11.7,6.13,-s,.34,1.62,.53,red)
     box(A-11.7,6.13,-s,.34,.53,1.62,red)
     box(A,9,-s+23,7,7,2,navy)
     box(A,9,-s+24.2,5,1.33,.77,0xff4335)
     box(A,9,-s+24.2,1.33,5,.77,0xff4335)
    }else{
     box(A,13,-s,21,10,48,steel)
     box(A,15,-s,21.5,1.8,49,amber)
     box(A,18,-s,23,.7,50,ironTint)
     for(let n=0;n<3;n++)box(A+d*17,3,-s+n*13,5,6,12,pick([0x237f88,0xe77825,0x854334],n))
    }
   }
   if(s===quay-80){
    // Raised stop line, wheel guides and lamp gantries.
    const bay=x(stop)
    for(let i=1;i<12;i++){
      box(bay+d*3.36,.04,-stop+i-.25,.42,.045,.48,i%2?navy:amber)
    }
    box(bay+d*3.36,.11,-stop-2,.43,.22,3.48,white)
    box(bay,.027,-stop-4,6.49,.048,.65,white)
    box(bay+d*9,4.9,-stop-3,.26,9.8,.26,white)
    box(bay+d*9,9.9,-stop-3,2,.94,.61,steel)
    box(bay+d*9,9.9,-stop-2.65,1.72,.72,.1,0xffefb8)
    for(let q=freight?4:0;q<6;q++){
     box(X+d*(1+q*2),.62,-s,1.88,1.27,.89,q%2?white:amber)
     box(X+d*(1+q*2),1.39,-s,.42,.22,.42,red)
    }
    if(freight&&d===1){
     const A=X+57
     box(A,23,-s,8,46,8,ironTint)
     box(A,46,-s,15,8,14,white);box(A,47,-s,15.5,4,14.5,navy)
     box(A,52,-s,.56,9,.56,steel);box(A,57,-s,.81,.81,.81,red)
    }
   }
   if(freight&&s>=quay-230&&s<quay-20){
    box(X+46*d,.08,-s,.36,.24,.76,cyan)
    box(X+69*d,.08,-s,.36,.24,.76,amber)
   }
  }
  if(!freight&&s===quay-10){
   box(N,.28,-quay,90,.6,.75,white)
   for(let m=-4;m<=4;m++){
    box(N+10*m,-2,-quay,1.55,8,1.55,navy)
    box(N+10*m,2,-quay,1.62,.34,1.62,amber)
   }
  }
 }
 // Air cargo turnaround. The pilot rolls through the open rear ramp.
 if(id===3&&!last){
  const a=batch(),skin=0xb1bccc,amberLamp=0xffcc79
  const {quad,box,beam}=a
  const L=41
  for(const d of [-1,1]){
   quad([d*4.6,9,-18],[d*4.6,9,-28],[d*33,10,-19],[d*33,10,-16],skin)
   beam([d*4.6,9,-18],[d*33,10,-16],.46,white)
   quad([0,11,-1],[0,11,-8],[d*14,12,-4],[d*14,12,-2],skin)
   quad([d*2,10,-9],[d*2,10,-4],[d*2,19,2],[d*2,19,-.6],0xce4823)
   box(d*2.1,16,-1.1,.33,1,3,white)
   box(d*33,10,-16,.6,.51,.45,d<0?red:cyan)
   for(let m of [12,22]){
    const X=d*m
    box(X,8.85,-22,.75,2.4,4,ironTint)
    for(let i=0;i<18;i++){
     const at=(i,z)=>[X+1.8*sin(i*PI/9),6.6+1.8*cos(i*PI/9),z]
     quad(at(i,-18),at(i+1,-18),at(i+1,-25),at(i,-25),0xb03228,.72+.24*cos(i*PI/9))
     quad(at(i,-18),at(i+1,-18),[X,6.6,-18],[X,6.6,-18],navy)
    }
   }
   for(let j of [0,1,2,3]){
    box(d*4.1,1.45,-17-2*j,1.2,2.9,1.76,navy)
    box(d*4.1,2.8,-17-2*j,1.4,1.2,1.7,ironTint)
   }
   for(let j=0;j<10;j++){
    const z=-3.9*j
    box(d*4.58,5.45,z-1.95,.29,6.7,4,steel)
    box(d*4.27,5.65,z,.39,6.5,.16,white)
    beam([d*4.6,8.75,z],[d*2.7,10.62,z],.41,skin)
    quad([d*4.62,8.75,z],[d*2.7,10.62,z],[d*2.7,10.62,z-4],[d*4.62,8.75,z-4],white)
    box(d*2.71,9.87,z-1.9,.43,.18,3.52,0xfff2bc)
    box(d*4.27,5.6,z-1.95,.5,.42,3.9,red)
    // Fuselage ribs, tie-down webbing and emergency lights.
    for(let t=0;t<3;t++){
     box(d*4.38,4.1+1.53*t,z-1.85,.21,.056,3.38,ironTint)
     box(d*4.06,8.67,z-1.94,.18,.11,3.97,t===1?0xb76b28:navy)
    }
    for(let k of [-1,1])beam([d*4.35,5.4+k*2.6,z-.12],[d*4.35,5.4-k*2.6,z-3.81],.098,ironTint)
    box(d*4.14,7.35,z,.22,.32,.072,amberLamp)
    if(j>0&&j%3===1){
     box(d*3,3.51,z,2,2.66,3.61,0x965e34)
     box(d*3,2.54,z,2.06,.12,3.65,navy)
     box(d*3,4.61,z,2.06,.12,3.65,navy)
     box(d*3,3.64,z+1.824,.99,.72,.03,white)
     for(let k=0;k<16;k++)box(d*3-.39+.05*k,3.61,z+1.85,k%3===0?.05:.017,.31,.025,navy)
     for(let k of [-1,1])box(d*3+k*.74,3.51,z, .12,2.73,3.77,0xb83a23)
     for(let k of [-1,1])box(d*3,3.51,z+k,2.1,2.71,.23,amberLamp)
    }
   }
   beam([d*4.3,2.19,0],[d*4.3,.25,12],.24,amber)
   for(let j=-28;j<12;j+=2){
    box(d*1.32,2.23-(j>0?j/6:0),j,.24,.046,1.1,amber)
    if(j>0)box(d*4.25,2.37-j/6,j,.35,.11,.14,cyan)
   }
  }
  box(0,10.67,-19.5,5.45,.42,39,skin)
  box(0,2,-19.5,9.2,.39,39,ironTint)
  box(0,6.33,-39,9,8.65,.55,steel)
  box(0,6.33,-38.68,3.85,7.2,.21,navy)
  box(0,6.33,-38.55,.124,7.2,.23,white)
  box(0,8.01,-38.42,2.7,.69,.12,cyan)
  for(let d of [-1,1]){
   box(2.96*d,5.2,-38.6,1.35,2.57,.48,ironTint)
   for(let j=0;j<6;j++){
    box(2.96*d,5.3+j*.13,-38.33,.92,.06,.07,navy)
    box(2.96*d,4.51+j*.13,-38.33,.33,.056,.08,j%2?cyan:amber)
   }
   for(let j=0;j<10;j++)box(.42*d,2.23,-j*3.9,.07,.04,3.83,steel)
  }
  quad([-4.35,2.2,0],[4.35,2.2,0],[4.35,.19,12],[-4.35,.19,12],ironTint)
  for(let j=1;j<=13;j++)beam([-4.28,2.24-j*.15,j*.9],[4.28,2.24-j*.15,j*.9],.082,white)
  const aircraft=a.done()
  aircraft.position.set(x(stop),0,-stop-L)
 }
 // In shallow water navigation is marked by paired cans and cones.
 // Equipment is measured from the shipping line, including over bends.
 function shipping(B,S,k){
   if(!(k==='bay'||k==='ship')||id>1)return
   const {box,beam,quad}=B
   const station=(s,d,off,h,z=0)=>[x(s-z)+d*off,tide+h,-s+z]
   for(let q=0;q<2;q++){
    let s=S+38+q*86,d=(q?1:-1),U=x(s)+d*(id===0?15:24),col=d<0?0xff4825:0x3beebf
    if(id===1&&s>1600&&s<2390)continue
    const p=(dx,h,dz)=>[U+dx,tide+h,-s+dz]
    box(...p(0,.43,0),2.9,1.44,2.9,col)
    box(...p(0,.89,0),3,.27,3,white)
    for(let n of [-1,1])beam(p(n,1,0),p(n*.24,4,0),.29,col)
    box(...p(0,4,0),1.22,.54,1.22,white)
    box(...p(0,4.65,0),.87,.81,.87,col)
   }
   // Moorings are authored in metres so the berth remains fixed even if
   // the aircraft has stopped to watch the ambulance handoff.
   const berths=id===0?
    [[6300,1,1],[6370,-1,5],[6480,1,2],[6610,-1,0],[6740,1,3],[6890,-1,6],[6970,1,4],[7110,-1,7],[7200,1,5],[7300,-1,1],[7450,1,6]]:
    [[180,1,7],[480,-1,4],[630,1,6],[775,-1,2],[920,1,1],[1270,-1,3],[1630,1,0],[2040,-1,7],[2630,1,2],
     [5850,-1,6],[6580,1,0],[7120,-1,1],[7670,1,3],[7850,-1,5],[7980,1,4],[8220,-1,6],[8590,1,2],
     [8970,-1,7],[9580,1,5],[10200,-1,1],[10890,1,3],[11470,-1,6],[11910,1,4],[12500,-1,0],[13040,1,5],[13260,-1,2],[13400,1,7],[13730,-1,3]]
   for(let [s,d,role] of berths){
    if(s<S||s>=S+160)continue
    let off=id===0?31:43
    if(id===0&&s===6740)off=29
    const p=(a,h,z=0)=>station(s,d,off+a,h,z)
    const ink=night?0x213451:0x293e52
    if(role===0||role===4){
     // Battened red sails above a high stern and a deep keel.
     const col=role===4?0xe04524:0xdca047
     box(...p(0,.9),7.5,3.6,25,ink)
     box(...p(0,2),7.65,.53,25.3,amber)
     for(let j of [-1,1]){
       let H=j<0?23:30
       beam(p(0,2,j*6),p(0,H,j*6),.27,ink)
       let P=(q,n)=>p(q*6-2+sin(n*.61),5+(H-6)*n/6,j*6+q*3)
       for(let n=0;n<6;n++){
         quad(P(0,n),P(1,n),P(1,n+1),P(0,n+1),col,.65+n*.08)
         beam(P(0,n),P(1,n),.18,ink)
       }
       box(...p(0,H,j*6),.54,.54,.54,amber)
     }
    }else if(role===1){
     const [X,,Z]=p(0,0)
     lathe(B,X,Z,[[tide-2,8],[tide+3,8],[tide+7,5],[tide+12,4,red],[tide+16,4],[tide+19,5,steel],[tide+19.5,6],[tide+20,4,amber],[tide+24,4,amber],[tide+24.5,5,ironTint],[tide+27,.12,red]],white,12)
    }else{
      const col=[steel,red,0xe66927,0x377887,white,0x469d9f,0x376ca2,0xc53d23][role]
      box(...p(0,.55),16,4.9,42,ink)
      box(...p(0,2.8),16.5,1.3,42.3,col)
      for(let j=-2;j<=2;j++)box(...p(-8,3.9,9*j),1.26,1.9,1.26,amber)
      if(role===2){
       const [X,,Z]=p(0,0)
       crane(B,X,Z,d,34)
       for(let u of [-1,1])box(...p(1,5.6,15*u),11,4.6,7,0x36758e)
      }else if(role===3){
       for(let u of [-1,1]){
        const [X,,Z]=p(0,0,10*u)
        lathe(B,X,Z,[[tide+3,6],[tide+16,6],[tide+17,6,red],[tide+19,6,red],[tide+21,6],[tide+23,1]],white,10)
        for(let j of [-1,1])beam(p(6*j,3,10*u),p(6*j,20,10*u),.44,steel)
       }
      }else if(role===5){
       for(let j=0;j<3;j++)for(let u=-1;u<=1;u++){
        box(...p(0,5+j*3,12*u),14,2.92,11.6,pick([0xb65331,0x478797,0xab8b45],j+u))
        for(let n=-3;n<=3;n++)box(...p(n*2,5+j*3,12*u+5.82),.21,2.9,.24,steel)
       }
      }else if(role===6){
       for(let l=0;l<3;l++){
        box(...p(0,5+l*3,l*3),14,3,34-l*6,white)
        box(...p(0,5.3+l*3,l*3),14.36,1.72,34.5-l*6,ink)
        for(let j=-4;j<=4;j++)box(...p(j*1.42,5.3+l*3,17.4),1.07,1.11,.26,j%4===0?cyan:amber)
       }
       box(...p(0,15,7),6,6,6,red);box(...p(0,18,7),6.3,1,6.3,ink)
      }else{
       for(let u of [-1,1]){
        beam(p(4,3,12*u),p(4,24,12*u),1.5,col)
        beam(p(4,24,12*u),p(-5,13,12*u),1.2,col)
        box(...p(-3,13,12*u),20,1.12,2,white)
        box(...p(-12,13,12*u),2,.5,2.23,amber)
       }
       box(...p(4,24),3,3,26,col)
       box(...p(2,8),9,9,13,white);box(...p(2,10),10,2,14,ink)
      }
    }
   }
 }
 const cargo=mats.length
 if(themes.includes('port')){
  const t=surface(512,128,g=>{
   g.fillStyle='#dadada';g.fillRect(0,0,512,128)
   for(let x=0;x<512;x+=16){
    g.fillStyle='#858585';g.fillRect(x+6,0,6,128)
    g.fillStyle='#fff';g.fillRect(x,0,3,128)
   }
   for(const y of [0,121]){
    g.fillStyle='#6d6d6d';g.fillRect(0,y,512,7)
    g.fillStyle='#eeeeee';g.fillRect(0,y,512,2)
   }
   for(const x of [1,501]){
    g.fillStyle='#232323';g.fillRect(x,0,10,128)
    g.fillStyle='#ccc';g.fillRect(x+3,0,4,128)
   }
   for(let i=0;i<540;i++){
    g.fillStyle=i%2?'#ffffff4c':'#44211a57'
    g.fillRect(noise(657+i)*512,noise(724+i)*128,noise(64+i)*11+1,1.9)
   }
   g.fillStyle='#1b1c20';g.fillRect(26,30,153,56);g.fillRect(404,18,61,29)
   g.fillStyle='#fcfcfc';g.font='italic 900 42px Arial';g.fillText('DELTA',34,73)
   g.font='bold 14px monospace';g.fillText('BK 439',409,39)
  });mat({map:t})
 }
 function segment(i){
  if(bypass){
   const empty=new T.Group()
   empty.userData={fine:{visible:false},moving:[]}
   return empty
  }
  seed=(i*4439+id*971+66734)>>>0
  let B=batch(),detail=batch(),moving=[],{box,beam,quad}=B,S=i*160,k=theme(S+80),w=width(k)
  const wet=road(k)&&S<quay,harbor=['port','ship','factory'].includes(k),sand=dry(k),hill=alpine(k)
  const apron=convoy&&S>=quay-320&&(id===3||S<quay),span=bridge(k)&&!apron
  function strip(s,r,l,y,c,L=10){quad([x(s)+l,y,-s],[x(s)+r,y,-s],[x(s+L)+r,y,-s-L],[x(s+L)+l,y,-s-L],c)}
  function wall(s,d,r,lo,hi,c){
    const a=x(s)+r*d,b=x(s+10)+r*d
    quad([a,lo,-s],[a,hi,-s],[b,hi,-s-10],[b,lo,-s-10],c)
  }
  function breast(s,a,b,c){
    const X=x(s)
    quad([X+a,-6,-s],[X+b,-6,-s],[X+b,.15,-s],[X+a,.15,-s],c)
  }
  for(let j=0;j<16;j++){
   let s=S+j*10,X=x(s),N=x(s+10)
   if(sand&&k!=='oasis'){
     for(let d of [-1,1])quad([X,0,-s],[X+500*d,0,-s],[N+500*d,0,-s-10],[N,0,-s-10],0xffffff,1,9,4,.08,0,j*.08)
   }
   if(wet){
    const R=11.5
    quad([X-R,0,-s],[X+R,0,-s],[N+R,0,-s-10],[N-R,0,-s-10],0xffffff,1,12,1,.25,0,j*.25+.5)
    if(span){
     strip(s,R,-R,-1.36,navy)
     if(j%5===2){
      box(X,-1.9,-s,24,1.4,2.6,ironTint)
      for(let d of [-1,1]){
       box(X+6*d,-4.4,-s,2.2,5.5,2.4,steel)
       beam([X+6*d,-4.3,-s],[X+10*d,-1.9,-s],.96,ironTint)
      }
     }
     spanDetails(B,s)
    }
    for(let d of [-1,1]){
     if(span)wall(s,d,R,-1.36,0,steel)
     if(s>=quay-160){
      if(j===7||j===8)strip(s,d*5.9,d*5.55,.018,amber)
      if(!j)strip(s,9.9,-9.9,.02,white,.52)
      continue
     }
     strip(s,d*9.43,d*9.21,.019,amber)
     strip(s,d*6.15,d*5.98,.016,white,4.7)
     strip(s,d*2.16,d*2,.016,white,4.7)
     wall(s,d,10.22,0,.66,steel)
     strip(s,10.8*d,10.2*d,.66,ironTint)
     beam([X+10.41*d,.94,-s],[N+10.41*d,.94,-s-10],.15,span?white:steel)
     box(X+10.41*d,.81,-s,.19,.52,.19,white)
     box(X+10.41*d,.71,-s,.27,.1,.36,d<0?amber:red)
     if(j%4===0){
      box(X+10.6*d,4,-s,.16,8,.16,ironTint)
      beam([X+10.6*d,8,-s],[X+8*d,9,-s],.17,ironTint)
      box(X+8*d,8.95,-s,1.27,.2,.48,id===3?amber:0xcefbff)
     }
    }
   }
   if(apron)landing(B,s,j)
   if(k==='town'||harbor||k==='city'||k==='tower'||k==='casino'){
    for(let d of [-1,1]){
     let bank=wet?11:k==='ship'?111:w-6
     quad([X+d*bank,.15,-s],[X+d*340,.15,-s],[N+d*340,.15,-s-10],[N+d*bank,.15,-s-10],0xffffff,1,10,(340-bank)/40,.25,0,j*.25)
     wall(s,d,bank,-6,.15,ironTint)
     if(!j&&width(districtAt(S-1))!==w)breast(s,d*bank,d*340,steel)
     if(j===15&&width(districtAt(S+161))!==w)breast(s+10,d*bank,d*340,ironTint)
     beam([X+d*bank,.3,-s],[N+d*bank,.3,-s-10],.46,white)
     if(k==='tower'&&id===0&&d>0&&i>=11&&i<=14){
      if(j%3===0){
       box(X+16,.76,-s,4.6,1.4,9,steel)
       box(X+16,1.5,-s,4.8,.08,9,0x296948)
       tree(detail,X+16,1.5,-s,5.5,true)
      }
     }else if(k==='city'||k==='tower'){
      const {box,quad}=detail
      let col=pick([0xff993f,0x65f3ff,0xff4778,0xe6c9ff],i+j+2*d)
      // Keep the pavement clear as the road curves. Each shop follows
      // both ends of its own section of road, including the canopy.
      const p=(end,height,off)=>[(end?N:X)+d*(bank+off),height,-s-10*end]
      let n=Math.abs(i+j+2*d)%4,u=d<0?0:1,v=1-u
      quad(p(u,.17,2.4),p(v,.17,2.4),p(v,3.65,2.4),p(u,3.65,2.4),0xffffff,.74,retail,.993,.187,.002,.809-.1953125*n)
      quad(p(0,3.65,1.57),p(1,3.65,1.57),p(1,3.83,1.57),p(0,3.83,1.57),col)
      quad(p(0,3.83,1.57),p(1,3.83,1.57),p(1,4.09,7.6),p(0,4.09,7.6),steel)
      quad(p(0,3.65,1.57),p(1,3.65,1.57),p(1,3.65,2.4),p(0,3.65,2.4),col,.53)
      quad(p(0,.17,2.4),p(0,.17,7.6),p(0,4.09,7.6),p(0,3.83,2.4),navy)
      if(j%3===1){
        let q=1+((j+i*7+90+5*d)%11),r=X+d*12.9
        quad([r-1.16,3,-s+1],[r+1.16,3,-s+1],[r+1.16,12,-s+1],[r-1.16,12,-s+1],0xffffff,1.3,5,.123,.494,q%8/8+.001,q<8?.502:.002)
        box(r,7.5,-s+.8,2.45,9.1,.25,navy)
      }
     }else if(k==='town'&&id===15&&(last||i>=44&&i<=59||[0,2,17,18,35,61,62].includes(i))){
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
     }else if(k==='town'&&(j%2===0||i%4===0)){
      if(id===15&&i%5===3){
       box(X+d*23,2.9,-s,.2,5.8,.2,steel)
       box(X+d*23,5.65,-s,1.23,.82,1.23,amber)
       box(X+d*23,6.32,-s,1.53,.58,1.53,navy)
      }else tree(B,X+d*(bank+1.2),.5,-s,5+rand()*4,id===9)
     }
    }
   }
   if(k==='cause'&&!apron){
    const Y=x(s+10)
    const edge=34+4*sin(s*.008)
    quad([X+edge,.14,-s],[X+136,.14,-s],[Y+136,.14,-s-10],[Y+edge,.14,-s-10],0x323f4a)
    wall(s,1,edge,-8,.14,steel)
    box(X+edge,.47,-s,.45,.89,.48,j%2?cyan:amber)
    if(j===6)box(X+71,.18,-s,1.88,.09,27,white)
   }
   if((span||k==='bay')&&id!==10){
    let r=k==='bay'?126:110
    for(let d of [-1,1]){
     strip(s,d*340,d*r,.14,steel)
     wall(s,d,r,-6,.14,ironTint)
     beam([X+d*r,.5,-s],[x(s+10)+d*r,.5,-s-10],.78,white)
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
    if(k==='falls'&&[38,77].includes(i)&&i%2===Number(d>0)){
     let s=S+70,X=x(s)+d*24
     box(X+d*25,21,-s-8,34,46,23,0x897e6a,8)
     box(X+d*18,45,-s-8,22,2.8,19,0x8ed2dc)
     for(let m=0;m<13;m++){
      let y=45+rand(),z=-s-m*1.35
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
     if((i===27||i===70)&&d===(i===27?1:-1)){
      let s=S+70,X=x(s)+d*39
      lathe(B,X,-s,[[-1,5.5],[55,3.4],[80,3.2,steel],[82,6,0xffedb2],[93,5.5,amber],[94,6,steel],[95,.1]],white,8)
      box(X,99,-s,.48,9,.48,white)
      for(let q of [-1,1])beam([X+4.5*q,77,-s],[X+6*q,85,-s],.6,steel)
     }
    }
    if(k==='dam'&&i===22||k==='ice'||k==='snow'){
     let s=S+82,X=x(s)+d*18
     if(k==='dam'){
      box(X+20*d,22,-s,45,46,18,steel)
      for(let j=0;j<6;j++){box(X+j*d*6,24,-s,2,53,24,white);box(X+j*d*6,51,-s,.6,.6,.6,red)}
      beam([X,46,-s],[X+30*d,46,-s],2,amber)
     }else{
      // Low, broken glacial shelves give parallax even under the high pass.
      // Keep a wide clear central channel for the low, banked sections.
      for(let l=0;l<12;l++){
       const z=S+l*13.25+6,a=z+42*d,r=1.5+noise(a)*4.45,h=.32+.9*noise(2*a)
       const b=x(z)+d*(15+noise(5*a)*(w-13))
       const p=(i,v)=>[b+r*cos(tau*i/5)*(.8+.19*v),v?h*(.82+.18*sin(tau*i/5)):-1,-z+r*sin(tau*i/5)]
       for(let m=0;m<5;m++){
        quad(p(m,0),p(m+1,0),p(m+1,1),p(m,1),0x43bed5,.48+m*.15)
        quad(p(m,1),p(m+1,1),[b,h*1.22,-z],[b,h*1.22,-z],0xd7ffff,1.01+m*.05,7,.148,.167,.17*m,.03)
       }
      }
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
    // Pair each transmission tower with its next support. Never leave
    // a cable suspended at a change of scenery.
    if((k==='dam'||k==='rift'||k==='snow')&&[5,6,18,19,25,26,59,60,77,78].includes(i)){
     let s=S+60,X=x(s)+d*19
     for(let j of [-1,1]){
      beam([X+5*j,0,-s],[X,53,-s],1,steel)
      for(let l=0;l<4;l++)beam([X+j*(5-l),l*10,-s],[X-j*(4-l),l*10+10,-s],.42,steel)
     }box(X,46,-s,14,1,1,steel);box(X,53,-s,9,.8,.8,red)
     box(X,.42,-s,13,1.7,5,ironTint)
     if([5,18,25,59,77].includes(i)&&theme(S+240)===k)
      for(let j=0;j<8;j++){let z=s+j*20;beam([x(z)+d*19,46-8*sin(j*PI/8),-z],[x(z+20)+d*19,46-8*sin((j+1)*PI/8),-z-20],.14,navy)}
    }
   }else if(!hill&&!apron){
    if(harbor&&k!=='ship'){
     for(let j=0;j<7;j++){
      let s=S+j*23,X=x(s)+d*(w+8)
      if(k==='factory'&&(i+j+(d<0?1:0))%4===1){
       lathe(B,X,-s,[[-1,9],[14,9],[15,9,red],[18,8],[21,3]],white,12)
       for(let r of [-1,1])beam([X+r*6,0,-s+6],[X+r*6,18,-s+6],.33,ironTint)
       box(X,21,-s,2.4,4,2.4,steel)
      }else if(k==='factory'&&i%4===2){
       box(X,6,-s,18,12,21,0xc5bbaa,4)
       for(let m of [-1,1])beam([X+m*10,12,-s+9],[X,17,-s+9],1,red)
      }else if(k==='port'){
       for(let l=0;l<3;l++)for(let h=0;h<2+(j%3);h++){
        const mid=X+l*d*6,y=h*3,z=-s,tint=pick([0xc6573e,0x4b637d,0x50949b,0xbbb5aa,0xbf914c],j+l*2+h+i)
        const a=mid-2.9,b=mid+2.9,u=z+10,v=z-10,k=y+2.94
        quad([a,y,u],[b,y,u],[b,k,u],[a,k,u],tint,.86,cargo,.23,1,.51)
        quad([a,k,v],[a,k,u],[b,k,u],[b,k,v],tint,1.09,cargo)
        for(const r of [a,b])quad([r,y,u],[r,y,v],[r,k,v],[r,k,u],tint,r===a?.72:.83,cargo)
        if(!l){
         box(mid,y+1.5,u+.04,.11,2.98,.14,steel)
         box(mid,y+1.5,u+.15,.58,.25,.12,white)
        }
       }
      }else{
       for(let h=0;h<3;h++){box(X+h*d*6,8,-s,5.8,16,16,white);box(X+h*d*6,11,-s,6,2,16.2,red);box(X+h*d*6,7,-s,6.17,4,16.25,0xe1dccc,4,.5);box(X+h*d*6,2,-s,6.05,3,16.15,steel)}
       if(j===3&&i%3===0){box(X,28,-s,4,57,4,steel);for(let h=0;h<5;h++)box(X,56-h*5,-s,4.2,2,4.2,red)}
      }
     }
     if(i%4===(d>0?3:1))crane(B,x(S+50)+d*(w+22),-S-50,d,34+rand()*12)
    }
    if(!convoy&&(k==='ship'&&i%5===0||k==='bay'&&i%9===0&&id<11)&&d!==(i%2?1:-1))freighter(B,x(S+80)+d*(71+rand()*7),-S-80,i)
    if(k==='town'&&!last&&(id===11||id===15)&&(i+(d<0?2:0))%5<2){
     for(let j=0;j<12;j++){
      const u=S+j*13
      tree(B,x(u)+d*(35+(j%2)*12),.18,-u,13+rand()*9,false)
     }
    }else if(k==='tower'&&id===0&&d>0&&i>=11&&i<=14){
     for(let j=0;j<9;j++){
      const u=S+j*18
      tree(B,x(u)+29,.5,-u,7+rand()*6,true)
     }
    }else if(['tower','town','city','casino'].includes(k)){
     for(let j=0;j<7;j++){
      let s=S+j*23+9,n=floor(rand()*400),wide=13+rand()*12,h=k==='town'?8+rand()*20:22+rand()*(k==='tower'?134:74)
      if(!last&&d===(i%2?1:-1)&&abs(j-3)<2&&(k==='casino'||k==='town'||i%3===0))continue
      tower(B,x(s)+d*(w+wide/2+5),-s,wide,18,h,n,k)
     }
    }
    if(id>=11&&k==='bay'){
     ridge(B,i,d,k,true)
     for(let u=0;u<10;u++)tree(B,x(S+u*16)+d*135,.18,-S-u*16,11+rand()*15,false)
    }else if(!(id===10&&k==='bay'))for(let j=0;j<7;j++){
     let s=S+rand()*160,h=15+rand()*(k==='town'?48:146),r=k==='ship'?136:harbor?64:k==='town'?61:wet&&k!=='bridge'&&k!=='cause'?55:165
     tower(B,x(s)+d*(r+rand()*137),-s,16+rand()*26,20+rand()*18,h,floor(rand()*60),k)
    }
   }
  }
  if(!last&&!hill&&!sand&&!convoy&&i===Math.round(pace*61/160)&&k!=='bridge'&&k!=='city'&&k!=='bay'&&k!=='ship'){
   let s=S+80,X=x(s),Y=alt(s)+24
   if(k==='bay'||k==='ship')Y+=15
   for(let d of [-1,1]){
    box(X+d*19,Y*.5,-s,2,Y,3,steel);beam([X+d*19,Y-9,-s],[X+d*10,Y,-s],1.4,white)
   }
   box(X,Y,-s,44,3,5,steel);box(X,Y+.5,-s+2.6,39,.38,.2,lamp);box(X,Y-1.2,-s+2.6,31,.24,.2,red)
  }
  if(!last&&!apron)district(B,i,k,moving)
  if(!last)shipping(B,S,k)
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
 vec2 uv=Q.xy/Q.w*.5+.5;float rip=(a*.009+grain*.014);
 vec3 ref=texture2D(mirrorMap,clamp(uv+vec2(rip*.42,rip),.003,.997)).rgb;
 float swell=sin(s.x*.4+s.y*.86+clock*1.5)+sin(s.y*1.03-s.x*.22-clock);
 vec3 col=mix(tint,ref,.46+.31*smoothstep(0.,80.,dist))+pow(max(0.,a*.31),8.)*.19+grain*.015;
 col+=vec3(.36,.55,.62)*smoothstep(3.13,4.92,swell+a*.7+grain*.86)*(1.-smoothstep(15.,103.,dist));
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
  if(a)c=med?0xfff6cf:0xf6f5ec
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
  // Contact patch and reflected lamps stay on the road under the wheels.
  quad([-R,.006,L],[R,.006,L],[R,.006,-L],[-R,.006,-L],0x0b1020)
  for(let d of [-1,1]){
   quad([.53*d,.01,L],[1.11*d,.01,L],[1.31*d,.01,L+1.6],[.7*d,.01,L+1.6],med&&d<0?0x235565:0x5c2b42)
   box(d*.96,.76,L+.11,.36,.14,.1,0xff4728)
  }
  let o=B.done()
  if(med)for(let d of [-1,1])glow(o,d*1.01,2.91,L+.22,d>0?red:cyan,5.5)
  else if(n%2===0)for(let d of [-1,1])glow(o,d*.74,.84,-L-.21,0xffefd0,2.9)
  if(med){
   // Leave the two existing strobe indices intact.
   let badge=batch(),z=L+.18
   badge.quad([-.96,2.52,z],[.96,2.52,z],[.96,2.96,z],[-.96,2.96,z],0xffffff,1,retail,.47,.205,.003,.002)
   badge.done(o)
  }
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
  o.userData.animate=(t,stride=1,wave=0,palm=null)=>{
   A.set(rest)
   for(let {start,knee,upper,elbow,end,d} of joints){
    let a=d*sin(t*6.7+j)*stride,b=d*cos(t*6.7+j)*stride
    rotate(knee,upper,.47,0,-max(0,b)*.67)
    rotate(start,upper,.89,0,a*.47)
    rotate(elbow,end,1.09,.05,.47+.13*b)
    const lift=-a*.62+(d>0?wave*2.37:0)
    rotate(upper,end,1.38,0,lift)
    if(palm&&d>0){
      const angle=.47+.13*b,y=-.29*cos(angle)+.11*sin(angle)-.29,z=-.29*sin(angle)-.11*cos(angle)+.05
      palm.set(.25,1.38+y*cos(lift)-z*sin(lift),y*sin(lift)+z*cos(lift))
    }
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
  // Stern railings, boarding doors and the illuminated number on Ferry 26.
  for(let n=0;n<2;n++){
   let y=3.55+2.5*n,z=10.26-1.5*n
   for(let j=-3;j<=3;j++)box(j*.94,y,z,.735,.85,.08,night?0xffc471:0x42616f)
   for(let d of [-1,1]){
    box(3.55*d,y+.1,z,.12,.82,.11,d<0?red:cyan)
    box(2.37*d,y-1.16,z,.71,.76,.07,navy)
    box(2.29*d,y-1.72,z-.3,2.6,.08,.18,steel)
   }
  }
  for(let n=0;n<2;n++){
   let X=n?.43:-.43
   for(let m=0;m<3;m++)box(X,1.9+m*.42,10.29,.68,.118,.07,navy)
   for(let m of [-1,1])box(X+(n?-.29:m*.29),2.32+m*.22,10.29,.11,.42,.07,navy)
   if(n)box(X+.29,2.1,10.29,.11,.42,.07,navy)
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
  const spume=batch()
  for(let d of [-1,1])for(let j=0;j<23;j++){
    let z=9+rand()*21,X=(2.6+(z-8)*.25+rand()*1.4)*d,r=.1+rand()*.46,u=.2+rand()*1.55
    spume.quad([X,.17,z],[X+r*d,.17,z+.3],[X+d*u*.57,.13,z+u*2],[X+d*u*.34,.13,z+u*2],0xcdf3f9)
   }
  for(let d of [-1,1])for(let m=0;m<43;m++){
    const z=m*.75+6,X=d*(3.4+m*.2),Y=.24+.19*sin(m*2),r=noise(m+d)+.21
    const drift=.55+.21*sin(m*4.7)+.16*cos(m*2.8)
    spume.quad([X,Y,z],[X+r*d*drift,Y,z],[X+1.28*r*d,Y*.44,z+2.5],[X+.54*d,.06,z+2.33],m%2?0x96c4d0:0x6da4b8)
    const h=noise(71*m+d),a=d*(1.7+noise(37*m+33*d)*2.8+.063*m)
    spume.quad([a,.09,z],[a+d*.26,.19,z],[a+d*h,.12,z+h*2],[a,.07,z+1],0xb6d6e4)
   }
  let o=B.done(),foam=spume.done(o)
  const ming=batch()
  ming.box(0,1,0,.55,.88,.36,0xff9b17)
  ming.box(0,1.67,0,.37,.38,.35,0xecba92)
  ming.box(0,1.88,0,.45,.13,.43,0x20263a)
  for(let j of [-1,1])ming.box(j*.155,.38,0,.16,.74,.23,0x20283b)
  const figure=ming.done(o);figure.position.set(-1.2,6.6,7.1)
  const arm=batch()
  arm.box(0,.38,0,.205,.82,.23,0xffc438)
  arm.box(0,1.02,.04,.41,.46,.16,0xfffce2)
  const signal=arm.done(figure);signal.position.set(-.33,1.37,0)
  const p=foam.children[0].geometry.attributes.position,rest=p.array.slice()
  o.userData.wash=t=>{
   signal.rotation.z=.48+.76*sin(t*5)
   // Roll and heave affect the hull. The churn stays on the water.
   foam.rotation.z=-o.rotation.z;foam.position.y=tide-o.position.y
   for(let j=0;j<p.array.length;j+=3){
    const z=rest[j+2],wave=sin(z*1.7-7*t+rest[j]*.53)
    p.array[j]=rest[j]+.185*wave
    p.array[j+1]=rest[j+1]+.11*wave
    p.array[j+2]=z+.39*wave
   }
   p.needsUpdate=true
  }
  return o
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
    let X=(.45+rand()*.8+z*.17)*side
    quad([X,.2,z],[X+.28*side,.24,z],[X+.6*side,.15,z+1.62],[X+.28*side,.1,z+1.8],0xcaf0f1)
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
 // Once the last patrol goes down, two crews can get their passengers
 // out through the market channel. The launches pass under the player.
 const evac=[]
 if(id===15&&!last){
  launches.forEach((boat,k)=>{
   for(let j=0;j<4;j++){
    const family=walker(14+k*4+j)
    family.position.set((j%2?1:-1)*.59,1.2,2.45+Math.floor(j/2)*.72)
    family.scale.setScalar(j===3?.73:1)
    boat.add(family);evac.push(family)
   }
   glow(boat,0,3.51,1.07,0x60ffdb,4)
  })
 }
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
  // When the camera climbs above the lower rim of the sky cylinder, the
  // uncovered strip below the horizon must be the same colour as the fog.
  scene.background.copy(scene.fog.color)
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
  // Build both dam wings in the same frame as the lifting leaves.
  // The pass is oblique. A world-aligned wing crosses the low approach.
  if(id===14)for(let d of [-1,1]){
   g.box(d*42,19,0,51,42,14,steel)
   for(let j=0;j<6;j++){
    g.box(d*(19+j*8),22,0,2.3,48,19,white)
    g.box(d*(19+j*8),46,0,.7,.8,.7,red)
   }
   g.box(d*42,42,0,51,2,16,white)
   g.box(d*42,42,8.4,51,.7,.8,amber)
   g.box(d*25,46,0,16,9,11,white)
   g.box(d*25,48,0,16.4,3,11.6,navy)
   g.box(d*25,51,0,17,.85,12,red)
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
 // The river's aftermath. Keep the camera, the tide and the people on
 // the same clock, including when a saved ending opens mid-shot.
 const flood=t=>finale===2?4.8-4.51*ease((t-1)/14):finale===1?3.5+3.6*ease(t/14):
   finale===3?3.25+1.7*ease(t/9):.16+[5.3,7,3,4.5,8,.38][finale]*ease(t/12)
 let witness
 if(last&&!bypass){
   const stone=0xc7aa83,cream=0xffedc6,rust=0xb23729,teal=0x237071
   const Z=160,X=x(Z),b=batch(),{box,beam,quad}=b,root=new T.Group()
   scene.add(root)
   root.position.set(X,0,-Z)
   const acts=[]
   const camera=(a,h,z,u,v,w)=>{cam.position.set(X+a,h,z-Z);look.set(X+u,v,w-Z)}
   function person(j,size,move){
     const o=walker(j)
     root.add(o);o.scale.setScalar(size)
     acts.push(t=>{
       const [a,h,z,yaw,stride,wave]=move(t)
       o.position.set(a,h,z);o.rotation.y=yaw
       o.userData.animate(stride||0,stride==null?0:1,wave||0)
     })
   }
   function light(a,h,z){
     box(a,h-.84,z,.09,1.7,.09,navy)
     box(a,h,z,.22,.35,.22,0xffed95)
     box(a,h+.2,z,.29,.08,.29,navy)
     glow(root,a,h,z,amber,1.55)
   }
   function canopy(a,h,z,c){
     for(let d of [-1,1]){
       for(let q of [-1,1])box(a+q*1.91,h-1.5,z+d*1.4,.105,3.1,.105,navy)
       for(let j=0;j<9;j++){
         const left=a-2.25+j*.5,right=left+.5,edge=z+d*1.72,col=j%2?cream:c
         quad([left,h+.8,z],[right,h+.8,z],[right,h,edge],[left,h,edge],col)
         box(left+.25,h-.13,edge,.501,.26,.06,col)
       }
     }
     box(a,h-2.54,z,3.99,1.03,1.8,0x874832)
   }
   // Individual hands go up as Kit calls down the line.
   if(finale===0){
     box(0,2.65,0,41,6.88,7,stone);box(0,6.22,0,41,.23,7.2,cream)
     for(let j=-4;j<=4;j++)canopy(j*4.55,9.37,-1.78,j%2?teal:rust)
     for(let j=0;j<17;j++){
       const a=(j-8)*.94
       person([0,3,2,5,9,6][j%6],.85+noise(j)*.21,t=>[a,6.34,1.65+.25*sin(j),PI+.33*sin(t+j),null,
         ease((t-1-j*.71)/.43)*(1-ease((t-3-j*.71)/1.2))])
     }
     person(1,1.08,t=>[-6+12*ease(t/15),6.34,3,-.57*sin(t),t<15?t*.67:null,.39])
     for(let d of [-1,1])light(d*9,8.53,3.1)
     witness=(t,u,p)=>{
       const a=-6+12*ease(t/15)
       camera(a+3*cos(3*u),8.6+4*cos(PI*u)**2,(p?11:8)+5*cos(PI*u)**2,a,6.72,1.6)
     }
   }
   // A family climbs from the waterline to a lamp on the high landing.
   if(finale===1){
     const rung=.44,step=.21,H=4.14,top=H+step*17
     box(11.76,(top-.19)*.5,0,16.48,top-.19,4.65,stone)
     box(11.76,top-.09,0,16.48,.19,4.8,cream)
     canopy(10,top+3,0,rust)
     for(let j=-3;j<17;j++){
       const a=(j-8.5)*rung,h=H+j*step
       box(a,(h-.109)*.5,0,rung,h-.109,4.56,0x876c59)
       box(a,h-.054,0,rung+.021,.108,4.6,cream)
       box(a-.231,h-.059,0,.015,.091,4.6,j%3===0?amber:stone)
     }
     for(let d of [-1,1]){
       const z=d*2.21
       for(let j=0;j<=18;j+=3)box((j-8.5)*rung,H+j*step+.4,z,.08,.97,.08,teal)
       beam([-4.9,H+.31,z],[4.26,top+1.12,z],.093,teal)
       beam([-4.9,H+.37,z],[4.26,top+1.18,z],.038,amber)
       box(11.9,top+1.1,z,15.4,.08,.08,teal)
       for(let j=5;j<20;j+=2)box(j,top+.56,z,.08,1.14,.08,teal)
       light(4.28,top+2.37,z)
     }
     for(let j=0;j<3;j++){
       const size=[1.07,.69,.99][j]
       person([3,2,0][j],size,t=>{
         const k=.33+2.03*j+19.85*min(t/13.3,1),a=(k-8.5)*rung
         const h=H+step*min(17,floor(k)+ease((k%1-.12)/.73))
         return [a,h,.56-.39*j,-PI/2+ease((t-13.3)/1.9)*(-1.42),t<13.3?k*.469:null,j===1?.7:0]
       })
     }
     person(1,1.05,t=>[4.71,top,-1.34,1.9,null,.74+.17*sin(t*3.5)])
     for(let j=-3;j<=3;j++)canopy(j*4.55,4.54,-11,j%2?teal:rust)
     witness=(t,u,p)=>{
       const a=-2.59+8.59*min(t/13.3,1),v=H+step*min(17,2.35+1.49*t)
       camera(a-3.9+4*u,v+2.8+2*cos(u*PI)**2,(p?10.9:7.4)+1.2*cos(u*PI),a,v+.42,0)
     }
   }
   // The search boats pass three empty porters' handcarts as the flood recedes.
   if(finale===2){
     for(let i=0;i<3;i++){
       let a=5.4+i*1.58
       box(a,1.36,.4,1.15,.19,2.25,0x8b573a)
       for(let d of [-1,1]){
         box(a+d*.43,1.17,.4,.24,.34,1.98,navy)
         beam([a+d*.49,1.4,-.47],[a+d*.49,2.45,-.95],.077,rust)
       }
       box(a,2.43,-.95,1.09,.087,.099,rust)
       box(a,1.7,.81,1,.55,.84,amber)
     }
     box(12,.5,0,16,.98,8,stone)
     canopy(6.6,4.03,-2.32,teal)
     witness=(t,u,p)=>{
       const z=55+6.15*t
       cam.position.set(x(z)-8+9*u,13+11*(1-u),-z+14-4*u)
       look.set(mix(x(z),X+5.3,ease((u-.39)/.61)),flood(t),-z-7)
     }
   }
   // The failed half hinges down at the western pier. Its lamps, braces
   // and broken reinforcing rods follow the deck all the way into the river.
   if(finale===3){
     const H=9.7
     for(let d of [-1,1]){
       const span=batch(),{box,beam}=span
       box(10,H-.69,0,20,.96,6.4,stone)
       box(10,H-.104,0,20,.21,6.63,cream)
       for(let side of [-1,1]){
         const z=side*3.13
         box(10,H-1.86,z,20,.24,.31,rust)
         box(10,H+1.18,z,20,.14,.16,teal)
         for(let j=0;j<10;j++){
           box(.2+2*j,H+.56,z,.12,1.22,.12,navy)
           beam([j*2,H-1.98,z],[j*2+2,H-.29,z],.23,rust)
           box(j*2+1,H-.5,z,.3,.37,.17,amber)
         }
         for(let j of [2,11,18]){
           box(j,H+1.37,z,.14,2.75,.14,navy)
           box(j,H+2.87,z,.34,.47,.34,amber)
           box(j,H+3.15,z,.47,.11,.47,teal)
         }
       }
       for(let k=-3;k<=3;k++)beam([19.91,H-.71,k*.93],[20.84+noise(k)*.54,H-1+noise(k)*.51,k*.93],.087,navy)
       const o=span.done(root);o.scale.x=-d;o.position.x=20*d
       b.box(19*d,4,0,3.2,8.7,7.44,stone)
       b.box(19*d,8,0,4.8,.81,8.21,cream)
       if(d<0)acts.push(t=>{
         let f=ease((t-2.21)/2.73)
         o.rotation.z=-.433*f*f-.04*bell((t-4.93)/1.45)
         o.position.y=H*(1-cos(o.rotation.z))-.42*f
         o.position.x=-20+H*sin(o.rotation.z)
       })
     }
     for(let j=0;j<3;j++)person([0,3,1][j],1.21,t=>[.85+j*1.55+5*ease((t-3-j*.4)/7),H+.01,.53-j*.4,
       j===2?1.78:-1.55,t>=3+j*.4&&t<10+j*.4?t:null,j===2?.72:.19])
     const foam=batch()
     for(let j=0;j<98;j++){
       let a=noise(j)*10-8,h=.5+noise(199+j)*4.15,z=5.1*sin(j)
       foam.beam([a,0,z],[a-.23*h,h,z*1.7],.08+noise(j+40)*.41,j%2?0xe6fff9:0x8ed3df)
     }
     const splash=foam.done(root)
     acts.push(t=>{
       const f=bell((t-4.09)/2.1)
       splash.visible=f>0;splash.position.y=flood(t)-.09
       splash.scale.set(1,f,.54+.73*ease((t-3.81)/2.15))
     })
     witness=(t,u,p)=>{
       const f=ease((t-5)/11)
       camera(-9+10*f,13.8+6.4*bell(u),mix(p?43:25,p?17:12,f),-1+6*f,8.35+f,0)
     }
   }
   if(finale===4){
     for(let j=-3;j<=3;j++)for(let d of [-1,1])canopy(j*4.55,4.35,d*7,j%3?rust:teal)
     for(let d of [-1,1])for(let j=-1;j<=1;j++)canopy(d*13.65,4.35,j*3.5,rust)
     box(0,5,0,.18,10,.18,navy)
     box(0,9.64,0,2.33,1.6,.24,navy)
     box(0,9.64,.13,2.2,1.46,.06,0x184458)
     for(let d of [-1,1]){
       box(0,9.64+d*.49,.17,.67,.12,.07,amber)
       box(d*.33,9.64,.17,.12,.93,.07,amber)
     }
     witness=(t,u,p)=>camera(7-12*u,26-14*u,17+9*sin(u*PI),0,3+6*ease(u),0)
   }
   b.done(root)
   const ripples=batch()
   for(let j=0;j<310;j++){
     const a=noise(j*7)*30-15,z=noise(j+7)*40-20
     ripples.box(a,0,z,.018+.096*noise(j),.013,.23+1.7*noise(j+1),j%4?0x83adbc:0xdaeee6)
   }
   const current=ripples.done(root),track=witness
   witness=t=>{
     track(t,sat(t/16.5),cam.aspect<.8)
     acts.forEach(fn=>fn(t))
     current.position.set(.39*sin(t),flood(t)+.027,t*1.74-14.4)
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
 if(!last&&id===0){
   // At the financial district an elevated concourse opens onto a courtyard.
   const pass=55.7,z=pace*pass,b=batch(),height=rise(z)+18
   for(let d of [-1,1]){
    b.box(18*d,height*.5,0,3.2,height,12,steel)
    b.beam([d*18,height-8,0],[d*6,height,0],1.6,white)
    b.box(16.32*d,height*.5,6,1.1,height,.51,0x3da6ae)
   }
   b.box(0,height,0,60,1.8,14,ironTint)
   b.box(0,height+4,0,60,6,13.9,0x3a687c)
   b.box(0,height+7,0,60,.5,14,steel)
   b.box(0,height+7,7.1,60,.4,.18,cyan)
   for(let j=-9;j<=9;j++){
    b.box(j*3,height+4,7,.24,6,.28,steel)
    b.box(j*3+1.5,height+4,7,2.62,4.4,.22,j%4===0?0xfbdca2:0x7f97a9)
   }
   cue(pass,b.done())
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
 if(!last&&id===9)for(const p of [64.3,80.4]){
  const b=batch()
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
  if(p>70){
    for(let a of [-31,-20,-9,31]){
      const cable=batch()
      cable.box(a,25.8,0,.32,40.4,.32,navy)
      for(let j=0;j<3;j++)cable.box(a,6+j*1.36,0,1.87,1.34,1.8,j===1?navy:amber)
      cable.done(root)
    }
  }
  cue(p,root,(dt,rush,state)=>{
    crate.position.x=p<70?dt*4:-10-12*ease((dt+3.6)/3.2)
    crate.position.y=p<70?42:37+7*ease((dt+2.4)/2.14)
    crate.rotation.z=.38*sin(dt*2.3)
    if(p>70)root.position.x=x(p*pace)-6
  })
 }
 if(!last&&id===10){
   // A coastguard seaplane banks out from the rock face, crossing high.
   const pass=109.3,z=pass*pace,b=batch(),{beam,box}=b
   box(0,0,0,15,2.9,2.6,white)
   box(6,.52,0,3.6,1.54,2.66,navy)
   box(.4,-.95,0,16.6,1.1,2.77,0xdd411d)
   box(-6,1.75,0,2,3,.36,red)
   box(-5.4,2.7,0,2.9,.26,7.4,white)
   box(.47,1.47,0,3.98,.42,27.3,white)
   for(let d of [-1,1]){
    box(.43,1.5,d*13,4,.47,1.15,red)
    box(1.1,1.16,d*4,4.2,1.72,1.54,red)
    box(1,-2.84,d*2,12.2,.74,.89,ironTint)
    for(let q of [-1,1])beam([q*2,-1,d],[q*3,-2.77,d*2],.22,steel)
    for(let j=-1;j<4;j++)box(-1.78*j,.35,1.32*d,.74,.67,.08,navy)
   }
   const root=b.done(),rotors=[]
   for(let d of [-1,1]){
    const p=batch()
    p.box(0,0,0,.16,.25,5.6,steel);p.box(0,0,0,.16,5.6,.25,steel)
    const rotor=p.done(root);rotor.position.set(3.35,1.16,d*4);rotors.push(rotor)
   }
   cue(pass,root,dt=>{
    root.position.set(x(z)+49+dt*45,alt(z)+13+7*dt*dt,-z-17*dt)
    root.rotation.y=.35;root.rotation.x=.54*sin(1.5+dt*.45)
    rotors.forEach(o=>o.rotation.x=dt*33)
   },2.7,2.3)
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
 if(!last&&id===15){
   // Roof walks cross the produce hall. A flight of steps at the end
   // of each terrace changes from stone to lit edges after the mirrors.
   for(let n=0;n<13;n++){
     const p=136.7+2.95*n,b=batch(),lights=batch(),c=n%3?0xb92925:0x266758
     for(let d of [-1,1]){
       b.box(16*d,1.15,0,11,2.37,17,0x976548)
       b.box(16*d,2.34,0,11,.17,17,0xffe0b8)
       for(let j=0;j<6;j++){
         let a=(11.4+1.67*j)*d,shade=j%2?0xffedc7:c
         b.quad([a,5.2,-1],[a+1.68*d,5.2,-1],[a+1.68*d,7.48,-5],[a,7.48,-5],shade)
         b.quad([a,7.48,-5],[a+1.68*d,7.48,-5],[a+1.68*d,5.2,-9],[a,5.2,-9],shade)
         b.box(a+.84*d,4.96,-1,1.69,.51,.22,shade)
         b.box(a+.84*d,2.92,-2.2,1.63,.96,2,j%2?0xb0784e:0x834334)
         b.box(a+.84*d,3.54,-2.2,1.37,.45,1.57,j%2?amber:red)
       }
       for(let a of [11.5,16.5,21.3])b.box(a*d,3.77,-1.4,.17,3.19,.17,steel)
     }
     // A second row of low, pitched fabric roofs over the stalls below.
     // Following x(z) at both ends keeps each awning attached on the bends.
     const offset=z=>x(p*pace-z)-x(p*pace)
     for(let r=0;r<2+n%3;r++){
       const z=-29-20*r
       for(let j=-7;j<7;j++){
         let a=j*2.99,col=j%2?0xffe9ba:pick([c,0xb5592c,0x27776f],n+r)
         for(let d of [-1,1]){
           const edge=z+7*d
           b.quad([offset(z)+a,3.18,z],[offset(z)+a+3,3.18,z],[offset(edge)+a+3,1.69,edge],[offset(edge)+a,1.69,edge],col,d<0?.68:1)
           if(j%2===0)b.box(offset(edge)+a,.79,edge,.18,1.86,.2,navy)
           b.box(offset(edge)+a+1.5,1.54,edge,3,.35,.11,col)
         }
       }
     }
     b.box(0,.14,5,23,.39,9,0xa17d5c)
     for(let j=0;j<10;j++){
       const h=.52+.21*j
       b.box(0,(h-.12)/2,8.5-j*.74,21.3,h-.12,.74,0x99785e)
       b.box(0,h-.06,8.5-j*.74,21.3,.14,.74,0xf1d4b3)
       lights.box(0,h,8.85-j*.74,21.3,.15,.3,j%3?amber:0x94fff1)
     }
     b.box(0,1.21,-.9,21.3,2.42,5.11,0xd7b894)
     for(let d of [-1,1]){
       const a=d*10.46
       b.beam([a,1.59,8.8],[a,3.54,1.74],.12,navy)
       lights.beam([a,1.67,8.8],[a,3.62,1.74],.13,amber)
       for(let j=0;j<4;j++)b.box(a,1+j*.63,8.5-j*2.22,.14,1.22,.14,navy)
     }
     const root=b.done(),lit=lights.done(root)
     for(let d of [-1,1])glow(lit,10.45*d,3.79,1.74,amber,6)
     cue(p,root,(dt,rush,state)=>{
       lit.visible=!!(state.early||state.late)
       lit.position.y=.025*sin(dt*4)
     },6,2.1)
   }
   // A masonry pedestrian crossing spans the canal.
   const pass=71.6,z=pass*pace,b=batch(),h=rise(z)+26
   const P=(j,u,w)=>[(j-8)*3,h-5+.24*w-(j-8)**2*.113,u]
   for(let j=0;j<16;j++)for(let d of [-1,1]){
    b.quad(P(j,d*4,0),P(j+1,d*4,0),[(j-7)*3,h,d*4],[(j-8)*3,h,d*4],0xcba775,.78)
    b.beam(P(j,d*4,0),P(j+1,d*4,0),.6,white)
    b.box((j-8)*3,h+1,d*4,.35,2,.35,ironTint)
    if(d===1)b.quad(P(j,-4,0),P(j+1,-4,0),P(j+1,4,0),P(j,4,0),0x6f5c51)
   }
   b.box(0,h,0,50,.45,8,white)
   for(let d of [-1,1]){
    b.box(0,h+1.8,d*4,49,.18,.18,steel)
    b.box(22*d,h/2-3,0,5,h-4,8,0xbba785)
   }
   const root=b.done()
   cue(pass,root)
 }
 if(!last&&id===13){
   let p=65.8,b=batch(),y=rise(p*pace)+37
   frameBridge(b,y,20,steel)
   for(let j of [-1,1])b.beam([j*20,y,0],[j*65,y+12,0],.17,steel)
   const root=b.done(),q=batch()
   q.box(0,-3,0,.38,6,.38,steel)
   q.box(0,-7.4,0,6,4,3.2,red)
   q.box(0,-7.2,0,6.1,1.93,3.24,navy)
   q.box(0,-5.3,0,6.4,.27,3.42,white)
   for(let d=-2;d<=2;d++)q.box(d,-7.2,1.65,.86,1.66,.09,d===0?0xffcb79:0x89c4d1)
   const car=q.done(root);car.position.y=y
   cue(p,root,dt=>{car.position.x=5.6*dt;car.position.y=y+max(0,abs(car.position.x)-20)*12/45;car.rotation.z=.18*sin(dt*4)})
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

 // The crew's flats on the left of the suspension bridge. The rescue
 // aircraft leaves the convoy, hovers for the signal and catches up again.
 const roofZ=5012,roofX=x(roofZ)-34,roofY=15.25,torches=[]
 let signalCrew
 if(id===0&&!last){
   const house=batch(),{box,beam}=house,wall=0xaa8b6f,trim=0xe0d3b9
   box(0,-8,-5,19,15.8,16,wall)
   box(0,-18,-5,19,5,16,steel)
   box(0,-20,-5,26,3,23,steel)
   box(0,-18.55,-5,26.3,.26,23.3,trim)
   box(0,-.2,-5,19.45,.4,16.51,trim)
   box(0,-.46,-5,19.6,.19,16.6,0x2c7478)
   for(let l=0;l<5;l++){
     const h=-2-l*3.38
     box(0,h-1.15,3.37,19,.25,1.1,trim)
     box(0,h-.69,3.87,19,.092,.08,navy)
     for(let n=-5;n<=5;n++){
       const a=n*1.7
       box(a,h,3.1,1.45,1.77,.22,navy)
       box(a,h,3.23,1.28,1.53,.086,noise(n+l*52)>.42?0xffd383:0x254354)
       box(a,h,3.29,.063,1.61,.08,steel)
       box(a,h-.9,3.87,.079,.61,.088,navy)
     }
   }
   for(let n=-9;n<=9;n++)box(n,.19,2.99,.068,.48,.068,navy)
   box(0,.44,2.99,19,.066,.066,steel)
   box(0,1.55,-7,5.6,3.1,3.85,0x596777)
   box(0,3.14,-7,6,.22,4.2,trim)
   box(0,1.21,-5,2.2,2.42,.22,navy)
   box(0,1.14,-4.86,1.94,2.28,.1,0xffc968)
   box(0,2.74,-4.95,1.43,.4,.17,0x218672)
   box(0,2.74,-4.83,.71,.075,.051,white)
   for(let d of [-1,1]){
     box(d*9.4,.28,-5,.28,.56,16,trim)
     box(d*6,1,-8,1.9,2,2,steel)
     box(d*6,1.16,-6.98,1.7,1.32,.12,navy)
     for(let n=0;n<6;n++)box(d*6,.6+n*.21,-6.89,1.54,.068,.09,white)
     box(d*8,3,-5,.09,6,.11,navy)
     for(let n=0;n<4;n++)box(d*8,4.85+n*.33,-5,1+n*.32,.067,.11,steel)
   }
   // Neighbouring apartment roofs, all set back behind the main terrace.
   for(let j=0;j<8;j++){
     const z=roofZ+28+22*j,a=x(z)-roofX-38-10*(j%3),h=18+9*sin(j*4.41)
     box(a,h/2-21,roofZ-z,18,h,20,0xffffff,j%2?1:2)
     box(a,-20,roofZ-z,29,3,24,steel)
     box(a,-18.55,roofZ-z,29.4,.23,24.1,trim)
     box(a,h-21,roofZ-z,18.8,.48,20.9,trim)
     box(a+4,h-19,roofZ-z,5,4,6,steel)
     for(let n=1;n<h/3;n++)for(let k=-2;k<=2;k++)
       box(a+k*3.31,h-21-n*3,roofZ-z+10.1,1.87,1.38,.1,noise(k+j*14+n*7)>.51?0xffbb69:navy)
   }
   const block=house.done()
   block.position.set(roofX,roofY,-roofZ)
   const sign=batch()
   sign.box(0,0,0,3.8,1.12,.18,0xad3221)
   for(let d of [-1,1])sign.box(0,.48*d,.12,3.74,.062,.07,amber)
   for(let n=-2;n<=2;n++)sign.box(n*.63,0,.12,.34,.48,.07,0xffd991)
   const board=sign.done(block)
   const people=[0,2,6].map((j,i)=>{
     const o=walker(j),handle=batch()
     handle.box(0,.14,0,.099,.43,.111,navy)
     handle.box(0,.36,0,.19,.18,.17,steel)
     const torch=handle.done(o),lamp=batch()
     lamp.box(0,0,0,.156,.15,.091,0xfff2a6)
     const bulb=lamp.done(torch)
     bulb.position.set(0,.36,-.091)
     glow(bulb,0,0,-.09,0xffbd38,3.21)
     glow(bulb,0,0,-.17,0xffffee,1.67)
     torches.push(bulb)
     block.add(o)
     const size=[1.23,1.07,1.21][i]
     o.scale.setScalar(size)
     return {o,torch,bulb}
   })
   signalCrew=(t,side,age,rush)=>{
     block.visible=t>122&&t<164&&!rush
     if(!block.visible)return
     const k=((t-134.55)/8.8*4)%1
     const home=side<0&&t>=143.6?min(t-143.6,age)*max(1,4.82/max(3,155.4-t+age)):0
     const fall=ease((home-3.51)/1.43)
     board.position.set(-2-fall*2.4,3.81-2.91*fall,-5.36+Math.sqrt(fall)*5.1)
     board.rotation.z=fall*2.93
     people.forEach(({o,torch,bulb},j)=>{
       let a=(j-1)*3.23,move=ease((home-j*.51)/2.48)
       o.position.set(a*(1-move),0,.41*cos(j*3)-5.23*move)
       o.visible=move<.97
       o.rotation.y=PI-.17*a+.19*cos(t*1.4+j)+(Math.atan2(a,5)-PI+.17*a)*ease(move*6)
       const wave=(1.02+.122*sin(t*3.86+j*2.4))*(1-ease(move*5))
       o.userData.animate(t*1.35,move>0?1:0,wave,torch.position)
       torch.rotation.z=.36*sin(3.86*t+j*2.4)
       torch.visible=move<.08
       // On the evidence route, the lead signaler sends 2, pause, 6.
       const q=t-150.34
       bulb.visible=side>0&&q>=0?j===0&&(q<.91&&q%.49<.24||q>=1.46&&q<4.12&&(q-1.46)%.45<.22)
           :k<.14||j===0&&k>.25&&k<.39||j===2&&k<.66
     })
   }
 }
 // Actions leave traces in the scene even after their controls retract.
 if(!last&&id===0){
   const pass=42.1,z=pass*pace,b=batch()
   // Shore ramp warning beacons. Poles sit outside the four traffic lanes.
   for(let d of [-1,1]){
     b.box(11.05*d,3.2,0,.32,6.4,.42,steel)
     b.box(11.05*d,1,0,.65,2,.72,navy)
     b.box(11.05*d,5.6,0,1.52,3,.61,navy)
   }
   const signal=b.done(),yes=batch(),no=batch()
   for(let d of [-1,1]){
    const h=11.05*d
    no.box(h,6.21,.38,1.1,1.1,.22,0xff2818)
    yes.box(h,4.95,.38,1.15,1.15,.22,0x14ffa4)
    for(let j=0;j<10;j++){
     const off=16*j,dx=x(z-off)-x(z)
     for(let [q,c] of [[yes,0x3fffd3],[no,0xff5b35]]){
      q.box(dx+2.01*d,.033,off,.14,.035,6,c)
      q.beam([dx+d*1.12,.05,off+2],[dx,.05,off],.097,c)
     }
    }
   }
   const open=yes.done(signal),closed=no.done(signal)
   for(let d of [-1,1]){glow(open,d*11.05,4.95,1,0x12ffab,9);glow(closed,d*11.05,6.21,1,0xff3300,9)}
   cue(pass,signal,(dt,rush,q)=>{
    open.visible=!!(q.late||dt>-.95||rush)
    closed.visible=!open.visible
   },9,1)
   // The operator sends the taxi to the outer lane if you choose the medics.
   // The local crew waiting at the dock steps out with stretchers only if
   // the recall has been stopped rather than archived.
   const team=batch()
   for(let n=0;n<3;n++){
    const X=3.7+1.1*n,Z=0.9*(n%2)
    team.box(X,1.21,Z,.55,.77,.33,n===2?red:0xffed3f)
    team.box(X,1.64,Z,.32,.33,.31,0xe7a37c)
    team.box(X,1.83,Z,.39,.12,.4,white)
    for(let d of [-1,1]){
     team.box(X+.15*d,.46,Z,.24,.92,.25,navy)
     team.box(X+.32*d,1.13,Z,.13,.55,.26,0x52c5b6)
    }
   }
   team.box(4.36,.8,1.7,2.54,.21,.98,white)
   team.box(4.36,.92,1.7,2.16,.1,.88,0xfb7d34)
   for(let d of [-1,1])team.box(4.36+d*.78,.38,1.7,.09,.76,.65,steel)
   const crew=team.done()
   cue((stop-1)/pace,crew,(dt,rush,q)=>{
    crew.visible=!!q.medic
    crew.position.x=x(stop)+1.9*(1-ease((dt+2.7)/2.8))
    crew.position.z=-stop+2
   },6,7)
 }
 if(!last&&id===1){
   const p=78,z=pace*p,g=batch()
   g.box(0,0,0,.37,.37,.37,0xffcd59)
   for(let j=0;j<18;j++)g.box(.21*sin(j),j*.65,0,.12,.56,.13,j<8?0xffb32c:white)
   const light=g.done()
   glow(light,0,0,0,0xff5500,25)
   glow(light,0,0,0,0xffe675,13)
   cue(p,light,(dt,rush,q)=>{
    light.visible=!!(q.early||q.late)&&!rush
    light.position.set(x(z)+7+dt*2,16-dt*1.33,-z-46)
    light.rotation.z=.4+sin(dt*3)*.16
   },5,5.8)
 }
 if(!last&&id===3){
   const pass=54,z=pace*pass,b=batch(),m=batch()
   b.box(0,.58,0,1.5,1.14,1.41,0xd99743)
   for(let d of [-1,1])b.box(d*.57,.58,0,.085,1.21,1.49,navy)
   b.box(0,.64,.714,.65,.39,.03,white)
   const parcel=b.done()
   cue(pass,parcel,dt=>{
    const a=ease((dt+.57)/.35);parcel.visible=dt>-.57
    parcel.position.x=x(z)-1.18-a*.77
    parcel.rotation.y=.32*a
   })
   m.box(0,.56,0,.62,.49,1.72,0xaa1c14)
   for(let d of [-1,1])m.box(0,.34,.64*d,.25,.66,.62,0x121d2a)
   m.box(0,1.11,0,.55,.84,.46,0xffae25)
   m.box(0,1.71,-.08,.45,.41,.5,white)
   m.box(0,.7,.85,.44,.17,.1,red)
   const rider=m.done()
   glow(rider,0,.7,.85,0xff492d,1.6)
   cue(pass,rider,(dt,rush,q)=>{
    const a=ease((dt+(q.early?.71:.45))/(q.early?.57:.37)),s=z+dt*pace+1.2
    rider.position.set(x(s)-2.08+2.65*a,.01,-s)
    rider.rotation.z=-.33*sin(a*PI)
    rider.rotation.y=-Math.atan((x(s+1)-x(s-1))/2)
   },4.2,1.1)
 }
 if(!last&&id===7){
   // The crew pivots the heliostats after a successful deflection.
   const p=80,z=p*pace
   for(let d of [-1,1]){
    const b=batch()
    b.box(d*10,6,0,.38,12,.38,steel)
    const base=b.done(),q=batch()
    q.box(0,0,0,8.7,6,.24,0x50789d)
    for(let k=-2;k<3;k++)q.box(1.72*k,0,.17,.07,6,.13,white)
    q.box(0,0,.19,8.7,.11,.09,white)
    const face=q.done(base),shine=glow(face,0,0,.4,0xfff7bb,17)
    face.position.set(d*10,12,0)
    cue(p,base,(dt,rush,r)=>{
     const tilting=r.early?ease((dt+3.5)/2.5):0
     face.rotation.x=.31+tilting*1.18
     shine.visible=!tilting&&sin(3*dt+d)>.2&&!r.reduce
    })
   }
 }

 let chunks=new Map(),frame=0,lastAim=null
 function at(o,s,y,dx=0){
   o.position.set(x(s)+dx,y,-s);o.rotation.order='YXZ';o.rotation.y=-Math.atan((x(s+1)-x(s-1))*.5)
 }
 function alt(s){return rise(s)}
 const look=vec(0,0,0),up=vec(0,1,0),down=vec(0,-1,0)
 // A half-resolution optical layer sits below the interactive sights. Light
 // centres come from the world (including rolling and braking vehicles).
 // The CPU path does not rasterize Three sprites or rain line segments.
 const windscreen=document.createElement('canvas'),opticalLayer=windscreen.getContext('2d',{alpha:true})
 windscreen.style.pointerEvents='none';windscreen.setAttribute('aria-hidden','true')
 if(!last)document.getElementById('screen')?.after(windscreen)
 const flares=[]
 if(convoy)for(let hue of ['#ff2e22','#4ad9ff','#ffd495','#e1faff','#ff5eb7']){
  const c=document.createElement('canvas');c.width=c.height=80
  let g=c.getContext('2d'),f=g.createRadialGradient(40,40,0,40,40,40)
  f.addColorStop(0,'#fffcdc');f.addColorStop(.055,hue+'ed');f.addColorStop(.22,hue+'78')
  f.addColorStop(.52,hue+'33');f.addColorStop(1,hue+'00')
  g.fillStyle=f;g.fillRect(0,0,80,80);flares.push(c)
 }
 const spot=new V()
 // Particle cohorts are staggered along the view axis. Drawing in screen
 // space avoids the cost of translucent 3D overdraw on phone GPUs.
 const airSamples=Array.from({length:190},(_,j)=>[noise(j*6+1),noise(j*6+2),noise(j*6+3),noise(j*6+4)])
 function optics(t,s,speed,bank,low,reduce,menu){
  if(last)return
  const w=low?510:842,W=cam.aspect>=1?w:Math.round(w*cam.aspect),H=cam.aspect<1?w:Math.round(w/cam.aspect)
  if(windscreen.width!==W||windscreen.height!==H){windscreen.width=W;windscreen.height=H}
  else opticalLayer.clearRect(0,0,W,H)
  let c=cos(bank),r=sin(bank)
  if(convoy&&s<quay){
   opticalLayer.globalCompositeOperation='lighter'
   const focal=.5*H*cam.projectionMatrix.elements[5]
   const light=(p,hue,m,intensity,ratio=1,stretch=1)=>{
    const z=-p.applyMatrix4(cam.matrixWorldInverse).z
    if(z<1||z>144)return
    const u=focal/z,d=min(.45*H,u*m),X=W*.5+p.x*u,Y=H*.5-p.y*u
    if(X<-d||X>W+d||Y<-d||Y>H+d)return
    opticalLayer.globalAlpha=intensity*(1-ease((z-61)/83))
    opticalLayer.drawImage(flares[hue],X-d*stretch,Y-d*ratio,2*d*stretch,2*d*ratio)
   }
   const lights=(o,n)=>{
    if(!o.visible)return
    const k=n===0?2.85:n===9?4.4:n===6?2.85:2.51,front=n>0&&n%2===1
    const lamp=(a,b,v)=>spot.set(a,b,v).applyQuaternion(o.quaternion).add(o.position)
    for(let d of [-1,1]){
     const hue=front?3:0,Z=front?-k-.1:k+.1,X=d*(front?.74:.87)
     light(lamp(X,.84,Z),hue,front?1.92:1.47,.64)
     light(lamp(X,.04,Z+(front?-1.25:1.25)),hue,1.21,.31,1.7)
     if(!n&&id===0){
      let on=reduce?.6:.23+.55*sat(.5+d*sin(16*t))
      light(lamp(d*1.09,2.89,Z),d<0?1:0,3.46,on)
      light(lamp(d*1.09,2.89,Z),d<0?1:0,4.92,on*.63,.038)
      light(lamp(d*1.09,.063,Z+2),d<0?1:0,2.36,on*.57,1.43)
     }
    }
   }
   lights(ambulance,0);traffic.forEach((o,j)=>lights(o,j+1))
   if(s>stop-118){
    const A=x(stop)
    for(let d of [-1,1]){
     light(spot.set(A+9*d,9.9,-stop-2.65),2,8,.52)
     light(spot.set(A+9*d,.02,-stop-2.65),2,6,.27)
    }
   }
   for(let a=Math.ceil(s/40)*40;a<s+127&&a<quay-160;a+=40){
    const A=x(a)
    for(let d of [-1,1]){
     light(spot.set(A+8*d,8.95,-a),id===3?2:3,5.8,.49)
     light(spot.set(A+8*d,.03,-a),id===3?2:1,4.1,.24)
    }
   }
   if(cam.position.y<15)for(let a=Math.ceil(s/10)*10;a<s+67;a+=10){
    const k=districtAt(a),i=floor(a/160),j=a/10-i*16
    if(k!=='city'&&k!=='tower')continue
    for(let d of [-1,1]){
     if(k==='tower'&&id===0&&i>=11&&i<=14&&d>0)continue
     light(spot.set(x(a+5)+13*d,3.78,-a-5),[2,1,0,4][Math.abs(i+j+2*d)%4],6.5,.22*(1-ease((cam.position.y-10)/5)))
    }
   }
   opticalLayer.globalCompositeOperation='source-over';opticalLayer.globalAlpha=1
  }
  if(reduce||menu)return
  const wet=storm||id===0,haze=sandAir||snow,wind=sat(speed/78)
  const amount=(low?.64:1)*(snow?186:storm?170:wet?106:haze?104:34)
  opticalLayer.lineCap='round'
  // Flight speed elongates nearby streaks, while the rain's fall direction
  // follows gravity as the camera banks. Snow and dust tumble in the wind.
  for(let m=0;m<2;m++){
   opticalLayer.beginPath();opticalLayer.lineWidth=m?.0035*H:.002*H
   let density=snow?.68:storm?.37:wet?.26:haze?.31:.18
   opticalLayer.globalAlpha=(renderer.software?1:.73)*density*(m?.94:.66)
   opticalLayer.strokeStyle=sandAir?'#fff0ba':night?'#a5d5ff':'#f3fcff'
   for(let j=m;j<amount;j+=2){
    const [a,b,h,f]=airSamples[j],q=(h+s/46)%1,z=.32+.68*(1-q)
    const drift=haze?.061*sin(6*t+j):0,y=((b+t*(snow?.17:wet?.42:.015))%1-.5)*1.45
    const u=(a-.5)*W*1.38+H*(drift+y*r),v=y*H*c
    const U=u/z,V=v/z
    if(abs(U)>W*.58||abs(V)>H*.58)continue
    const l=wind*(.017+f*.031)*(snow?.36:1)/z,F=wet&&!snow?H*.032/z:0
    opticalLayer.moveTo(W*.5+U,H*.5+V)
    opticalLayer.lineTo(W*.5+U-U*l-r*F,H*.5+V-V*l-c*F-.8)
   }
   opticalLayer.stroke()
  }
  opticalLayer.globalAlpha=1
 }
 function update(t,state={}){
  let {side=0,hit=99,miss=99,choiceAge=99,kind='',phase=0,base=0,lastKind='',hitPhase=0,low=false,menu=false,reduce=false}=state
  const {chain=0,total=1,grade=1,missedKind='',prior=0,heat=0}=state
  const beat=min(4,max(0,floor(t/43.2))),local=t-beat*43.2
  const power=bell(hit/2.8),burst=h=>lastKind==='boost'?ease(h/.88)*(1-ease((h-.88)/3.9))*(grade===2?21:15):0
  const scan=lastKind==='scan'?bell(hit/1.76):0,clear=lastKind==='evade'?ease(hit/.72)*(1-ease((hit-.72)/2.27)):0,drop=lastKind==='drop'&&hit<.79
  const back=h=>missedKind==='boost'||missedKind==='evade'?ease(h/1.04)*(1-ease((h-1.04)/3.65))*12:0
  const advance=h=>burst(h)-back(miss+h-hit)
  // A shared braking curve brings the escort and vehicle to the same
  // service bay. The camera hovers for a view of the stopped vehicle,
  // then accelerates over the seawall. Advance is continuous at both joins.
  const gap=22,duration=160/pace,brake=(stop-80-gap)/pace
  const slowdown=u=>{
    if(!convoy||u<brake)return 0
    let f=(u-brake)/duration
    if(f<=1)return 80*f*f
    const q=sat((u-brake-duration)/9)
    return 80*(1-ease(q))+9*pace*q*(1-q)**2
  }
  const arrival=convoy?ease((t-brake+4)/4):0
  const intercept=u=>id===0&&u>181?12*(u-181)*ease((u-181)/7):0
  const roofPass=signalCrew&&!state.rush&&!menu
  const travel=(u,h)=>{
    // The medics reach the bay first. Allow three extra seconds for
    // the turn out of the rooftop hover before crossing the seawall.
    const lag=roofPass?3*(1-ease((u-175.1)/13)):0
    if(id===3&&u>=brake+duration)return stop-gap+80*ease((u-brake-duration)/12.7)+8*ease((u-200)/15)
    const base=(u-lag)*pace-slowdown(u-lag)-intercept(u)+advance(h)*(1-arrival)
    const start=129.6,end=brake+duration+lag,hold=roofZ-12
    if(!roofPass||u>end)return base
    if(u<start)return u*pace-slowdown(u)+advance(h)*(1-ease((u-126)/3.6))
    if(u<134.55){
      const f=(u-start)/(134.55-start)
      return mix(start*pace,hold,ease(f))+pace*(u-start)*(1-f)**2
    }
    if(u<155.55)return hold
    // Match the stationary camera at both ends of the approach.
    const dt=u-155.55,run=end-155.55
    const dash=(stop-gap-hold)/(run-4.5)
    if(dt<5)return hold+dash*dt*dt/10
    return hold+dash*(dt-2.5)-dash*max(0,dt-run+4)**2/8
  }
  const s=travel(t,hit),idx=floor(s/160),k=districtAt(s),q=low?2:4
  const approach=convoy?1-ease((s-stop+7)/28):0
  const release=t-brake-duration
  const chase=convoy?(t<brake?t*pace+gap+(3.17*sin(t*.58)+1.4*sin(t*.32))*(1-arrival):stop-80*(1-sat((t-brake)/duration))**2):0
  const carLead=convoy&&s<stop+20&&roadDeck(chase)&&roadDeck(chase+5)
  const dx=convoy?(.51*sin(t*.39)+.26*cos(t*.71))*(1-arrival):0
  ambulance.visible=carLead
  if(carLead){
   at(ambulance,chase,.005,dx)
   if(id===0){ambulance.children[1].visible=sin(t*16)>0;ambulance.children[2].visible=sin(t*16)<0}
  }
  // While hovering off the bridge the ambulance travels out of frame.
  // Retain the streamed road under the convoy through its return to view.
  const reach=carLead?max(q,floor((chase+6)/160)-idx):q
  for(let [n,o] of chunks)if(n<idx-1||n>idx+reach){scene.remove(o);o.traverse(a=>a.geometry?.dispose());chunks.delete(n)}
  for(let n=idx-1;n<=idx+reach;n++)if(!chunks.has(n))chunks.set(n,segment(n))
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
  scene.fog.density=(night?.00365:storm?.00385:.0029)*(low?1.58:1)*(id===1?.85:1)
  
  if(gate){
   const pass=id===15?210:id===1?28.8:162,z=pass*pace
   gate.visible=abs(s-z)<400;at(gate,z,0)
   for(let j=1;j<=2;j++)gate.children[j].position.y=-11*ease((t-pass+1.98)/1.61)
  }
  // Keep left of the tower for a low rescue pass. The survey route banks
  // right, climbs above roofs, then carries the line into the next sector.
  let deflect=side*ease(choiceAge/3.8)*(state.rush?1-ease((choiceAge-12)/8):1-ease((local-34.5)/8.7))
  let lane=deflect+(state.rush?0:prior*.31*bell(local/6.6))
  const narrow=[6,10,11,13,14].includes(id)
  const margin=narrow?5.55:id===7?7:convoy?6.4:8.15
  let drift=(1.24*sin(t*.96)+.78*sin(t*1.58))*(1-.55*abs(lane))+(last?5.9:margin)*lane
  // A low pass skims one side, a survey pass swings out above the opposite side.
  if(!last&&!menu&&!reduce)drift+=.76*lane*sin(local*.61+id)
  if(roofPass)drift*=1-.53*ease((t-156)/2)*(1-ease((t-164)/2))
  if(convoy)drift=mix(drift,3.9*sin(1.43+release*.64),arrival*approach)

  
  if(!last&&!menu&&!reduce){
   const arcs=({4:[[18,11,-4],[147,12,5]],6:[[25,13,-3],[181,14,4]],7:[[31,17,6],[125,11,-4]],
    9:[[31,15,5],[98,17,-6]],10:[[17,19,6],[144,21,-6]],11:[[18,14,5],[106,16,-5]],
    13:[[33,9,5],[106,18,-5]],14:[[66,14,4],[91,18,-4]],15:[[44,18,4.5],[132,15,-5],[193,9,4]]})[id]
   if(arcs)for(let [start,width,bend] of arcs)drift+=bend*bell((t-start)/width)*(1-.86*abs(lane))
  }
  let A=alt(s),y=A+.22*sin(t*2.84)+(lastKind==='rescue'?-1.3:lastKind==='boost'?1.2:0)*power+7.3*clear
  
  // Smooth out changes between districts while the climb is held.
  const climbGain=state.rush?([6,7,10,13,14].includes(id)?20:11.5):alpine(theme((beat*43.2+25)*pace))||dry(theme((beat*43.2+25)*pace))?23:11.5
  y+=max(0,lane)*climbGain+min(0,lane)*min(max(0,A-5.7)*.57,18)
  let fall=bell(miss/1.4),climb=kind==='evade'?ease((phase-.68)/.32)*1.6:0
  if(!last)y=max(5.33,y)
  if(lastKind==='evade'&&hit<.6)climb+=1.6*ease((hitPhase-.68)/.32)*(1-ease(hit/.6))
  if(missedKind==='evade'&&miss<2.7)climb+=1.6*(1-ease(miss/.66))+2.4*bell(miss/2.7)
  let speed=max(0,(travel(t+.01,hit+.01)-travel(t-.01,hit-.01))*50)*Math.hypot(1,(x(s+1)-x(s-1))/2,(alt(s+1)-alt(s-1))/2)
  const zBank=s+(last?8:14)
  const curvature=(x(zBank+23)+x(zBank-23)-x(zBank)*2)
  const maxLean=narrow?.49:id===7?.43:convoy?.39:.35
  let angle=max(-maxLean,min(maxLean,curvature*(convoy?.168:.096)+side*.41*sin(PI*sat(choiceAge/4.5))-.134*lane))
  let bank=(angle+.022*sin(t*2.4)+fall*(missedKind==='evade'?.115:.034)*sin(t*24)+(lastKind==='evade'?clear*.155*sin(hit*2.36):0))*(reduce?.25:1)
  let D=last?31:22+3.6*ease((A-12)/48)
  if(convoy)y=mix(y,6.9+2.4*ease((release+1.5)/3.6),arrival*approach)
  cam.position.set(x(s)+drift,y+climb+fall*(reduce?.036:.149)*sin(t*23),-s)
  let pitch=min(.205,max(-.26,(alt(s+D)-A)/D))
  look.set(x(s+D)+drift*.65,y+pitch*D-1.32-A*.119+climb*.65,-s-D)
  const ferryPos=id===0?travel(216,0)+30+22.7*(t-216):13.5*pace+12*(t-13.5)
  const trackShip=id===0&&t>177.9
  if(trackShip){
   const lead=vec(x(ferryPos)+3.2,tide+5,-ferryPos)
   const dir=lead.sub(cam.position).normalize()
   look.lerp(cam.position.clone().addScaledVector(dir,D),.77*ease((t-177.9)/4))
  }
  if(carLead){
   // Hold the roofline through crests. Ease off the lock while crossing
   // the parked van to avoid a sudden look back into the pier.
   const follow=(roofPass?ease((chase-s-9)/12):1)*(1-ease((s-stop+20)/16))*(.56+.38*ease((y-10)/20))
   look.lerp(vec(ambulance.position.x,3.8,-chase),follow)
  }
  if(signalCrew)signalCrew(t,side,choiceAge,state.rush)
  if(roofPass&&t>129.6&&t<161.5){
    const u=sat((t-134.55)/21),closer=ease((t-143.35)/3.1)
    const approach=ease((t-131.22)/3.33),depart=ease((t-155.39)/1.69),hover=approach*(1-depart)
    const radius=cam.aspect<.8?13.8*max(1,.52/cam.aspect):9.3
    const dist=radius-1.41*closer+.64*cos(5*u)
    cam.position.x=mix(cam.position.x,roofX+2.6*cos(PI*u),hover)
    cam.position.z+=hover*(dist-12)
    const lift=bell((t-131.2)/3.35)*18+bell((t-154.85)/4.2)*31
    cam.position.y=mix(cam.position.y,roofY+4.65+.59*cos(6*u),hover)+lift
    y=cam.position.y
    look.lerp(vec(roofX,roofY+1.06,-roofZ),ease((t-130.75)/3)*(1-depart))
    bank*=1-hover
    speed=mix(speed,1+.55*sin(6*u),hover)
  }
  if(roofPass&&t>=155.55&&t<173.75){
    const f=ease((t-155.55)/2.55)*(1-ease((t-169.15)/4.6))
    bank*=1-.6*f
    y=cam.position.y+=12.8*f;look.y+=8*f
  }
  if(id===3&&t>=brake+duration-1.4){
    const pano=ease((release+1.4)/3.2),docked=ease((s-stop+18)/52)
    cam.position.x=mix(cam.position.x,x(stop)+.42*sin(t*.46),pano)
    y=cam.position.y=mix(cam.position.y,8.6-3.83*docked+.09*sin(t*2),pano)
    look.lerp(vec(x(stop),5.41-.86*docked,-s-23),pano)
    bank*=1-pano
    speed=max(0,(travel(t+.01,hit)-travel(t-.01,hit))*50)
  }
  if(witness){witness(t);bank=0}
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
  sea.position.z=-s;sea.position.y=last?flood(t):tide
  atmosphere(t,s,low,reduce)
  uniforms.clock.value=t;uniforms.mode.value=0
  lead.visible=escort.visible=false
  if(bypass&&state.extracted&&t<5){
    const frac=ease(t/5)
    escort.visible=true
    escort.position.set(3-21*frac,14+frac*45,-30-48*frac)
    escort.rotation.z=-.41*sin(t*.83);escort.rotation.x=.25
  }
  traffic.forEach((o,j)=>{
   let dir=j%2?1:-1,v=(j*33+18*dir*t-s)%396,z=s+((v+396)%396)-15
   // Each car has a lane. Never hide a car to clear space for another.
   // Past the service junction the final approach is emergency traffic only.
   const outside=j%3!==0&&!(id===0&&j===1)
   const yieldLane=id===0&&j===1&&state.side<0&&t<43.2?ease((t-23)/2.2)*(1-ease((t-34)/3)):0
   const offset=dir*(outside?7.72:4.12+2.3*yieldLane)
   const pass=(z-dir*18*t)/(pace-dir*18)
   o.visible=roadDeck(z)&&pace*pass<quay-720&&(!low||j<8)&&z-s<(low?142:285)
   if(o.visible){at(o,z,.005,offset);if(dir<0)o.rotation.y+=PI}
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
  // First responders run to the receiving bay after the vehicle brakes.
  if(convoy&&s>quay-340&&s<stop+24){
   for(let j=0;j<3;j++){
    const o=pedestrian[j],d=j===1?-1:1,f=sat((release+4-j*.3)/4.6)
    o.visible=true
    o.position.set(x(stop)+d*(14-10.1*f),.02,-stop+j*1.7-1.8)
    o.rotation.y=d*1.57
    o.userData.animate(t*1.38*Number(f<1))
   }
  }
  // Close on the ferry from astern. The helicopter eases to an intercept
  // speed after leaving the pier. No craft is spawned inside the highway.
  boat.visible=!last&&(id===0?t>=168:id===1&&abs(t-13.5)<10)
  if(boat.visible){
   const u=ferryPos
   at(boat,u,tide+.15*sin(t*1.63),id===1?-17:3.2)
   boat.rotation.z=.047*sin(t*1.36);boat.userData.wash(t)
  }
  launches.forEach((o,j)=>{
   if(id===9&&!last){
    o.visible=!!state.tow&&!j
    if(o.visible){
     const away=state.late?ease(state.hit/2.8):0
     const z=s+Math.max(19,(cam.position.y-1)*1.85)+8*away
     at(o,z,tide+.12*sin(t*4),-away*8)
     o.rotation.z=.06*sin(t*4);o.rotation.x=.036*sin(t*5);o.rotation.y+=.34*away
    }
    return
   }
   if(id===15&&!last){
    if(state.evacuating){
     const distance=Math.max(15,Math.min(52,(cam.position.y-1)*2.15))
     const pass=state.late?ease((t-211.7-j*1.45)/4.4):0
     const z=s+distance*(1-pass)+j*6-pass*11
     const off=(j?1:-1)*(2.74+pass*2.4+.43*sin(t*1.36))
     o.visible=pass<1
     at(o,z,tide+.12*sin(4*t+j),off)
     o.rotation.z=.06*sin(t*4+j);o.rotation.x=.038*sin(t*5+j)
     for(let n=0;n<4;n++)evac[j*4+n].userData.animate(t+2*n,0,.91+.16*cos(t*5+n))
     return
    }
    const pass=213.48+j*1.35,dt=t-pass,z=pace*pass+dt*19.4
    o.visible=!state.rush&&!!state.late&&beat===4&&dt>-6.3&&dt<.9
    if(o.visible){
     at(o,z,tide+.1*sin(4.5*t+j),j?3.93:-3.93)
     o.rotation.z=.05*sin(4*t+j);o.rotation.x=.022*sin(t*6)
     for(let n=0;n<4;n++)evac[j*4+n].userData.animate(t+2*n,0,.91+.16*cos(t*5+n))
    }
    return
   }
   if(finale===2){
    const z=55+6.15*t+j*27
    at(o,z,sea.position.y+.13*sin(3*t+j),j?-8:-1.1+1.8*cos(t*.67))
    o.visible=true;o.rotation.y+=.26*sin(t*.72+j)
    o.rotation.z=.056*sin(t*3.6+j)
    return
   }
   const p=({1:34.5,9:194})[id]+j*.48
   o.visible=!last&&abs(t-p)<6.2
   if(o.visible){
    const dir=j?1:-1,dt=t-p,u=pace*p+dt*23
    const f=Math.tanh(dt*.83)
    at(o,u,tide+.15*sin(t*3+j),dir*(4.6+13*f*f))
    o.rotation.y=-Math.atan((x(u+1)-x(u-1))*.5+dir*21.58*f*(1-f*f)/23)
    o.rotation.z=.08*cos(t*3);o.rotation.x=.065*sin(t*5)
   }
  })
  const crossTime=({10:137,13:187})[id]
  birds.visible=!last&&abs(t-crossTime)<5.5
  if(birds.visible){
   let dt=t-crossTime,u=pace*crossTime+7*dt
   at(birds,u,alt(pace*crossTime)+5.1+1.8*sin(dt),-7.4*dt)
   birds.rotation.z=.25*sin(t*.76)
  }
  for(const event of shows){
   const dt=t-event.time
   event.root.visible=dt>=-event.early&&dt<=event.late
   if(event.root.visible)event.animate(dt,state.rush,state)
  }
  // Before a choice, leave a clear view of the city. On dispatch a second
  // rescue craft skims the low line, or a survey aircraft climbs out.
  const dispatch=!(id===3&&t>180)&&(state.dispatch||state.rush)&&side!==0&&choiceAge>=0&&choiceAge<(state.rush?4.5:7.65)&&!last&&!menu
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
  optics(t,s,speed,bank,low,reduce,menu)
  function screenPosition(obj,height,velocity=0){
    if(!obj.visible)return null
    const p=obj.position.clone();p.y+=height
    const distance=p.distanceTo(cam.position);p.project(cam)
    return {x:.5+.5*p.x,y:.5-.5*p.y,visible:abs(p.z)<1&&abs(p.x)<1&&abs(p.y)<1,distance,speed:velocity}
  }
  return {x:point.x*.5+.5,y:.5-point.y*.5,speed,bank,height:y,theme:k,label,wingPoint,
    torches:roofPass&&t>=134.4&&t<=143.4?torches.map(o=>screenPosition({visible:true,position:o.getWorldPosition(new V())},0)):[],
    convoy:screenPosition(ambulance,1.72,pace*(1-sat((t-brake)/duration))),
    ferry:screenPosition(boat,4,id===0?22.7:12),launch:screenPosition(launches[0],1.5,23),other:screenPosition(launches[1],1.5,23)}

 }
 update.release=()=>{windscreen.remove();rt.dispose();mats.forEach(m=>m.dispose());maps.forEach(t=>t.dispose())}
 return update
}
