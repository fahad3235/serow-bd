(function(){
"use strict";
var C=window.SerowCore,lang=localStorage.getItem("serowbd-lang")||"en",tab="guide";
var log=[];try{log=JSON.parse(localStorage.getItem("serowbd-log")||"[]");}catch(e){log=[];}
var T={
sub:{en:"The serow (বন ছাগল) of Bangladesh's hill forests — Endangered nationally as Capricornis rubidus, Vulnerable globally as Capricornis sumatraensis. Guide, comparison, places, ID helper, size check, sighting log and quiz. Fully offline.",bn:"বাংলাদেশের পাহাড়ি বনের সেরো (বন ছাগল) — জাতীয়ভাবে Capricornis rubidus হিসেবে বিপন্ন, বিশ্বে Capricornis sumatraensis হিসেবে Vulnerable। গাইড, তুলনা, জায়গা, শনাক্ত সহায়ক, আকার পরীক্ষা, দেখার খাতা ও কুইজ। সম্পূর্ণ অফলাইন।"},
tabs:{guide:{en:"Guide",bn:"গাইড"},compare:{en:"Compare",bn:"তুলনা"},places:{en:"Places",bn:"জায়গা"},identify:{en:"ID helper",bn:"শনাক্ত সহায়ক"},size:{en:"Size check",bn:"আকার পরীক্ষা"},log:{en:"Sighting log",bn:"দেখার খাতা"},quiz:{en:"Quiz",bn:"কুইজ"},data:{en:"Data",bn:"তথ্য"}},
look:{en:"Look",bn:"চেহারা"},life:{en:"Life & setting",bn:"জীবন ও পরিবেশ"},tell:{en:"Telling apart",bn:"আলাদা করা"},
compareIntro:{en:"Qualitative comparison only — sizes and coats overlap between these animals, so never identify on one trait alone. The serow figures are the sourced range from the guide.",bn:"শুধু গুণগত তুলনা — এসব প্রাণীর আকার ও লোমে মিল থাকতে পারে, তাই একটি বৈশিষ্ট্য দেখেই শনাক্ত করবেন না। সেরোর সংখ্যাগুলো গাইডের সূত্রভিত্তিক পরিসর।"},
search:{en:"Search English / বাংলা…",bn:"খুঁজুন English / বাংলা…"},
status:{all:{en:"All",bn:"সব"},current:{en:"Current",bn:"বর্তমান"},rare:{en:"Rare / record",bn:"কদাচিৎ / রেকর্ড"},historical:{en:"Historical",bn:"ঐতিহাসিক"},habitat:{en:"Habitat type",bn:"বাসস্থানের ধরন"}},
none:{en:"No place matches that search.",bn:"ওই খোঁজে কোনো জায়গা মেলেনি।"},
placesIntro:{en:"Broad, already-published areas and habitat types only — never an exact location. Historical means it was there once; do not assume it still is.",bn:"শুধু বিস্তৃত, প্রকাশিত এলাকা ও বাসস্থানের ধরন — সঠিক অবস্থান কখনো নয়। ঐতিহাসিক মানে একসময় ছিল; এখনো আছে ধরে নেবেন না।"},
idIntro:{en:"Tick what you saw from a distance. This ranks serow / goat / gaur / deer possibilities — it never proves an ID. Never approach, tie or handle the animal to check.",bn:"দূর থেকে যা দেখেছেন টিক দিন। এটি সেরো / ছাগল / গৌর / হরিণ সম্ভাবনার ক্রম দেয় — শনাক্ত প্রমাণ করে না। যাচাই করতে প্রাণীর কাছে যাবেন না, বাঁধবেন না, ধরবেন না।"},
rank:{en:"Check ranking",bn:"ক্রম দেখুন"},noClue:{en:"Tick at least one clue first.",bn:"আগে অন্তত একটি সূত্র টিক দিন।"},
sizeIntro:{en:"Enter an estimated shoulder height in centimetres. Reported serow shoulder height spans about 85–110 cm across sources — but goats, young cattle and deer overlap that band, so size alone never identifies an animal.",bn:"আনুমানিক কাঁধের উচ্চতা সেন্টিমিটারে দিন। সূত্রভেদে সেরোর কাঁধ প্রায় ৮৫–১১০ সেমি — কিন্তু ছাগল, কিশোর গরু ও হরিণও ওই পরিসরে পড়তে পারে, তাই শুধু আকারে শনাক্ত হয় না।"},
sizeLabel:{en:"Shoulder height (cm)",bn:"কাঁধের উচ্চতা (সেমি)"},sizeBtn:{en:"Check size",bn:"আকার দেখুন"},
sizeOut:{
invalid:{en:"Enter a number between 1 and 300 cm.",bn:"১ থেকে ৩০০ সেমির মধ্যে সংখ্যা দিন।"},
small:{en:"Well below adult serow size — a young animal or a smaller species is more likely. Overlap warning: young serows exist, so this does not rule serow out.",bn:"প্রাপ্তবয়স্ক সেরোর আকারের অনেক নিচে — কিশোর প্রাণী বা ছোট প্রজাতি বেশি সম্ভাব্য। মিলের সতর্কতা: কিশোর সেরোও থাকে, তাই এতে সেরো বাদ যায় না।"},
below:{en:"Below the reported adult serow range (about 85–110 cm). Could be a young serow, a goat or a small deer — overlap is high here.",bn:"প্রাপ্তবয়স্ক সেরোর প্রতিবেদিত পরিসরের (প্রায় ৮৫–১১০ সেমি) নিচে। কিশোর সেরো, ছাগল বা ছোট হরিণ হতে পারে — এখানে মিল বেশি।"},
within:{en:"Within the reported serow range (about 85–110 cm across sources). Overlap warning: goats, deer and young cattle also fall in this band — check mane, coat and setting, not size alone.",bn:"সেরোর প্রতিবেদিত পরিসরের মধ্যে (সূত্রভেদে প্রায় ৮৫–১১০ সেমি)। মিলের সতর্কতা: ছাগল, হরিণ ও কিশোর গরুও এই পরিসরে পড়ে — শুধু আকার নয়, কেশর, লোম ও পরিবেশ দেখুন।"},
above:{en:"Above the reported serow range — a larger animal (or a rough estimate) is more likely. Re-check the estimate before concluding anything.",bn:"সেরোর প্রতিবেদিত পরিসরের উপরে — বড় প্রাণী (বা মোটামুটি অনুমান) বেশি সম্ভাব্য। সিদ্ধান্তের আগে অনুমান আবার যাচাই করুন।"},
wellabove:{en:"Well above serow size — think large cattle/gaur scale, or a measurement error. A serow is very unlikely at this height.",bn:"সেরোর আকারের অনেক উপরে — বড় গরু/গৌরের মাপ, বা মাপের ভুল ভাবুন। এই উচ্চতায় সেরো খুবই অসম্ভাব্য।"}},
logIntro:{en:"Your log stays in this browser only. General area only — never an exact location. Entries are personal notes, not proof of a sighting and not a scientific record.",bn:"আপনার খাতা শুধু এই ব্রাউজারেই থাকে। শুধু সাধারণ এলাকা — সঠিক অবস্থান কখনো নয়। এগুলো ব্যক্তিগত নোট, দেখার প্রমাণ নয়, বৈজ্ঞানিক রেকর্ডও নয়।"},
date:{en:"Date",bn:"তারিখ"},place:{en:"General area (required)",bn:"সাধারণ এলাকা (আবশ্যক)"},count:{en:"How many (1–50)",bn:"কয়টি (১–৫০)"},note:{en:"Note (optional, max 200 characters)",bn:"নোট (ঐচ্ছিক, সর্বোচ্চ ২০০ অক্ষর)"},
add:{en:"Add sighting note",bn:"দেখার নোট যোগ করুন"},del:{en:"Delete",bn:"মুছুন"},empty:{en:"No sighting notes yet.",bn:"এখনো কোনো দেখার নোট নেই।"},
dataIntro:{en:"Export or import your sighting notes as JSON, or erase them. Import is validated entry by entry; an invalid file changes nothing.",bn:"দেখার নোট JSON হিসেবে রপ্তানি/আমদানি করুন, বা মুছে ফেলুন। আমদানি প্রতিটি এন্ট্রি যাচাই করে; ভুল ফাইলে কিছু বদলায় না।"},
entries:{en:"Sighting notes stored",bn:"সংরক্ষিত দেখার নোট"},
exp:{en:"Export JSON",bn:"JSON রপ্তানি"},imp:{en:"Import JSON",bn:"JSON আমদানি"},erase:{en:"Erase all",bn:"সব মুছুন"},
eraseQ:{en:"Type DELETE to erase the whole log:",bn:"পুরো খাতা মুছতে DELETE লিখুন:"},
errs:{date:{en:"Enter a valid date.",bn:"সঠিক তারিখ দিন।"},future:{en:"Date cannot be in the future.",bn:"তারিখ ভবিষ্যতে হতে পারে না।"},place:{en:"Enter a general area (max 120 characters).",bn:"সাধারণ এলাকা লিখুন (সর্বোচ্চ ১২০ অক্ষর)।"},count:{en:"Count must be a whole number 1–50.",bn:"সংখ্যা ১–৫০-এর মধ্যে পূর্ণসংখ্যা হতে হবে।"},note:{en:"Note is too long (max 200 characters).",bn:"নোট বেশি লম্বা (সর্বোচ্চ ২০০ অক্ষর)।"},import:{en:"Import failed: not a valid log file.",bn:"আমদানি ব্যর্থ: সঠিক খাতা ফাইল নয়।"}},
submit:{en:"Submit answers",bn:"উত্তর জমা দিন"},best:{en:"Best score",bn:"সেরা স্কোর"},score:{en:"You scored",bn:"আপনার স্কোর"}
};
function t(o){return o[lang]||o.en;}
function num(x){return lang==="bn"?C.bnDigits(x):String(x);}
function esc(s){return String(s).replace(/[&<>\"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function save(){localStorage.setItem("serowbd-log",JSON.stringify(log));}
function render(){
 document.getElementById("sub").textContent=t(T.sub);
 document.getElementById("lang").textContent=lang==="en"?"বাংলা":"English";
 document.documentElement.lang=lang==="bn"?"bn":"en";
 var nav=document.getElementById("tabs");nav.innerHTML="";
 Object.keys(T.tabs).forEach(function(k){
  var b=document.createElement("button");b.type="button";b.textContent=t(T.tabs[k]);
  if(k===tab)b.className="on";b.onclick=function(){tab=k;render();};nav.appendChild(b);
 });
 var m=document.getElementById("main");
 if(tab==="guide")m.innerHTML=guide();
 else if(tab==="compare")m.innerHTML=compare();
 else if(tab==="places"){m.innerHTML=places();bindPlaces();}
 else if(tab==="identify"){m.innerHTML=identify();bindIdentify();}
 else if(tab==="size"){m.innerHTML=sizeHtml();bindSize();}
 else if(tab==="log"){m.innerHTML=logHtml();bindLog();}
 else if(tab==="quiz"){m.innerHTML=quiz();bindQuiz();}
 else{m.innerHTML=dataHtml();bindData();}
}
function guide(){
 return '<div class="grid">'+C.FACTS.map(function(f){
  return '<article class="card'+(f.safety?" safety":"")+'"><div class="icon">'+f.icon+'</div><h2>'+esc(t(f.t))+'</h2><p>'+esc(t(f.b))+'</p><p class="src">'+esc(f.s)+'</p></article>';
 }).join("")+'</div>';
}
function compare(){
 return '<article class="card"><p>'+esc(t(T.compareIntro))+'</p></article><div class="grid">'
 +C.COMPARE.map(function(a){
  return '<article class="card"><div class="icon">'+a.icon+'</div><h2>'+esc(lang==="bn"?a.bn:a.en)+'</h2>'
  +'<p><strong>'+esc(t(T.look))+':</strong> '+esc(t(a.look))+'</p>'
  +'<p><strong>'+esc(t(T.life))+':</strong> '+esc(t(a.life))+'</p>'
  +'<p><strong>'+esc(t(T.tell))+':</strong> '+esc(t(a.tell))+'</p></article>';
 }).join("")+'</div>';
}
var q="",status="all";
function places(){
 var list=C.searchPlaces(q,status);
 var chips=["all","current","rare","historical","habitat"].map(function(g){
  return '<button type="button" data-g="'+g+'" class="'+(status===g?"on":"")+'">'+esc(t(T.status[g]))+'</button>';
 }).join("");
 var cards=list.length?list.map(function(p){
  return '<article class="card"><h2>'+esc(lang==="bn"?p.bn:p.en)+'</h2>'
  +'<p><span class="tag '+p.status+'">'+esc(t(T.status[p.status]))+'</span></p>'
  +'<p>'+esc(t(p.note))+'</p><p class="src">'+esc(p.s)+'</p></article>';
 }).join(""):'<p>'+esc(t(T.none))+'</p>';
 return '<article class="card"><p>'+esc(t(T.placesIntro))+'</p></article>'
 +'<input type="search" id="q" placeholder="'+esc(t(T.search))+'" value="'+esc(q)+'"><div class="chips">'+chips+'</div><div class="grid">'+cards+'</div>';
}
function bindPlaces(){
 var inp=document.getElementById("q");
 inp.oninput=function(){q=inp.value;var pos=inp.selectionStart;render();var n=document.getElementById("q");n.focus();n.setSelectionRange(pos,pos);};
 document.querySelectorAll("[data-g]").forEach(function(b){b.onclick=function(){status=b.getAttribute("data-g");render();};});
}
function identify(){
 return '<article class="card"><p>'+esc(t(T.idIntro))+'</p><form id="idf">'
 +C.CLUES.map(function(c){return '<label class="opt"><input type="checkbox" name="clue" value="'+c.id+'"> '+esc(t(c))+'</label>';}).join("")
 +'<div class="row"><button class="primary" type="submit">'+esc(t(T.rank))+'</button></div><div id="out"></div></form></article>';
}
function bindIdentify(){
 document.getElementById("idf").onsubmit=function(ev){
  ev.preventDefault();
  var ids=Array.prototype.map.call(document.querySelectorAll('input[name="clue"]:checked'),function(x){return x.value;});
  var out=document.getElementById("out");
  if(!ids.length){out.innerHTML='<p id="err">'+esc(t(T.noClue))+'</p>';return;}
  var ranked=C.identify(ids),max=ranked[0].score||1;
  out.innerHTML=ranked.map(function(r){
   var c=C.CANDIDATES.filter(function(x){return x.id===r.id;})[0];
   return '<p><strong>'+esc(lang==="bn"?c.bn:c.en)+'</strong> — '+num(r.score)+'</p><div class="bar"><span style="width:'+Math.round(r.score/max*100)+'%"></span></div>';
  }).join("");
 };
}
function sizeHtml(){
 return '<article class="card"><p>'+esc(t(T.sizeIntro))+'</p><form id="sf">'
 +'<label>'+esc(t(T.sizeLabel))+'<input type="number" name="cm" min="1" max="300" step="any" value="95"></label>'
 +'<button class="primary" type="submit">'+esc(t(T.sizeBtn))+'</button><p id="out"></p></form></article>';
}
function bindSize(){
 document.getElementById("sf").onsubmit=function(ev){
  ev.preventDefault();
  var cm=new FormData(ev.target).get("cm");
  document.getElementById("out").textContent=t(T.sizeOut[C.sizeCheck(cm)]);
 };
}
function logHtml(){
 var entries=log.length?log.map(function(e,i){
  return '<div class="entry"><span>'+esc(num(e.date))+' · <strong>'+esc(e.place)+'</strong> · ×'+num(e.count)+(e.note?' · '+esc(e.note):'')+'</span><button type="button" data-del="'+i+'">'+esc(t(T.del))+'</button></div>';
 }).join(""):'<p>'+esc(t(T.empty))+'</p>';
 return '<article class="card"><p>'+esc(t(T.logIntro))+'</p><form id="f">'
 +'<label>'+esc(t(T.date))+'<input type="date" name="date" required></label>'
 +'<label>'+esc(t(T.place))+'<input type="text" name="place" maxlength="120"></label>'
 +'<label>'+esc(t(T.count))+'<input type="number" name="count" min="1" max="50" step="1" value="1"></label>'
 +'<label>'+esc(t(T.note))+'<input type="text" name="note" maxlength="200"></label>'
 +'<p id="err"></p><button class="primary" type="submit">'+esc(t(T.add))+'</button></form>'
 +'<div id="entries">'+entries+'</div></article>';
}
function bindLog(){
 document.getElementById("f").onsubmit=function(ev){
  ev.preventDefault();var fd=new FormData(ev.target);
  var e={date:fd.get("date"),place:String(fd.get("place")||"").trim(),count:Number(fd.get("count")),note:String(fd.get("note")||"").trim()};
  var err=C.validateLog(e);
  if(err){document.getElementById("err").textContent=t(T.errs[err]);return;}
  log.push(e);save();render();
 };
 document.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){log.splice(+b.getAttribute("data-del"),1);save();render();};});
}
function dataHtml(){
 var best=localStorage.getItem("serowbd-best");
 return '<article class="card"><p>'+esc(t(T.dataIntro))+'</p>'
 +'<p><strong>'+esc(t(T.entries))+': '+num(log.length)+'</strong></p>'
 +(best!==null?'<p><strong>'+esc(t(T.best))+': '+num(best)+' / '+num(C.QUIZ.length)+'</strong></p>':"")
 +'<p id="err"></p><div class="row"><button type="button" id="exp">'+esc(t(T.exp))+'</button>'
 +'<label class="filebtn">'+esc(t(T.imp))+'<input type="file" id="imp" accept="application/json" hidden></label>'
 +'<button type="button" id="erase">'+esc(t(T.erase))+'</button></div></article>';
}
function bindData(){
 document.getElementById("exp").onclick=function(){
  var blob=new Blob([JSON.stringify(log,null,2)],{type:"application/json"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="serow-bd-log.json";a.click();URL.revokeObjectURL(a.href);
 };
 document.getElementById("imp").onchange=function(ev){
  var file=ev.target.files[0];if(!file)return;
  file.text().then(function(txt){
   try{var data=JSON.parse(txt);
    if(!C.validateImport(data))throw 0;
    log=data;save();render();
   }catch(e){document.getElementById("err").textContent=t(T.errs.import);}
  });
 };
 document.getElementById("erase").onclick=function(){
  if(prompt(t(T.eraseQ))==="DELETE"){log=[];save();render();}
 };
}
function quiz(){
 var best=localStorage.getItem("serowbd-best");
 var h=best!==null?'<p><strong>'+esc(t(T.best))+': '+num(best)+' / '+num(C.QUIZ.length)+'</strong></p>':"";
 h+='<form id="qf">'+C.QUIZ.map(function(q,i){
  return '<fieldset><legend>'+num(i+1)+'. '+esc(t(q.q))+'</legend>'
  +q.opts.map(function(o,j){return '<label class="opt"><input type="radio" name="q'+i+'" value="'+j+'"> '+esc(t(o))+'</label>';}).join("")
  +'<p class="why" id="why'+i+'"></p></fieldset>';
 }).join("")+'<button class="primary" type="submit">'+esc(t(T.submit))+'</button><p id="out"></p></form>';
 return '<article class="card">'+h+'</article>';
}
function bindQuiz(){
 document.getElementById("qf").onsubmit=function(ev){
  ev.preventDefault();var ans=[];
  C.QUIZ.forEach(function(q,i){var sel=document.querySelector('input[name="q'+i+'"]:checked');ans.push(sel?+sel.value:-1);
   document.getElementById("why"+i).textContent=t(q.why);});
  var s=C.scoreQuiz(ans);
  var best=+(localStorage.getItem("serowbd-best")||0);
  if(s>best)localStorage.setItem("serowbd-best",String(s));
  document.getElementById("out").innerHTML="<strong>"+esc(t(T.score))+": "+num(s)+" / "+num(C.QUIZ.length)+"</strong>";
 };
}
document.getElementById("lang").onclick=function(){lang=lang==="en"?"bn":"en";localStorage.setItem("serowbd-lang",lang);render();};
render();
})();
