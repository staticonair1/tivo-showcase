'use strict';
const DEMO_EXERCISES = [
  {id:'push', name:'Push-up',category:'Push',equipment:'Floor',level:'Beginner'},
  {id:'pull',name:'Pull-up',category:'Pull',equipment:'Bar',level:'Intermediate'},
  {id:'squat',name:'Bodyweight squat',category:'Legs',equipment:'Floor',level:'Beginner'},
  {id:'mobility',name:'Shoulder mobility',category:'Mobility',equipment:'Floor',level:'Beginner'}
];
function searchExercises(query,category){
 const q=String(query??'').trim().toLowerCase();
 return DEMO_EXERCISES.filter(x=>(category==='All'||x.category===category)&&[x.name,x.category,x.equipment,x.level].some(v=>v.toLowerCase().includes(q)));
}
function portionEnergy(kcalPerPortion,amount){
 if(!Number.isFinite(amount)||amount<=0||amount>100)throw new RangeError('Choose a quantity between 0 and 100.');
 if(kcalPerPortion===null)return null;
 if(!Number.isFinite(kcalPerPortion)||kcalPerPortion<0)throw new RangeError('Invalid sample energy.');
 return Math.round(kcalPerPortion*amount*10)/10;
}
function remainingSeconds(end,now){return Math.max(0,Math.ceil((end-now)/1000));}
function summarizeEntries(entries){
 return {known:Math.round(entries.reduce((n,x)=>n+(x.energy===null?0:x.energy),0)*10)/10,unknown:entries.filter(x=>x.energy===null).length};
}
if(typeof module!=='undefined'&&module.exports)module.exports={searchExercises,portionEnergy,remainingSeconds,summarizeEntries};