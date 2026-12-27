/* Breakwater Sky. Right-handed metres, forward along -Z.
   Each 160m sector owns its meshes. Shared materials live for one flight. */
function flight(id,scene,cam,renderer,finale=-1){
 const T=THREE, V=T.Vector3, {sin,cos,PI,abs,min,max,floor,pow}=Math, tau=2*PI
 const sat=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t, ease=x=>sat(x)**2*(3-2*sat(x)), bell=x=>sin(PI*sat(x))**2
 const color=c=>new T.Color(c), pick=(a,n)=>a[Math.abs(n)%a.length], vec=(x,y,z)=>new V(x,y,z)
 const last=finale>=0
 if(last) id=15
 const sky=last?[2,2,3,3,1,0][finale]:[0,1,1,0,2,2,3,2,2,2,3,1,1,3,1,2][id],night=sky===0,storm=sky===1
 const fog=[0x674f83,0x819eac,0xe8b497,0x8cb9d3][sky], top=[0x11132e,0x324860,0x526d95,0x1162a4][sky]
 const pace=last?14:[48,65,0,60,52,0,62,76,0,53,70,62,0,78,65,54][id]
 const themes=last?['town','town','town','town','town']:{0:'city tower port bridge tower',1:'bay port bay bay bridge',3:'bridge casino bridge tower cause',4:'factory port factory town factory',6:'rift pine falls rift falls',7:'sand solar oasis solar sand',9:'port ship port town ship',10:'cliff ship cliff bay cliff',11:'town bay town pine bay',13:'snow rift ice snow ice',14:'ice dam pine dam rift',15:'town tower town bay town'}[id].split(' ')
 const timeAt=s=>s/pace, section=s=>min(4,max(0,floor(timeAt(s)/43.2)))
 const theme=s=>themes[section(s)],districtAt=s=>theme(160*floor(s/160)+80)
 const road=k=>['city','tower','casino','bridge','cause'].includes(k)
 const alpine=k=>['ice','falls','snow','pine','rift','cliff','dam'].includes(k)
 const dry=k=>['sand','oasis','solar'].includes(k)
 const width=k=>({city:13,tower:18,town:26,casino:18,bridge:17,port:30,factory:23,ship:72,bay:105,cliff:38,oasis:46,solar:25,sand:62,rift:17,ice:34,pine:30,falls:24,dam:33,snow:44,cause:14})[k]
 let seed=76
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const noise=n=>{let k=sin(n*773.41+id)*7103.43;return k-floor(k)}
 const bend=id===0?.76:id===3?.78:id===13?1.16:1
 const x=s=>bend*(86*sin(s*.0058+id)+14*sin(s*.017-id)+(last?3.4:2.9)*sin(s*.034))+115*sin(s*.00296)
 const rise=(s,h=0)=>{
   const t=timeAt(s),b=section(s),p=t-b*43.2,k=theme(s),mountain=alpine(k)
   const profile=[7,12,28,17,6,8,32,45,9,5.6,6],r=p/4.32,l=floor(r),q=(l+b*3+id)%10
   let y=mix(profile[q]||7,profile[(q+1)%10],ease(r-l))
   if(id===0&&t<15)y=mix(6, y, ease((t-10.7)/4.3))
   if(mountain)y=y*1.25+68*bell((p-10)/22)
   else if(k==='bay'||k==='tower'||k==='casino'||dry(k))y+=50*bell((p-4)/17)
   if(k==='dam')y+=60*bell((p-22)/15)
   if(!last&&id===10)y+=42*bell((p-25)/14)
   if(!last&&id===7)y+=21*bell((p-31)/11)
   if(!last&&id===15)y+=38*bell((p-25)/15)
   if(!last&&id===4)y+=28*bell((p-20)/15)
   if(!last&&id===3&&k==='bridge')y+=32*bell((p-20)/15)
   return (last?16+29*bell(t/64)+5*cos(t*.15):y)+h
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
 mat({});for(let i=0;i<4;i++)mat({map:tex('wall'+i)})
 const sm=tex('sky'+sky);sm.wrapT=T.ClampToEdgeWrapping;sm.wrapS=T.MirroredRepeatWrapping;sm.repeat.set(sky===2?1.16:1.64,1);sm.offset.x=sky===2?.055:-.09
 const dome=new T.Mesh(new T.CylinderGeometry(820,820,870,64,1,true),new T.MeshBasicMaterial({map:sm,side:T.BackSide,fog:false,depthWrite:false}))
 dome.renderOrder=4;scene.add(dome)
 dome.material.onBeforeCompile=shader=>{
  shader.uniforms.haze={value:scene.fog.color}
  shader.fragmentShader='uniform vec3 haze;\n'+shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb=mix(haze,diffuseColor.rgb,smoothstep(.034,.204,vMapUv.y));')
 }
 const signs=['九龍','飛行','天星','夜航','南風','茶座','東亞','海運','雲端','電器','緊急','風雨','OSAKA','SOL','GENÈVE','新港']
 function surface(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d',{willReadFrequently:w===1024}));let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;maps.push(t);return t}
 const logo=surface(1024,1024,g=>{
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
  if(n%2===1)box(X,h-.3,Z,w+.25,.48,d+.25,night?trim:white)
  if(k==='town'){
    box(X,.48,Z,w+1,.65,d+1,0x62554d)
    for(let side of [-1,1]){
     let edge=X+side*(w*.5+.7),u=Z-d*.5-.7,v=Z+d*.5+.7
     quad([edge,h,u],[edge,h,v],[X,h+4.7,v],[X,h+4.7,u],pick([0x904435,0x9c654c,0x574847],n),side===1?.72:1)
     for(let z of [u,v])quad([edge,h,z],[X,h,z],[X,h+4.7,z],[X,h+4.7,z],white)
    }
    box(X+w*.24,h+3,Z,1,5,1,steel)
  }
  if(night&&n%4!==0){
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
   if(k==='city'&&i%2===0){
    const b=batch()
    for(let l of [-1,1]){
     b.box(4*l,0,0,7,3.25,2.6,0x317e73)
     b.box(4*l,.56,0,7.1,1.22,2.66,ink)
     for(let j=-3;j<4;j++)b.box(4*l+j,.5,0,.83,.86,2.7,j===3?amber:0x7fadb9)
     b.beam([3*l,1.6,0],[4*l,2.6,0],.12,navy)
     b.beam([4*l,2.6,0],[3*l,3.6,0],.12,navy)
    }
    let H=alt(s)+24
    box(a,H,Z,45,1.3,5,steel);box(a,H+5.95,Z,47,.12,.12,steel)
    for(let l of [-1,1])box(a+18*l,H/2,Z,1.2,H,3.1,steel)
    make(b,a,H+2.4,Z,(o,t)=>o.position.x=a+31*sin((t-timeAt(s)+.91)*.49))
   }
  }
  if(k==='casino'){
   const U=a+d*45
   if(i%3===1){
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
  if((k==='bay'||k==='bridge'||k==='cause')&&id<4&&i%3!==2){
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
  if(k==='cliff'&&i%3!==0){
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
  if((k==='ship'||k==='bay')&&id>=9&&i%3===0){
   let U=a-d*42
   if(id===11||id===15){
    lathe(B,U,Z,[[-1,6],[1,6],[1.2,1],[36,1.7],[61,4],[73,.3]],ice,8)
    for(let j=0;j<17;j++){
     const p=v=>[U+v*v*12*cos(j*2.4),67-68*v*v+sin(j)*5,Z+v*11*sin(j*2.4)]
     for(let l=0;l<3;l++)beam(p(l/3),p((l+1)/3),.55,ice)
    }
   }else turbine(U,53,Z)
  }
  if(k==='town'&&id>=11&&i%3!==1){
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
   let U=a+d*23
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
  seed=(i*4439+id*971+66734)>>>0
  let B=batch(),detail=batch(),moving=[],{box,beam,quad}=B,S=i*160,k=theme(S+80),w=width(k)
  const wet=road(k),harbor=['port','ship','factory'].includes(k),sand=dry(k),hill=alpine(k)
  function strip(s,r,l,y,c,L=10){quad([x(s)+l,y,-s],[x(s)+r,y,-s],[x(s+L)+r,y,-s-L],[x(s+L)+l,y,-s-L],c)}
  for(let j=0;j<16;j++){
   let s=S+j*10,X=x(s)
   if(wet){
    for(let d of [-1,1]){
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
      let s=S+j*16,X=x(s)+d*(14+l*7)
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
       let z=S+rand()*160,l=x(z)+(w*.59+rand()*12)*d,h=4+rand()*23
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
    if((k==='ship'&&i%2===0||k==='bay'&&i%4===0)&&d!==(i%2?1:-1))freighter(B,x(S+80)+d*(71+rand()*7),-S-80,i)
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
 const rt=new T.WebGLRenderTarget(320,184,{depthBuffer:true}),mirror=new T.PerspectiveCamera(),pm=new T.Matrix4()
 let uniforms={mirrorMap:{value:rt.texture},projector:{value:pm},clock:{value:0},mode:{value:0},tint:{value:color(night?0x181e36:storm?0x264958:0x327187)},mist:{value:color(fog)},sandMap:{value:mats[9].map}}
 let sea=new T.Mesh(new T.PlaneGeometry(2800,2800),new T.ShaderMaterial({uniforms,vertexShader:`
 varying vec3 P;varying vec4 Q;uniform mat4 projector;
 void main(){vec4 a=modelMatrix*vec4(position,1.);P=a.xyz;Q=projector*a;gl_Position=projectionMatrix*viewMatrix*a;}`,
 fragmentShader:`uniform sampler2D mirrorMap,sandMap;uniform float clock,mode;uniform vec3 tint,mist;varying vec4 Q;varying vec3 P;
 float h(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
 void main(){vec2 s=P.xz;float dist=length(cameraPosition-P);
 float a=sin(s.y*3.2+s.x*.56+clock*2.)+sin(s.y*6.8+s.x*.8-clock*1.7)+sin(s.y*1.3-s.x*.46+clock);
 float grain=h(floor(s*vec2(4.,37.)));
 vec2 uv=Q.xy/Q.w*.5+.5;float rip=(a*.009+grain*.014)*(mode==1.?.38:1.);
 vec3 ref=texture2D(mirrorMap,clamp(uv+vec2(rip*.42,rip),.003,.997)).rgb;
 vec3 col=mix(tint,ref,.46+.31*smoothstep(0.,80.,dist))+pow(max(0.,a*.31),8.)*.19+grain*.015;
 if(mode==1.){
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
 const lead=wing(0xff622e),escort=wing(white),ambulance=car(0),traffic=Array.from({length:!last&&themes.some(road)?12:0},(_,j)=>car(1+j)),boat=ferry()
 const pedestrian=Array.from({length:themes.some(v=>['town','city','tower','port','factory'].includes(v))?12:0},(_,j)=>walker(j))
 let box=batch();box.box(0,0,0,1.62,1.46,1.8,amber);box.box(0,0,0,1.7,.33,1.86,white);box.box(0,0,0,.29,1.58,1.88,red)
 let parcel=box.done();glow(parcel,0,0,1,amber,4)
 let bars=batch()
 for(let d of [-1,1]){bars.box(7*d,0,0,2,2,2,red);bars.box(7*d,.5,0,2.08,.22,2.08,white)}
 bars.box(0,0,0,14,.15,.12,amber);let hazard=bars.done()
 for(let d of [-1,1])glow(hazard,d*7,0,1,red,7)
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
 if(last){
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
 let chunks=new Map(),frame=0,lastAim=null
 function at(o,s,y,dx=0){
   o.position.set(x(s)+dx,y,-s);o.rotation.order='YXZ';o.rotation.y=-Math.atan((x(s+1)-x(s-1))*.5)
 }
 function alt(s){ // Blend the altitude envelopes at sector changes.
  let v=(s/pace)/43.2,n=Math.round(v),p=(v-n)*43.2
  if(n>0&&n<5&&abs(p)<2.6){
   let h=n*43.2*pace,a=h-2.6*pace,b=h+2.6*pace,u=(p+2.6)/5.2
   if(last)return mix(rise(a),rise(b),ease(u))
   const m=(rise(a+1)-rise(a-1))*.5*(b-a),q=(rise(b+1)-rise(b-1))*.5*(b-a)
   return max(5.4,mix(rise(a),rise(b),ease(u))+u*(1-u)*((1-u)*m-u*q))
  }return rise(s)
 }
 const look=vec(0,0,0),up=vec(0,1,0),down=vec(0,-1,0)
 function update(t,state={}){
  let {side=0,hit=99,miss=99,choiceAge=99,kind='',phase=0,base=0,lastKind='',hitPhase=0,low=false,menu=false,reduce=false}=state
  const power=bell(hit/2.8),burst=h=>lastKind==='boost'?ease(h/.88)*(1-ease((h-.88)/3.9))*14:0
  const scan=lastKind==='scan'?bell(hit/1.8):0,clear=lastKind==='evade'?ease(hit/.64)*(1-ease((hit-.64)/1.46)):0,drop=lastKind==='drop'&&hit<.79
  const s=t*pace+burst(hit),idx=floor(s/160),k=districtAt(s),isRoad=road(k),q=low?2:4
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
   const pass=id===15?211:id===1?126:162,z=pass*pace
   gate.visible=abs(s-z)<400;at(gate,z,0)
   for(let j=1;j<=2;j++)gate.children[j].position.y=-11*ease((t-pass+5.1)/4.6)
  }
  let deflect=side*bell(choiceAge/11.6),drift=1.64*sin(t*.96)+1.1*sin(t*1.58)+(last?5.9:4.54)*deflect
  // Sample the branch at the choice instant, so crossing districts never
  // changes the vertical route while a manoeuvre is in progress.
  const branch=districtAt((t-min(12,choiceAge))*pace)
  let A=alt(s),y=A+.31*sin(t*2.84)+(lastKind==='rescue'?-1.9:lastKind==='boost'?1.2:0)*power+7.3*clear+max(0,deflect)*(alpine(branch)||dry(branch)?26:13)
  let fall=bell(miss/1.4),climb=kind==='evade'?ease((phase-.68)/.32)*1.6:0
  if(!last)y=max(4.3,y)
  if(lastKind==='evade'&&hit<.6)climb+=1.6*ease((hitPhase-.68)/.32)*(1-ease(hit/.6))
  let speed=(pace+(burst(hit+.01)-burst(hit-.01))*50)*Math.hypot(1,(x(s+1)-x(s-1))/2,(alt(s+1)-alt(s-1))/2)
  let angle=max(-.37,min(.37,(x(s+17)+x(s-17)-x(s)*2)*.111+deflect*.32))
  let bank=(angle+.028*sin(t*2.4)+fall*.11*sin(t*31))*(reduce?.27:1)
  let D=last?31:21+3.3*ease((A-12)/48)
  cam.position.set(x(s)+drift,y+climb+fall*.2*sin(t*29),-s)
  look.set(x(s+D)+drift*.58,alt(s+D)+(y-A)*.7-1.6-A*.128,-s-D)
  if(last){
   let dir=finale%2?1:-1
   cam.position.x+=dir*7*cos(t*.16);look.x+=dir*7*sin(t*.22);bank*=.4;look.y-=y*.32
   cam.position.y+=[8,1,5,7,-2,2][finale]*bell(t/33)
   look.x+=dir*12*bell((t-29)/19)
  }
  cam.up.copy(up);cam.lookAt(look);cam.rotateZ(bank)
  cam.fov=(last?54:menu?69:70+min(10,(speed-43)*.19)+(lastKind==='boost'?power*10:0)-scan*16+clear*3)+(cam.aspect<.8?10:0);cam.updateProjectionMatrix();cam.updateMatrixWorld()
  trim.scale.x=cam.aspect*.75;trim.position.y=-.116-(cam.fov-70)*.008;trim.visible=!(last||menu)
  dome.visible=!!sm.image;dome.position.copy(cam.position);dome.position.y+=398;dome.rotation.y=-.44+.0018*t
  sea.position.z=-s;sea.position.y=last?(.16+[5.3,7,3,4.5,8,.38][finale]*ease(t/12)):-.02
  atmosphere(t,s,low,reduce)
  uniforms.clock.value=t;uniforms.mode.value=dry(k)&&k!=='oasis'?2:isRoad?1:0
  let chase=s+24+sin(t*.7)*7+power*-4,carLead=(id===0||id===3)&&road(districtAt(chase))&&!last
  ambulance.visible=carLead;at(ambulance,chase,.04,1.43*cos(t*.6));if(id===0){ambulance.children[1].visible=sin(t*16)>0;ambulance.children[2].visible=sin(t*16)<0}
  // Reserve ground targets for low passes throughout the interaction window.
  // On a steep climb the escort remains the trackable rescue relay.
  const sightline=kind&&(carLead||kind==='rescue')?max(alt(base*pace),alt((base+2)*pace),alt((base+4.5)*pace)):A
  const followCar=carLead&&sightline<=16
  lead.visible=!followCar||last
  at(lead,chase,max(5.4,alt(chase)+.65+2*sin(t*1.37)+3*power),2.95*sin(t*.62)+drift*.53)
  lead.rotation.z=bank*.83+sin(t)*.19
  escort.visible=last||(!low&&t%31<10)||(lastKind==='rescue'&&hit<5)
  if(lastKind==='rescue'&&hit<5)at(escort,s-5+hit*19,A+6+hit,5*cos(hit*.85))
  else at(escort,s+45+23*sin(t*.7),A+6+6*sin(t*.53),6*cos(t*.8));escort.rotation.z=-bank
  if(last){
   let u=s+20+5*cos(.23*t)
   at(lead,u,y-2+3*cos(t*.32),6*sin(t*.3))
   at(escort,u+8,y+1+4*sin(t*.42),-6*cos(t*.31))
   if(finale===4)escort.visible=false
  }
  traffic.forEach((o,j)=>{
   let dir=j%2?1:-1,v=(j*33+(18*dir-pace)*t)%366,z=s+((v+366)%366)-14
   o.visible=road(districtAt(z))&&(!low||j<8)&&z-s<(low?103:225)
   if(carLead&&abs(chase-z)<7&&j%3===0)o.visible=false
   if(o.visible){at(o,z,.04,dir*(j%3?7:3.65));if(dir<0)o.rotation.y+=PI}
  })
  pedestrian.forEach((o,j)=>{
   let z=s+((j*17+(1.8-pace)*t%183+183)%183),a=districtAt(z)
   o.visible=['town','city','tower','port','factory'].includes(a)&&z-s<(low?39:87)
   if(o.visible){
    at(o,z,.19+.025*abs(sin(6.7*t+j)),(j%2?-1:1)*(road(a)?11.85:width(a)-5.4))
    if(j%3===0)o.rotation.y+=PI
    o.userData.animate(t)
   }
  })
  let z=s+38+19*sin(t*.39)
  boat.visible=['bay','port','ship','town','cliff','factory'].includes(districtAt(z))
  at(boat,z,.16*sin(t*2.3),8.6*cos(t*.31));boat.rotation.z=sin(t*2.1)*.04
  launches.forEach((o,j)=>{
   let u=s+29+17*j+8*cos(t*.75)
   o.visible=!last&&[1,4,9,10].includes(id)&&['bay','ship','cliff'].includes(districtAt(u))
   if(o.visible){at(o,u,.14*sin(t*3+j),j===0?17+2*sin(t):-(17+3*cos(t*.8)));o.rotation.z=.08*cos(t*3);o.rotation.x=.065*sin(t*5)}
  })
  birds.visible=!last&&['ice','cliff','falls','bay','oasis','snow','ship'].includes(k)&&t%28<9
  if(birds.visible){
   let q=t%28,u=s+198-21*q
   at(birds,u,A+8+8*sin(t*.3),31-5*q)
   birds.rotation.z=.25*sin(t*.76)
  }
  const crossing=lastKind==='evade'&&hit<.82;hazard.visible=kind==='evade'||crossing;parcel.visible=kind==='drop'||drop
  if(hazard.visible||parcel.visible){
   let a=hazard.visible?hazard:parcel,r=12+47*(1-phase)
   if(drop||crossing)r=(12+47*(1-hitPhase))*(1-hit/.76)
   at(a,s+r,alt(s+r)+(a===hazard?-1:1),a===hazard?0:cam.aspect<.8?drift*.55+2.2*cos(t*.72):4*cos(t*.72))
   if(drop){
    let pos=new V(.38,-.26,-1.23).applyQuaternion(cam.quaternion).add(cam.position)
    parcel.position.lerp(pos,ease(hit/.68));parcel.scale.setScalar(1-.92*ease(hit/.68))
   }else parcel.scale.setScalar(1)
   if(a===parcel){a.rotation.z=t*1.5;a.rotation.y+=t}
  }
  const target=hazard.visible?hazard:parcel.visible?parcel:boat.visible&&kind==='rescue'&&sightline<=19&&districtAt(base*pace+38)===districtAt(z)?boat:followCar?ambulance:lead
  let point=target.position.clone().project(cam)
  if(kind&&lastAim?.base===base&&lastAim.t<t){
    let delta=t-lastAim.t,dx=point.x-lastAim.x,dy=point.y-lastAim.y
    const fraction=min(1,delta*cam.aspect*1.47/max(.00001,Math.hypot(dx*cam.aspect,dy)))
    point.x=lastAim.x+dx*fraction;point.y=lastAim.y+dy*fraction
  }
  if(kind)lastAim={base,x:point.x,y:point.y,t}
  if(!renderer.software&&frame++%(low?5:2)===0){
   mirror.copy(cam,false);mirror.position.y=sea.position.y*2-cam.position.y;mirror.up.copy(down)
   let p=cam.getWorldDirection(new V());p.y*=-1;mirror.lookAt(mirror.position.clone().add(p));mirror.rotateZ(-bank);mirror.updateMatrixWorld()
   pm.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
   sea.visible=false;trim.visible=false;rain.visible=false;renderer.setRenderTarget(rt);renderer.render(scene,mirror);renderer.setRenderTarget(null)
   sea.visible=true;trim.visible=!(menu||last);rain.visible=!last
  }
  return {x:point.x*.5+.5,y:.5-point.y*.5,speed,bank,height:y,theme:k}
 }
 update.release=()=>{rt.dispose();mats.forEach(m=>m.dispose());maps.forEach(t=>t.dispose())}
 return update
}
