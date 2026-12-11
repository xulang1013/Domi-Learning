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
function pick(date){
 const picks=[];
 for(const [type,count] of [['mistake',3],['other',1],['english',1]]){
  const pool=records.filter(r=>r.type===type&&variantsFor(r).length);
  const rank=r=>{const s=state.skills[r.id];if(s?.due<=date)return s.streak===0?0:s.streak<3?1:4;if(!s)return r.mastered?4:2;return s.streak>=3?5:3;};
  pool.sort((a,b)=>rank(a)-rank(b)||String(state.skills[a.id]?.last||'').localeCompare(String(state.skills[b.id]?.last||''))||a.id.localeCompare(b.id));
  for(const r of pool.slice(0,count)){
   const variants=variantsFor(r),s=state.skills[r.id],i=s?(s.attempts||0)%variants.length:0;
   picks.push({id:r.id,type:r.type,q:variants[i][0],a:variants[i][1],variant:i,checked:false,result:null});
  }
 }
 return {date,picks,elapsed:0,started:false,reward:false};
}
function session(){const d=day();if(!state.days[d]){state.days[d]=pick(d);persist();}return state.days[d];}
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
  root.append(node('p',s.elapsed>=900?'15分钟到了，先休息。仍可不限时完成剩余题，不扣星。':'每天只做五道题。先独立完成，再对照答案，爸爸妈妈可以帮忙确认。'));
  if(s.elapsed>=900){root.append(button('休息后继续（不限时）',()=>{s.untimed=true;persist();showQuestion(s);},'primary'));}else root.append(button(s.started?'继续闯关':'开始今日闯关',start,'primary'));
  if(s.untimed)showQuestion(s);
 }else showQuestion(s);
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
 q.append(node('p','在纸上写答案和思路。','meta'));
 if(!p.checked){q.append(button('我做完了，核对答案',()=>{p.checked=true;persist();paint();},'primary'));}
 else{
  q.append(node('p',p.a,'mission-answer'),node('p','请家长或多米按实际作答判断：答案和思路都对吗？','meta'));
  const actions=node('div','','actions');actions.append(button('独立答对 ★',()=>rate(s,p,true),'primary'),button('需要订正',()=>rate(s,p,false)));q.append(actions);
 }
 if(active)q.append(button('暂停休息',()=>{stop();persist();paint();}));
 root.append(q);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();persist();paint();}});
window.addEventListener('pagehide',()=>{stop();persist();});
paint();
})();