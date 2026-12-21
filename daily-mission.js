(() => {
'use strict';
const storageKey=key+'-daily-mission-v1';
const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date());
const addDays=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+86400000*n).toISOString().slice(0,10);
const names={mistake:'数学',other:'语文',english:'英语'};
const extra={
'math-notebook-20261201-01':['26与38的和比（　）少12？','76。26＋38＝64，64＋12＝76。'],
'math-notebook-20261201-02':['3个8相加的和比（　）少7？','31。3×8＋7＝31。'],
'math-notebook-20261201-03':['42＋28＋16＝？；65－27＋13＝？','86；51。从左往右算。'],
'math-notebook-20261201-04':['用竖式计算：100－37＋18＝？','81。100－37＝63，63＋18＝81。'],
'math-notebook-20261201-05':['65＞（　）×8，最大填几？','8。8×8＝64，9×8＝72。'],
'math-notebook-20261201-06':['一盒蜡笔有7支，买了3盒，又买了2支，一共有多少支？','23支。3×7＋2＝23。'],
'math-notebook-20261201-07':['有48本书，借走5本，要分给6组，每组7本，够分吗？','够分。48－5＝43，6×7＝42，还多1本。'],
'math-notebook-20261201-08':['小兔有4只，小羊是小兔的3倍多2只，小羊有几只？','14只。4×3＋2＝14。'],
'math-notebook-20261201-09':['★＋▲＋▲＝19，★＋★＋▲＋▲＋▲＝30，★和▲分别是多少？','★＝3，▲＝8。★＋▲＝11，▲＝8。'],
'math-notebook-20261201-10':['用竖式计算：95－36－36＝？','23。95－36＝59，59－36＝23。'],
'math-notebook-20261201-11':['3个4相乘的积是多少？','64。4×4×4＝64。'],
'math-notebook-20261201-12':['18比两个8相乘的积少多少？','46。8×8－18＝46。'],
'math-notebook-20261201-13':['55比两个5相乘的积多多少？','30。55－5×5＝30。'],
'math-notebook-20261201-14':['纸带连续对折两次，每小段长9厘米，原来长多少？','36厘米。4×9＝36。'],
'math-notebook-20261201-15':['小明有6颗星星，欢欢有16颗。欢欢给小明几颗，两人一样多？','5颗。差10颗，取一半。'],
'math-notebook-20261208-16':['7×3 ○ 5×4，填＞、＜或＝。','＞。21＞20。'],
'math-notebook-20261208-17':['4×6 ○ 32－8，填＞、＜或＝。','＝。两边都是24。'],
'math-notebook-20261208-18':['45－（　）＞36－7，最大填几？','15。右边29，45－15＝30。'],
'math-notebook-20261208-19':['7×（　）－4＜38，最大填几？','5。填6等于38，不符合小于。'],
'math-notebook-20261208-20':['（　）×6＋4＜47，最大填几？','7。46＜47，52＞47。'],
'math-notebook-20261208-21':['（　）×3＝6×5，括号里填几？','10。6×5＝30，10×3＝30。'],
'math-notebook-20261208-22':['一本字帖每天写7个字，写了7天还剩4个字没写，一共要写多少个字？','53个。7×7＋4＝53。'],
'math-notebook-20261208-23':['三种饮品各6元、8元、9元，满20元减5元，各买一杯需付多少元？','18元。6＋8＋9＝23，23－5＝18。'],
'english-notebook-20261208-01':['填空：He is ___ Beijing.（来自）','from。'],
'english-notebook-20261208-02':['Do you like bananas? 请给出肯定和否定的简短回答。',"Yes, I do. / No, I don't."],
'english-notebook-20261208-03':['填字母邻居：___ Mm ___','Ll、Nn。'],
'english-notebook-20261208-04':['填空：___ she have a cat? Yes, she ___ a cat.','Does；has。'],
'english-notebook-20261208-05':['规则：Walk slowly. Do not shout. 哪项不是规则？A. Walk slowly. B. Shout.','B。注意 not。'],
'english-notebook-20261208-06':["Let's ___ (sing). ___ (This / These) are my books.",'sing；These。'],
'english-notebook-20261208-07':['填字母邻居：___ Hh ___；___ p ___','Gg、Ii；o、q。'],
'english-notebook-20261208-08':['He is a ___ (good / well) singer. He sings ___. Let me ___ (help).','good；well；help。'],
'english-notebook-20261208-09':['The girl ___ (have) two ___ (pear).','has；pears。'],
'english-notebook-20261208-10':['Tom likes fish. Amy likes crabs. 判断：Amy likes fish.','False。Tom likes fish.'],
'english-notebook-20261208-11':['___ comes after winter. I have two ___ (foot).','Spring；feet。'],
'chinese-notebook-20261208-01':['选字：克服（艰／坚）难；（艰／坚）强。','艰；坚。'],
'chinese-notebook-20261208-02':['小队去公园是为了观察植物、锻炼身体。哪一项不是目的？A. 观察植物 B. 买玩具 C. 锻炼身体','B。题目问的是“不是”。'],
'chinese-notebook-20261208-03':['给“好似”和“像小鸟似的”中的“似”注音。','sì；shì。'],
'chinese-notebook-20261208-04':['选字：山（峰／蜂）；（墓／幕）布；刀（峰／锋）。','峰；幕；锋。'],
'chinese-notebook-20261208-05':['小朋友遇到挫折仍坚持远大的志向，适合用哪句关于青云之志的名言？','穷且益坚，不坠青云之志。'],
'chinese-notebook-20261208-06':['“天黑了。小明打开台灯读书。”有几句话？他为什么打开台灯？','两句；因为天黑了。'],
'chinese-notebook-20261208-07':['“月亮像一条小船。”什么被比作小船？填量词：一（　）小船。','月亮；条（或艘）。'],
'chinese-notebook-20261208-08':['“小树茁壮地成长。”茁壮更接近“健壮”还是“瘦弱”？','健壮。']
};
const gradingRules={"math-notebook-20261201-01":[["78"],["76"]],"math-notebook-20261201-02":[["42"],["31"]],"math-notebook-20261201-03":[["94","31"],["86","51"]],"math-notebook-20261201-04":[["83"],["81"]],"math-notebook-20261201-05":[["8"],["8"]],"math-notebook-20261201-06":[["29"],["23"]],"math-notebook-20261201-07":[[["够","够分","够分了","可以","是","够的"]],[["够","够分","够分了","可以","是","够的"]]],"math-notebook-20261201-08":[["23"],["14"]],"math-notebook-20261201-09":[["2","9"],["3","8"]],"math-notebook-20261201-10":[["28"],["23"]],"math-notebook-20261201-11":[["16"],["64"]],"math-notebook-20261201-12":[["29"],["46"]],"math-notebook-20261201-13":[["11"],["30"]],"math-notebook-20261201-14":[["24"],["36"]],"math-notebook-20261201-15":[["4"],["5"]],"math-notebook-20261208-16":[["<"],[">"]],"math-notebook-20261208-17":[["="],["="]],"math-notebook-20261208-18":[["12"],["15"]],"math-notebook-20261208-19":[["5"],["5"]],"math-notebook-20261208-20":[["8"],["7"]],"math-notebook-20261208-21":[["12"],["10"]],"math-notebook-20261208-22":[["47"],["53"]],"math-notebook-20261208-23":[["19"],["18"]],"english-notebook-20261208-01":[["from"],["from"]],"english-notebook-20261208-02":[["Yes, I do","No, I don't"],["Yes, I do","No, I don't"]],"english-notebook-20261208-03":[["Rr","Tt"],["Ll","Nn"]],"english-notebook-20261208-04":[["Does","has"],["Does","has"]],"english-notebook-20261208-05":[[["B","Run in the hall"]],[["B","Shout"]]],"english-notebook-20261208-06":[["play","These"],["sing","These"]],"english-notebook-20261208-07":[["Jj","Ll","u","w"],["Gg","Ii","o","q"]],"english-notebook-20261208-08":[["good","well","try"],["good","well","help"]],"english-notebook-20261208-09":[["has","apples"],["has","pears"]],"english-notebook-20261208-10":[[["F","False","错","错误","×","不正确"]],[["F","False","错","错误","×","不正确"]]],"english-notebook-20261208-11":[["Winter","teeth"],["Spring","feet"]],"chinese-notebook-20261208-01":[["艰","坚"],["艰","坚"]],"chinese-notebook-20261208-02":[[["B","提高数学成绩"]],[["B","买玩具"]]],"chinese-notebook-20261208-03":[[["shì","shi4"],["sì","si4"]],[["sì","si4"],["shì","shi4"]]],"chinese-notebook-20261208-04":[["墓","蜂","峰"],["峰","幕","锋"]],"chinese-notebook-20261208-05":[["穷且益坚，不坠青云之志"],["穷且益坚，不坠青云之志"]],"chinese-notebook-20261208-06":[[["两","2","两句","二句","2句"],["下雨","因为下雨","因为下雨了","下雨了"]],[["两","2","两句","二句","2句"],["天黑","天黑了","因为天黑","因为天黑了"]]],"chinese-notebook-20261208-07":[["白烟","股","阵"],["月亮",["条","艘"]]],"chinese-notebook-20261208-08":[["枯萎脱落"],["健壮"]]};
Object.assign(extra,{"math-notebook-20261213-24":["（　）×5＝4×15","12"],"math-notebook-20261213-25":["（　）×6－4×6＝3×6","7"],"math-notebook-20261213-26":["各空填正整数：13×5－（　）×5＝（　）×7＝（　）","6；5；35"],"math-notebook-20261213-27":["11×8－7×8＋2×8＝（　）×8＝（　）","6；48"],"math-notebook-20261213-28":["38－（　）＞32－7，最大填几？","12"],"math-notebook-20261213-29":["7×（　）－3＜39，最大填几？","5"],"math-notebook-20261213-30":["（　）×6＋5＜41，最大填几？","5"],"math-notebook-20261213-31":["63比2个7的和多多少？","49"],"math-notebook-20261213-32":["2个6的积比几少19？","55"],"math-notebook-20261213-33":["2个7的和比2个7的积少多少？","35"],"math-notebook-20261213-34":["比4个2的积少5的数是多少？","11"],"math-notebook-20261213-35":["4排座位，其中1排7个、其余3排各6个。三种算法：①4×6＋1；②4×7－1；③7＋3×6。正确的有几种？","2"],"math-notebook-20261213-36":["4条大船每条坐7人，3条小船每条坐5人，还有2人没座位，一共多少人？","45"],"math-notebook-20261213-37":["彩带对折3次，每小段5厘米，原来长多少厘米？","40"],"math-notebook-20261213-38":["绳子第一次剪去一半多4米，第二次剪去剩下的一半，最后剩6米。原来多长？","32"],"math-notebook-20261213-39":["绳子长100米，第一次用去42米，第二次比第一次少15米。比原来短了多少米？","69"]});
Object.assign(gradingRules,{"math-notebook-20261213-24":[["24"],["12"]],"math-notebook-20261213-25":[["7"],["7"]],"math-notebook-20261213-26":[["4","5","35"],["6","5","35"]],"math-notebook-20261213-27":[["6","42"],["6","48"]],"math-notebook-20261213-28":[["14"],["12"]],"math-notebook-20261213-29":[["4"],["5"]],"math-notebook-20261213-30":[["5"],["5"]],"math-notebook-20261213-31":[["59"],["49"]],"math-notebook-20261213-32":[["61"],["55"]],"math-notebook-20261213-33":[["48"],["35"]],"math-notebook-20261213-34":[["56"],["11"]],"math-notebook-20261213-35":[["3"],["2"]],"math-notebook-20261213-36":[["47"],["45"]],"math-notebook-20261213-37":[["28"],["40"]],"math-notebook-20261213-38":[["26"],["32"]],"math-notebook-20261213-39":[["58"],["69"]]});
Object.assign(extra,{"english-notebook-20261208-12":["We go to work ___ bus. We live ___ Shanghai.","by；in"],"english-notebook-20261208-13":["I'll do ___ best. (I / my)","my"],"english-notebook-20261208-14":["Can I play with you? — ___ A. Yes, I can. B. Yes, of course.","B 或 Yes, of course"],"english-notebook-20261208-15":["___ a nice picture! Let's ___ again. (What / Try)","What；try"],"english-notebook-20261208-16":["选出不同类：he / she / my / they","my"],"english-notebook-20261208-17":["I like apples. Dad likes pears. Who likes pears?","Dad 或 Father"],"english-notebook-20261213-18":["选出不同类：small / spring / tall / big","spring"],"english-notebook-20261213-19":["I ___ the birds singing. A. smell B. hear C. taste","B 或 hear"],"english-notebook-20261213-20":["They talk ___ the weather. (about / to)","about"],"english-notebook-20261213-21":["The boys have bags. ___ bags are blue. (they)","Their"],"english-notebook-20261213-22":["I like ___ days. (wind)","windy"],"english-notebook-20261213-23":["I love ___ in the sea. (swim)","swimming 或 to swim"],"english-notebook-20261213-24":["The birds are ___ (sing).","singing"],"english-notebook-20261213-25":["A rabbit sees a fox. The rabbit is afraid. Who is afraid?","The rabbit 或 rabbit"]});
Object.assign(gradingRules,{"english-notebook-20261208-12":[["for","on"],["by","in"]],"english-notebook-20261208-13":[["we","our"],["my"]],"english-notebook-20261208-14":[[["A","Yes, of course"]],[["B","Yes, of course"]]],"english-notebook-20261208-15":[["Try","What"],["What","try"]],"english-notebook-20261208-16":[["swim"],["my"]],"english-notebook-20261208-17":[[["Mum","Mom","Mother"]],[["Dad","Father"]]],"english-notebook-20261213-18":[["rainy"],["spring"]],"english-notebook-20261213-19":[[["A","see"]],[["B","hear"]]],"english-notebook-20261213-20":[["about"],["about"]],"english-notebook-20261213-21":[["Their"],["Their"]],"english-notebook-20261213-22":[["rainy"],["windy"]],"english-notebook-20261213-23":[[["smelling","to smell"]],[["swimming","to swim"]]],"english-notebook-20261213-24":[["playing"],["singing"]],"english-notebook-20261213-25":[[["happy","He is happy","It is happy"]],[["The rabbit","rabbit"]]]});
function normalized(v,caseSensitive=false){
 let t=String(v).normalize("NFKC").trim().replace(/[’‘]/g,"'").replace(/[\s,，。.!！?？、；;：:]/g,"");
 if(!caseSensitive)t=t.toLowerCase();
 if(/^[+-]?\d+(?:元钱|元|个|支|只|颗|本|厘米|米|段|人|种)?$/.test(t))t=String(Number(t.match(/^[+-]?\d+/)[0]));
 return t;
}
function matches(input,expected,caseSensitive=false){return input.length===expected.length&&expected.every((group,i)=>(Array.isArray(group)?group:[group]).some(a=>normalized(a,caseSensitive)===normalized(input[i],caseSensitive)));}
function expectedFor(p){
 const rules=gradingRules[p.id];if(!rules)return null;
 if(extra[p.id]?.[0]===p.q)return rules[1];
 const original=[...initialMathRecords,...initialEnglishRecords,...initialChineseRecords].find(r=>r.id===p.id);
 const pair=original&&splitPractice(original.practice);
 return pair&&pair[0]===p.q?rules[0]:null;
}
function fieldLabels(p,expected){
 if(p.id==='math-notebook-20261201-09')return ['★ 的值','▲ 的值'];
 if(p.id==='english-notebook-20261208-02')return ['肯定回答','否定回答'];
 return expected&&expected.length>1?expected.map((_,i)=>'第 '+(i+1)+' 空／小问'):['你的答案'];
}
function submittedText(p){return Array.isArray(p.inputs)?p.inputs.join('；'):'';}

let state={days:{},skills:{}};
let storageWarning='';
try{const x=JSON.parse(localStorage.getItem(storageKey)||'null');if(x&&x.days&&x.skills)state=x;}catch{storageWarning='无法读取此前闯关记录。';}
const root=byId('daily-mission');
let active=false,last=0,timer=null;
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(state));return true;}catch{storageWarning='本机存储不足，本次成绩可能无法保存。';return false;}}
function variantsFor(r){
 const p=splitPractice(r.practice);
 const v=[];
 if(p&&p[0]&&p[1]&&!/math-notebook-20261208-22/.test(r.id))v.push([p[0],p[1].replace(/[）)]$/,'')]);
 if(extra[r.id])v.push(extra[r.id]);
 // An explicitly separated variant is preferred over original text that may expose answers.
 return v;
}
// Rotate eligible topics by Shanghai day; recent served questions count even if unanswered.
const rotationVersion=2;
function hash(str){
 let n=2166136261;
 for(let i=0;i<str.length;i++)n=Math.imul(n^str.charCodeAt(i),16777619);
 return n>>>0;
}
function pick(date){
 const picks=[];
 const prior=Object.values(state.days).filter(x=>x.date<date&&Array.isArray(x.picks)).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,7);
 const yesterday=addDays(date,-1),lastSeen=new Map();
 for(const x of prior)for(const p of x.picks)if(!lastSeen.has(p.id))lastSeen.set(p.id,x.date);
 const timestamp=Math.floor(Date.parse(date+'T00:00:00Z')/86400000);
 for(const [type,count] of [['mistake',3],['other',1],['english',1]]){
  const pool=records.filter(r=>r.type===type&&variantsFor(r).length).sort((a,b)=>hash(a.id)-hash(b.id)||a.id.localeCompare(b.id));
  if(!pool.length)continue;
  const offset=(timestamp*count)%pool.length;
  const rotated=pool.slice(offset).concat(pool.slice(0,offset)).map((r,index)=>({r,index}));
  const tier=r=>{
   const seen=lastSeen.get(r.id)||'',skill=state.skills[r.id];
   if(seen===yesterday)return 3;
   if(skill?.due<=date&&skill.streak===0)return 0;
   if(!seen)return 1;
   return 2;
  };
  rotated.sort((a,b)=>tier(a.r)-tier(b.r)||
   (tier(a.r)===2?lastSeen.get(a.r.id).localeCompare(lastSeen.get(b.r.id)):0)||a.index-b.index);
  for(const {r} of rotated.slice(0,count)){
   const variants=variantsFor(r),previous=prior.flatMap(x=>x.picks).find(p=>p.id===r.id);
   const previousIndex=previous?variants.findIndex(v=>v[0]===previous.q):-1;
   const i=previousIndex>=0?(previousIndex+1)%variants.length:(state.skills[r.id]?.attempts||0)%variants.length;
   picks.push({id:r.id,type:r.type,q:variants[i][0],a:variants[i][1],variant:i,checked:false,result:null});
  }
 }
 return {date,picks,elapsed:0,started:false,reward:false,rotationVersion};
}
function session(){
 const d=day(),old=state.days[d];
 if(!old||(old.rotationVersion!==rotationVersion&&!old.started&&!old.untimed&&!old.reward&&!old.elapsed&&Array.isArray(old.picks)&&old.picks.every(p=>!p.checked&&p.result===null&&!p.inputs?.length))){
  state.days[d]=pick(d);persist();
 }
 return state.days[d];
}
// A started mission may swap only untouched questions, once, without changing its clock or results.
function refreshRemaining(s){
 if(s.refreshed||s.elapsed>=900)return false;
 const used=new Set(s.picks.map(p=>p.id));
 const recent=new Set(Object.values(state.days).filter(x=>x.date===addDays(s.date,-1)).flatMap(x=>(x.picks||[]).map(p=>p.id)));
 let changed=false;
 for(let i=0;i<s.picks.length;i++){
  const p=s.picks[i];if(p.checked||p.result!==null||p.inputs?.length)continue;
  const candidates=records.filter(r=>r.type===p.type&&!used.has(r.id)&&variantsFor(r).length)
    .sort((a,b)=>Number(recent.has(a.id))-Number(recent.has(b.id))||hash(s.date+'refresh'+a.id)-hash(s.date+'refresh'+b.id)||a.id.localeCompare(b.id));
  const r=candidates[0];if(!r)continue;
  const variants=variantsFor(r),j=(state.skills[r.id]?.attempts||0)%variants.length;
  used.add(r.id);s.picks[i]={id:r.id,type:r.type,q:variants[j][0],a:variants[j][1],variant:j,checked:false,result:null};changed=true;
 }
 if(changed){s.refreshed=true;persist();}
 return changed;
}
function stop(){if(timer!==null)clearInterval(timer);timer=null;active=false;}
function tick(){if(!active)return;const s=session();const now=Date.now();s.elapsed+=Math.max(0,Math.min(2,(now-last)/1000));last=now;if(s.elapsed>=900){s.elapsed=900;stop();persist();paint();return;}const t=byId('mission-clock');if(t)t.textContent=clock(s.elapsed);if(Math.floor(s.elapsed)%5===0)persist();}
function clock(n){const r=Math.max(0,900-Math.floor(n));return String(Math.floor(r/60)).padStart(2,'0')+':'+String(r%60).padStart(2,'0');}
function start(){const s=session();if(s.elapsed>=900)return;s.started=true;active=true;last=Date.now();if(timer===null)timer=setInterval(tick,1000);persist();paint();}
function rate(s,p,good){if(p.result!==null||!p.checked)return;
 p.result=good?'correct':'review';
 const old=state.skills[p.id]||{attempts:0,streak:0,seen:[]};
 const streak=good?old.streak+1:0;
 const seen=good?[...new Set([...(old.seen||[]),p.variant])]:[];
 state.skills[p.id]={attempts:old.attempts+1,streak,seen,last:s.date,due:addDays(s.date,good?([1,3,7,14][Math.min(streak-1,3)]):1)};
 // Do not alter the original notebook's manually marked mastery flag.
 if(s.picks.every(x=>x.result!==null))stop();
 persist();paint();
}
function paint(){
 const s=session(),done=s.picks.filter(p=>p.result!==null).length,score=s.picks.filter(p=>p.result==='correct').length;
 const total=s.picks.length,finished=total===5&&done===5,perfect=finished&&score===5;
 const completed=Object.values(state.days).filter(x=>x.picks?.length===5&&x.picks.every(p=>p.result!==null));
 const stars=completed.reduce((n,x)=>n+x.picks.filter(p=>p.result==='correct').length,0);
 root.replaceChildren();
 root.append(node('div','🚀 多米太空闯关','mission-title'),node('p',s.date+' · 数学3关 · 语文1关 · 英语1关','meta'));
 const stats=node('div','','mission-metrics');
 stats.append(node('span','进度 '+done+'/'+total),node('span','累计星星 '+stars+' ★'),node('span','剩余 '+clock(s.elapsed)));
 stats.lastChild.id='mission-clock';stats.lastChild.textContent=clock(s.elapsed);root.append(stats);
 const progress=node('progress','');progress.max=5;progress.value=done;progress.setAttribute('aria-label','今日闯关进度');root.append(progress);
 if(storageWarning)root.append(node('p',storageWarning,'meta'));
 if(total!==5){root.append(node('p','可用的变式题不足五道，请补充题库。'));return;}
 if(finished){
  root.append(node('h3',perfect?'🎉 五关全过！':'🎉 今日任务完成！'),node('p','独立答对 '+score+'/5 题，获得 '+score+' 颗星。'+(perfect?' 请爸爸妈妈检查解题思路并领取家庭奖励。':' 需要巩固的题目以后会再出现。')));
  if(perfect){const claim=button(s.reward?'家庭奖励已确认':'家长确认奖励',()=>{if(!s.reward&&confirm('家长确认已经兑现本次奖励？')){s.reward=true;persist();paint();}},'primary');claim.disabled=s.reward;root.append(claim);}
 }else if(!active){
  root.append(node('p',s.elapsed>=900?'15分钟到了，先休息。仍可不限时完成剩余题，不扣星。':'每天五道题。先输入答案，再提交判题；正确答案提交后才显示。'));
  if(s.elapsed>=900){root.append(button('休息后继续（不限时）',()=>{s.untimed=true;persist();showQuestion(s);},'primary'));}else root.append(button(s.started?'继续闯关':'开始今日闯关',start,'primary'));
  if(s.untimed)showQuestion(s);
 }else showQuestion(s);
 if(s.started&&!s.refreshed&&!finished&&!s.untimed&&s.elapsed<900){
  root.append(button('换今天还没提交的题',()=>{if(confirm('只换今天还没提交的题，已完成的题和计时保留。现在换题吗？')){refreshRemaining(s);paint();}}));
 }
 const history=node('details','','answer-reveal');history.append(node('summary','家长查看闯关成绩'));
 const recent=Object.values(state.days).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,14);
 for(const x of recent){const n=x.picks.filter(p=>p.result!==null).length,c=x.picks.filter(p=>p.result==='correct').length;history.append(node('p',x.date+'：完成 '+n+'/'+x.picks.length+'，独立答对 '+c+' 道，奖励'+(x.reward?'已确认':'未确认')));}
 root.append(history);
 const review=node('details','','answer-reveal');
 const wrong=Object.values(state.days).sort((a,b)=>b.date.localeCompare(a.date)).flatMap(x=>(x.picks||[]).map((p,i)=>({p,i,date:x.date})).filter(x=>x.p.result==='review'));
 review.append(node('summary','📖 闯关错题回顾（'+wrong.length+' 道历史错题）'));
 review.open=finished&&wrong.some(x=>x.date===s.date);
 if(!wrong.length)review.append(node('p','暂无闯关错题。'));
 for(const {p,i,date} of wrong){
  const skill=state.skills[p.id];
  const card=node('article','','mission-question');
  card.append(node('div',date+' · 第 '+(i+1)+' 关 · '+names[p.type],'meta'),node('h3',p.q));
  const answer=node('details','','answer-reveal');
  answer.append(node('summary','做完后查看答案与思路'),node('p',p.a,'mission-answer'));
  if(submittedText(p))card.append(node('p','当时提交：'+submittedText(p),'meta'));
  card.append(answer,node('p',skill?.streak>=3?'复习状态：已掌握（连续三次独立答对）':'复习状态：待巩固 · 连续答对 '+(skill?.streak||0)+'/3 次','meta'));
  review.append(card);
 }
 root.append(review);
}
function showQuestion(s){
 if(root.querySelector('#active-mission-question'))return;
 const p=s.picks.find(x=>x.result===null);if(!p)return;
 const q=node('article','','mission-question');q.id='active-mission-question';
 q.append(node('div','第 '+(s.picks.indexOf(p)+1)+' 关 · '+names[p.type],'meta'),node('h3',p.q));
 const expected=expectedFor(p);
 const sensitive=/^english-notebook-20261208-(03|07)$/.test(p.id);
 q.append(node('p','先独立思考，把最终答案填入下面的输入框。数学可以在纸上列式。','meta'));
 if(!p.submitted){
  const form=node('form','','mission-entry');
  const labels=fieldLabels(p,expected);
  const fields=labels.map((label,i)=>{
   const wrap=node('label',label);
   const input=node('input','');input.type='text';input.required=true;input.autocomplete='off';input.setAttribute('autocorrect','off');input.setAttribute('spellcheck','false');input.placeholder='请输入答案';
   input.value=Array.isArray(p.draft)?(p.draft[i]||''):'';
   input.addEventListener('input',()=>{p.draft=fields.map(f=>f.value);});
   wrap.append(input);form.append(wrap);return input;
  });
  const error=node('p','','meta');error.setAttribute('role','alert');
  const submit=node('button','提交答案','primary');submit.type='submit';form.append(submit,error);
  form.addEventListener('submit',event=>{
   event.preventDefault();
   if(p.submitted||p.result!==null)return;
   const values=fields.map(f=>f.value.trim());
   if(values.some(v=>!v)){error.textContent='请先填写每个答案，再提交。';return;}
   p.inputs=values;p.submitted=true;p.checked=true;delete p.draft;
   p.verdict=expected?matches(values,expected,sensitive):null;
   if(p.verdict===true){rate(s,p,true);return;}
   persist();paint();
  });
  q.append(form);
 }else{
  q.append(node('p','你的答案：'+submittedText(p)),node('h3',p.verdict===true?'答对了！ ★':p.verdict===false?'这次还需要练习，看看正确思路吧。':'本题需要家长核对'));
  q.append(node('p','参考答案与解析：'+p.a,'mission-answer'));
  if(typeof p.verdict==='boolean'){
   q.append(button(s.picks.filter(x=>x.result===null).length===1?'查看闯关成绩':'下一关',()=>rate(s,p,p.verdict),'primary'));
  }else{
   q.append(node('p','这是尚未配置自动判分规则的题目。请家长核对已提交的答案和思路。','meta'));
   const actions=node('div','','actions');
   actions.append(button('家长确认答对',()=>rate(s,p,true),'primary'),button('家长确认需订正',()=>rate(s,p,false)));q.append(actions);
  }
 }
 if(active)q.append(button('暂停休息',()=>{stop();persist();paint();}));
 root.append(q);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();persist();paint();}});
window.addEventListener('pagehide',()=>{stop();persist();});
paint();
})();