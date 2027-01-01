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
// Third distinct practice for each existing notebook record (and two for records previously offering only one).
const additionalVariants={"math-notebook-20261201-01":[["48与17的和比（　）少9？","74。48＋17＋9＝74。",["74"]]],"math-notebook-20261201-02":[["6个7相加的和比（　）少4？","46。6×7＋4＝46。",["46"]]],"math-notebook-20261201-03":[["38＋17＋25＝？；74－26＋12＝？","80；60。两题都从左往右。",["80","60"]]],"math-notebook-20261201-04":[["用竖式计算：96－48＋25＝？","73。96－48＝48，再加25。",["73"]]],"math-notebook-20261201-05":[["72＞（　）×9，最大填几？","7。7×9＝63，8×9＝72，不满足严格大于。",["7"]]],"math-notebook-20261201-06":[["每盒蜡笔6支，买4盒，又买3支，一共有多少支？","27支。4×6＋3＝27。",["27"]]],"math-notebook-20261201-07":[["有39本书，借走5本，剩下的分给5组，每组7本，够不够？","不够。39－5＝34，5×7＝35，少1本。",[["不够","不够分","否","不可以"]]]],"math-notebook-20261201-08":[["小猫有6只，小狗是小猫的3倍多5只，小狗有几只？","23只。6×3＋5＝23。",["23"]]],"math-notebook-20261201-09":[["★＋▲＋▲＝17，★＋★＋▲＋▲＋▲＝29，求 ★ 和 ▲。","★＝7，▲＝5。两式相减得★＋▲＝12。",["7","5"]]],"math-notebook-20261201-10":[["用竖式计算：93－27－27＝？","39。93－27＝66，66－27＝39。",["39"]]],"math-notebook-20261201-11":[["3个3相乘的积是多少？","27。3×3×3＝27。",["27"]]],"math-notebook-20261201-12":[["17比两个6相乘的积少多少？","19。6×6－17＝19。",["19"]]],"math-notebook-20261201-13":[["45比两个6相乘的积多多少？","9。45－6×6＝9。",["9"]]],"math-notebook-20261201-14":[["纸带连续对折两次，每小段长8厘米，原来长多少？","32厘米。2次对折得到4段。",["32"]]],"math-notebook-20261201-15":[["小安有8颗星，小乐有20颗。小乐给小安几颗就一样多？","6颗。两人相差12颗，取一半。",["6"]]],"math-notebook-20261208-16":[["8×3 ○ 4×7，填＞、＜或＝。","＜。24＜28。",["<"]]],"math-notebook-20261208-17":[["5×6 ○ 36－7，填＞、＜或＝。","＞。30＞29。",[">"]]],"math-notebook-20261208-18":[["54－（　）＞42－8，最大填几？","19。54－19＝35＞34。",["19"]]],"math-notebook-20261208-19":[["6×（　）－5＜31，最大填几？","5。填6恰好31。",["5"]]],"math-notebook-20261208-20":[["（　）×5＋3＜39，最大填几？","7。7×5＋3＝38。",["7"]]],"math-notebook-20261208-21":[["（　）×4＝8×5，括号里填几？","10。8×5＝40，40÷4＝10。",["10"]]],"math-notebook-20261208-22":[["每天写9个字，写了5天还差4个字没写，一共要写多少字？","49个。9×5＋4＝49。",["49"]],["小红每天写8个字，写了6天后还剩3个字没写，一共多少字？","51个。8×6＋3＝51。",["51"]]],"math-notebook-20261208-23":[["三种饮品分别7元、8元、10元，满20减4元，各买一杯需付多少？","21元。7＋8＋10－4＝21。",["21"]]],"math-notebook-20261213-24":[["（　）×4＝6×8","12。6×8＝48，48÷4＝12。",["12"]]],"math-notebook-20261213-25":[["（　）×7－3×7＝5×7","8。8－3＝5。",["8"]]],"math-notebook-20261213-26":[["各空填正整数：10×6－（　）×6＝（　）×8＝48，括号里分别填几？","2；6。10－2＝8，8×6＝48＝6×8。",["2","6"]]],"math-notebook-20261213-27":[["13×6－8×6＋4×6＝（　）×6＝（　）","9；54。13－8＋4＝9。",["9","54"]]],"math-notebook-20261213-28":[["48－（　）＞30－6，最大填几？","23。48－23＝25＞24。",["23"]]],"math-notebook-20261213-29":[["9×（　）－2＜43，最大填几？","4。填5恰好43。",["4"]]],"math-notebook-20261213-30":[["（　）×8＋4＜62，最大填几？","7。7×8＋4＝60。",["7"]]],"math-notebook-20261213-31":[["82比2个9的和多多少？","64。82－2×9＝64。",["64"]]],"math-notebook-20261213-32":[["2个8的积比几少13？","77。8×8＋13＝77。",["77"]]],"math-notebook-20261213-33":[["2个9的和比2个9的积少多少？","63。9×9－2×9＝63。",["63"]]],"math-notebook-20261213-34":[["比3个3的积少6的数是多少？","21。3×3×3－6＝21。",["21"]]],"math-notebook-20261213-35":[["5排座位，2排各8个、3排各7个。三种算法：①5×7＋2；②5×8－2；③2×8＋3×7。正确的有几种？","2。总数37，①③正确。",["2"]]],"math-notebook-20261213-36":[["3条大船每条坐9人，4条小船每条坐5人，另有2人没座位，一共多少人？","49人。3×9＋4×5＋2＝49。",["49"]]],"math-notebook-20261213-37":[["彩带连续对折3次，每小段长6厘米，原来长多少？","48厘米。8×6＝48。",["48"]]],"math-notebook-20261213-38":[["绳子第一次剪去一半多2米，第二次剪去剩下的一半，最后剩7米。原来多长？","32米。最后7，第一次剪完14，原来(14＋2)×2＝32。",["32"]]],"math-notebook-20261213-39":[["绳子长85米，第一次用去31米，第二次比第一次少9米。比原来短了多少？","53米。31＋(31－9)＝53。",["53"]]],"math-notebook-20261216-40":[["12×7＝（　）×7＋7×5","7。12－5＝7。",["7"]],["17×4＝（　）×4＋4×9","8。17－9＝8。",["8"]]],"math-notebook-20261216-41":[["把被减数38看成83，减数没变，算出的差比正确的差多多少？","45。83－38＝45。",["45"]],["把被减数54看成45，减数没变，算出的差比正确的差少多少？","9。54－45＝9。",["9"]]],"math-notebook-20261216-42":[["小雨画了19幅画，小西比她多画8幅。两个人一共画了多少幅？","46幅。19＋19＋8＝46。",["46"]],["小林折了28只纸鹤，小华比他多折11只，两人合计多少只？","67只。28＋28＋11＝67。",["67"]]],"math-notebook-20261216-43":[["停车场开走19辆，又开来8辆，现在有46辆。原来有多少辆？","57辆。46－8＋19＝57。",["57"]],["停车场开走24辆，又开来17辆，现在有41辆。原来有多少辆？","48辆。41－17＋24＝48。",["48"]]],"math-notebook-20261216-44":[["十字形队伍四个方向人数一样。最前面的同学到中间同学之间有2人。一共有多少人？","13人。4×3＋1＝13。",["13"]],["十字形队伍四个方向人数相同。最前面的同学和正中间的小明之间有5人。队伍共多少人？","25人。每个方向6人，4×6＋1＝25。",["25"]]],"english-notebook-20261208-01":[["My friend is ___ Japan.（来自）","from。be from 表示来自。",["from"]]],"english-notebook-20261208-02":[["Do you have a red pencil? 分别写肯定和否定的简短回答。","Yes, I do. / No, I don't.",["Yes, I do","No, I don't"]]],"english-notebook-20261208-03":[["写出前后字母：___ Gg ___；注意大小写。","Ff、Hh。",["Ff","Hh"]]],"english-notebook-20261208-04":[["___ Tom have a toy car? Yes, he ___ a toy car.","Does；has。",["Does","has"]]],"english-notebook-20261208-05":[["规则：Keep quiet. Don't eat. 哪项不是规则？A. Keep quiet. B. Eat here.","B。Don't eat 表示不要吃东西。",[["B","Eat here"]]]],"english-notebook-20261208-06":[["Let's ___ (dance). ___ (This / These) is my bag.","dance；This。",["dance","This"]]],"english-notebook-20261208-07":[["填字母邻居：___ Dd ___；___ n ___","Cc、Ee；m、o。",["Cc","Ee","m","o"]]],"english-notebook-20261208-08":[["He is a ___ (good / well) player. He plays ___. Let me ___ (join).","good；well；join。",["good","well","join"]]],"english-notebook-20261208-09":[["The boy ___ (have) three ___ (book).","has；books。",["has","books"]]],"english-notebook-20261208-10":[["Lily likes dolphins. Ben likes sharks. 判断：Ben likes dolphins.","False。Ben likes sharks.",[["F","False","错","错误","×","不正确"]]]],"english-notebook-20261208-11":[["___ comes after spring. The child has two ___ (foot).","Summer；feet。",["Summer","feet"]]],"english-notebook-20261208-12":[["I'm waiting ___ the bus. We go to school ___ foot.","for；on。",["for","on"]]],"english-notebook-20261208-13":[["___ have a new classroom. It is ___ classroom. (we / our)","We；our。",["we","our"]]],"english-notebook-20261208-14":[["Can I read your book? — ___ A. Yes, I can. B. Yes, of course.","B。允许对方做某事。",[["B","Yes, of course"]]]],"english-notebook-20261208-15":[["___ a big cake! ___ again, please. (What / Try)","What；Try。",["What","Try"]]],"english-notebook-20261208-16":[["选出不同类：I / your / he / she","your。其余为人称代词。",["your"]]],"english-notebook-20261208-17":[["Mum likes dancing. My sister likes singing. Who likes singing?","My sister。",[["My sister","sister"]]]],"english-notebook-20261213-18":[["选出不同类：moon / star / cloudy / sun","cloudy。其余为名词。",["cloudy"]]],"english-notebook-20261213-19":[["I can ___ the sweet apple. A. hear B. taste C. see（尝到）","B 或 taste。",[["B","taste"]]]],"english-notebook-20261213-20":[["We are talking ___ our new school. (about / at)","about。",["about"]]],"english-notebook-20261213-21":[["The dogs are hungry. ___ bowls are empty. (they)","Their。",["their"]]],"english-notebook-20261213-22":[["It is a ___ morning. (sun)","sunny。",["sunny"]]],"english-notebook-20261213-23":[["I love ___ books. (read)","reading 或 to read。",[["reading","to read"]]]],"english-notebook-20261213-24":[["The girl is ___ a picture. (draw)","drawing。",["drawing"]]],"english-notebook-20261213-25":[["A little bird sees its mother. It feels happy. How does the bird feel?","Happy。",[["Happy","It is happy","The bird is happy"]]]],"chinese-notebook-20261208-01":[["选字：生活（艰／坚）苦；石头（艰／坚）硬。","艰；坚。",["艰","坚"]]],"chinese-notebook-20261208-02":[["小组去图书馆查资料、借书。哪一项不是目的？A. 买水果 B. 查资料 C. 借书","A。短文没说买水果。",[["A","买水果"]]]],"chinese-notebook-20261208-03":[["给“相似”和“像棉花似的”中的“似”注音。","sì；shì。",[["sì","si4"],["shì","shi4"]]]],"chinese-notebook-20261208-04":[["选字：刀（峰／锋）、蜜（蜂／峰）、屏（幕／墓）。","锋；蜂；幕。",["锋","蜂","幕"]]],"chinese-notebook-20261208-05":[["小华一次次实验失败，但不放弃自己的理想。请用一句关于青云之志的名言鼓励他。","穷且益坚，不坠青云之志。",["穷且益坚，不坠青云之志"]]],"chinese-notebook-20261208-06":[["“午后刮起了大风。大家关好窗户。”有几句话？为什么关窗？","两句；因为刮大风。",[["两","2","两句","二句","2句"],["刮大风","大风","刮起大风","刮起了大风","因为刮大风","因为刮起了大风","因为大风"]]]],"chinese-notebook-20261208-07":[["“树叶像一只只小船。”什么被比作小船？一（　）树叶（填量词）。","树叶；片。",["树叶","片"]]],"chinese-notebook-20261208-08":[["“小狗十分健壮。”健壮更接近“强壮”还是“瘦弱”？","强壮。",["强壮"]]]};
Object.assign(gradingRules,{
 "math-notebook-20261216-40":[["6"]],
 "math-notebook-20261216-41":[[["少27","少了27","少27辆","少了27辆"]]],
 "math-notebook-20261216-42":[["61"]],
 "math-notebook-20261216-43":[[["51","51辆"]]],
 "math-notebook-20261216-44":[["21"]]
});
// The first variant is also the notebook practice. variantsFor skips an identical prompt.
if (typeof januaryNotebook !== 'undefined') {
 for (const {row, variants} of januaryNotebook) additionalVariants[row.id] = variants;
}
// Keep old answers and completed challenges valid after merging the two ribbon cards.
const ribbon = 'math-notebook-20261201-14', oldRibbon = 'math-notebook-20261213-37';
const topicId = id => id === oldRibbon && !records.some(r => r.id === oldRibbon) && records.some(r => r.id === ribbon) ? ribbon : id;
if (topicId(oldRibbon) === ribbon) {
 const pair = splitPractice(initialMathRecords.find(r => r.id === oldRibbon).practice);
 additionalVariants[ribbon].push([...pair,gradingRules[oldRibbon][0]], [...extra[oldRibbon],gradingRules[oldRibbon][1]], ...additionalVariants[oldRibbon]);
}
function normalized(v,caseSensitive=false){
 let t=String(v).normalize("NFKC").trim().replace(/[’‘]/g,"'").replace(/[\s,，。.!！?？、；;：:]/g,"");
 if(!caseSensitive)t=t.toLowerCase();
 if(/^[+-]?\d+(?:元钱|元|个|支|只|颗|本|厘米|米|段|人|种|辆|幅)?$/.test(t))t=String(Number(t.match(/^[+-]?\d+/)[0]));
 return t;
}
function matches(input,expected,caseSensitive=false){return input.length===expected.length&&expected.every((group,i)=>(Array.isArray(group)?group:[group]).some(a=>normalized(a,caseSensitive)===normalized(input[i],caseSensitive)));}
function expectedFor(p){
 const added=additionalVariants[p.id]?.find(v=>v[0]===p.q);if(added)return added[2];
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
 for(const a of additionalVariants[r.id]||[])if(!v.some(x=>x[0]===a[0]))v.push(a.slice(0,2));
 // An explicitly separated variant is preferred over original text that may expose answers.
 return v;
}
// Reconstruct evidence using saved question text, not legacy streaks or mutable variant indices.
function masteryEvidence(id){
 id=topicId(id);
 const seen=new Set();
 const r=records.find(x=>x.id===id);
 const eligible=new Set(r?variantsFor(r).map(v=>v[0]):[]);
 for(const d of Object.values(state.days).sort((a,b)=>String(a.date).localeCompare(String(b.date)))){
  for(const p of d.picks||[]){
   if(topicId(p.id)!==id)continue;
   if(p.result==='review'||(p.submitted&&p.verdict===false))seen.clear();
   else if(p.result==='correct'&&eligible.has(p.q))seen.add(p.q);
  }
 }
 return seen;
}
function nextVariant(r,variants,fallback){
 const mastered=masteryEvidence(r.id);
 for(let n=0;n<variants.length;n++){
  const i=(fallback+n)%variants.length;
  if(!mastered.has(variants[i][0]))return i;
 }
 return fallback;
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
 for(const x of prior)for(const p of x.picks)if(!lastSeen.has(topicId(p.id)))lastSeen.set(topicId(p.id),x.date);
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
   const fallback=previousIndex>=0?(previousIndex+1)%variants.length:(state.skills[r.id]?.attempts||0)%variants.length;
   const i=nextVariant(r,variants,fallback);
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
 const used=new Set(s.picks.map(p=>topicId(p.id)));
 const recent=new Set(Object.values(state.days).filter(x=>x.date===addDays(s.date,-1)).flatMap(x=>(x.picks||[]).map(p=>p.id)));
 let changed=false;
 for(let i=0;i<s.picks.length;i++){
  const p=s.picks[i];if(p.checked||p.result!==null||p.inputs?.length)continue;
  const candidates=records.filter(r=>r.type===p.type&&!used.has(r.id)&&variantsFor(r).length)
    .sort((a,b)=>Number(recent.has(a.id))-Number(recent.has(b.id))||hash(s.date+'refresh'+a.id)-hash(s.date+'refresh'+b.id)||a.id.localeCompare(b.id));
  const r=candidates[0];if(!r)continue;
  const variants=variantsFor(r),j=nextVariant(r,variants,(state.skills[r.id]?.attempts||0)%variants.length);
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
  if(s.elapsed>=900){root.append(button('不限时继续第 '+(done+1)+' 关',()=>{s.untimed=true;persist();showQuestion(s);},'primary'));}else root.append(button(s.started?'继续第 '+(done+1)+' 关':'开始今日闯关',start,'primary'));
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
  const count=masteryEvidence(p.id).size;
  const card=node('article','','mission-question');
  card.append(node('div',date+' · 第 '+(i+1)+' 关 · '+names[p.type],'meta'),node('h3',p.q));
  const answer=node('details','','answer-reveal');
  answer.append(node('summary','做完后查看答案与思路'),node('p',p.a,'mission-answer'));
  if(submittedText(p))card.append(node('p','当时提交：'+submittedText(p),'meta'));
  card.append(answer,node('p',count>=3?'复习状态：已掌握（连续答对三道不同变式题）':'复习状态：待巩固 · '+count+'/3 道不同变式题','meta'));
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