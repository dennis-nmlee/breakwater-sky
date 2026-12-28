// The 12 short courses revisit the same physical stretches without radio calls.
const sortie=(()=>{
 const maps=[0,1,3,4,6,7,9,10,11,13,14,15]
 const sound=[
 [[11.9,'pass']],[[28.8,'crash']],[],[[124.3,'flyby']],[[108.5,'burst']],[],
 [[59.2,'bell'],[60.65,'bell']],[[70.1,'sand']],[],[[64.3,'crane'],[80.4,'crane']],[[109.3,'flyby']],[[63.4,'crane']],[],
 [[65.8,'crane'],[194,'break']],[[162,'crash']],[[210,'burst']]]
 const offsets=[0,0,0,78,69,0,10,18,0,21,61,14,0,144,115,144]
 const forkAt=i=>33.2
 function build(i,arcade=false){
   if(arcade&&!maps.includes(i))return []
   const a=[]
   for(let b=0;b<5;b++){
     for(let part=0;part<2;part++){
       const n=b*2+part
       const start=arcade?offsets[i]+.45+6.52*n+(n>4?5.7:0):43.2*b+(part?(i===0&&b===3?21.35:i===0&&b===0||i===15&&b===4?27.45:20.13):!i&&!b?.58:1.15)
       const end=arcade?start+6.22:43.2*b+(part?42.83:i===0&&b===3?13.75:18.55)
       const loc=[0,4,i===15?9:8].indexOf(n)
       a.push({b,part,start,end,scene:!arcade&&loc>=0?loc:undefined,slot:(arcade?'A'+i*5+'-'+b:5*i+b)+'.'+(2+part)})
     }
   }
   return a
 }
 return {build,maps,sound,offsets,forkAt}
})()
