/*
 * Breakwater Sky | The four evidence rooms
 * Metres, Y up. The camera follows a single rail past five exhibits.
 * All object surfaces, emissive signs and paperwork are generated on device.
 */
function makeRoom(i, scene, camera) {
  const T=THREE, V=(x,y,z)=>new T.Vector3(x,y,z), S=Math.sin,C=Math.cos,P=Math.PI;
  const hangar=i===2, plant=i===5, archive=i===8, hearing=i===12;
  const choice=(h,p,a,g)=>hangar?h:plant?p:archive?a:g;
  let seed=i+709;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const steel=0x39444b, ink=0x0c1920, paper=0xdad5bc, gold=0xc39752, brass=0x865c2e, red=0xbb3a29,
    lime=0x8effb0, orange=0xff5021, ice=0x97f2ff, amber=0xffb44e, cream=0xffe7b7,
    teal=0x0e6b75, wood=0x653522;
  const accent=choice(ice,lime,amber,cream), dark=choice(0x23404d,0x243732,0x502b20,0x393744);
  const anim=[], spots=[];
  const color=new T.Color(), identity=new T.Quaternion(), mat=new T.Matrix4(),normal=new T.Matrix3(),rot=new T.Euler();
  let root=scene;
  const solid=new T.MeshPhongMaterial({vertexColors:true,specular:0x1b1e21,shininess:21}),
    unlit=new T.MeshBasicMaterial({vertexColors:true}),
    bloom=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.045,blending:T.AdditiveBlending,depthWrite:false}),
    reflect=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.095,depthWrite:false});
  const unit=new T.BoxGeometry(), ring=new T.CylinderGeometry(1,1,1,16), ball=new T.SphereGeometry(1,12,8), plate=new T.PlaneGeometry();
  const batches=new Map();
  // Per-instance transforms are baked once. Only articulated assemblies draw separately.
  function bake(geo,c,x,y,z,w,h,d,r,material=solid){
    let bucket=batches.get(root);
    if(!bucket)batches.set(root,bucket=new Map());
    let b=bucket.get(material);
    if(!b)bucket.set(material,b={p:[],n:[],c:[],ix:[],uv:[]});
    let q=r instanceof T.Quaternion?r:r?new T.Quaternion().setFromEuler(rot.set(...r)):identity;
    mat.compose(V(x,y,z),q,V(w,h,d)); normal.getNormalMatrix(mat);
    const a=geo.attributes,base=b.p.length/3,v=V(0,0,0);
    color.set(c);
    for(let k=0;k<a.position.count;k++){
      v.fromBufferAttribute(a.position,k).applyMatrix4(mat); b.p.push(v.x,v.y,v.z);
      if(material===solid){v.fromBufferAttribute(a.normal,k).applyMatrix3(normal).normalize(); b.n.push(v.x,v.y,v.z);}
      b.c.push(color.r,color.g,color.b);
      if(material.map)b.uv.push(a.uv.getX(k),a.uv.getY(k));
    }
    for(let k=0;k<geo.index.count;k++)b.ix.push(base+geo.index.getX(k));
  }
  function group(x,y,z,draw){
    const old=root, g=new T.Group();g.position.set(x,y,z);old.add(g);root=g;draw(g);root=old;return g;
  }
  function box(c,x,y,z,w,h,d,r,m){bake(unit,c,x,y,z,w,h,d,r,m)}
  function light(c,x,y,z,w,h,d,r){box(c,x,y,z,w,h,d,r,unlit)}
  function oval(c,x,y,z,w,h,d,r,m){bake(ball,c,x,y,z,w,h,d,r,m)}
  function drum(c,x,y,z,w,h,d,r,m){bake(ring,c,x,y,z,w,h,d||w,r,m)}
  function wire(c,a,b,rad,m){
    const v=V(...b).sub(V(...a)),L=v.length(),p=v.clone().multiplyScalar(.5).add(V(...a));
    drum(c,p.x,p.y,p.z,rad,L,rad,new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize()),m);
  }
  function curve(c,pts,r){
    const path=new T.CatmullRomCurve3(pts.map(p=>V(...p)));
    const geo=new T.TubeGeometry(path,18,r,6,false);
    bake(geo,c,0,0,0,1,1,1);geo.dispose();
  }
  const front=[P/2,0,0],flat=[-P/2,0,0];
  function torus(c,x,y,z,r,t,arc=2*P,orientation){
    const geo=new T.TorusGeometry(r,t,8,32,arc);bake(geo,c,x,y,z,1,1,1,orientation);geo.dispose();
  }
  function texture(w,h,draw){
    const cvs=document.createElement('canvas');cvs.width=w;cvs.height=h;
    const ctx=cvs.getContext('2d');draw(ctx,w,h);
    const map=new T.CanvasTexture(cvs);map.colorSpace=T.SRGBColorSpace;map.anisotropy=2;
    return map;
  }
  function decal(map,x,y,z,w,h,r,lit=true,alpha=false){
    const material=lit?new T.MeshLambertMaterial({map}):new T.MeshBasicMaterial({map});
    if(alpha){material.transparent=true;material.depthWrite=false}
    const mesh=new T.Mesh(plate,material);
    mesh.position.set(x,y,z);mesh.scale.set(w,h,1);if(r)mesh.rotation.set(...r);
    root.add(mesh);return mesh;
  }
  const grad=texture(64,64,g=>{
    const a=g.createRadialGradient(32,32,0,32,32,32);
    a.addColorStop(0,'white');a.addColorStop(.22,'rgba(255,255,255,.7)');a.addColorStop(.55,'rgba(255,255,255,.25)');a.addColorStop(1,'rgba(255,255,255,0)');
    g.fillStyle=a;g.fillRect(0,0,64,64);
  });
  const shade=new T.MeshBasicMaterial({map:grad,color:0x000000,transparent:true,opacity:.83,depthWrite:false}),
    halo=new T.MeshBasicMaterial({map:grad,vertexColors:true,transparent:true,opacity:.28,depthWrite:false,blending:T.AdditiveBlending});
  function shadow(x,z,w,d,y=1.007){bake(plate,0x000000,x,y,z,w,d,1,flat,shade)}
  function haze(c,x,y,z,w,h,r){bake(plate,c,x,y,z,w,h,1,r,halo)}
  function grain(g,w,h,n=2000){
    for(let j=0;j<n;j++){g.fillStyle=rand()<.5?'#17150915':'#fffee019';g.fillRect(rand()*w,rand()*h,rand()*2+1,rand()*2+1)}
  }
  function print(g,text,x,y,size,c='#fff',weight=700,width=490){
    g.fillStyle=c;g.font=weight+' '+size+'px Arial,sans-serif';g.fillText(text,x,y,width);
  }
  function label(text,x,y,z,w,h,bg='#142633',fg='#fff',r,lit=false,sub=''){
    const H=Math.max(36,Math.min(300,Math.round(512*h/w)));
    const map=texture(512,H,(g,W,H)=>{
      g.fillStyle=bg;g.fillRect(0,0,W,H);print(g,text,21,sub?.55*H:.76*H,H*(sub?.52:.74),fg,800,470);
      if(sub)print(g,sub,23,.87*H,H*.19,fg,500,466);grain(g,W,H,300);
    });
    return decal(map,x,y,z,w,h,r,lit);
  }
  function panel(text,x,y,z,w,h,sub='',mode=0){
    const map=texture(512,288,(g,W,H)=>{
      const hi=choice('#80f9fa','#b2ffbf','#fbb652','#acebff');
      const gradient=g.createLinearGradient(0,0,0,H);gradient.addColorStop(0,'#124453');gradient.addColorStop(1,'#06151e');g.fillStyle=gradient;g.fillRect(0,0,W,H);
      g.fillStyle='#ffffff16';
      for(let j=0;j<32;j++){g.fillRect(j*17,0,1,H);g.fillRect(0,j*17,W,1)}
      print(g,mode===3?'MARKET     /     RECORDING':'TG     /     0'+(mode+1)+'      •      LOCAL',18,28,mode===3?21:15,hi);
      print(g,text,17,86,51,'#ebfff7',700,470);
      if(mode===3){
        for(let j=0;j<7;j++){
          const X=48+j*64,Y=171+13*S(j*1.5);
          g.fillStyle=j%2?'#ffcf8a':'#deb494';g.beginPath();g.arc(X,Y-14,13,0,2*P);g.fill();
          g.fillStyle=j%2?'#306587':'#9c512f';g.fillRect(X-19,Y,38,58);
          g.strokeStyle='#ebab67';g.lineWidth=9;g.beginPath();g.moveTo(X+13,Y+16);g.lineTo(X+27,Y-31-j%3*9);g.stroke();
        }
        g.fillStyle='#8296ac';g.fillRect(0,220,W,12);
      }else if(mode===1){
        for(let j=0;j<32;j++){let h=12+rand()*98;g.fillStyle=j>23?'#ff7545':hi;g.fillRect(20+j*14.7,220-h,11,h)}
      }else if(mode===2){
        for(let j=0;j<3;j++){
          g.strokeStyle=['#ff733e','#ffae3e',hi][j];g.lineWidth=3;g.beginPath();
          for(let k=0;k<100;k++)g.lineTo(15+k*4.85,126+j*37+14*S(k*.27+j)+rand()*11);
          g.stroke();
        }
      }else{
        for(let j=0;j<7;j++){
          g.fillStyle=j<2?'#ff7744':hi;
          g.fillRect(20,110+17*j,33,7);g.fillRect(70,110+17*j,45+rand()*235,6);g.fillRect(388,110+17*j,90*rand(),8);
        }
      }
      print(g,sub,19,267,mode===3?32:23,mode===3?'#96ffb1':'#b2eeeb',600,468);
      for(let j=0;j<288;j+=3){g.fillStyle='#00000018';g.fillRect(0,j,512,1)}
      grain(g,W,H,1000);
    });
    box(ink,x,y,z,w+.05,h+.055,.072);decal(map,x,y,z+.037,w,h,null,false);
    if(mode===3){
      const standby=label('CAM 03',x,y,z+.038,w,h,'#0c303a','#9bcacc',null,false,'MARKET     /     LIVE');
      anim.push((t,h,k,age,answers)=>standby.visible=!(answers['62.0']>0));
    }
    light(accent,x+w*.45,y-h*.5-.013,z+.037,.018,.004,.003);
    haze(accent,x,y,z+.043,w*1.45,h*1.5);
    const scan=group(x,y,z+.04,()=>light(accent,0,0,0,w,.004,.002));
    anim.push(t=>{scan.position.y=y+h*(.5-((t*.22+x+30)%1));scan.visible=((t+x+30)%5)<2.4});
  }
  function file(title,sub,x,z,a=0,y=1.015,map=false,w=.415,d=.55){
    const sheet=texture(384,512,(g,W,H)=>{
      g.fillStyle=archive?'#edcfa2':'#e8ebdf';g.fillRect(0,0,W,H);g.fillStyle='#203a44';g.fillRect(18,19,64,31);
      print(g,'TG',27,43,24);print(g,'WATER AUTHORITY     /      FILE COPY',99,39,12,'#355056');
      print(g,title,16,94,36,'#182637',800,352);print(g,sub,18,121,18,'#98371e',700,344);
      if(map&&hangar){
        g.fillStyle='#d2d5c4';g.fillRect(18,142,348,307);
        g.beginPath();g.moveTo(54,202);g.lineTo(298,202);g.lineTo(348,284);g.lineTo(298,373);g.lineTo(54,373);g.closePath();g.fillStyle='#628b96';g.fill();
        g.fillStyle='#f3e6c8';g.fillRect(70,219,212,138);
        for(let a=0;a<10;a++)for(let b=0;b<4;b++){g.fillStyle='#36495b';g.fillRect(74+a*21,232+b*26+(b>1?24:0),14,18)}
        for(let k=0;k<3;k++){g.fillStyle='#cc562b';g.fillRect(298,244+k*33,13,18)}
        print(g,'FERRY 26      /      40 + 3',37,418,22,'#233b45');
      }else if(map){
        g.fillStyle='#b7bbac';g.fillRect(18,142,348,307);
        for(let n=0;n<235;n++){g.fillStyle=rand()<.6?'#e6ded0':'#8e9389';g.fillRect(20+rand()*313,146+rand()*264,rand()*32,rand()*35)}
        if(hearing){g.save();g.translate(384,0);g.scale(-1,1)}
        g.strokeStyle='#5793a1' ;g.lineWidth=36;g.beginPath();g.moveTo(18,239);g.bezierCurveTo(155,255,107,395,363,380);g.stroke();
        g.strokeStyle='#c94028';g.lineWidth=5;g.beginPath();g.moveTo(35,172);g.lineTo(233,182);g.lineTo(212,369);g.lineTo(356,406);g.stroke();
        g.beginPath();g.arc(212,369,30,0,2*P);g.stroke();
        if(hearing){
          g.lineWidth=7;g.strokeStyle='#e6af42';g.beginPath();g.moveTo(36,236);g.lineTo(165,236);g.lineTo(196,369);g.stroke();g.restore();
          g.fillStyle='#142638';g.fillRect(194,202,119,27);print(g,'PARKING',201,222,19,'#ffce4d');
        }else{
          g.fillStyle='#642518';g.fillRect(209,320,142,24);print(g,'TRIAL   /   07',221,338,17,'#ffe5c2');
        }
      }else{
        for(let j=0;j<16;j++){
          g.fillStyle=j===10?'#efb476':'#657778';
          if(j===10){g.fillRect(15,142+j*16,348,14);g.fillStyle='#233339'}
          for(let k=0;k<3;k++)g.fillRect(19+k*119,145+j*16,51+rand()*58,4);
        }
        const details={
          'TIMESHEET':['00:00    —    05:59    /    EMPTY','06:00     06:28     08:14'],
          'MANIFEST':['038    •    039    •    040','CREW     01     02     03'],
          'FAULT TRACE':['03:11   ×      03:12   HOLD','03:15    /    SOS'],
          'ENTRY LOG':['N. M.      /      04','PORT   DE   TANGER'],
          'REVISION':['APR   /   06   MONTHS','HOLD     •     BYPASS'],
          'DRAFT':['COPY     03     /     03','RECIFE    •    07'],
          'AUTHORITY':['WITNESS','__________________']
        }[title];
        if(details){
          g.fillStyle='#f8efdc';g.fillRect(17,172,350,91);
          print(g,details[0],29,205,22,'#152e3c',700,320);
          print(g,details[1],29,244,23,'#25467d',700,320);
        }
        if(title==='INQUÉRITO'||title==='MINUTES'||title==='MOTION'||title==='CALL LOG'){
          g.fillStyle='#dfa653';g.fillRect(24,176,332,43);
          print(g,({'INQUÉRITO':'2  ×  LOOKOUT','MINUTES':'06    YES      /      05    NO','MOTION':'HOLD   /   10 MIN','CALL LOG':'MACAU     /     VHF  16'})[title],35,205,21,'#402e20');
          if(title==='INQUÉRITO'){
            g.fillStyle='#8b250f';g.fillRect(29,194,185,5);
            g.fillStyle='#f8efdc';g.fillRect(24,219,332,42);print(g,'PAID    /    ARMED PATROL',34,245,21,'#8b250f');
          }
        }
        g.save();g.translate(250,393);g.rotate(-.22);g.strokeStyle='#a14227';g.lineWidth=3;g.strokeRect(-57,-34,152,45);
        print(g,archive?'RECIFE':'ORIGINAL',-48,-1,27,'#ac422d');g.restore();
      }
      g.fillStyle='#36485b';
      for(let k=0;k<58;k++)g.fillRect(18+k*3,469,rand()*2.6,23);
      print(g,'REF  /  '+(i*101+Math.round(rand()*27)),240,486,15,'#18323b');
      grain(g,W,H,6700);
    });
    const stack=group(x,y,z,()=>{
      box(0xb3a98e,0,-.007,0,w,.013,d);decal(sheet,0,.001,0,w,d,flat,true);
      wire(steel,[-w*.42,.004,-d*.525],[-w*.42,.004,-d*.39],.003);
      wire(steel,[-w*.395,.004,-d*.525],[-w*.395,.004,-d*.39],.002);
    });
    const index=spots.length;
    anim.push((t,h,k,age)=>{
      const lift=k===index&&age<1.6?Math.sin(P*age/1.6)**2:0;
      stack.position.y=y+.038*lift;stack.rotation.x=.08*lift;stack.rotation.y=a*(1-lift);
    });
    stack.rotation.y=a;shadow(x+.02,z,w*1.66,d*1.53);
  }
  function tap(x,y,z,label){spots.push({p:V(x,y,z),label})}
  function pen(x,z){
    wire(ink,[x,1.016,z],[x+.084,1.016,z+.19],.011);
    wire(gold,[x+.064,1.016,z+.146],[x+.076,1.016,z+.171],.012);
    wire(steel,[x+.083,1.016,z+.19],[x+.091,1.016,z+.206],.005);
  }
  function knob(x,y,z,c=steel,r=.033){
    drum(ink,x,y,z,r*1.15,.028,r*1.15,front);drum(c,x,y,z+.03,r,.042,r,front);
    light(paper,x,y+r*.57,z+.052,.004,r*.58,.002);
  }
  function diodes(x,y,z,n,dx=.045){
    for(let j=0;j<n;j++){
      const c=j%4===0?amber:j%7===0?orange:accent;
      light(c,x+j*dx,y,z,.014,.008,.005);haze(c,x+j*dx,y,z+.012,.09,.055);
    }
  }
  function stand(x,z,w=.45){
    shadow(x,z,w*2,.68);box(steel,x,1.035,z,w,.055,.27);box(ink,x,1.17,z-.03,.082,.26,.055);
  }
  function instrument(x,z,w,h,c=dark){
    shadow(x,z,w*1.7,.71);box(ink,x,1.05,z,w-.04,.086,.3);
    box(c,x,1.07+h/2,z,w,h,.37);
    for(const s of [-1,1]){
      box(steel,x+s*(w*.5-.021),1.07+h/2,z,.041,h+.013,.389);
      for(let j=0;j<3;j++)drum(paper,x+s*(w*.5-.021),1.102+j*(h-.064)*.5,z+.195,.006,.007,.006,front);
    }
    for(let k=0;k<10;k++)box(ink,x-.145+k*.032,1.071+h,z,.012,.003,.181);
  }
  function meter(x,y,z,r=.115){
    drum(ink,x,y,z,r,.066,r,front);
    drum(paper,x,y,z+.034,r*.87,.009,r*.87,front);
    for(let k=0;k<15;k++){
      let a=(k-7)*.27;
      box(k>10?red:ink,x+r*S(a)*.7,y+r*C(a)*.7,z+.04,.006,k%3===0?.023:.011,.004,[0,0,-a]);
    }
    const gauge=group(x,y,z+.044,()=>{
      box(red,0,r*.29,0,.007,r*.85,.005);drum(ink,0,0,.005,.014,.012,.014,front);
    });
    anim.push(t=>gauge.rotation.z=.62*S(x*2+z+t*.81)+.08*S(t*17));
  }
  function recorder(x,z,redCase){
    shadow(x,z,.88,.66);
    box(ink,x,1.06,z,.475,.102,.324);box(redCase?red:teal,x,1.116,z-.012,.446,.019,.26);
    box(ink,x,1.128,z-.012,.354,.008,.117);
    for(let u of [-1,1]){
      const reel=group(x+u*.105,1.138,z-.014,()=>{
        drum(steel,0,0,0,.056,.009);drum(paper,0,.006,0,.039,.009);drum(ink,0,.012,0,.019,.004);
        for(let k=0;k<6;k++)drum(ink,S(k*P/3)*.029,.013,C(k*P/3)*.029,.006,.004);
      });
      anim.push(t=>reel.rotation.y=redCase?Math.max(0,Math.min(19,t-89))*2.32:t*1.8);
    }
    for(let k=0;k<6;k++)box(k===5?red:paper,x-.148+k*.06,1.108,z+.146,.049,.038,.043);
    light(orange,x-.2,1.08,z+.163,.023,.01,.003);
  }
  function radio(x,z){
    instrument(x,z,.51,.37);
    for(let j=0;j<10;j++)box(ink,x-.104,1.14+j*.024,z+.19,.185,.009,.012);
    light(lime,x+.094,1.353,z+.188,.155,.044,.008);
    label('VHF   16',x+.094,1.353,z+.195,.155,.044,'#81f2af','#122523');
    knob(x+.088,1.238,z+.188,steel,.055);knob(x+.173,1.192,z+.188,gold,.019);
    diodes(x+.036,1.138,z+.194,5,.032);
    drum(ink,x-.187,1.59,z-.062,.013,.38);
    drum(steel,x-.187,1.848,z-.062,.007,.145);
    curve(ink,[[x-.179,1.13,z+.22],[x-.09,1.023,z+.36],[x+.25,1.026,z+.4],[x+.299,1.028,z+.15]],.012);
    box(ink,x+.315,1.048,z+.081,.103,.077,.196,[0,.23,0]);
  }
  function mug(x,z){
    shadow(x,z,.48,.4);drum(paper,x,1.092,z,.073,.17); drum(wood,x,1.178,z,.067,.004);
    torus(paper,x+.079,1.095,z,.041,.011);drum(dark,x,1.052,z,.074,.016);
  }
  function compass(x,z){
    shadow(x,z,.62,.57);drum(brass,x,1.054,z,.142,.078);drum(gold,x,1.093,z,.138,.012);
    drum(ink,x,1.101,z,.127,.01);torus(gold,x,1.085,z-.142,.041,.008,2*P,flat);
    for(let k=0;k<36;k++){
      let a=P*k/18;box(paper,x+S(a)*.11,1.109,z+C(a)*.11,.006,.002,k%3===0?.026:.013,[0,a,0]);
    }
    box(red,x+.026,1.112,z-.041,.016,.004,.099,[0,-.56,0]);box(paper,x-.026,1.112,z+.041,.016,.004,.099,[0,-.56,0]);drum(gold,x,1.122,z,.014,.017);
  }
  // Five pairs of objects per location. Each has its own focus origin on the rail.
  if(hangar){
    stand(-3.09,-.07,.27);
    box(ink,-3.09,1.342,-.024,.265,.52,.042);box(steel,-3.09,1.342,-.026,.248,.516,.05);
    function handset(signal){
      return texture(256,512,(g,w,h)=>{
        g.fillStyle='#071a2a';g.fillRect(0,0,w,h);print(g,'FERRY   /   26',16,46,20,'#a2e6f0');
        print(g,signal?'ONLINE':'OFFLINE',14,122,43,signal?'#93ffd7':'#ff7148');
        print(g,signal?'01':'00',15,250,110);print(g,'DETECTED',18,291,28,'#c1edf9');
        for(let j=0;j<42;j++){let v=signal?8+Math.abs(S(j*.45)*rand()*89):4;g.fillStyle=signal?'#9cdfee':'#ff7c52';g.fillRect(16+j*5.4,390-v*.5,3,v)}
        print(g,'TEST   /   REPLAY',16,479,24,'#84e6e2');
      });
    }
    const display=decal(handset(true),-3.09,1.345,.001,.233,.471,null,false);
    const failure=decal(handset(false),-3.09,1.345,.001,.233,.471,null,false);
    anim.push((t,h,k,age,answers)=>{
      failure.visible=answers['10.0']>0&&(k!==0||age>=.92);
      display.visible=!failure.visible;
    });
    haze(ice,-3.09,1.28,.01,.52,.91);
    tap(-3.09,1.33,.012,'Ferry phone|渡轮手机|渡輪手機');
    file('DECK PLAN','HONG KONG   /   FERRY',-2.54,.113,-.12,1.015,true);pen(-2.32,.005);
    tap(-2.54,1.032,.10,'Deck plan|甲板图|甲板圖');
    stand(-1.645,-.126,.39);
    torus(orange,-1.645,1.427,-.063,.299,.083);
    for(let k=0;k<4;k++){
      const a=k*P/2+P/4;
      torus(paper,-1.645,1.427,-.063,.299,.088,.46,[0,0,a-.23]);
    }
    torus(paper,-1.645,1.427,-.063,.404,.009);
    label('FERRY   26',-1.645,1.725,.022,.208,.047,'#b83c19','#ffeecc',null,true);
    label('MEI',-1.645,1.126,.023,.136,.047,'#ffeeca','#202c32',null,true);
    const salt=group(-1.645,1.125,.034,()=>{
      for(let j=0;j<18;j++)oval(j%2?paper:cream,(j%9-4)*.012,(j>8?.008:-.008)+.003*C(j),.002*S(j),.011,.009,.006)
    })
    anim.push((t,h,id,age,answers)=>{
      const u=answers['11.0']>0?(id===2?ease(age/.36):1):0
      salt.visible=u<1;salt.position.y=1.125-.065*u;salt.scale.y=1-u*.9
    })
    tap(-1.64,1.425,-.031,'Life ring|救生圈|救生圈');
    recorder(-1.04,.185,false);tap(-1.04,1.15,.19,'Deck recording|甲板录音|甲板錄音');
    file('MANIFEST','40 PASSENGERS   /   3 CREW',-.22,.022,.134,1.015,false,.48,.596);
    tap(-.22,1.024,.08,'Manifest|乘客名单|乘客名單');
    pen(.087,.15);mug(.35,-.31);
    drum(ink,.356,1.048,.158,.131,.078);drum(steel,.356,1.09,.158,.122,.019);
    for(let j=0;j<5;j++)torus(orange,.356,1.108,.158,.023+j*.019,.006,2*P,flat);
    tap(.356,1.135,.158,'Beacon|信标|信標');
    instrument(1.158,-.082,.68,.493,teal);
    label('TIDEGLASS',1.158,1.469,.109,.48,.094,'#0a262d','#87eddf');
    meter(1.052,1.279,.12,.116);knob(1.306,1.241,.124,orange,.052);diodes(1.21,1.353,.12,5);
    curve(ink,[[1.36,1.14,.112],[1.4,1.026,.261],[1.692,1.025,.35],[1.756,1.049,.204]],.014);
    tap(1.158,1.35,.13,'Gate control|闸门控制器|水閘控制器');
    box(ink,1.75,1.064,.127,.266,.109,.266);light(ice,1.75,1.12,.113,.209,.004,.05);shadow(1.75,.127,.53,.48);
    label('HK / 26',1.75,1.123,.113,.18,.046,'#e2e1c7','#562416',flat,true)
    const cover=group(1.75,1.125,.113,()=>label('OSAKA',0,0,0,.195,.052,'#e2e1c7','#562416',flat,true))
    anim.push((t,h,id,age,answers)=>{
      const u=answers['13.1']>0?(id===7?ease(age/.55):1):0
      cover.position.x=1.75+.204*u;cover.position.y=1.125+Math.sin(u*P)*.062-.111*u
      cover.rotation.y=u*.36
    })
    tap(1.75,1.139,.124,'Data module|数据模块|數據模組');
    radio(2.504,-.077);tap(2.505,1.338,.125,'VHF radio|船用电台|船用無線電');
    file('CALL LOG','MARINE   /   CHANNEL 16',3.177,.074,-.1);tap(3.177,1.021,.1,'Call log|通话记录|通話紀錄');
  }
  if(plant){
    const x=-3.134;shadow(x,0,.85,.88);box(0x986139,x,1.035,0,.53,.052,.53);
    for(let j=0;j<18;j++){
      box(gold,x-.219+j*.025,1.066,.012,.009,.006,.431);
      box(0xf6d08f,x-.218+j*.025,1.068,.242,.018,.007,.051);
    }
    for(let j=0;j<3;j++)for(let k=0;k<4;k++){
      let X=x-.14+j*.134,Z=-.157+k*.099;
      box(ink,X,1.093,Z,.099,.049,.066);
      for(let a=0;a<4;a++)box(paper,X-.031+a*.019,1.08,Z,.009,.016,.081);
    }
    // Expose the bypass in the centre of the board. Two solder pools and a
    // single silver link sit proud of the copper pads under the bench light.
    box(0x38221a,x,1.119,-.01,.407,.015,.147);
    label('HOLD',x-.093,1.128,-.01,.188,.084,'#422517','#ffe5a1',flat);
    for(const u of [.051,.158]){
      drum(gold,x+u,1.13,-.01,.043,.007);
      oval(0xb8ccdd,x+u,1.139,-.01,.033,.015,.033);
      oval(0xf7faff,x+u-.008,1.151,-.017,.017,.004,.012,null,unlit);
    }
    wire(0xb6d0e0,[x+.051,1.139,-.01],[x+.158,1.139,-.01],.014);
    wire(0xf1ffff,[x+.051,1.151,-.012],[x+.158,1.151,-.012],.003,unlit);
    const bypass=group(x+.105,1.157,-.01,()=>haze(cream,0,0,0,.25,.116,flat));
    anim.push((t,h,k,age)=>{bypass.visible=k===0&&age<2.4;bypass.position.x=x+.05+.11*ease((age-.35)/.86)});
    diodes(x-.215,1.086,.19,5);tap(x,1.114,.04,'Circuit board|电路板|電路板');
    file('REVISION','APRIL   /   6-MONTH WAIVER',-2.528,.017,-.06);tap(-2.528,1.022,.041,'Revision note|修订说明|修訂說明');
    instrument(-1.703,-.051,.462,.583,0xa69c7f);meter(-1.703,1.476,.14,.144);
    box(ink,-1.703,1.211,.144,.341,.052,.039);box(paper,-1.703,1.72,-.051,.248,.206,.021);
    label('SHIFT  03',-1.703,1.766,-.039,.22,.065,'#f1e4c9','#773b2f');tap(-1.703,1.43,.176,'Punch clock|打卡钟|打卡鐘');
    file('TIMESHEET','MIDNIGHT   /   UNSTAFFED',-1.137,.088,.13);pen(-.892,.103);tap(-1.137,1.023,.091,'Time card|考勤卡|工卡');
    instrument(-.177,-.102,.854,.618);
    for(let j=0;j<4;j++){
      box(0x172733,-.465+j*.192,1.389,.095,.145,.472,.035);
      for(let k=0;k<3;k++){
        let x=-.466+j*.192,y=1.215+k*.143;
        knob(x,y,.114,k===1?red:steel,.023);
        if(j%3===0){
          const toggle=group(x,y,.154,()=>wire(paper,[0,0,0],[0,-.041,.054],.012));
          anim.push((t,h,id,age,answers)=>toggle.rotation.x=answers['27.0']>0?-1.29*(id===4?ease(age/.24):1):0);
        }else wire(paper,[x,y,.154],[x,y+.041,.208],.012);
        light(j%3===0||j===2&&k===1?amber:lime,x,y+.061,.119,.038,.01,.009);
      }
    }
    tap(-.173,1.388,.148,'Switch bank|开关组|掣板');
    instrument(.46,.048,.309,.324);meter(.46,1.24,.232,.106);tap(.46,1.245,.275,'Voltage|电压|電壓');
    instrument(1.124,-.076,.504,.302,0xc4c4a9);
    drum(paper,1.124,1.438,-.166,.084,.361,.084,[0,0,P/2]);box(ink,1.124,1.298,.123,.377,.056,.03);
    box(paper,1.124,1.237,.239,.31,.011,.259,[.46,0,0]);
    label('03:11   LINE LOST',1.124,1.228,.291,.295,.079, '#fff7df','#432a20',[.46-P/2,0,0],true);
    for(let k=0;k<8;k++)box(steel,1.124,1.285-k*.013,.17+k*.026,.236-rand()*.098,.003,.009,[.46,0,0]);
    tap(1.124,1.29,.13,'Thermal printer|热敏打印机|熱感打印機');
    file('FAULT TRACE','FLOOD   /   HOSPITAL WARD',1.729,.089,-.154);tap(1.729,1.024,.135,'Fault trace|故障记录|故障紀錄');
    instrument(2.537,.05,.465,.159,0xf0ad35);
    drum(ink,2.537,1.269,.049,.147,.079);
    const stop=group(2.537,1.329,.049,()=>{
      drum(red,0,0,0,.119,.108);drum(orange,0,.06,0,.151,.047);
    });
    anim.push((t,hit,k,age)=>stop.position.y=1.329-(k===8&&age<1.4?.053*S(P*age/1.4):0)-((t>=176&&t<193&&hit<.83)?.053*S(P*hit/.83):0));
    label('STOP',2.537,1.156,.239,.252,.091,'#b12f26','#fff');
    tap(2.537,1.407,.059,'Emergency stop|紧急停止|緊急停機');
    stand(3.116,-.079,.371);panel('MOTOR OFF',3.116,1.39,-.057,.493,.324,'PATROL     /     ON',2);
    tap(3.116,1.393,.016,'Relay test|继电器测试|繼電器測試');
  }
  function book(x,z,y,w,d,c){
    box(c,x,y,z,w,.017,d);box(0xc4ac7f,x,y+.056,z,w-.031,.099,d-.017);box(c,x,y+.113,z,w,.014,d);
    box(c,x-w*.48,y+.058,z,w*.055,.127,d);for(const s of [-1,1]){
      box(gold,x-w*.48,y+.058,z+s*d*.33,w*.07,.131,.025);
      box(gold,x,y+.121,z+s*d*.42,w-.068,.003,.01);
      box(gold,x+s*(w/2-.033),y+.121,z,.01,.003,d*.84);
    }
    shadow(x,z,w*1.65,d*1.53);
  }
  if(archive){
    book(-3.122,.018,1.014,.511,.68,0x6c2822);
    label('RECIFE',-3.122,1.14,-.144,.381,.105,'#63251c','#f8c784',flat,true);
    const wages=texture(512,232,(g,w,h)=>{
      g.fillStyle='#f9dfab';g.fillRect(0,0,w,h);
      print(g,'PAYROLL    /    07',20,39,26,'#6a4226');
      print(g,'2 × LOOKOUT',21,111,55,'#463833');
      g.strokeStyle='#ab2310';g.lineWidth=10;g.beginPath();g.moveTo(11,108);g.lineTo(400,80);g.stroke();
      print(g,'PATROL    + 2',21,192,56,'#93280e');
      grain(g,w,h,660);
    });
    const slip=group(-3.122,1.143,.056,()=>decal(wages,0,0,0,.426,.202,flat,false));
    slip.rotation.y=-.066;
    anim.push((t,h,k,age,answers)=>{
      const u=answers['40.0']>0?(k===0?ease(age/.71):1):0;
      slip.position.y=1.143+.034*u;slip.rotation.x=.28*u;slip.rotation.y=-.066*(1-u);
    });
    tap(-3.122,1.15,0,'Ledger|档案总册|檔案簿');
    file('INQUÉRITO','RECIFE   /   COPY',-2.534,.036,-.092);pen(-2.292,-.088);
    tap(-2.534,1.024,.065,'Inquiry|调查报告|調查報告');
    const t=-1.712;
    shadow(t,0,1.086,.993);
    box(ink,t,1.071,0,.584,.122,.565);box(0x245850,t,1.148,-.109,.578,.214,.345);
    drum(ink,t,1.294,-.151,.066,.65,.066,[0,0,P/2]);
    for(let s of [-1,1])drum(gold,t+s*.326,1.294,-.151,.048,.042,.048,[0,0,P/2]);
    box(paper,t,1.442,-.185,.383,.352,.013,[-.158,0,0]);
    for(let j=0;j<7;j++){const l=.198+rand()*.12;box(ink,t-.166+l*.5,1.569-j*.023,-.196+j*.00362,l,.004,.002)}
    label('RECEIPT',t,1.595,-.196,.322,.04,'#dac796','#592711',[-.158,0,0],true);
    box(gold,t,1.302,-.081,.521,.009,.012);
    for(let j=0;j<3;j++)for(let k=0;k<10;k++){
      let x=t-.235+k*.051+j*.005,y=1.203-j*.025,z=.101+j*.055;
      drum(gold,x,y,z,.021,.031);drum(paper,x,y+.019,z,.018,.009);
      box(ink,x,y+.025,z,.008,.003,.006);
    }
    box(brass,t,1.154,.262,.297,.031,.039);tap(t,1.203,.184,'Typewriter|打字机|打字機');
    file('DRAFT','LAST PAGE   /   REPLACED',-1.111,.004,.101);tap(-1.111,1.035,.111,'Draft|报告草稿|報告草稿');
    recorder(-.288,.074,true);
    label('RECIFE    /    CALL  01',-.288,1.128,-.021,.321,.043,'#ffddac','#5b392b',flat,true);
    tap(-.288,1.15,.074,'Red cassette|红色录音带|紅色錄音帶');
    const headphones=group(.327,1.12,-.046,()=>{
      torus(ink,0,0,0,.16,.019,P);torus(gold,0,0,0,.182,.006,P);
      for(let s of [-1,1]){
        oval(ink,s*.157,0,0,.066,.101,.09);drum(wood,s*.197,0,0,.082,.046,.082,[0,0,P/2]);
        drum(gold,s*.219,0,0,.058,.009,.058,[0,0,P/2]);
      }
    });
    headphones.rotation.x=-.81;
    curve(ink,[[.511,1.121,-.053],[.577,1.012,.139],[.222,1.013,.327],[-.116,1.046,.22]],.009);
    shadow(.312,-.05,.762,.577);tap(.322,1.171,-.092,'Headphones|耳机|耳筒');
    file('RECIFE','BAIRROS   /   ZONA DE RISCO',1.142,.032,-.078,1.016,true,.624,.654);tap(1.142,1.039,.061,'City map|市区地图|市區地圖');
    compass(1.746,.165);tap(1.746,1.131,.161,'Compass|指南针|指南針');mug(1.88,-.272);
    book(2.568,.062,1.014,.353,.49,0x113f3e);
    label('PASSPORT COPY',2.568,1.14,.153,.267,.084,'#113f3e','#e8bc6f',flat,true);torus(gold,2.568,1.14,.006,.066,.005,2*P,flat);
    label('N.M.',2.57,1.143,.08,.107,.037,'#9d371e','#ebefd2',flat,true);
    drum(gold,2.568,1.14,.006,.041,.006);tap(2.568,1.15,.08,'Passport|护照|護照');
    file('ENTRY LOG','TANGIER   /   PM',3.132,.081,-.11);tap(3.132,1.038,.09,'Entry log|出入记录|出入紀錄');
  }
  function mic(x,y,z){
    box(ink,x,y+.037,z,.258,.074,.192);box(steel,x,y+.077,z,.246,.013,.183);
    if(x<-3){
      box(red,x,y+.085,z+.052,.067,.005,.024);
      const lamp=group(x,y+.088,z+.052,()=>light(0xff6031,0,0,0,.072,.007,.028));
      anim.push((t,h,k,age,answers)=>{
        lamp.visible=answers['60.0']>0
      });
    }else light(orange,x,y+.085,z+.052,.067,.005,.024);
    curve(ink,[[x,y+.061,z-.042],[x,y+.278,z-.047],[x+.036,y+.469,z+.094],[x+.048,y+.49,z+.204]],.012);
    wire(red,[x+.046,y+.49,z+.198],[x+.048,y+.495,z+.229],.023);
    if(x<-3){
      const recording=group(x+.048,y+.495,z+.212,()=>{
        wire(orange,[-.002,-.005,-.02],[0,0,.017],.024,unlit);
        haze(orange,0,.023,.018,.26,.21);
      });
      anim.push((t,h,k,age,answers)=>recording.visible=answers['60.0']>0);
    }
    wire(ink,[x+.048,y+.495,z+.219],[x+.053,y+.503,z+.318],.037);
    oval(ink,x+.053,y+.503,z+.313,.037,.037,.034);
  }
  if(hearing){
    const keys=group(-3.39,1.022,.18,()=>{
      torus(gold,0,0,0,.046,.005,2*P,flat);
      for(let k=0;k<3;k++){
        const key=group(0,.002+k*.002,.041,()=>{
          torus(brass,0,0,0,.02,.005,2*P,flat);
          box(gold,0,0,.072,.019,.009,.116);
          for(let j=0;j<3;j++)box(gold,.012,0,.094+j*.016,.021,.008,.009);
        });key.rotation.y=(k-1)*.58;
      }
    });
    anim.push(t=>keys.visible=t>22);
    mic(-3.133,1.01,-.041);shadow(-3.133,-.041,.622,.467);tap(-3.086,1.505,.26,'Microphone|麦克风|咪高峰');
    file('MOTION','EMERGENCY   /   GENEVA',-2.555,.079,-.085);pen(-2.343,.174);tap(-2.555,1.027,.129,'Motion|动议|動議');
    file('GENÈVE','SPILLWAY   /   OLD MARKET',-1.699,.013,.041,1.016,true,.626,.652);
    tap(-1.699,1.03,.088,'Spillway map|泄洪道地图|排洪道地圖');
    box(teal,-1.082,1.045,.005,.443,.078,.466);shadow(-1.082,0,.811,.782);
    for(let j=0;j<4;j++)for(let k=0;k<4;k++){
      if(j===1&&k>1)continue;
      const h=.047+rand()*.135;
      box(j===2&&k===1?red:paper,-1.226+j*.099,1.084+h/2,-.148+k*.096,.074,h,.067);
    }
    for(let j=0;j<2;j++){
      const span=group(-1.127,1.094,.044+j*.096,()=>{
        for(let n=0;n<4;n++)box(gold,0,0,-.035+n*.023,.075,.013,.021)
      })
      anim.push((t,h,id,age,answers)=>{
        span.visible=answers['61.1']>0
        span.position.y=1.094+(id===3?1-ease((age-.08*j)/.41):0)*.075
      })
    }
    tap(-1.088,1.229,.026,'Market model|市场模型|街市模型');
    stand(-.281,-.126);panel('CAM 03     /     00',-.281,1.479,-.086,.632,.36,'TIDEGLASS     /     00 DETECTED',3);
    stand(.348,-.137,.335);panel('MARKET',.348,1.426,-.102,.479,.281,'WARDEN   /   LIVE',2);
    tap(-.281,1.473,-.035,'Market feed|市场画面|街市畫面');
    box(ink,.313,1.049,.271,.396,.078,.199);
    for(let k of [0,2])drum(k?red:lime,.205+k*.106,1.098,.272,.039,.031)
    const recuse=group(.311,1.098,.272,()=>drum(amber,0,0,0,.039,.031))
    anim.push((t,h,id,age,answers)=>recuse.position.y=1.098-(answers['62.1']>0?.026*(id===5?ease(age/.27):1):0))
    label('RUTH',.311,1.09,.342,.092,.022,'#182429','#e0dfad',flat,true)
    shadow(.313,.271,.779,.414);tap(.313,1.119,.273,'Voting keys|表决键|表決掣');
    const x=1.129;
    shadow(x,.011,1.04,.73);box(0x542c1f,x,1.235,-.071,.661,.429,.201);
    box(wood,x,1.227,.033,.606,.396,.014);
    label('WITNESS',x,1.232,.042,.293,.083,'#e8dbba','#552922',null,true);
    for(const s of [-1,1]){
      box(0x382314,x+s*.197,1.235,-.069,.054,.449,.239);
      box(gold,x+s*.197,1.287,.058,.066,.088,.03);
      box(brass,x+s*.197,1.307,.079,.044,.031,.011);
      for(let b of [-1,1])box(gold,x+s*.305,1.234+b*.194,-.071,.057,.051,.219);
    }
    curve(0x40291f,[[x-.107,1.446,-.076],[x-.089,1.532,-.076],[x+.089,1.532,-.076],[x+.107,1.446,-.076]],.021);
    tap(x,1.303,.058,'Briefcase|公文包|公事包');
    file('AUTHORITY','DRAFT   /   LOCAL COPY',1.748,.059,.076);tap(1.748,1.026,.088,'Signature|签字|簽署');
    shadow(2.515,0,.851,.748);drum(ink,2.515,1.056,0,.221,.089);drum(brass,2.515,1.109,0,.187,.041);
    oval(gold,2.515,1.13,0,.175,.158,.175);drum(brass,2.515,1.303,0,.018,.091);
    const cap=group(2.515,1.354,0,()=>drum(gold,0,0,0,.063,.022));
    anim.push((t,hit,k,age)=>cap.position.y=1.354-(k===8&&age<.52?.058*S(P*age/.52):0)-((t>=175&&t<193&&hit<.4)?Math.max(0,.059*S(P*hit/.4)):0));
    tap(2.515,1.239,.121,'Brass bell|铜铃|銅鐘');
    file('MINUTES','COUNCIL   /   RECORD',3.122,.047,-.098);pen(3.36,.036);tap(3.122,1.03,.121,'Minutes|会议记录|會議紀錄');
  }
  // Workshop counters, desk inlays and collection tags.
  const timber=hearing||archive;
  box(dark,0,.906,0,7.67,.18,1.202);
  box(timber?gold:steel,0,.972,.609,7.644,.019,.023);
  const top=texture(1024,512,(g,W,H)=>{
    const col=choice(['#2d4951','#223642'],['#445950','#1a3334'],['#864c2b','#5e2f1a'],['#7c5038','#4c2b20']);
    const blend=g.createLinearGradient(0,0,0,H);blend.addColorStop(0,col[1]);blend.addColorStop(.67,col[0]);blend.addColorStop(1,col[1]);
    g.fillStyle=blend;g.fillRect(0,0,W,H);
    if(timber){
      for(let j=0;j<1100;j++){
        g.strokeStyle=j%2?'#35151018':'#ffd4a110';g.beginPath();
        let y=rand()*H;g.moveTo(0,y);g.bezierCurveTo(300,y+rand()*19-8,700,y+rand()*15-8,1024,y+rand()*8-4);g.stroke();
      }
    }else{
      for(let j=0;j<59;j++){g.fillStyle='#cadbe01e';g.fillRect(j*18,0,1,H);g.fillRect(0,j*18,W,1)}
      for(let j=0;j<135;j++){
        let x=rand()*W,y=rand()*H;g.strokeStyle='#c0dbdf29';g.beginPath();g.moveTo(x,y);g.lineTo(x+rand()*94-45,y+rand()*14-7);g.stroke();
      }
    }
    grain(g,W,H,42000);
  });top.wrapS=T.RepeatWrapping;top.repeat.set(3,1);decal(top,0,1,0,7.67,1.206,flat);
  for(let n=0;n<5;n++){
    const x=(n-2)*1.42;
    box(timber?wood:steel,x,.475,-.086,1.292,.842,.971);
    for(let j=0;j<3;j++){
      box(dark,x,.209+j*.218,.414,1.214,.196,.035);box(timber?gold:steel,x,.248+j*.218,.449,.318,.032,.049);
    }
    box(timber?gold:steel,x,1.002,.521,1.28,.003,.007);
    label('0'+(n+1),x-.544,1.005,.483,.127,.061,timber?'#572a1a':'#11272b',timber?'#ebbd81':'#ffbd60',flat);
    if(n!==4)box(timber?brass:steel,x+.71,1.002,0,.007,.004,1.17);
    shadow(x,.11,2.771,2.012,.009);
  }
  // Shell, light and architectural depth.
  const fogColor=choice(0x123447,0x183438,0xb2785c,0xc2d2dc);
  scene.background=new T.Color(fogColor);scene.fog=new T.FogExp2(fogColor,choice(.036,.041,.039,.027));
  scene.add(new T.HemisphereLight(choice(0x92ccea,0x98ccc4,0xffd5a7,0xdceaff),choice(0x27333b,0x313134,0x6e392c,0x533427),choice(1.32,1.22,1.46,1.62)));
  const sun=new T.DirectionalLight(choice(0xbef4ff,0xd5ffea,0xffd58b,0xffecd3),choice(2.45,1.67,2.55,2.22));
  sun.position.set(-6,7,-3);scene.add(sun);
  const back=new T.DirectionalLight(choice(0xe7d4b2,0xffdcab,0xffd9b1,0xeff1ff),1.024);back.position.set(3,4,6);scene.add(back);
  const torch=new T.PointLight(choice(0xffcf90,0xffcb94,0xffdda1,0xffe4c9),1.2,3.1,1.75);
  scene.add(torch);
  const pulse=new T.PointLight(choice(0xf84e22,0x4ce09b,0xff7324,0x6eebff),24,9,1.72);pulse.position.set(-3,3,-3);scene.add(pulse);
  box(choice(0x354853,0x243c3b,0x7f4934,0x5e4641),0,-.138,-3,32,.276,21);
  for(let n=-10;n<=10;n++){
    box(dark,n*1.2,.002,-3,.012,.004,20);
    box(dark,0,.002,n*1.2,30,.004,.012);
  }
  const H=choice(8.25,5.15,6.1,6.6),Z=choice(-12.2,-9.2,-8.1,-9.5);
  box(dark,0,H,-3,29,.29,23);
  for(let s of [-1,1]){
    box(dark,s*10,H/2,-3,.26,H,22);
    box(dark,s*8.7,H*.5,Z,4.8,H,.43);
    for(let n=0;n<6;n++){
      box(steel,s*8.55,H/2,-10+n*2.75,.279,H,.372);
      light(accent,s*8.313,H*.38,-10+n*2.75,.034,H*.46,.099);
    }
  }
  // Glazing faces the skyline or lake. Atmospheric layers survive close-up parallax.
  if(hangar||hearing||archive){
    const sky=texture(8,256,(g,w,h)=>{
      const ramp=g.createLinearGradient(0,0,0,h);
      ramp.addColorStop(0,choice('#05233d','','#5290b0','#637f95'));
      ramp.addColorStop(.64,choice('#376986','','#ffdb97','#e6d6b4'));
      ramp.addColorStop(1,choice('#d65c50','','#ffb573','#b5d3db'));
      g.fillStyle=ramp;g.fillRect(0,0,w,h);
    });
    decal(sky,0,7,-36,85,22,null,false).material.fog=false;
    if(hangar){
      for(let n=0;n<26;n++){
        const x=-22+n*1.78,y=1.2+rand()*12,z=-17-rand()*15,w=1.4+rand()*.92;
        box(n%3?0x102733:0x263e51,x,y/2,z,w,y,2.1);
        light(n%3===0?orange:ice,x-w*.423,y*.53,z+1.07,.043,y*.82,.047);
        for(let k=0;k<Math.min(24,y/.4);k++){
          if(rand()>.47)light(rand()>.32?ice:amber,x,.3+k*.4,z+1.071,w*(.22+rand()*.5),.067,.034);
        }
        light(red,x,y+.2,z,.08,.12,.08);
      }
      for(let n=-3;n<=3;n++){
        box(steel,n*2.12,H/2,Z,.146,H,.193);box(steel,0,1.12+n*1.22,Z,13,.088,.155);
      }
    }else{
      for(let j=0;j<3;j++)for(let n=0;n<13;n++){
        const x=-22+n*3.4+rand()*2,h=archive?(2+rand()*4):(3+rand()*7-j*1.9),
          z=-31+j*6-rand()*2;
        const colors=archive?[0xc57547,0xa9563d,0x985236]:[0x8098ae,0x617588,0x354659];
        if(archive){
          box(colors[j],x,h*.5,z,3.7,h,3.4);drum(0xa65430,x,h+.63,z,.186,1.24);
        }else if(h>.5){
          const peak=new T.ConeGeometry(1,1,8);
          bake(peak,colors[j],x,h*.5,z,6.8,h,6.8);
          if(h>6)bake(peak,0xf0faff,x,h*.865+.02,z,1.87,h*.27,1.87);
          peak.dispose();
        }
      }
      if(hearing){
        light(0x648499,0,.42,-15,42,.081,12);
        for(let n=0;n<120;n++)light(0xb9ddea,rand()*29-14,.473,-11-rand()*7,.15+rand()*.72,.008,.019);
        for(let j=-4;j<=4;j++)box(steel,j*1.71,3.23,Z,.098,6.5,.127);
        for(let j=0;j<3;j++)box(steel,0,1.34+j*2.1,Z,15,.057,.129);
        const ferry=group(0,.71,-13.5,()=>{
          box(ink,0,0,0,1.72,.286,.55);box(paper,0,.24,0,1.31,.218,.51);box(steel,0,.27,.257,.94,.094,.018);
        });
        anim.push(t=>ferry.position.x=(t*.46)%22-11);
      }
    }
  }
  if(hangar||plant){
    for(let j=0;j<7;j++){
      const z=Z+.4+j*2.31;
      box(steel,0,H-.43,z,19,.19,.18);
      for(let n=0;n<10;n++)box(dark,-8.07+1.8*n,H-.85,z,1.989,.089,.117,[0,0,n%2?.437:-.437]);
      box(steel,0,H-1.24,z,19,.159,.162);
      for(let s of [-1,1]){
        light(accent,s*4.9,H-1.37,z,4.24,.08,.207);haze(accent,s*4.9,H-1.402,z,7,.92);
        if(j%2)box(accent,s*4.3,.012,z,3.7,.008,.14,null,reflect);
      }
    }
    for(let s of [-1,1]){
      box(0xe6a941,s*4.8,.009,-4,.092,.006,12);
      for(let n=0;n<18;n++)box(0xdda94b,s*5.23,.009,-10+.56*n,.669,.006,.203,[0,.68*s,0]);
      for(let n=0;n<3;n++){
        const z=-3.74-n*2.31;
        box(dark,s*5.97,2.415,z,.54,4.83,.619);
        box(0xe7933d,s*5.97,1.21,z,.58,.397,.656);
        light(amber,s*5.97,2.743,z+.321,.078,2.013,.021);
        haze(amber,s*5.97,2.743,z+.348,.764,3.01);
      }
    }
  }
  if(hangar){
    label('26   /   RESCUE',-5.732,3.742,-3.392,2.974,.789,'#142c37','#ffc572',null,false,'HONG KONG    •    FLIGHT SHED');
    label('B   03',5.986,3.711,-3.39,1.45,.758,'#cf5229','#f3ead8');
    // Outrigger rescue aircraft suspended in a maintenance cradle.
    const wing=group(-1.12,1.524,-6.237,()=>{
      oval(0xc4d0cc,0,0,0,.972,.74,3.963);
      oval(ink,0,.469,.813,.812,.711,1.888);
      oval(0x274d60,0,.632,1.163,.789,.518,1.557);
      curve(steel,[[-.789,.543,1.529],[0,1.167,1.583],[.789,.543,1.529]],.047);
      oval(orange,0,-.061,3.438,.515,.295,.637);

      
      for(const s of [-1,1]){
        oval(0xb2bfc2,s*2.07,0,-.573,3.123,.141,1.056,[0,-s*.269,0]);
        oval(orange,s*4.711,0,-1.32,.619,.143,.669);
        drum(steel,s*2.813,0,-.917,.562,1.775,.562,front);
        drum(0xeab959,s*2.813,0,-.006,.585,.211,.585,front);drum(ink,s*2.813,0,.11,.494,.048,.494,front);
        const fan=group(s*2.813,0,.146,()=>{
          for(let k=0;k<7;k++)box(steel,0,0,0,.039,.902,.076,[.18,0,k*P/7]);
          drum(paper,0,0,.069,.089,.127,.089,front);
        });
        anim.push(t=>fan.rotation.z=t*(s===1?.79:.46));
        wire(steel,[s*.497,-.474,.379],[s*.896,-1.145,.442],.089);
        drum(ink,s*.91,-1.23,.462,.281,.176,.281,[0,0,P/2]);
        light(s===1?red:lime,s*5.287,0,-1.311,.071,.069,.123);
      }
      box(orange,0,.942,-3.028,.125,2.332,1.21,[-.368,0,0]);
      box(0xabc1c0,0,.581,-3.23,4.056,.117,.714);
    });
    wing.rotation.y=-.47;
    shadow(-.87,-5.84,11.3,7.4,.019);
    for(let n=0;n<6;n++){
      const x=3.6+.787*(n%3),y=.382+(n>2?.75:0);
      box(n%2?0x885738:0x394656,x,y,-4.791,.746,.715,.813);
      for(const s of [-1,1])box(steel,x+s*.222,y,-4.791,.059,.743,.843);
    }
    const beacon=group(0,2.68,-5.196,()=>{
      light(orange,0,0,0,.059,.061,.058);haze(orange,0,0,.046,.86,.89);
    });
    beacon.position.set(-1.555,2.563,-5.378);
    anim.push(t=>beacon.visible=(t*1.46)%1<.133);
    const rain=group(0,0,-13.1,()=>{
      for(let k=0;k<130;k++)box(ice,rand()*14-7,rand()*12,rand()*-1.6,.011,.126+rand()*.28,.008,[0,0,-.17],reflect);
    });
    anim.push(t=>rain.position.y=-(t*5%3.5));
  }
  if(plant){
    box(0x22392f,0,2.53,Z,16,5.046,.213);
    for(let s of [-1,1]){
      for(let j=0;j<4;j++){
        const x=s*(3.317+j*.993),z=-4.542-j*.098;
        box(0x597069,x,1.48,z,.938,2.935,.919);
        box(dark,x,1.513,z+.467,.842,2.694,.041);
        for(let k=0;k<5;k++){
          box(steel,x,.428+k*.408,z+.527,.776,.359,.119);
          diodes(x-.286,.513+k*.408,z+.595,6,.055);
          for(let l=0;l<6;l++)box(ink,x-.283+l*.108,.397+k*.408,z+.589,.079,.125,.051);
        }
        meter(x,2.534,z+.603,.236);
        light(j%2?orange:lime,x,2.945,z+.52,.613,.046,.072);haze(accent,x,2.951,z+.552,1.071,.411);
        shadow(x,z,2.85,2.271,.019);
      }
      for(let n=0;n<3;n++){
        const x=s*(2.446+n*.206);drum(n===0?red:steel,x,2.2,-5.68,.079,4.4);
        drum(0xc2b695,x,1.445,-5.68,.119,.203);
      }
      torus(red,s*2.537,1.543,-5.472,.321,.029);
      for(let n=0;n<4;n++)box(red,s*2.537,1.543,-5.472,.575,.03,.032,[0,0,n*P/4]);
    }
    box(0x5d725d,0,.669,-6.13,4.36,1.33,1.586);
    for(let j=-1;j<=1;j++){
      panel(['OSAKA','SWITCH  04','CURRENT'][j+1],j*1.428,2.214,-6.123,1.337,1.036,['NIGHT SHIFT','TIDEGLASS    /    ACTIVE','NETWORK'][j+1],j+1);
      for(let n=0;n<5;n++)box(ink,j*1.428-.475+n*.241,1.347,-5.798,.192,.078,.582);
    }
    label('大阪   /   OSAKA',0,3.374,-6.28,3.631,.542,'#344b40','#ddf1e2');
    for(let k=0;k<5;k++)wire(k===2?red:steel,[-8,4.107+k*.139,-6.013],[8,4.107+k*.139,-6.013],.071);
    for(let n=0;n<3;n++){
      const z=-2.381-n*1.746;
      wire(ink,[-5.82,3.778,z],[5.82,3.778,z],.039);
      light(cream,0,3.731,z,4.718,.05,.131);haze(cream,0,3.731,z,6.711,.612);
    }
  }
  function leafPot(x,z,scale){
    const g=group(x,0,z,()=>{
      drum(wood,0,.408,0,.398,.813);drum(brass,0,.778,0,.427,.091);drum(ink,0,.814,0,.37,.038);
      for(let j=0;j<12;j++){
        let a=P*j/6,r=.276+rand()*.46,y=1.453+rand()*.727;
        wire(0x455326,[0,.77,0],[r*S(a),y,r*C(a)],.013);
        oval([0x305542,0x6c813e,0x2f6841][j%3],r*S(a),y,r*C(a),.112,.468,.042,[.71,a,.071,'YXZ']);
      }
      shadow(0,0,1.63,1.23,.017);
    });g.scale.setScalar(scale);
  }
  if(archive){
    const clay=0xb96b46;
    for(let j=-1;j<=1;j++){
      const x=3.335*j;
      // Horseshoe arch with fitted tilework, brass pierced grille and projecting ledge.
      box(clay,x,5.21,Z,3.395,2.13,.82);
      box(0xac633a,x,.765,Z,3.38,1.529,.74);
      torus(0x994f2c,x,2.866,Z,1.382,.396,P);
      torus(gold,x,2.866,Z+.379,1.272,.046,P);
      for(let n=0;n<=22;n++){
        const a=P*n/22;
        box(n%2===0?teal:0xe9b971,x+C(a)*1.49,2.866+S(a)*1.49,Z+.372,.242,.154,.123,[0,0,a]);
      }
      for(let s of [-1,1]){
        box(clay,x+s*1.404,1.46,Z,.594,2.861,.822);
        drum(0xcc9264,x+s*1.141,1.467,Z+.534,.126,2.829);
        for(let k=0;k<4;k++)drum(k%2?brass:teal,x+s*1.141,2.531+k*.08,Z+.534,.167,.076);
      }
      for(let n=-5;n<=5;n++){
        const dh=1.31+Math.sqrt(1.17-(n*.193)**2);
        box(0x674228,x+n*.193,1.536+dh/2,Z-.144,.022,dh,.038);
        for(let k=0;k<3;k++)box(0x674228,x+n*.193,1.829+k*.55,Z-.131,.123,.121,.025,[0,0,P/4]);
      }
      box(wood,x,1.492,Z+.379,3.233,.144,.43);
      box(cream,x-.297,2.092,Z+1.68,1.741,4.768,2.96,[0,.416,-.172],bloom);
      haze(cream,x,2.926,Z+.476,3.623,3.378);
    }
    const books=[0x593728,0x8c432c,0x183d37,0xa36c42,0xb2894b,0x502a24];
    for(let s of [-1,1]){
      for(let j=0;j<3;j++){
        const x=s*(3.722+1.294*j),z=-4.611+j*.34;
        box(wood,x,1.927,z,1.28,3.812,.61);
        for(let n=0;n<7;n++){
          let y=.144+.523*n;box(0x865537,x,y,z+.189,1.292,.056,.533);
          if(n<2){
            for(let a of [-1,1]){box(0x995732,x+a*.296,y+.253,z+.416,.54,.413,.098);box(gold,x+a*.296,y+.286,z+.495,.176,.039,.072)}
          }else for(let k=0;k<11;k++){
            const h=.257+rand()*.208,bx=x-.545+k*.106;
            box(books[Math.floor(rand()*6)],bx,y+.028+h*.5,z+.343,.099,h,.206);
            box(gold,bx,y+.074,z+.449,.081,.012,.009);
            if(k%2===0)box(gold,bx,y+h-.067,z+.448,.082,.027,.006);
          }
        }
        shadow(x,z,2.386,1.981,.017);
      }
      leafPot(s*2.337,-5.173,1.14);
    }
    label('ARCHIVES',0,1.121,Z+.401,1.765,.394,'#1c463b','#edc38c',null,true,'MARRAKECH    /    SALLE  03');
    for(let n=0;n<5;n++){
      const x=(n-2)*2.096,z=-3.348-(n%2)*1.592;
      wire(brass,[x,H,z],[x,3.811,z],.015);
      const lantern=group(x,3.811,z,()=>{
        drum(brass,0,-.143,0,.207,.104);drum(gold,0,-.711,0,.214,.113);
        drum(amber,0,-.435,0,.199,.494,.199,null,unlit);
        for(let j=0;j<8;j++)drum(wood,.195*S(j*P/4),-.429,.195*C(j*P/4),.019,.511);
        torus(brass,0,-.442,0,.218,.022,2*P,flat);
        oval(gold,0,-.852,0,.078,.159,.078);
      });
      haze(amber,x,3.379,z+.261,2.277,1.922);
      anim.push(t=>lantern.rotation.z=.068*S(t*.952+n*1.83));
    }
  }
  if(hearing){
    // Cantonal hearing chamber. An open view of the lake, timber slats and horseshoe benches.
    for(let s of [-1,1]){
      box(wood,s*5.961,3.227,-7.379,4.236,6.446,.696);
      for(let k=0;k<28;k++)box(k%3===1?0x714832:0x50372c,s*(3.946+k*.149),3.221,-7.004,.084,6.412,.133);
      for(let k=0;k<3;k++)light(cream,s*(4.163+k*1.312),3.189,-6.941,.019,5.767,.047);
      leafPot(s*4.627,-6.271,1.012);
      const x=s*2.761;
      drum(gold,x,1.893,-6.239,.034,3.735);oval(gold,x,3.752,-6.239,.077,.097,.077);
      box(s===1?red:0x243c62,x+s*.493,2.892,-6.256,.99,1.42,.049);
      if(s===1){box(paper,x+.493,2.922,-6.217,.192,.727,.038);box(paper,x+.493,2.922,-6.215,.747,.191,.039)}
      else torus(gold,x+s*.493,2.927,-6.213,.269,.02);
    }
    for(let j=0;j<2;j++)for(let k=-4;k<=4;k++){
      const a=k*.257,r=4.177+j*1.985,x=S(a)*r,z=-C(a)*r+.782,y=j*.34;
      group(x,y,z,()=>{
        box(wood,0,.524-y*.5,0,1.091+j*.513,1.245+y,.619);box(0xb67952,0,1.168,0,1.115+j*.512,.069,.684);
        light(cream,0,1.094,.313,.974+j*.47,.019,.031);
        box(0x5d4545,0,.698,-.742,.594,.175,.607);
        box(0x3b3d4c,0,1.193,-.939,.553,.896,.174,[-.119,0,0]);
        box(steel,0,.318,-.736,.091,.618,.085);box(paper,0,1.209,.068,.317,.014,.243);
        if(k%2===0)mic(-.318,1.204,-.041);
        if((j===0&&k!==0&&Math.abs(k)<4)||(j===1&&Math.abs(k)<3)){
          const ballot=group(0,1.126,.31,()=>{
            light(j===0?lime:orange,0,0,0,.094,.042,.018);
            haze(j===0?lime:orange,0,0,.016,.299,.14);
          });
          anim.push(t=>ballot.visible=t>171+k*.298+j*1.5);
          const skin=[0x99674c,0xce9875,0xcfaa83,0x87452f][(k+4+j)%4],
            jacket=[0x6b3230,0x1c2835,0x265557,0x363238,0x453747][(k+8+2*j)%5];
          oval(jacket,0,1.186,-.641,.252,.385,.169);
          for(let s of [-1,1]){
            wire(jacket,[s*.199,1.414,-.663],[s*.251,1.265,-.316],.074);
            wire(jacket,[s*.241,1.264,-.336],[s*.151,1.247,-.092],.065);
            oval(skin,s*.127,1.259,-.073,.067,.049,.098);
          }
          const mask=group(0,1.516,-.603,()=>{
            drum(skin,0,.014,0,.068,.169);
            oval(skin,0,.165,.014,.136,.171,.135);
            oval(k<0?0x452e28:0x544645,0,.239,-.018,.147,.136,.132);
            if(k===-1)oval(0x46362b,0,.264,-.124,.101,.093,.109);
            oval(skin,0,.153,.149,.028,.029,.016);
            box(0x6b3b30,0,.113,.143,.048,.007,.004);
            if(k===2||k===-3)oval(0x332424,0,.226,-.106,.149,.113,.12);
            for(let s of [-1,1])box(ink,s*.054,.188,.139,.037,.012,.008);
          });
          anim.push(t=>{mask.rotation.y=.284*S(t*.5+k);mask.rotation.x=.084+.249*S(.8*t+2*k)});
        }
      }).rotation.y=-a;
      shadow(x,z,2.706,2.266,.011);
    }
    light(cream,0,4.461,-4.715,11.501,.078,.161);
    label('GENÈVE   /   CONSEIL',0,3.457,-6.741,3.949,.517,'#152539','#ede3d0');
    for(let k=0;k<4;k++){
      const y=4.562+k*.274;
      torus(cream,0,y,-3.712,2.061+k*.642,.04,2*P,flat);
    }
  }
  // Personnel stay behind the evidence rail. A rigged neck and elbow let the clerk check notes.
  function clerk(x,z,facing,scale=1){
    const coat=choice(0x274153,0x2a574e,0x5b3c30,0x283044),skin=choice(0xb67c5b,0xca9275,0xa36a47,0xd59873);
    const g=group(x,0,z,()=>{
      for(const s of [-1,1]){
        oval(ink,s*.132,.089,.052,.099,.084,.187);
        wire(dark,[s*.132,.121,0],[s*.094,.898,0],.088);
        oval(coat,s*.199,1.381,0,.103,.097,.104);
      }
      oval(coat,0,1.269,0,.254,.311,.16);
      drum(coat,0,1.122,0,.217,.436,.149);
      drum(ink,0,.927,0,.225,.095,.151);
      drum(skin,0,1.501,0,.074,.146);
      if(hangar||plant){
        for(let s of [-1,1])box(orange,s*.123,1.272,.141,.061,.429,.043,[0,0,-s*.136]);
        drum(paper,0,1.173,0,.226,.054,.169);
      }else if(hearing)box(paper,0,1.367,.151,.124,.178,.018,[0,0,.781]);
      const head=group(0,1.524,0,()=>{
        oval(skin,0,.134,.019,.125,.165,.131);
        oval(0x221d20,0,.194,-.036,.142,.151,.135);
        oval(0x221d20,0,.245,.047,.135,.079,.111);
        oval(skin,0,.124,.147,.026,.032,.019);
        for(let s of [-1,1]){
          oval(skin,s*.118,.122,0,.027,.039,.023);
          box(ink,s*.058,.159,.144,.083,.037,.014);
        }
        if(plant||hangar){
          oval(hangar?amber:paper,0,.267,.008,.149,.095,.162);
          oval(hangar?amber:paper,0,.234,.083,.158,.021,.161);
          for(let s of [-1,1])oval(ink,s*.139,.141,0,.039,.077,.061);
        }else oval(0x2b201f,0,.176,-.186,.091,.11,.089);
      });
      wire(coat,[-.214,1.382,0],[-.267,1.148,.139],.078);
      wire(coat,[-.267,1.148,.139],[-.146,1.262,.326],.067);
      oval(skin,-.139,1.273,.357,.057,.052,.071);
      box(ink,0,1.32,.386,.336,.272,.022,[-.606,0,0]);box(0xaccac3,0,1.337,.377,.292,.226,.019,[-.606,0,0]);
      wire(coat,[.224,1.382,0],[.261,1.182,.117],.077);
      const forearm=group(.261,1.182,.117,()=>{
        wire(coat,[0,0,0],[-.146,.172,.173],.062);oval(skin,-.151,.178,.178,.054,.064,.068);
        wire(paper,[-.172,.121,.238],[-.134,.259,.134],.009);
      });
      anim.push(t=>{
        head.rotation.x=.44+.21*S(t*.87+x);head.rotation.y=.27*S(.64*t+x);
        forearm.rotation.z=.157*S(t*2.961+x);forearm.rotation.x=.132*S(t*2.326);
      });
    });
    g.rotation.y=facing;g.scale.setScalar(scale);shadow(x,z,1.51,1.16,.016);
  }
  clerk(choice(2.733,-2.216,-1.08,-1.877),choice(-3.373,-3.421,-4.553,-1.901),choice(-1.11,.861,.938,1.01));
  if(!archive)clerk(choice(-4.706,3.881,0,3.274),choice(-3.101,-2.653,0,-.842),-1.491,.961);
  const motes=new T.BufferGeometry(), flecks=[];
  for(let k=0;k<144;k++)flecks.push(rand()*12-6,rand()*4.62,rand()*-6-.284);
  motes.setAttribute('position',new T.Float32BufferAttribute(flecks,3));
  const dust=new T.Points(motes,new T.PointsMaterial({size:archive?.022:.013,color:accent,opacity:archive?.48:.27,transparent:true,depthWrite:false,map:grad,blending:T.AdditiveBlending}));
  scene.add(dust);anim.push(t=>dust.position.set(.371*S(t*.312),.381*C(t*.237),.179*S(t*.691)));
  for(const [obj,parts] of batches){
    for(const [mat,b] of parts){
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
      if(b.n.length)g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));
      if(b.uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));
      if(mat.vertexColors)g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));
      g.setIndex(b.ix);obj.add(new T.Mesh(g,mat));
    }
  }
  batches.clear();
  // The camera comes to each object from a slightly different side. Focus eases to a
  // common keyframe on the boundary, so a chapter plays as one uninterrupted shot.
  camera.near=.035;camera.far=120;camera.fov=50;camera.updateProjectionMatrix();
  const a=V(0,0,0),b=V(0,0,0),screen=V(0,0,0);
  const ease=v=>(v=Math.min(1,Math.max(0,v)),v*v*(3-2*v));
  let pan=0,previous=-1,solved='',wonAt=-100;
  return function roomFrame(t,beat,side=0,hit=99,answers={}){
    const n=Math.max(0,Math.min(4,beat|0)),local=t-n*43.2,second=local>=24,
      item=spots[2*n+(second?1:0)],p=item.p,x=(n-2)*1.42,
      nearA=ease((local-.1)/5.6)*(1-ease((local-12.1)/7.3)),
      nearB=ease((local-24.5)/4.9)*(1-ease((local-38.4)/4.8)),near=nearA+nearB,
      slide=.71*(ease(local/43.2)*2-1),
      portrait=Math.max(0,Math.min(1,(1.15-camera.aspect)*1.5)),move=S(t*.25),bob=S(t*.381),
      y=p.y<1.175?.918:.426,d=(.883+portrait*.516)*(1+.062*move)*(plant&&n===2&&!second?1+.27*portrait:1),
      tapBump=hit>=0&&hit<1.31?S(P*hit/1.31)*.077:0,
      reveal=ease((4.25-t)/4.25)+ease((t-211.4)/4.6);
    const dt=t-previous;
    pan=dt>=0&&dt<.7?pan+(side-pan)*(1-Math.exp(-dt*4)):side;
    previous=t;
    const bank=pan*ease((local-19)/8)*(1-ease((local-29)/5));
    a.set(x+slide+.536*S(t*.179)+.257*bank,1.789+.173*bob+.507*reveal,1.765+.456*portrait+.17*move+1.59*reveal);
    b.set(x+slide+.098*bank,1.397+.117*S(t*.168)+.238*reveal,-.511-.276*S(t*.322)-1.297*reveal);
    const xOffset=plant&&n===2&&!second?.03*move:.151*move+(second?-.069:.091);
    a.x+=(p.x+xOffset-a.x)*near;
    a.y+=(p.y+d*y+.04*bob-a.y)*near;
    a.z+=(p.z+d*(y>.6?.597:.978)-a.z-tapBump)*near;
    b.lerp(p,near);
    const frame=S(n*2.19+i*.61+(second?2.71:0)+.078*t);
    b.x+=near*d*Math.min(1.4,camera.aspect)*(.125*frame+.026*S(.26*t));
    b.y+=near*(.034*bob+.038*C(i+.153*t)-.021);
    const read=ease((local-(second?30.6:5.7))/1.6)*(1-ease((local-(second?40.4:14.9))/2.4));
    b.y-=read*(camera.aspect>1.2?.143:.088);
    const index=2*n+Number(second),id=(i*5+n)+'.'+Number(second);
    if(answers[id]>0&&id!==solved){solved=id;wonAt=t-(hit>=0&&hit<4?hit:0)}
    if(!(answers[id]>0)||t<wonAt){solved='';wonAt=-100}
    const age=t-wonAt,glint=age<1.6?Math.sin(P*age/1.6)**2:0;
    if(solved){
      const lock=ease(age/.54)*(1-ease((age-2.25)/1.45));
      const zoom=hearing&&index===4?1.19:plant&&index===4||archive&&index===6||hearing&&[2,6].includes(index)?1.05:.90;
      b.lerp(p,lock);
      a.lerp(screen.set(p.x+xOffset*.33,p.y+d*y*zoom,p.z+d*(y>.6?.597:.978)*zoom),lock);
    }
    camera.position.copy(a);camera.lookAt(b);camera.rotateZ(.009*S(.309*t));camera.updateMatrixWorld();
    // Once the record is safe, hold the close-up through the playback.
    torch.position.set(b.x+.313,2.42,.48);torch.intensity=1.208+tapBump*17+glint*1.78;
    pulse.intensity=choice(16+14*C(2.36*t),14+7*S(t*1.89),16+S(t*9),13);
    pulse.position.x=4*S(t*choice(.41,.107,.063,.047));
    for(const f of anim)f(t,hit,index,age,answers);
    screen.copy(p).project(camera);
    return {x:(screen.x+1)*.5,y:(1-screen.y)*.5,label:item.label};
  };
}
