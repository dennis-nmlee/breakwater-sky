/* Each shot sits on its own section of the quay. The scale of the objects
   changes between cuts, like a set of macro lenses on the same track. */
function epilogue(scene,cam,n,shot){
 const T=THREE,{PI,sin,cos,min,max}=Math,V=(...a)=>new T.Vector3(...a)
 const stage=[['oath','keys','horn'],['broadcast','bell','night'],['trial','lights','air'],['shelter','fund','pier'],['empty','renew','call'],['walk','seal','tape']][n][shot-1]
 const amber=0xffb951,bone=0xffedc3,steel=0x77a7ba,blue=0x194562,dark=0x081628,ink=0x11253b,copper=0xa85a2d,red=0xd73828,sea=0x2b888b,gold=0xd8913d,mint=0x83f7cd,steel2=0x385066
 const lit=[0xffbf77,0x6feace,0x9edbf8,0xf6a16e,0xe86939,0xe28dea][n]
 const bg=[0x864135,0x0d3656,0x1c365d,0x74505e,0x52455c,0x302547][n]
 scene.background=new T.Color(bg);scene.fog=new T.FogExp2(bg,.048)
 scene.add(new T.HemisphereLight(0xfff3df,0x8da3f9,1.45))
 const key=new T.DirectionalLight(0xffd2aa,2.15);key.position.set(2,5,3);scene.add(key)
 let rim=new T.PointLight(lit,22,15,2);rim.position.set(-2,2.6,-1.8);scene.add(rim)
 const mat=new T.MeshPhongMaterial({vertexColors:true,shininess:45,specular:0x635850})
 const lamp=new T.MeshBasicMaterial({vertexColors:true,fog:false})
 const anim=[],sets=new Map()
 function group(p,x=0,y=0,z=0){let o=new T.Group();o.position.set(x,y,z);p.add(o);return o}
 const root=group(scene),hero=group(root)
 function piece(g,p,c,x,y,z,rx=0,ry=0,rz=0,on=false){
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
  let a=g.attributes.position,v=new Float32Array(3*a.count),col=new T.Color(c)
  for(let i=0;i<a.count;i++)col.toArray(v,i*3)
  g.setAttribute('color',new T.BufferAttribute(v,3))
  if(!sets.has(p))sets.set(p,[[],[]])
  sets.get(p)[+on].push(g)
 }
 function box(p,c,x,y,z,w,h,d,...r){piece(new T.BoxGeometry(w,h,d),p,c,x,y,z,...r)}
 function disc(p,c,x,y,z,r,h,rx=0,rz=0,low=r,on=false){piece(new T.CylinderGeometry(r,low,h,24),p,c,x,y,z,rx,0,rz,on)}
 function ball(p,c,x,y,z,r,h=r,d=r,on=false){piece(new T.SphereGeometry(1,14,10).scale(r,h,d),p,c,x,y,z,0,0,0,on)}
 function loop(p,c,x,y,z,r,t,rx=0,ry=0){piece(new T.TorusGeometry(r,t,7,32),p,c,x,y,z,rx,ry)}
 function line(p,c,r,...points){
  piece(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),22,r,7,false),p,c,0,0,0)
 }
 function decal(p,x,y,z,w,h,text,sub,base=dark,fg=bone,rx=0){
  let can=document.createElement('canvas');can.width=768;can.height=256
  let c=can.getContext('2d'),hex=v=>'#'+v.toString(16).padStart(6,'0')
  c.fillStyle=hex(base);c.fillRect(0,0,768,256);c.fillStyle=c.strokeStyle=hex(fg);c.lineWidth=4;c.strokeRect(12,12,744,232)
  c.textAlign='center';c.font='bold 96px monospace';c.fillText(text,384,135,680)
  c.font='bold 45px monospace';c.fillText(sub,384,206,675)
  const map=new T.CanvasTexture(can);map.colorSpace=T.SRGBColorSpace;map.anisotropy=2
  let o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));p.add(o);o.position.set(x,y,z);o.rotation.x=rx
 }
 // Serrated skyline behind a double row of quay lights, reflected in the water.
 const back=group(root),ripple=group(root)
 box(back,0x16334e,0,-.72,-9,75,.03,45)
 for(let i=-16;i<=16;i++){
  let x=i*1.9,y=2+2.2*sin(i*74.4+n)+2,z=-12+sin(i*36.7)*2.6
  box(back,i%2?blue:ink,x,y/2-.7,z,1.85,y,2)
  box(back,steel2,x,y-.68,z,1.98,.11,2.1)
  for(let k=0;k<3;k++)for(let a=0;a<4;a++)if(sin(i+k*9+a*3)>.05)
   box(back,k===2?lit:amber,x+k*.52-.52,.42+a*.72,z+1.02,.27,.18,.04)
  box(back,dark,x,.03,-4.4,.07,1.7,.07)
  ball(back,i%3?lit:bone,x,.94,-4.4,.083,.12,.083,true)
  for(let k=0;k<7;k++)box(ripple,k%2?lit:steel,x+.18*sin(i+4*k),-.69,-3.8+k*.47,.11+.14*cos(k)**2,.013,.08)
 }
 box(back,ink,0,.53,-4.4,65,.05,.1)
 ball(back,bone,4.3,6,-17,1.3,1.3,1.3,true)
 for(let j=-11;j<=11;j++){
  box(root,j%2?0x3b4150:0x323949,j*.45,-.116,.4,.445,.22,4.7)
  for(let z of [-1.62,1.2])disc(root,copper,j*.45,0,z,.024,.015)
 }
 box(root,copper,0,-.08,-1.92,10,.25,.075)
 ball(root,dark,0,.004,0,1.44,.012,.66)
 for(let side of [-1,1]){
  let p=group(root,side*2.04,0,-.5)
  disc(p,dark,0,.15,0,.18,.3);disc(p,amber,0,.31,0,.188,.045)
  disc(p,dark,0,.38,0,.135,.14);ball(p,lit,0,.48,0,.11,.12,.11,true)
 }
 anim.push(t=>{ripple.position.z=sin(t)*.25;ripple.scale.x=1+sin(1.7*t)*.015;rim.intensity=22+4*cos(t)})
 function keyset(x,dir){
  let p=group(hero,x,1.42,0)
  loop(p,amber,0,0,0,.25,.049);loop(p,gold,0,0,0,.176,.022)
  box(p,gold,0,-.7,0,.114,.98,.105);box(p,bone,-.039,-.7,.055,.026,.94,.009)
  for(let j=0;j<4;j++)box(p,j%2?copper:amber,.12,-.84-j*.091,0,.22+.08*sin(j*dir),.09,.092)
  disc(p,amber,0,-.34,0,.115,.088);line(p,dir>0?red:sea,.021,[0,.2,0],[-.08,.27,.09],[.27,1,0],[.43,3,0])
  anim.push(t=>{p.rotation.z=dir*.17*sin(2*t);p.rotation.y=dir*(.67*cos(t*.62)+.14)})
 }
 function bell(parent,x,y,z,sc=1){
  let p=group(parent,x,y,z);p.scale.setScalar(sc)
  loop(p,copper,0,-.03,0,.127,.042)
  disc(p,gold,0,-.47,0,.19,.62,0,0,.48)
  for(let j=0;j<4;j++)disc(p,j%2?copper:amber,0,-.77-j*.039,0,.48+.03*j,.046)
  disc(p,ink,0,-.914,0,.51,.017);ball(p,amber,0,-.95,0,.145)
  line(p,copper,.024,[0,-1,0],[.04,-1.24,0],[-.04,-1.44,.04])
  ball(p,red,-.04,-1.43,.04,.058)
  anim.push(t=>{p.rotation.z=.47*sin(t*3.1)*(.52+.48*cos(.78*t))})
 }
 function radio(x){
  let p=group(hero,x,0,-.1)
  box(p,ink,0,.64,0,1.94,1.21,.66)
  box(p,steel2,0,.645,.338,1.88,1.14,.04)
  for(let k=0;k<13;k++)box(p,dark,-.47,.16+k*.075,.38,.73,.038,.055)
  for(let j of [-1,1]){
   disc(p,dark,.43+j*.2,.41,.388,.151,.112,PI/2)
   disc(p,gold,.43+j*.2,.41,.453,.1,.03,PI/2)
   box(p,bone,.43+j*.2,.46,.478,.025,.075,.017)
   box(p,steel2,.79*j,1.38,0,.066,.31,.09)
  }
  box(p,steel2,0,1.52,0,1.65,.08,.1)
  decal(p,.44,.92,.37,.81,.328,'VHF  16','UNIT   /   07',dark,mint)
  for(let j=0;j<10;j++){
   let o=group(p,.131+j*.068,.69,.39)
   box(o,j<8?mint:amber,0,0,0,.045,.053,.016,0,0,0,true)
   anim.push(t=>o.visible=j<5+3*sin(t*10)+2*cos(t*7))
  }
  disc(p,steel,-1.01,1.42,0,.02,2.1,0,.19)
  line(p,dark,.036,[.93,.39,.1],[1.28,.14,.25],[1.32,.065,.72],[.4,.065,1.26],[-1.4,.04,.91])
 }
 function page(left,right,base=bone){
  let p=group(hero,-.11,.05,.2);p.rotation.x=-.53
  box(p,copper,0,.69,-.091,1.21,1.56,.09);box(p,base,0,.69,-.024,1.14,1.51,.052)
  decal(p,0,1.17,.006,1.03,.34,left,right,base,ink)
  for(let j=0;j<12;j++)box(p,j===5?red:steel2,-.068,.94-j*.061,.012,.79+.086*sin(j*3.73),.014,.013)
  box(p,steel,0,1.46,.019,.41,.112,.09)
  box(p,red,.209,.116,.016,.363,.021,.014)
  return p
 }
 function stamp(p){
  let o=group(p,.274,.29,0)
  disc(o,red,0,0,0,.201,.03,PI/2)
  loop(o,bone,0,0,.021,.162,.012)
  box(o,bone,0,0,.026,.21,.037,.013,0,0,.38)
  let seal=group(p,.274,.29,0)
  disc(seal,gold,0,0,.059,.22,.11,PI/2)
  disc(seal,ink,0,0,.244,.11,.31,PI/2)
  ball(seal,copper,0,0,.411,.19,.19,.19)
  anim.push(t=>{let q=min(1,Math.abs(t-6)/1.45);seal.position.y=.29+q*q*1.4;seal.position.z=2*q*q;o.visible=t>=6;seal.visible=q<1})
 }
 function person(parent,x,y,z,col,k,walk=false){
  let p=group(parent,x,y,z)
  let skin=[0xba6644,0xf2b388,0x7a4034][k%3]
  disc(p,col,0,.52,0,.126,.39,0,0,.157)
  const face=group(p,0,.817,0)
  ball(face,skin,0,0,0,.118,.146,.118)
  for(let side of [-1,1]){
   ball(face,bone,.047*side,.012,.108,.019,.013,.011)
   ball(face,ink,.047*side,.012,.117,.009,.012,.007)
   box(face,ink,.048*side,.036,.103,.042,.008,.009,0,0,side*.095)
   ball(face,skin,side*.112,0,0,.021,.033,.024)
  }
  ball(face,skin,0,-.013,.119,.016,.019,.012)
  line(face,0x592f32,.005,[-.027,-.045,.104],[0,-.053,.11],[.027,-.045,.104])
  anim.push(t=>{face.rotation.y=(walk?-.3:(k===2?.23:-.23))+.14*cos(t*1.58+k);face.rotation.x=-.152+.069*sin(t*1.8)})
  ball(p,ink,0,.881,-.03,.132,.105,.124);ball(p,ink,0,.799,-.096,.115,.14,.055)
  disc(p,amber,0,.591,0,.144,.047)
  for(let j of [-1,1]){
   let arm=group(p,j*.14,.66,0),leg=group(p,j*.072,.338,0)
   disc(arm,col,0,-.14,0,.052,.28);ball(arm,skin,0,-.307,0,.05)
   disc(leg,steel,0,-.144,0,.059,.308);box(leg,copper,0,-.301,.022,.112,.066,.176)
   anim.push(t=>{let a=.42*sin(k+t*4)*j;arm.rotation.x=walk?-a:.14*sin(t*2.83+k);leg.rotation.x=walk?a:0;arm.rotation.z=j*(walk?.16:.55+.37*sin(t*2+k))})
  }
  anim.push(t=>p.position.y=y+.018*sin(k+t*8))
  return p
 }
 switch(stage){
 case 'keys':
  keyset(-.41,-1);keyset(.41,1);break
 case 'bell':
  for(let j of [-1,1])box(hero,steel2,j*.97,.96,0,.17,1.96,.2)
  box(hero,copper,0,1.95,0,2.34,.17,.26);bell(hero,0,1.81,0,1.15);break
 case 'night':case 'call':case 'broadcast':{
  radio(0)
  if(stage==='call'){
   box(hero,bone,0,.042,.941,1.07,.04,.792);for(let j=0;j<8;j++)box(hero,steel,0,.067,.66+j*.078,.983,.006,.009)
   let pencil=group(hero,.61,.096,.8)
   disc(pencil,amber,0,.38,0,.036,.766);disc(pencil,bone,0,-.074,0,.036,.148,0,0,.001)
   anim.push(t=>{pencil.rotation.z=-1.56+.86*min(1,t/5);pencil.position.x=t<5?.58:-.31+((t-5)%3)*.22;pencil.position.z=.77+.088*max(0,Math.floor((t-5)/3))})
  }
  if(stage==='broadcast')decal(hero,0,.83,.411,1.67,.48,'TIDEGLASS','RESCUE   /   100%',bone,red)
  break}
 case 'oath':case 'trial':{
  page(stage==='oath'?'INQUIRY':'EXHIBIT 07','GENÈVE   /   33')
  let p=group(hero,.78,0,.36)
  disc(p,steel2,0,.084,0,.362,.155)
  line(p,ink,.033,[0,.13,0],[.12,.823,-.145],[-.073,1.24,.021],[-.17,1.39,.132])
  ball(p,dark,-.182,1.393,.13,.119,.148,.137);loop(p,red,-.184,1.4,.127,.13,.018,PI/2)
  anim.push(t=>{p.rotation.y=.29*cos(t*.6)})
  if(stage==='trial')stamp(hero.children[0])
  break}
 case 'fund':case 'empty':case 'renew':case 'seal':{
  let p=page(...({fund:['01 / 12','GATE FUND'],empty:['00','OCCUPANCY'],renew:['+ 06','TIDEGLASS'],seal:['SEALED','WITNESS FILE']})[stage])
  stamp(p)
  if(stage==='seal')box(p,red,-.36,.63,.027,.04,1.413,.02)
  if(stage==='fund')for(let j=0;j<10;j++){
   let c=group(hero,.77,0,.173)
   disc(c,gold,0,0,0,.195,.065);disc(c,amber,0,.03,0,.159,.018)
   anim.push(t=>c.position.y=.05+j*.069+Math.pow(max(0,j+2-t),2))
  }
  break}
 case 'tape':{
  let p=group(hero,0,.8,0);p.rotation.x=-.26
  box(p,red,0,0,0,2.3,1.45,.28)
  box(p,bone,0,.079,.15,2.17,1.117,.029);box(p,ink,0,0,.192,1.83,.53,.05)
  decal(p,0,.43,.195,1.53,.31,'RECIFE','ROCHA   /   A',bone,dark)
  for(let j of [-1,1]){
   let reel=group(p,j*.55,0,.233)
   disc(reel,dark,0,0,0,.244,.07,PI/2)
   loop(reel,bone,0,0,.04,.14,.029)
   for(let a=0;a<6;a++)box(reel,bone,.143*cos(a*PI/3),.143*sin(a*PI/3),.055,.109,.032,.012,0,0,a*PI/3)
   anim.push(t=>reel.rotation.z=-t*1.4)
   for(let k of [-1,1])disc(p,steel,j*1.04,k*.585,.167,.043,.035,PI/2)
  }
  for(let k=0;k<11;k++)box(p,copper,0,k*.018-.515,.173,1.12,.007,.017)
  break}
 case 'lights':{
  for(let k=0;k<10;k++){
   let x=(k<7?k-3:k-8)*.361,z=k<7?-.26:.259,y=k<7?.89+.169*cos(k):.46
   disc(hero,bone,x,y/2,z,.145,y)
   disc(hero,copper,x,.135,z,.163,.22)
   let f=group(hero,x,y,z)
   ball(f,amber,0,.116,0,.061,.123,.061,true);ball(f,bone,0,.077,.03,.04,.075,.04,true)
   anim.push(t=>{f.scale.y=.86+.17*sin(t*12+k);f.rotation.z=.13*sin(t*3+k);f.visible=t>k*1.14})
  }
  break}
 case 'horn':{
  let p=group(hero,0,.925,0);p.rotation.z=.175
  line(p,gold,.066,[1,.174,0],[-.79,.174,0],[-1,.03,0],[-.84,-.213,0],[.542,-.212,0],[.634,-.09,.11],[.432,.011,.18],[-1.14,0,.18])
  disc(p,amber,.84,.174,0,.42,.771,0,-PI/2,.068)
  disc(p,copper,1.23,.174,0,.407,.011,0,-PI/2)
  loop(p,bone,1.25,.174,0,.415,.022,0,PI/2)
  disc(p,steel,-1.14,0,.18,.12,.15,0,PI/2,.063)
  for(let j=-1;j<=1;j++){
   disc(p,gold,j*.233,.021,.057,.082,.641)
   let valve=group(p,j*.233,.32,.057)
   disc(valve,steel,0,.071,0,.034,.15);disc(valve,bone,0,.158,0,.085,.033)
   anim.push(t=>valve.position.y=.31+.066*sin(t*(6.42+j)+2*j))
  }
  anim.push(t=>p.rotation.y=-.56+.28*cos(t*.54))
  break}
 case 'air':{
  let p=group(hero)
  ball(p,blue,0,0,0,.26,.18,.743);ball(p,steel,0,.083,.12,.211,.16,.429)
  for(let j of [-1,1]){
   box(p,red,j*.73,0,-.12,1.21,.065,.47,0,-j*.32,j*.102)
   loop(p,steel2,j*.831,.074,-.145,.323,.069,PI/2)
   let rot=group(p,j*.831,.11,-.145)
   box(rot,bone,0,0,0,.591,.025,.065);box(rot,bone,0,0,0,.065,.025,.591)
   box(p,red,j*.199,.16,-.586,.062,.4,.28,0,0,-j*.39)
   anim.push(t=>rot.rotation.y=t*14*j)
  }
  anim.push(t=>{p.position.y=.91+.131*sin(t*1.2);p.rotation.set(.09*sin(t),.67*sin(t*.38),.29*cos(t*.51))})
  break}
 case 'pier':{
  box(hero,steel2,0,.48,0,.81,.93,.72);box(hero,steel,0,1.04,0,1.54,.2,.97)
  for(let k=0;k<12;k++)box(hero,ink,.49*cos(k*.524),1.374,.38*sin(k*.524),.026,.46,.026)
  for(let k=0;k<7;k++)box(hero,copper,-1.38,.069+k*.143,0,.645,.046,.749)
  let p=group(hero,.05,.64,.421)
  disc(p,bone,0,.074,0,.077,.31,0,0,.196);ball(p,bone,0,-.102,0,.058)
  person(hero,.831,.027,.313,amber,2)
  let beam=group(hero,0,2,0);box(beam,gold,0,0,0,3.83,.187,.323)
  for(let j of [-1,1])disc(beam,steel2,j*.89,1.4,0,.021,2.8)
  anim.push(t=>beam.position.y=2.52-.8*min(1,t/14))
  break}
 case 'shelter':case 'walk':{
  if(stage==='shelter'){
   for(let j of [-1,1]){
    box(hero,ink,j*.86,.18,-.51,1.41,.331,.81);box(hero,steel,j*.86,.36,-.51,1.41,.13,.81)
    box(hero,sea,j*.86,.471,-.51,1.07,.123,.823);ball(hero,bone,j*1.43,.49,-.51,.16,.102,.286)
   }
   box(hero,steel2,0,1.461,-1.035,2.7,1.191,.1);decal(hero,0,1.46,-.978,2.39,.873,'SEMAINE 06','ÉCOLE   /   07',blue,bone)
   let child=person(hero,.527,0,.31,red,0);child.scale.setScalar(.67)
   person(hero,-.181,0,.237,amber,2)
  }else{
   box(hero,sea,0,.186,.12,3.72,.34,2.02)
   for(let j=0;j<20;j++)box(hero,j%2?steel:mint,1.41*sin(j*7.34),.366,.97*sin(j*3.63),.24,.01,.014)
   let p=person(hero,0,.104,.187,amber,1,true);p.scale.setScalar(1.52);p.rotation.y=.93
   ball(p,red,0,.59,.21,.282,.116,.115);ball(p,0xcc976b,-.197,.66,.206,.084)
   box(p,amber,0,.548,.22,.422,.073,.09)
   anim.push(t=>p.position.x=-.91+.105*t)
  }
  break}
 }
 for(let [p,all] of sets)all.forEach((arr,j)=>{
  if(!arr.length)return
  p.add(new T.Mesh(mergeGeometries(arr),j?lamp:mat));arr.forEach(g=>g.dispose())
 })
 sets.clear()
 cam.near=.03;cam.far=85
 return function(t,{reduce}){
  t=t%16.5
  for(let f of anim)f(t)
  const narrow=max(0,min(1,(1.17-cam.aspect)*1.5)),u=t/16.5
  let yaw=(shot===2?-1:1)*(.57-1.05*u)*(reduce?.44:1),r=3.59+.57*cos(PI*u)+2.4*narrow
  const doc=['fund','empty','oath','trial','seal','renew','call'].includes(stage)
  const pitch=(doc?.56:.253)+.106*sin(PI*u)
  cam.fov=45+8*narrow;cam.updateProjectionMatrix()
  cam.position.set(r*sin(yaw)*cos(pitch),.87+r*sin(pitch),r*cos(yaw)*cos(pitch))
  cam.lookAt(0,(stage==='shelter'?.55:.72)-.20*narrow-(doc?.18:0),.12)
  cam.updateMatrixWorld()
 }
}
