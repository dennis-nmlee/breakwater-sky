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
 const theme=s=>themes[section(s)]
 const road=k=>['city','tower','casino','bridge','cause'].includes(k)
 const alpine=k=>['ice','falls','snow','pine','rift','cliff','dam'].includes(k)
 const dry=k=>['sand','oasis','solar'].includes(k)
 const width=k=>({city:13,tower:18,town:26,casino:18,bridge:17,port:30,factory:23,ship:72,bay:105,cliff:38,oasis:46,solar:25,sand:62,rift:17,ice:34,pine:30,falls:24,dam:33,snow:44,cause:14})[k]
 let seed=76
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const noise=n=>{let k=sin(n*773.41+id)*7103.43;return k-floor(k)}
 const bend=id===0?.76:id===3?.78:id===13?1.34:1
 const x=s=>bend*(86*sin(s*.0058+id)+14*sin(s*.017-id)+3.4*sin(s*.034))+115*sin(s*.00296)
 const rise=(s,h=0)=>{
   const t=timeAt(s),b=section(s),p=t-b*43.2,k=theme(s),mountain=alpine(k)
   const profile=[7,12,28,17,6,8,32,45,9,4,6],r=p/4.32,l=floor(r),q=(l+b*3+id)%10
   let y=mix(profile[q]||7,profile[(q+1)%10],ease(r-l))
   if(id===0&&t<12)y=mix(6, y, ease((t-7)/5))
   if(mountain)y=y*1.25+68*bell((p-10)/22)
   else if(k==='bay'||k==='tower'||k==='casino'||dry(k))y+=50*bell((p-4)/17)
   if(k==='dam')y+=60*bell((p-22)/15)
   return (last?16+29*bell(t/64)+5*cos(t*.15):y)+h
 }
 scene.background=color(top);scene.fog=new T.FogExp2(fog,night?.00365:storm?.00385:.0029)
 cam.near=.16;cam.far=1550
 const mats=[],maps=[],free=[],loader=new T.TextureLoader();T.Cache.enabled=true
 function tex(name){let t=loader.load(''+name+'.webp');t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=1;maps.push(t);return t}
 function mat(opts){let m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,...opts});mats.push(m);return m}
 mat({});for(let i=0;i<4;i++)mat({map:tex('wall'+i)})
 const sm=tex('sky'+sky);sm.wrapT=T.ClampToEdgeWrapping;sm.wrapS=T.MirroredRepeatWrapping;sm.repeat.set(2,1);sm.offset.x=-.25
 const dome=new T.Mesh(new T.CylinderGeometry(820,820,870,64,1,true),new T.MeshBasicMaterial({map:sm,side:T.BackSide,fog:false,depthWrite:false}))
 dome.renderOrder=4;scene.add(dome)
 const signs=['九龍','飛行','天星','夜航','南風','茶座','東亞','海運','雲端','電器','緊急','風雨','OSAKA','SOL','GENÈVE','新港']
 function surface(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;maps.push(t);return t}
 const logo=surface(1024,1024,g=>{
  for(let j=0;j<16;j++){let a=j%8*128,b=floor(j/8)*512,ink=pick(['#ff345e','#03f9ff','#ffb348','#f563ff','#affff9'],j)
  g.fillStyle='#15162e';g.fillRect(a,b,128,512);g.strokeStyle=ink;g.shadowColor=ink;g.lineWidth=6;g.shadowBlur=15;g.strokeRect(a+7,b+7,114,498)
  let word=signs[j];g.fillStyle='#fff8e9';g.font='bold '+min(94,420/word.length)+'px sans-serif';g.textAlign='center';g.textBaseline='middle'
  ;[...word].forEach((v,i)=>{for(let l=0;l<3;l++)g.fillText(v,a+64,b+40+(i+.5)*432/word.length)})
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
   }parent.add(obj);return obj
  }return {box,quad,beam,done}
 }
 const steel=night?0x28334e:storm?0x455965:0x687984, white=night?0x95aaca:0xdce1d7,red=0xff4827,amber=0xffbd58,cyan=0x49f7ff,navy=0x142131
 const lamp=night?cyan:amber,shipRed=0xb4412e
 const bright=night?.85:storm?.7:1
 function tower(B,X,Z,w,d,h,n,k){
  let {box,quad,beam}=B,mt=night?1+n%2:3+(k==='town'?0:n%2),trim=pick([cyan,red,0xff7bd1,amber,0xacf7ff],n)
  box(X,h/2-1,Z,w,h+2,d,0xffffff,mt,bright*(.73+rand()*.28))
  if(h>28)box(X,h+1.5,Z,w*.6,3,d*.5,steel)
  if(h>72){box(X,h+8,Z,.26,14,.26,steel);box(X,h+15,Z,.58,.45,.58,red)}
  if(n%2===1)box(X,h-.3,Z,w+.25,.48,d+.25,night?trim:white)
  if(k==='town'){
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
 function segment(i){
  seed=(i*4439+id*971+66734)>>>0
  let B=batch(),{box,beam,quad}=B,S=i*160,k=theme(S+80),w=width(k)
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
     strip(s,d*(bank+130),d*bank,.15,steel)
     beam([X+d*bank,.3,-s],[x(s+10)+d*bank,.3,-s-10],.46,white)
     if(k==='city'||k==='tower'){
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
   if(k==='bridge'||k==='cause'){
    for(let d of [-1,1]){
     let H=j=>6+47*((j-8)/8)**2
     beam([X+d*13,H(j),-s],[x(s+10)+d*13,H(j+1),-s-10],.62,white)
     box(X+d*13,H(j)/2,-s,.18,H(j),.18,white)
     box(X+d*13,H(j),-s,.48,.48,.48,amber)
     if(!j){box(X+d*13,30,-s,3.6,64,4.2,white);box(X+d*13,63,-s,1,.6,1,red)}
    }
    if(!j&&abs(rise(s)-54)>9)box(X,54,-s,26,3,4,white)
   }
  }
  for(let d of [-1,1]){
   if((hill||sand)&&!(k==='cliff'&&d>0)){
    ridge(B,i,d,k,false);ridge(B,i,d,k,true)
    if(k==='falls'&&i%2===Number(d>0)){
     let s=S+70,X=x(s)+d*24
     for(let m=0;m<13;m++){
      let y=40+rand()*13,z=-s-m*1.35
      beam([X,.1,z],[X+9*d,y,z],1.65,pick([0xe8ffff,0xaedaea,0xcce9ed],m));box(X-1*d,1,z,6,rand()*3,2,0xe3fafa)
     }
    }
    if(k==='pine'||k==='falls'||k==='oasis'||k==='rift'){
     for(let j=0;j<36;j++){
      let s=S+160*rand();tree(B,x(s)+d*(w-4+rand()*7),-1,-s,5+rand()*20,sand)
     }
    }
    if(k==='solar'){
     for(let j=0;j<10;j++)for(let l=0;l<5;l++){
      let s=S+j*16,X=x(s)+d*(14+l*7)
      box(X,2,-s,.6,5,.6,steel)
      quad([X-3,3,-s],[X+3,6,-s],[X+3,6,-s-14],[X-3,3,-s-14],pick([0x72b1cd,0x343d66,0xffcc9e,0x396087],j+l))
     }
     if(i%2===0){let s=S+70,X=x(s)+d*39;box(X,43,-s,5,86,5,white);box(X,88,-s,9,12,9,0xfff1bf)}
    }
    if(k==='dam'||k==='ice'||k==='snow'){
     let s=S+82,X=x(s)+d*18
     if(k==='dam'){
      box(X+20*d,22,-s,45,46,18,steel)
      for(let j=0;j<6;j++){box(X+j*d*6,24,-s,2,53,24,white);box(X+j*d*6,51,-s,.6,.6,.6,red)}
      beam([X,46,-s],[X+30*d,46,-s],2,amber)
     }else{
      for(let j=0;j<22;j++){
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
     let s=S+60,X=x(s)+d*16
     for(let j of [-1,1]){
      beam([X+5*j,0,-s],[X,53,-s],1,steel)
      for(let l=0;l<4;l++)beam([X+j*(5-l),l*10,-s],[X-j*(4-l),l*10+10,-s],.42,steel)
     }box(X,46,-s,14,1,1,steel);box(X,53,-s,9,.8,.8,red)
     for(let j=0;j<8;j++){let z=s+j*20;beam([x(z)+d*16,46-8*sin(j*PI/8),-z],[x(z+20)+d*16,46-8*sin((j+1)*PI/8),-z-20],.14,navy)}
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
     crane(B,x(S+50)+d*(w+8),-S-50,d,34+rand()*12)
    }
    if(k==='ship'||k==='bay'&&i%3===0)freighter(B,x(S+80)+d*(65+rand()*30),-S-80,i)
    if(['tower','town','city','casino'].includes(k)){
     for(let j=0;j<7;j++){
      let s=S+j*23+9,n=floor(rand()*400),wide=13+rand()*12,h=k==='town'?8+rand()*20:22+rand()*(k==='tower'?134:74)
      tower(B,x(s)+d*(w+wide/2+5),-s,wide,18,h,n,k)
     }
    }
    for(let j=0;j<8;j++){
     let s=S+rand()*160,h=15+rand()*(k==='town'?48:146),r=harbor?64:wet&&k!=='bridge'&&k!=='cause'?55:150
     tower(B,x(s)+d*(r+rand()*137),-s,16+rand()*26,20+rand()*18,h,floor(rand()*60),k)
    }
   }
  }
  if(!last&&!hill&&!sand&&i%3===0&&k!=='bridge'){
   let s=S+80,X=x(s),Y=rise(s)+14
   if(k==='bay'||k==='ship')Y+=15
   for(let d of [-1,1]){
    box(X+d*19,Y*.5,-s,2,Y,3,steel);beam([X+d*19,Y-9,-s],[X+d*10,Y,-s],1.4,white)
   }
   box(X,Y,-s,44,3,5,steel);box(X,Y+.5,-s+2.6,39,.38,.2,lamp);box(X,Y-1.2,-s+2.6,31,.24,.2,red)
  }
  return B.done()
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
 if(mode==1.)col=ref*.31+vec3(.013,.017,.03)+grain*.013;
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
  }
  let o=B.done();for(let d of [-1,1])glow(o,d*2.6,0,2.55,cyan,2.9);return o
 }
 function car(n){
  let B=batch(),{box}=B,c=pick([white,red,0xff9e16,navy,0xa8b0ae,steel],n),a=n===0
  box(0,.7,0,2.35,1.05,5.4,c);box(0,1.48,.3,2,.81,3.25,navy);box(0,1.93,.3,2.06,.16,3.25,c)
  for(let d of [-1,1]){
   for(let j of [-1,1])box(1.1*d,.42,1.72*j,.34,.85,.89,0x10151c)
   box(.8*d,.88,2.72,.57,.31,.12,red);box(.82*d,.84,-2.71,.44,.28,.1,0xffebbd)
  }
  if(a){
   box(0,1.86,.8,2.45,2.21,4.03,0xfcf2d7);box(0,1.22,.8,2.48,.38,4.08,red)
   for(let d of [-1,1]){box(d*.6,2,2.83,1,.8,.14,navy);box(d*.75,3.1,2,.81,.24,.7,d>0?red:cyan)}
   if(id===0){box(0,2.01,2.93,.32,1.27,.12,red);box(0,2.01,2.93,1.1,.29,.14,red)}else{
    box(0,1.15,2.96,2.48,.67,.23,0xe1e3db);box(0,1.76,3.09,.045,2.4,.04,steel)
    box(-.98,.87,3.08,.31,.44,.1,0x5d3332);box(.98,.87,3.08,.31,.44,.1,red)
    box(0,3.1,1.98,2.48,.37,1,white)
   }
  }
  let o=B.done();if(a&&id===0)for(let d of [-1,1])glow(o,d*.78,3.22,2.6,d>0?red:cyan,6);return o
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
  for(let d of [-1,1])for(let j=0;j<23;j++){
    let z=9+rand()*21;box((2.6+(z-8)*.2+rand()*1.4)*d,.17,z,.1+rand()*.46,.09,.2+rand()*1.55,0xb5dbe2)
   }
  return B.done()
 }
 const lead=wing(0xff622e),escort=wing(white),ambulance=car(0),traffic=Array.from({length:12},(_,j)=>car(1+j)),boat=ferry()
 const pedestrian=Array.from({length:12},(_,j)=>{
  let b=batch(),c=pick([red,white,amber,navy,cyan],j)
  b.box(0,1.14,0,.5,.76,.35,c);b.box(0,1.72,0,.33,.38,.32,0xd09268)
  for(let d of [-1,1]){b.beam([d*.19,1.45,0],[d*.41,.86,.05],.146,c);b.beam([d*.13,.87,0],[d*.16,0,.28*d],.2,navy)}
  return b.done()
 })
 let box=batch();box.box(0,0,0,1.62,1.46,1.8,amber);box.box(0,0,0,1.7,.33,1.86,white);box.box(0,0,0,.29,1.58,1.88,red)
 let parcel=box.done();glow(parcel,0,0,1,amber,4)
 let bars=batch()
 for(let d of [-1,1]){bars.box(7*d,0,0,2,2,2,red);bars.box(7*d,.5,0,2.08,.22,2.08,white)}
 bars.box(0,0,0,14,.15,.12,amber);let hazard=bars.done()
 for(let d of [-1,1])glow(hazard,d*7,0,1,red,7)
 let particles=new T.BufferGeometry(),pa=[]
 for(let j=0;j<(storm?680:145);j++){let a=rand()*110-55,b=rand()*70-35,c=rand()*118-100;pa.push(a,b,c,a+.06,b-(storm?1.24:.02),c+(storm?2:1.8))}
 particles.setAttribute('position',new T.Float32BufferAttribute(pa,3))
 let rain=new T.LineSegments(particles,new T.LineBasicMaterial({color:0xf3fcff,transparent:true,opacity:storm?.32:.18,depthWrite:false}));scene.add(rain)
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
   let h=n*43.2*pace;return mix(rise(h-2.6*pace),rise(h+2.6*pace),ease((p+2.6)/5.2))
  }return rise(s)
 }
 const look=vec(0,0,0),up=vec(0,1,0),down=vec(0,-1,0)
 function update(t,state={}){
  let {side=0,hit=99,miss=99,choiceAge=99,kind='',phase=0,base=0,lastKind='',hitPhase=0,low=false,menu=false,reduce=false}=state
  const power=bell(hit/2.8),burst=h=>lastKind==='boost'?ease(h/.88)*(1-ease((h-.88)/3.9))*14:0
  const scan=lastKind==='scan'?bell(hit/1.8):0,clear=lastKind==='evade'?ease(hit/.64)*(1-ease((hit-.64)/1.46)):0,drop=lastKind==='drop'&&hit<.79
  const s=t*pace+burst(hit),idx=floor(s/160),k=theme(s),isRoad=road(k),q=low?2:4
  for(let [n,o] of chunks)if(n<idx-1||n>idx+q){scene.remove(o);o.traverse(a=>a.geometry?.dispose());chunks.delete(n)}
  for(let n=idx-1;n<=idx+q;n++)if(!chunks.has(n))chunks.set(n,segment(n))
  // Hide backtracking sectors and omit fine street signs in the far tier.
  for(let [n,o] of chunks){o.visible=n*160+176>s;for(let m of o.children)if(m.material===mats[5])m.visible=n*160<s+(low?170:380)}
  scene.fog.density=(night?.00365:storm?.00385:.0029)*(low?1.58:1)
  
  if(gate){
   const pass=id===15?211:id===1?126:162,z=pass*pace
   gate.visible=abs(s-z)<400;at(gate,z,0)
   for(let j=1;j<=2;j++)gate.children[j].position.y=-11*ease((t-pass+5.1)/4.6)
  }
  let deflect=side*bell(choiceAge/11.6),drift=1.64*sin(t*.96)+1.1*sin(t*1.58)+5.9*deflect
  let A=alt(s),y=A+.31*sin(t*2.84)+(lastKind==='rescue'?-1.9:lastKind==='boost'?1.2:0)*power+7.3*clear+max(0,deflect)*(alpine(k)||dry(k)?32:13)
  let fall=bell(miss/1.4),climb=kind==='evade'?ease((phase-.68)/.32)*3:0
  let speed=(pace+(burst(hit+.01)-burst(hit-.01))*50)*Math.hypot(1,(x(s+1)-x(s-1))/2,(alt(s+1)-alt(s-1))/2)
  let angle=max(-.37,min(.37,(x(s+17)+x(s-17)-x(s)*2)*.111+deflect*.32))
  let bank=(angle+.028*sin(t*2.4)+fall*.11*sin(t*31))*(reduce?.27:1)
  let D=last?31:21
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
  rain.position.copy(cam.position);rain.position.y-=t*15%12;rain.position.z+=t*52%24;rain.visible=!last
  uniforms.clock.value=t;uniforms.mode.value=dry(k)&&k!=='oasis'?2:isRoad?1:0
  let chase=s+24+sin(t*.7)*7+power*-4,carLead=(id===0||id===3)&&road(theme(chase))&&!last
  ambulance.visible=carLead;at(ambulance,chase,.17,2.5*cos(t*.6));if(id===0){ambulance.children[1].visible=sin(t*16)>0;ambulance.children[2].visible=sin(t*16)<0}
  const followCar=carLead&&alt((kind?base:t)*pace)<=16
  lead.visible=!followCar||last
  at(lead,chase,alt(chase)+.65+2*sin(t*1.37)+3*power,4*sin(t*.62)+drift*.65)
  lead.rotation.z=bank*.83+sin(t)*.19
  escort.visible=last||(!low&&t%31<10)||(lastKind==='rescue'&&hit<5)
  if(lastKind==='rescue'&&hit<5)at(escort,s-5+hit*19,A+2+hit,5*cos(hit*.85))
  else at(escort,s+45+23*sin(t*.7),A+6+6*sin(t*.53),6*cos(t*.8));escort.rotation.z=-bank
  if(last){
   let u=s+20+5*cos(.23*t)
   at(lead,u,y-2+3*cos(t*.32),6*sin(t*.3))
   at(escort,u+8,y+1+4*sin(t*.42),-6*cos(t*.31))
   if(finale===4)escort.visible=false
  }
  traffic.forEach((o,j)=>{
   let dir=j%2?1:-1,v=(j*33+(18*dir-pace)*t)%366,z=s+((v+366)%366)-14
   o.visible=road(theme(z))&&(!low||j<8)
   if(o.visible){at(o,z,.18,dir*(j%3?7:3.4));if(dir<0)o.rotation.y+=PI}
  })
  pedestrian.forEach((o,j)=>{
   let z=s+((j*17+(1.8-pace)*t%183+183)%183),a=theme(z)
   o.visible=['town','city','tower','port','factory'].includes(a)&&(!low||j<6)
   if(o.visible)at(o,z,.19+.065*abs(sin(6*t+j)),(j%2?-1:1)*(road(a)?11.85:width(a)-4))
  })
  let z=s+38+19*sin(t*.39)
  boat.visible=['bay','port','ship','town','cliff'].includes(theme(z))
  at(boat,z,.16*sin(t*2.3),10*cos(t*.31));boat.rotation.z=sin(t*2.1)*.04
  const crossing=lastKind==='evade'&&hit<.82;hazard.visible=kind==='evade'||crossing;parcel.visible=kind==='drop'||drop
  if(hazard.visible||parcel.visible){
   let a=hazard.visible?hazard:parcel,r=12+47*(1-phase)
   if(drop||crossing)r=(12+47*(1-hitPhase))*(1-hit/.76)
   at(a,s+r,alt(s+r)+(a===hazard?-1:1),a===hazard?0:4*cos(t*.72))
   if(drop){
    let pos=new V(.38,-.26,-1.23).applyQuaternion(cam.quaternion).add(cam.position)
    parcel.position.lerp(pos,ease(hit/.68));parcel.scale.setScalar(1-.92*ease(hit/.68))
   }else parcel.scale.setScalar(1)
   if(a===parcel){a.rotation.z=t*1.5;a.rotation.y+=t}
  }
  const target=hazard.visible?hazard:parcel.visible?parcel:boat.visible&&kind==='rescue'&&theme(base*pace+38)===theme(z)?boat:followCar?ambulance:lead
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
