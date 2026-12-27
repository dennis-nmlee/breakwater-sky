/* Sky Patrol. Baked aluminium, steel and hot glass. Dimensions in half-spans.
   Batches are per articulated component. Only the poses are instance data. */
function makeMachines(T) {
  const {cos,sin,PI,max,min,abs,hypot}=Math, circle=PI*2
  const steel=0x475667,ice=0xe4eff6,bright=0x94a8b7,deep=0x1d2531,black=0x080e1b,red=0xdb2516,
    flame=0xff3e0d,gold=0xff920b,white=0xfffae1,iron=0x2c3541,plum=0x642532
  const titanium=0x627f92,chromium=0xa7d5dd,crimson=0xa21915,marine=0x194153
  const surface=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false,toneMapped:false})
  const forms=new Map(),paint=new Map(),hot=new Map(),burnt=new Map()
  const color=c=>{if(!paint.has(c))paint.set(c,new T.Color(c));return paint.get(c)}
  function build(type) {
    const parts=[]
    let pos=[],col=[],idx=[]
    const quat=new T.Quaternion(),zAxis=new T.Vector3(0,0,1)
    function part(joint='',x=0,y=0,z=0,sign=1,tilt=0){
      if(!pos.length)return
      const g=new T.BufferGeometry()
      g.setIndex(idx)
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
      g.setAttribute('color',new T.Float32BufferAttribute(col,3))
      g.computeBoundingSphere()
      parts.push({g,joint,x,y,z,sign,tilt})
      pos=[];col=[];idx=[]
    }
    function face(points,c,v=1){
      const n=pos.length/3,a=color(c)
      for(const p of points){pos.push(p[0],p[1],p[2]);col.push(a.r*v,a.g*v,a.b*v)}
      for(let j=2;j<points.length;j++)idx.push(n,n+j-1,n+j)
    }
    // Plate outlines are convex. Each edge has an independently shaded chamfer.
    function plate(P,z,thick,c,trim=.013,base=iron,light=1){
      const n=P.length,X=P.reduce((s,a)=>a[0]+s,0)/n,Y=P.reduce((s,a)=>a[1]+s,0)/n
      const a=P.map(([x,y,b=0])=>[x,y,z+b-thick]),b=P.map(([x,y,d=0])=>[x,y,z+d-trim])
      const f=P.map(([x,y,d=0])=>[x+(X-x)*min(.27,trim/max(.001,abs(x-X))),y+(Y-y)*min(.27,trim/max(.001,abs(y-Y))),z+d])
      face(f,c,light);face(a,base,.43)
      for(let i=0;i<n;i++){
        let j=(i+1)%n,dx=.5*(a[j][0]+a[i][0])-X,dy=.5*(a[j][1]+a[i][1])-Y
        const k=(dy-.42*dx)/max(.004,hypot(dx,dy))
        face([a[i],a[j],b[j],b[i]],base,.62+.44*k)
        if(trim)face([b[i],b[j],f[j],f[i]],k>.35?bright:c,.81+.68*k)
      }
    }
    function box(x,y,z,w,h,t,c,bevel=0,base=c){
      w/=2;h/=2
      plate([[x-w,y-h],[x+w,y-h],[x+w,y+h],[x-w,y+h]],z,t,c,bevel,base)
    }
    function tab(x,y,z,w,h,c){
      w/=2;h/=2;face([[x-w,y-h,z],[x+w,y-h,z],[x+w,y+h,z],[x-w,y+h,z]],c)
    }
    function strut(x,y,u,v,z,r,t,c,d=0,b=c) {
      const len=hypot(v-y,u-x)||1,j=(y-v)*r*.5/len,k=(u-x)*r*.5/len
      plate([[x-j,y-k],[u-j,v-k,d],[u+j,v+k,d],[x+j,y+k]],z,t,c,0,b)
    }
    // The profile is swept around an arbitrary axis. Each entry describes the
    // axial position, radius, finish to use on the approaching surface and glow.
    function lathe(x,y,z,profile,n=10,ax=0,ay=0,az=1,sx=1,sy=1,phase=0){
      quat.setFromUnitVectors(zAxis,new T.Vector3(ax,ay,az).normalize())
      let last
      for(const [u,r,c,l=0] of profile){
        const rim=[]
        for(let i=0;i<n;i++){
          const a=i*circle/n+phase,p=new T.Vector3(r*cos(a)*sx,r*sin(a)*sy,u).applyQuaternion(quat)
          rim.push([x+p.x,y+p.y,z+p.z])
        }
        if(last)for(let i=0;i<n;i++){
          let j=(i+1)%n,a=(i+.5)*circle/n+phase
          const f=l||.64+.33*sin(a-.5)+.37*max(0,cos(a*3+1))**6
          face(r===0?[last[i],last[j],rim[i]]:[last[i],last[j],rim[j],rim[i]],c,f)
        }
        last=rim
      }
    }
    // Furnace glass has distinct ceramic lip, warning stripe and white filament.
    function iris(x,y,z,r,w=1,h=1,n=12){
      lathe(x,y,z,[[-.71*r,r],[-.3*r,1.02*r,iron],[-.16*r,.88*r,bright],[-.15*r,.75*r,black,1],[-.06*r,.63*r,red,1],[0,.43*r,flame,1],[.025*r,.31*r,gold,1],[.04*r,0,white,1]],n,0,0,1,w,h,PI/n)
    }
    function slit(x,y,z,w,h,n=8){
      lathe(x,y,z,[[-.242,1],[-.123,1,deep],[-.06,.94,bright],[-.04,.86,black,1],[-.03,.75,crimson],[-.013,.59,red,1],[0,.38,flame,1],[.01,.23,gold,1],[.012,0,white,1]],n,0,0,1,w,h,PI/n)
      tab(x-.035*w,y,z+.016,w*.94,h*.125,white)
      face([[x-.51*w,y+.29*h,z+.003],[x-.34*w,y+.46*h,z+.003],[x+.24*w,y+.405*h,z+.003]],0xff9550)
    }
    function fan(x,y,z,r,side,amount=1){
      for(let j=0;j<8;j++){
        const a=j*circle/8
        const p=(l,k)=>[l*r*cos(a+k),l*r*sin(a+k)]
        face([[...p(.12,0),0],[...p(.97,.24),0],[...p(.95,.43),0],[...p(.12,.9),0]],j%3?steel:bright)
        face([[...p(.12,.72),.002],[...p(.95,.43),.002],[...p(.87,.68),0]],deep)
      }
      lathe(0,0,0,[[0,.26*r],[.03,.18*r,steel],[.034,0,ice,1]],7)
      part('rotor',x,y,z,side,amount)
    }
    function cannon(x,y,z,r) {
      lathe(x,y,z,[[-.4,r],[-.11,r,steel],[-.09,r*1.08,iron],[-.024,r*1.08,black],[0,r*.75,bright],[0,r*.52,flame,1],[.003,0,black,1]],7)
    }
    function repeater(x,y,z,r){
      lathe(x,y,z,[[-.44,r],[-.22,r,iron],[-.213,1.04*r,bright],[-.102,.99*r,steel],[-.089,1.09*r,red],[-.035,1.05*r,deep],[-.03,.9*r,bright],[-.028,0,iron,1]],8)
      for(let j=0;j<3;j++){
        const a=j*circle/3+PI*.5
        lathe(x+.472*r*cos(a),y+.472*r*sin(a),z,[[-.035,.422*r],[.041,.4*r,titanium],[.042,.303*r,black],[.043,0,j?flame:black,1]],6)
      }
    }
    function shell(w,h,z,t,cap=steel){
      plate([[-w,-h*.38],[-w*.6,-h],[w*.6,-h],[w,-h*.38],[w,h*.44],[w*.55,h],[-w*.55,h],[-w,h*.44]],z,t,cap,.045,deep)
    }
    const both=f=>{f(-1);f(1)}
    function fins(n,style){
      for(let j=0;j<n;j++){
        const a=(j+(style?0:.5))*circle/n
        let p=(r,k,b)=>[r*cos(a+k),r*sin(a+k)*.746,b]
        const spike=j%2===0
        const R=style?.91:(spike?.99:.83)
        plate([p(.31,-.18,0),p(.58,-.16,-.05),p(R,-.04,-.13),p(R,.036,-.13),p(.53,.15,-.02),p(.31,.18,0)],0,.16,spike?steel:deep,.02)
        face([p(.55,-.07,.025),p(R-.04,0,-.09),p(.55,.075,.025)],style?gold:flame)
      }
    }
    function jewel(r,z) {
      iris(0,0,z,r)
      both(d=>{tab(.71*r*d,0,z,.21*r,.08*r,flame)})
    }
    function rangefinder(x,y,z,r,s){
      lathe(x,y,z,[[-.4,r],[-.1,r,deep],[-.04,.85*r,bright],[-.018,.66*r,black,1],[0,.58*r,red,1],[.02,.30*r,gold,1],[.026,0,white,1]],8,0,0,1,s,.73)
    }
    switch(type){
      case 'mine':
        fins(10,0)
        // Tilted vanes alternate in front and behind a dark magnetic ball.
        lathe(0,0,0,[[-.42,.14],[-.22,.46,deep],[.05,.54,steel],[.26,.46,iron],[.33,.39,black]],12)
        for(let j=0;j<8;j++){
          let a=j*PI/4
          lathe(.43*cos(a),.43*sin(a),.23,[[0,.075],[.11,.059,steel],[.14,0,flame,1]],5)
        }
        part('spikes')
        jewel(.347,.5)
        for(let j=0;j<6;j++){
          let a=j*PI/3,p=(r,b)=>[r*cos(a+b),r*sin(a+b),.514]
          face([p(.336,-.134),p(.241,0),p(.336,.134)],j%2?gold:bright)
        }
        break
      case 'pod':
        shell(.43,.27,.13,.51,deep)
        both(d=>{
          // Hanging burst tanks with recessed caps, red pressure bands and pipes.
          lathe(.613*d,-.04,0,[[-.52,.16],[-.43,.25,deep],[-.37,.25,bright],[-.36,.225,plum],[-.29,.225,red],[-.045,.235,0xd05420],[0,.246,iron],[.19,.24,0xf56722],[.22,.235,white],[.33,.215,red],[.36,.25,steel],[.42,.25,iron],[.52,.157,bright],[.52,0,black,1]],8,0,1,0)
          box(.61*d,0,.249,.17,.22,.09,iron,.018)
          for(let j=0;j<3;j++)tab(.61*d,.07-.06*j,.254,.105,.027,gold)
          for(let j=-2;j<=2;j++){
            const tx=.612*d+.061*j,tz=.246-.0098*j*j
            face([[tx-.023,-.26,tz],[tx+.023,-.18,tz],[tx+.051,-.18,tz],[tx+.012,-.26,tz]],iron)
          }
          box(.88*d,.0,0,.12,.26,.29,deep)
          strut(.43*d,.34,.22*d,.51,.08,.063,.13,ice)
          strut(.42*d,-.42,.22*d,-.54,.08,.061,.13,bright)
        })
        box(0,.49,.11,.49,.068,.2,steel)
        box(0,-.52,.11,.48,.074,.2,steel)
        box(0,0,.14,.65,.825,.34,steel,.033)
        for(let j=-1;j<=1;j++)both(d=>tab(.121*j,.331*d,.147,.093,.042,black))
        iris(0,0,.43,.318,.97,.95,7)
        part()
        both(d=>{box(0,0,.014,.53,.042,.11,bright);box(0,0,0,.084,.048,.48,deep);part('prop',.625*d,.543,0,d)})
        break
      case 'wing':
        both(d=>{
          plate([[.084*d,.24,.19],[.95*d,.32,-.49],[1*d,.17,-.57],[.45*d,-.11,-.09],[.17*d,-.12,.11]],0,.14,bright,.029,steel)
          plate([[.27*d,.11,.1],[.82*d,.219,-.36],[.41*d,-.03,.03]],.029,.047,deep,.01)
          strut(.77*d,.285,.92*d,.298,-.274,.052,.04,red,-.11)
          plate([[.21*d,.114],[.37*d,.51],[.44*d,.54],[.42*d,.106]],-.28,.21,red,.018,iron)
          plate([[.15*d,-.05],[.63*d,-.18],[.71*d,-.3],[.29*d,-.256]],-.19,.17,steel)
          cannon(.461*d,-.156,.065,.105)
          plate([[.211*d,.013],[.634*d,.147,-.21],[.421*d,-.068,-.14],[.24*d,-.143]],.15,.12,iron,.006)
          for(let k=0;k<3;k++)strut((.273+.051*k)*d,.034,(.292+.044*k)*d,-.069,.17-.027*k,.018,.015,bright)
          plate([[.267*d,.037],[.527*d,.064,-.163],[.293*d,.148]],.115,.08,steel)
        })
        shell(.242,.219,.341,.88,black)
        plate([[-.19,.019],[0,-.363],[.19,.019],[0,.15]],.39,.24,steel,.04)
        slit(0,.09,.621,.227,.154)
        both(d=>strut(.138*d,-.012,.068*d,-.193,.381,.047,.058,bright,.075))
        part()
        both(d=>{plate([[0,0],[.25*d,.072],[.23*d,-.035],[0,-.11]],0,.14,red);part('flap',d*.69,.157,-.49,d)})
        break
      case 'dart':
        // Forward canards and a circular induction collar behind the nose.
        lathe(0,0,0,[[-.83,.178],[-.52,.32,white],[-.391,.344,red],[-.141,.37,ice],[.04,.376,iron],[.075,.424,steel],[.105,.389,red,1],[.113,.365,crimson],[.351,.344,bright],[.479,.309,white],[.546,.283,red],[.594,.242,black]],12)
        iris(0,0,.705,.236,1,1,9)
        part()
        for(let j=0;j<4;j++){
          const a=j*PI/2+.57
          const p=(r,b,z)=>[r*cos(a+b),r*sin(a+b)*.8,z]
          plate([p(.238,-.41,.08),p(.852,-.183,-.421),p(1.12,-.011,-.607),p(1.09,.093,-.591),p(.242,.29,.081)],0,.179,ice,.024,deep)
          face([p(.46,-.121,.017),p(1.074,.024,-.494),p(.44,.199,.023)],red)
          plate([p(.24,-.33,.47),p(.603,-.083,.26),p(.614,.101,.23),p(.25,.22,.45)],0,.16,red,.012)
          face([p(.524,-.096,.318),p(.6,.01,.278),p(.524,.08,.318)],gold)
        }
        part('canards')
        break
      case 'jammer':
        shell(.258,.292,.12,.47,bright)
        box(0,.376,.0,.117,.29,.18,deep)
        both(d=>{
          strut(.12*d,.03,.82*d,.11,0,.106,.14,steel)
          strut(.41*d,-.025,.55*d,-.43,.06,.05,.07,bright)
          box(.55*d,-.43,.09,.067,.135,.1,red)
          plate([[.29*d,.015],[.57*d,.159],[.91*d,.078],[.94*d,-.15],[.32*d,-.137]],.13,.19,deep,.018)
          for(let j=0;j<4;j++)box((.48+.12*j)*d,-.022,.15,.035,.147,.06,j%3?bright:gold)
        })
        slit(0,-.057,.356,.315,.245,6)
        part()
        lathe(0,0,0,[[-.089,.64],[-.023,.98,iron],[.026,.99,red],[.096,.56,ice],[.129,.09,bright],[.13,0,steel]],16,0,1,.165,1,.78)
        for(let j=0;j<12;j++){
          const a=j*PI/6
          box(.973*cos(a),.125*sin(a),-.736*sin(a),.077,.086,.069,j%3?gold:black)
        }
        part('radar',0,.454,0)
        break
      case 'mite':
        lathe(0,0,0,[[-.48,.19],[-.25,.36,deep],[.05,.45,bright],[.214,.369,deep],[.28,.288,black]],10,0,0,1,.98,.84)
        rangefinder(0,.042,.446,.205,1.018)
        both(d=>{
          rangefinder(.239*d,.026,.39,.106,.843)
          plate([[.203*d,-.077],[.189*d,-.292,.08],[.072*d,-.42,.14],[.106*d,-.239,.11],[.08*d,-.099]],.23,.064,bright,.013)
          strut(.129*d,.194,.322*d,.133,.284,.056,.079,titanium,.034)
        })
        part()
        both(d=>{
          for(let j=0;j<3;j++){
            const h=.31-j*.25,z=.04-.125*j
            strut(.036*d,0,.39*d,h,z,.11,.121,iron,.1)
            strut(.391*d,h,.644*d,h-.25+.157*(1-j),z+.1,.07,.09,bright,.206)
            strut(.645*d,h-.25+.157*(1-j),.706*d,h-.44+.19*(1-j),z+.29,.046,.052,black,.094)
            box(.399*d,h,z+.149,.138,.126,.119,red,.017)
            tab(.399*d,h,z+.153,.055,.052,gold)
          }
          part('limbs',d*.257,.045,0,d)
        })
        break
      case 'eye':
        lathe(0,0,0,[[-.54,.15],[-.39,.4,black],[-.21,.563,steel],[.13,.594,deep],[.32,.46,iron],[.372,.355,black]],14)
        both(d=>{
          strut(.43*d,.04,.91*d,.247,-.02,.127,.18,iron)
          box(.894*d,.24,.06,.073,.291,.194,red,.013)
          lathe(.714*d,.134,0,[[-.173,.102],[-.128,.139,steel],[.047,.145,deep],[.107,.126,bright],[.134,.085,iron],[.136,0,red,1]],8)
        })
        part()
        for(let j=0;j<14;j++){
          const a=j*circle/14
          const p=(r,k)=>[r*cos(a+k),r*sin(a+k),0]
          face([p(.512,-.05),p(.469,-.05),p(.469,.09),p(.512,.09)],j%3?flame:gold)
        }
        part('spin',0,0,.337)
        iris(0,0,.216,.391,1.01,1,16)
        face([[-.204,.121,.229],[-.103,.196,.229],[.069,.174,.229],[-.109,.131,.229]],0xffb058)
        part('gaze',0,0,.369)
        break
      case 'nest':
        shell(.625,.299,.094,.47,iron)
        both(d=>{
          box(.668*d,0,.023,.488,.988,.53,steel,.046,deep)
          box(.671*d,.0,.058,.394,.797,.073,black)
          for(let j=-1;j<=1;j++){
            lathe(.669*d,j*.262,0,[[.071,.118],[.133,.121,bright],[.14,.101,black,1],[.15,.086,j?red:gold,1],[.175,.077,iron],[.175,.061,steel],[.189,.043,bright],[.201,0,j?red:gold,1]],6,0,0,1,1.17)
          }
          strut(.929*d,.441,.964*d,-.41,0,.06,.14,red)
          strut(.32*d,.028,.268*d,-.492,-.172,.135,.253,bright)
        })
        slit(0,0,.389,.292,.336,6)
        both(d=>{for(let j=0;j<4;j++)tab(.857*d,.306-.214*j,.077,.039,.084,ice)})
        part()
        both(d=>{
          plate([[.34*d,0],[.177*d,.171],[0,.121],[0,-.11],[.361*d,-.114]],.026,.44,bright,.024)
          tab(d*.15,-.032,.032,.239,.053,red)
          part('gate',.048*d,.389,.01,d)
        })
        break
      case 'guard':
        shell(.449,.248,.238,.67,steel)
        both(d=>{
          strut(.183*d,.02,.721*d,.192,-.169,.174,.244,iron)
          const X=.683*d
          lathe(X,.171,0,[[-.31,.217],[-.18,.324,deep],[.085,.324,iron],[.14,.286,bright],[.141,.251,flame,1],[.136,.217,black,1],[.09,0,black,1]],10)
          strut(.14*d,-.124,.57*d,-.279,0,.162,.321,deep)
          plate([[.175*d,.125],[.231*d,.415],[.351*d,.446],[.329*d,.124]],-.117,.193,steel,.024)
          strut(.209*d,.308,.339*d,.344,-.082,.054,.049,red)
          plate([[.196*d,-.086],[.311*d,-.228],[.226*d,-.329],[.121*d,-.275]],.236,.262,bright,.018)
          for(let j=0;j<3;j++)tab(.259*d,.131-.062*j,.277,.097,.032,gold)
        })
        slit(0,.016,.489,.37,.192)
        strut(-.169,.208,.169,.208,.306,.065,.19,iron)
        tab(0,.208,.309,.168,.023,red)
        part()
        both(d=>{
          fan(.683*d,.171,.155,.221,d)
          box(0,0,.121,.305,.214,.338,steel,.022,deep)
          repeater(0,0,.39,.147)
          part('guns',.503*d,-.29,.05,d)
        })
        break
      case 'serpent':
        shell(.346,.299,.166,.64,deep)
        both(d=>{
          plate([[d*.134,.03],[d*.294,.372],[d*.509,.441],[d*.352,.073]],.198,.143,ice,.02)
          plate([[d*.183,.287],[d*.44,.61],[d*.562,.622],[d*.364,.261]],.024,.27,red,.012)
          plate([[.273*d,-.081],[.251*d,-.364,.134],[.097*d,-.553,.159],[.155*d,-.29,.176],[.116*d,-.099]],.244,.102,bright,.02,deep)
          plate([[.25*d,-.071],[.369*d,-.224,.117],[.257*d,-.377,.176],[.174*d,-.168,.125]],.186,.155,titanium,.014)
          rangefinder(.243*d,-.172,.437,.103,.87)
          strut(.241*d,.209,.35*d,.364,.262,.069,.029,crimson)
          lathe(.394*d,.147,-.112,[[-.142,.115],[.156,.144,iron],[.195,.142,bright],[.198,.099,black],[.201,0,red,1]],8)
        })
        slit(0,0,.546,.237,.33,6)
        for(let j=0;j<3;j++)both(d=>tab(.058*d,.238-.224*j,.541,.039,.032,white))
        part()
        both(d=>{
          for(let j=0;j<4;j++){
            const X=(.387+.171*j)*d,Y=.04-j*.085
            plate([[-d*.147,.165],[d*.075,.236],[d*.146,-.146],[d*.044,-.394],[-d*.061,-.116]],0,.262,j===3?crimson:marine,.023)
            plate([[-d*.132,.165],[d*.077,.246],[d*.126,.01],[d*.012,-.134],[-d*.081,-.037]],.075,.096,j===3?red:titanium,.012)
            plate([[d*.017,-.202],[d*.115,-.079],[d*.066,-.327]],.032,.084,chromium,.006)
            lathe(.014*d,.127,.074,[[0,.074],[.052,.068,bright],[.056,.046,black],[.061,0,j%2?gold:flame,1]],6)
            for(let k=0;k<2;k++)strut(-.026*d,.028-.058*k,.082*d,.074-.058*k,.087,.031,.019,j===3?ice:gold)
            part('spine'+j,X,Y,-.067*j,d)
          }
        })
        break
      case 'king':
        // Harbor command chassis flanked by nested rotating turbine rings.
        shell(.483,.308,.179,.591,steel)
        both(d=>{
          plate([[.17*d,.023],[.19*d,.295],[.395*d,.656],[.52*d,.528],[.422*d,.19]],.069,.42,bright,.032)
          strut(.258*d,.361,.403*d,.586,.082,.054,.044,red)
          strut(.313*d,-.052,.59*d,-.375,.04,.21,.34,steel)
          const X=.682*d
          box(X,.472,0,.106,.3,.254,red,.018)
          box(X,.606,.03,.076,.17,.12,bright,.019)
          for(let j=0;j<3;j++)tab(.265*d,.215-.072*j,.19,.124,.039,flame)
          cannon(.213*d,-.298,.354,.094)
          plate([[.381*d,-.103],[.475*d,.014],[.471*d,-.356],[.323*d,-.469]],.148,.22,crimson,.013)
          strut(.435*d,-.116,.371*d,-.328,.166,.031,.044,gold)
          plate([[.161*d,.196],[.09*d,.299],[.037*d,.624],[.142*d,.55],[.219*d,.261]],.014,.221,iron,.013)
          for(let j=0;j<3;j++)tab((.139-.015*j)*d,.355+.061*j,.022,.094,.027,red)
        })
        lathe(0,0,0,[[.121,.364],[.272,.368,deep],[.354,.345,iron],[.355,.305,red,1],[.36,0,black]],16)
        slit(0,.005,.538,.287,.295,9)
        part()
        both(d=>{
          const X=.682*d
          lathe(0,0,0,[[-.369,.148],[-.12,.353,deep],[.109,.36,bright],[.163,.327,iron],[.167,.28,gold,1],[.168,.228,black,1],[.176,0,deep]],12,0,0,1,.873,1.18)
          for(let j=0;j<4;j++){
            const a=PI/4+j*PI/2,x=.269*cos(a),y=.36*sin(a)
            box(x,y,.166,.059,.059,.082,bright)
            tab(x,y,.167,.032,.032,iron)
          }
          part('turbine',X,.033,0,d)
          fan(X,.033,.198,.211,d,1.15)
          box(0,0,.11,.346,.276,.414,iron,.021)
          box(0,0,.121,.241,.179,.439,steel,.011)
          both(k=>cannon(.094*k,0,.392,.087))
          part('guns',.594*d,-.449,.039,d)
        })
        for(let j=0;j<16;j++){
          const a=j*PI/8,p=(r,b)=>[r*cos(a+b),r*sin(a+b),0]
          plate([p(.29,-.112),p(.384,-.135),p(.41,.109),p(.303,.136)],.021,.103,j%2?bright:red,.011)
        }
        part('spin',0,0,.357)
        break
      default: // Interceptor. Split dihedral wings and independently vectored pods.
        shell(.309,.235,.127,.593,ice)
        both(d=>{
          strut(.105*d,-.073,.264*d,-.439,.077,.091,.234,deep)
          strut(.176*d,.159,.288*d,.481,-.156,.06,.11,red)
        })
        iris(0,0,.435,.271,.983,.936,10)
        both(d=>{
          plate([[.069*d,.119],[.182*d,.044],[.279*d,.169],[.233*d,.264]],.367,.257,steel,.014)
          strut(.118*d,.156,.223*d,.192,.372,.028,.044,bright,.003)
          plate([[.11*d,-.131],[.305*d,-.266],[.212*d,-.411],[.107*d,-.281]],.137,.201,steel,.014)
          for(let k=0;k<2;k++)strut(.166*d,-.253-.055*k,.236*d,-.223-.055*k,.155,.026,.017,gold)
        })
        part()
        both(d=>{
          plate([[0,.117,-.04],[.562*d,.374,-.203],[.738*d,.396,-.302],[.55*d,.04,-.126],[.13*d,-.135,0]],.053,.161,bright,.023)
          strut(.14*d,.107,.595*d,.32,-.002,.069,.063,red,-.169)
          plate([[0,-.03],[.131*d,-.204],[.567*d,-.336,-.14],[.34*d,-.04]],0,.148,deep,.017)
          lathe(.332*d,0,0,[[-.467,.088],[-.366,.172,deep],[.12,.172,steel],[.201,.139,bright],[.207,.112,black,1],[.209,.086,red,1],[.222,.063,iron],[.231,0,black]],8)
          for(let j=0;j<3;j++)tab(.334*d,.046-.044*j,.234,.126,.018,flame)
          for(let j=0;j<3;j++)strut((.469+.048*j)*d,.209+.017*j,(.503+.044*j)*d,.284+.02*j,-.073-.02*j,.022,.033,deep,-.02)
          plate([[.081*d,-.077],[.191*d,-.254],[.562*d,-.304,-.103],[.264*d,-.126]],.03,.04,titanium,.012)
          part('vector',.244*d,0,0,d)
        })
    }
    part()
    return parts
  }
  // Preserve instance isolation between simultaneous targets. Damage variants
  // keep the vertex and index buffers shared with the pristine part.
  function damage(g,scorched=false){
    const cache=scorched?burnt:hot
    if(cache.has(g))return cache.get(g)
    const f=new T.BufferGeometry(),c=g.attributes.color.array,a=new Float32Array(c.length)
    for(let k=0;k<c.length;k+=3){
      if(scorched){
        const ember=c[k]>.75&&c[k+2]<.22
        a[k]=ember?.39:.009+c[k]*.149
        a[k+1]=.008+c[k+1]*(ember?.017:.123)
        a[k+2]=.008+c[k+2]*.123
      }else{
        a[k]=1;a[k+1]=.195+c[k+1]*.801;a[k+2]=.027+c[k+2]*.481
      }
    }
    f.setAttribute('position',g.attributes.position);f.setAttribute('color',new T.Float32BufferAttribute(a,3))
    f.setIndex(g.index);f.boundingSphere=g.boundingSphere
    cache.set(g,f);return f
  }
  function create(kind){
    if(!forms.has(kind))forms.set(kind,build(kind))
    const obj=new T.Group()
    obj.name=kind
    for(const part of forms.get(kind)){
      const m=new T.Mesh(part.g,surface)
      m.position.set(part.x,part.y,part.z)
      m.userData=part;obj.add(m)
    }
    return obj
  }
  function pose(obj,t,bank=0,hurt=0,health=1,engines){
    const f=max(0,min(1,hurt)),wear=1-health
    for(const m of obj.children){
      const {g,joint,x,y,z,sign:d,tilt}=m.userData
      const broken=joint&&joint!=='spin'&&engines&&engines[d<0?0:1]===0
      m.geometry=f>.48?damage(g):broken?damage(g,true):g
      switch(joint){
        case 'spin':m.rotation.z=t*(obj.name==='king'?-1.21:.83);break
        case 'canards':m.rotation.z=.22*sin(3*t)+.069*bank;break
        case 'spikes':m.rotation.z=.31*sin(2.09*t);break
        case 'turbine':m.rotation.z=broken?.12*d:0;m.position.y=y-(broken?.058:0);break
        case 'rotor':
          m.rotation.z=d*(broken?.22*sin(7*t):t*18);m.scale.y=tilt
          m.rotation.x=broken?-.56:0;m.position.y=y-(broken?.106:0)
          break
        case 'prop':m.rotation.y=d*t*23;m.rotation.x=.34+bank*.2;break
        case 'flap':m.rotation.x=.15+.24*sin(t*5)+.36*d*bank;break
        case 'gate':m.position.x=x+d*(.043+.042*sin(3*t)+.039*wear);break
        case 'limbs':m.rotation.z=d*.15*cos(t*8+d);m.rotation.y=.17*sin(t*3+d);break
        case 'guns':m.rotation.y=.177*sin(t*3+d*.4)-bank*.21;m.rotation.x=broken?.86:.14*cos(t*3);m.position.z=z-.156*f;break
        case 'vector':m.rotation.z=d*(.111*sin(t*4)+.097*wear)+bank*.2;m.rotation.x=.143*cos(t*5+d);break
        case 'gaze':m.position.x=.074*sin(2.4*t);m.position.y=.054*cos(3.1*t);break
        case 'radar':m.rotation.y=t*1.83;m.rotation.z=bank*.14;break
        default:if(joint.startsWith('spine')){
          const n=+joint[5],q=t*3.8-n*.69
          m.visible=!broken||n<3
          m.rotation.z=d*(broken?-.3+.06*cos(q):.186*cos(q))
          m.position.y=y+(broken?-.056*n+.031*sin(q):.177*sin(q));m.position.z=z+.064*sin(q+1.57)
        }
      }
    }
    return obj
  }
  function dispose(){
    for(const p of forms.values())for(const f of p)f.g.dispose()
    for(const f of hot.values())f.dispose()
    for(const f of burnt.values())f.dispose()
    paint.clear();forms.clear();hot.clear();burnt.clear();surface.dispose()
  }
  return {create,pose,dispose}
}
