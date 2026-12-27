/* Rescue dispatch. Times are in simulation seconds. Each strip describes one
   location and each four-character group follows one story beat. */
const sortie=(()=>{
 const layouts=['bser breb sder rseb brsr','erbs bers rsrd ebrs drsr','','bsbe ersd bedb srbs dsbe','seds rbre ebse dses bdsb','','breb srsr redr ebsr dsbe','bebs esbr dsrs rseb sdbs','','besb ebrs desd rsbe dbds','besr sbds ebre bded sdbr','esbr sber bsre bedb drsb','','esbe rder besd sdbe ebre','bere bres sder esbd breb','srsr brds rbre ersr srer']
 const cue={b:'boost',s:'scan',e:'evade',r:'rescue',d:'drop',z:'zoom'}
 const sound=[
 [[11.9,'pass']],[[28.8,'crash']],[],[[124.3,'flyby']],[[108.5,'burst']],[],
 [[59.2,'bell'],[60.65,'bell']],[[70.1,'sand']],[],[[64.3,'crane']],[[109.3,'flyby']],[[63.4,'crane']],[],
 [[65.8,'crane'],[194,'break']],[[162,'crash']],[[210,'burst']]]
 const maps=layouts.flatMap((v,i)=>v?[i]:[])
 const offsets=[0,0,0,78,69,0,10,18,0,21,61,14,0,144,115,144]
 const windows=[
 [[4.4,9.7],[11.6,16.6],[30.3,34.6],[36.2,42.2]],
 [[5.2,10.6],[12,16.7],[29.9,35.6],[37.1,41.5]],
 [[4.7,8.8],[10.5,16.75],[30.2,33.9],[35.1,41.6]],
 [[5.35,11.25],[12.8,16.4],[30.2,35.7],[37.8,42.6]],
 [[4.65,10.2],[11.7,16.6],[30.4,34.6],[35.75,42.5]]]
 // Each time trial uses a different rhythm. Digits weight the beats
 // between the opening, the tactical split and the finish.
 // 1+3, 2+2 and 3+1 action cuts place the radio between different hazards.
 const shifts=[[0,-6,5,0,-6],[5,0,-6,5,0],[],[-6,5,-6,0,5],[0,5,0,-6,5],[],[-6,0,5,-6,0],[5,-6,-6,5,0],[],[5,0,-6,0,5],[-6,5,0,5,-6],[5,-6,5,0,-6],[],[0,-6,5,5,-6],[-6,5,0,-6,5],[5,-6,5,-6,0]]
 const shift=(i,b)=>shifts[i]?.[b]||0
 const rhythms=['4544344','6633335','','3345566','5352535','','5523543','4356532','','3642634','4456332','6234425','','3446253','2534266','6534353']
 const returns=['56544333','35445336','','45543443','64334632','','33554345','53452256','','64633343','63442543','33355534','','43445463','33254653','65443432']
 const splits=[31,28.5,0,34.6,32.2,0,30.5,32.7,0,31.6,30.2,29.8,0,34.1,33.4,32.9]
 const forkAt=i=>splits[i]
 function interval(i,j){
  const leg=j>=7,split=forkAt(i),weights=Array.from((leg?returns:rhythms)[i],v=>Number(v)+4)
  const a=leg?split+5.95:1.85,b=leg?71.25:split-.07,n=leg?j-7:j
  const step=(b-a)/weights.reduce((x,y)=>x+y,0)
  const lo=a+step*weights.slice(0,n).reduce((x,y)=>x+y,0)
  return [offsets[i]+lo,offsets[i]+lo+step*weights[n]-.61]
 }
 function build(i,arcade=false){
  const tab=[],start=arcade?offsets[i]:0,room=!layouts[i]
  for(let b=0;b<(arcade?1:5);b++){
   let code=room?'zz':layouts[i].split(' ')[b],scheme=(3*i+2*b+(b%2)*i)%5
   if(arcade)code=layouts[i].replace(/ /g,'').slice(0,15)
   for(let j=0;j<code.length;j++){
    let kind=cue[code[j]],k=i*5+b,step=43.2*b
    let [lo,hi]=arcade?interval(i,j):room?[[5.45,10],[29.35,34.4]][j]:windows[scheme][j]
    if(!arcade&&!room){
     if(!i&&!b&&!j){lo=2.15;hi=6.9}
     else if(!i&&!b&&j===1){lo=7.44;hi=15.55}
     else if(shift(i,b)<0){[lo,hi]=[[5.15,10.95],[23.15,28.48],[29.5,34.7],[36.12,42.65]][j]}
     else if(shift(i,b)>0){[lo,hi]=[[5.15,9.72],[10.42,15.12],[16.05,21.94],[34.1,42.2]][j]}
     else if(i===15&&b===4&&j>=2){[lo,hi]=j===2?[29.42,35.63]:[36.42,41.45]}
     else {lo+=.25*Math.sin(7*k+3*j);hi-=.23*Math.cos(13*k-8*j)}
    }
    let number=arcade?j:k*4+j
    let total=room||kind==='evade'||kind==='drop'||(!arcade&&k===0)||(!arcade&&j===0&&!b)?1:
      (arcade?j>=9&&j%2===0:hi-lo>5.2&&i>=6&&number%3===0)?3:
      (arcade?(j>0&&j%4!==1):(k+j+i)%4!==0)?2:1
    if(!arcade&&!i&&!b&&j===1)total=2
    tab.push({slot:(arcade?'A'+i:k)+'.'+j,start:step+lo,end:step+hi,kind,total,j,b})
   }
  }
  return tab
 }
 return {build,maps,sound,offsets,forkAt,shift}
})()
