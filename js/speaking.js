
const SPEAKING_TOPICS = {
 "801": {
  title:"Weekend Lifestyle & Traditional Culture Day",
  options:[
   {name:"Watching Ethnic Folk Dances & Gong Music",points:["Traditional costumes","Bamboo flute","Lively dancing"],r1:"I want to admire the colourful traditional costumes and hear the bamboo flute.",r2:"Folk dancing is lively and teaches us about ethnic cultures.",action:"take photos and clap along",with:"my classmates"},
   {name:"Cooking Five-Colour Sticky Rice & Spring Rolls",points:["Work with classmates","Taste delicious food","Learn old recipes"],r1:"I want to work with my classmates and learn how to prepare traditional food.",r2:"We can taste delicious food and learn old family recipes.",action:"cook five-colour sticky rice and spring rolls",with:"my classmates"},
   {name:"Making Paper Lanterns & Traditional Crafts",points:["Creative DIY activity","Colourful decorations","Keep a handmade gift"],r1:"I enjoy creative activities and making things with my hands.",r2:"We can make colourful decorations and keep a handmade gift.",action:"make paper lanterns and traditional crafts",with:"my friends"}
  ],
  turns:[
   ["Good morning! What's your name?","My name's …","My name's [your name]."],
   ["How are you today, and which class are you in?","I'm fine, thank you. I'm in class 8…","I'm fine, thank you. I'm in class 8[...]."],
   ["Now let's talk about your favourite weekend lifestyle. What time do you usually wake up on weekends?","On weekends, I usually wake up at …","On weekends, I usually wake up at 7:30 a.m."],
   ["Who do you usually spend your weekend with?","I usually spend my weekend with …","I usually spend my weekend with my family and friends."],
   ["Do you prefer indoor or outdoor activities? Why?","I prefer … activities because …","I prefer outdoor activities because they keep me healthy and help me reduce stress."],
   ["Great! Now imagine your school is holding a Traditional Culture Day. Look at the three options above. Which activity do you want to join, and why?","I choose Option … (…). First, … Second, …",""],
   ["That sounds fun! Who will you join with, or what will you do if you join that activity?","If I join it, I will … with …",""],
   ["Thank you very much! You did a great job today. Goodbye!","Thank you, teacher. Goodbye!","Thank you, teacher. Goodbye!"]
  ]
 },
 "802": {
  title:"Healthy Habits & Two-Day Family Holiday",
  options:[
   {name:"Staying in a Mountain Stilt House",points:["Green terraced fields","Peaceful nature","Chat with local villagers"],r1:"The nature is peaceful with green terraced fields.",r2:"My family can chat with hospitable local villagers.",action:"take photos of the beautiful mountain view",with:"my family"},
   {name:"Joining a Spring Boat-Racing Festival",points:["Exciting races","Friendly crowds","Fresh local seafood"],r1:"The boat races are exciting and full of energy.",r2:"We can meet friendly people and enjoy fresh local seafood.",action:"watch the exciting boat races and try local seafood",with:"my family"},
   {name:"Attending an Online English Cultural Club",points:["Meet new friends","Practise English at home","Learn world customs"],r1:"I can meet new friends from different places.",r2:"I can practise English at home and learn about customs around the world.",action:"introduce myself and talk with new friends",with:"my family"}
  ],
  turns:[
   ["Hello! What's your name?","My name's …","My name's [your name]."],
   ["How are you today? Are you ready for the speaking practice?","I'm fine, thank you. Yes, I'm ready!","I'm fine, thank you. Yes, I'm ready!"],
   ["Let's talk about your healthy habits and eating lifestyle. What do you usually eat for breakfast?","For breakfast, I usually eat …","For breakfast, I usually eat warm noodles or bread."],
   ["Do you prefer street food or home-cooked meals? Why?","I prefer … because …","I prefer home-cooked meals because they are fresher and healthier than street food."],
   ["What do you do to stay in shape and avoid stress after school?","To stay in shape and avoid stress, I often …","To stay in shape and avoid stress, I often play badminton and sleep eight hours every night."],
   ["Very good! Now imagine your family has a two-day holiday this month. Look at the three options above. Which trip or activity do you choose, and why?","I choose Option … (…). First, … Second, …",""],
   ["Sounds exciting! What will you do first if your family goes there?","If we go there, I will first …",""],
   ["Thank you very much! You spoke very well. Goodbye!","Thank you, teacher. Goodbye!","Thank you, teacher. Goodbye!"]
  ]
 }
};
const app=document.getElementById("speaking-app");
let topicId="801",mode="guided",step=0,option=0,answers={},recognition=null;
function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function topic(){return SPEAKING_TOPICS[topicId];}
function answer(t,index){
 const at=index===undefined?step:index;
 const o=topic().options[option];
 if(at===5)return "I choose Option "+(option+1)+", "+o.name.toLowerCase()+". First, "+(o.r1.charAt(0)==="I"?"I":o.r1.charAt(0).toLowerCase())+o.r1.slice(1)+" Second, "+o.r2.charAt(0).toLowerCase()+o.r2.slice(1);
 if(at===6)return topicId==="801"?"If I join it, I will "+o.action+" with "+o.with+".":"If we go there, I will first "+o.action+".";
 return t[2];
}
function say(text,role){
 if(!window.speechSynthesis){alert("Trình duyệt chưa hỗ trợ đọc văn bản.");return;}
 window.speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=.93;u.pitch=role==="teacher"?1.04:1.12;
 const voices=window.speechSynthesis.getVoices().filter(v=>/^en(-|_)/i.test(v.lang));
 const female=voices.find(v=>/female|samantha|zira|aria|jenny|susan|karen|victoria/i.test(v.name));
 const male=voices.find(v=>/male|david|mark|guy|daniel|alex/i.test(v.name));
 if(role==="teacher"&&female)u.voice=female;
 if(role==="student"&&male&&male!==female)u.voice=male;
 window.speechSynthesis.speak(u);
}
function stop(){if(window.speechSynthesis)window.speechSynthesis.cancel();if(recognition)try{recognition.stop();}catch(e){}}
function render(){
 const t=topic().turns[step],o=topic().options[option],model=answer(t),value=answers[step]||"";
 let opts=topic().options.map(function(x,i){return '<button class="sp-option '+(i===option?'selected':'')+'" data-option="'+i+'"><span class="sp-option-tag">OPTION '+(i+1)+'</span><strong>'+esc(x.name)+'</strong><ul>'+x.points.map(p=>'<li>'+esc(p)+'</li>').join("")+'</ul></button>';}).join("");
 let modes=['guided','model','exam'].map(function(m){return '<button class="sp-mode '+(mode===m?'active':'')+'" data-mode="'+m+'">'+({guided:"📘 Guided Practice",model:"🔊 Model Conversation",exam:"🎤 Exam Simulation"}[m])+'</button>';}).join("");
 const show=mode!=="exam";
 app.innerHTML='<div class="panel sp-panel"><div class="topline"><a class="btn secondary" href="../index.html">← Home</a><span class="pill">SPEAKING • '+topicId+'</span></div><header><div class="school">ENGLISH REVIEW • SCHOOL YEAR 2026–2027</div><h1 class="brand">ENGLISH 8 – FINAL SEMESTER</h1><div class="mascot">🐰</div><div class="sp-kicker">SPEAKING PRACTICE</div><h2 class="sp-heading">'+esc(topic().title)+'</h2><p class="subtitle">Exam code '+topicId+'</p></header><div class="sp-modes">'+modes+'</div><div class="sp-topic-switch"><button class="'+(topicId==="801"?"active":"")+'" data-topic="801">Mã đề 801</button><button class="'+(topicId==="802"?"active":"")+'" data-topic="802">Mã đề 802</button></div><h3 class="sp-section-title">Phase 2 – Choose one option</h3><div class="sp-options">'+opts+'</div><div class="sp-progress"><div><b>Conversation</b><span>Turn '+(step+1)+'/8</span></div><div class="progress"><span style="width:'+((step+1)/8*100)+'%"></span></div></div><section class="sp-dialogue"><div class="sp-speaker teacher"><span class="sp-avatar">👩‍🏫</span><div><small>TEACHER</small><p>'+esc(t[0])+'</p><button class="sp-listen" id="sp-listen-teacher">🔊 Listen to teacher</button></div></div><div class="sp-speaker student"><span class="sp-avatar">🧑‍🎓</span><div><small>YOUR TURN</small><p class="sp-cue">'+esc(t[1])+'</p>'+(show?'<div class="sp-model"><b>Suggested answer</b><p>'+esc(model)+'</p><button class="sp-listen" id="sp-listen-model">🔊 Listen to model answer</button></div>':'<div class="sp-exam-note">Exam mode: model answers are hidden. Answer in your own words, then compare after finishing.</div>')+'<textarea id="sp-answer" rows="3" placeholder="Type your answer, or use the microphone…">'+esc(value)+'</textarea><div class="sp-actions"><button class="btn" id="sp-save">Save my answer</button><button class="btn secondary" id="sp-mic">🎤 Speak with microphone</button><button class="btn secondary" id="sp-stop">Stop audio</button></div><p class="sp-mic-status" id="sp-status">Microphone practice depends on browser support and permission.</p></div></div></section><div class="sp-nav"><button class="btn secondary" id="sp-prev" '+(step===0?'disabled':'')+'>← Previous</button><button class="btn pink" id="sp-script">View full model conversation</button><button class="btn" id="sp-next">'+(step===7?'Finish practice':'Next turn →')+'</button></div><div id="sp-review"></div></div><div class="footer">🐰 Practise speaking confidently, one conversation at a time!</div>';
 app.querySelectorAll("[data-topic]").forEach(b=>b.onclick=()=>{stop();topicId=b.dataset.topic;step=0;option=0;answers={};render();});
 app.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{stop();mode=b.dataset.mode;render();if(mode==="model")fullScript();});
 app.querySelectorAll("[data-option]").forEach(b=>b.onclick=()=>{option=Number(b.dataset.option);render();});
 document.getElementById("sp-listen-teacher").onclick=()=>say(t[0],"teacher");
 document.getElementById("sp-listen-model").onclick=()=>say(model,"student");
 document.getElementById("sp-stop").onclick=stop;
 document.getElementById("sp-save").onclick=()=>{answers[step]=document.getElementById("sp-answer").value.trim();document.getElementById("sp-status").textContent="Your answer has been saved.";};
 document.getElementById("sp-prev").onclick=()=>{if(step>0){stop();step--;render();}};
 document.getElementById("sp-next").onclick=()=>{answers[step]=document.getElementById("sp-answer").value.trim();if(step<7){stop();step++;render();}else summary();};
 document.getElementById("sp-script").onclick=fullScript;
 document.getElementById("sp-mic").onclick=mic;
}
function mic(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition,status=document.getElementById("sp-status");
 if(!SR){status.textContent="Speech recognition is not supported here. Please type your answer or try Chrome.";return;}
 try{if(recognition)recognition.stop();recognition=new SR();recognition.lang="en-US";recognition.interimResults=true;status.textContent="Listening… Please speak in English.";recognition.onresult=function(e){let s="";for(let i=e.resultIndex;i<e.results.length;i++)s+=e.results[i][0].transcript;document.getElementById("sp-answer").value=s;};recognition.onerror=function(e){status.textContent="Microphone: "+e.error+". You can type your answer instead.";};recognition.onend=function(){status.textContent="Speech capture finished. Edit the transcript and save it.";};recognition.start();}catch(e){status.textContent="Could not start the microphone. Check browser permission.";}
}
function summary(){
 const review=topic().turns.map(function(t,i){return '<div class="sp-review-item"><b>'+(i+1)+'. Teacher: '+esc(t[0])+'</b><p><span>Your answer:</span> '+esc(answers[i]||"(Not answered)")+'</p><p><span>Suggested answer:</span> '+esc(answer(t,i))+'</p></div>';}).join("");
 document.getElementById("sp-review").innerHTML='<section class="sp-summary"><h3>🎉 Practice completed!</h3><p>Compare your answers with the suggested responses. This tool supports self-practice; it does not automatically grade pronunciation.</p>'+review+'<button class="btn" id="sp-restart">Practise again</button></section>';
 document.getElementById("sp-restart").onclick=()=>{step=0;answers={};render();};
 document.getElementById("sp-review").scrollIntoView({behavior:"smooth",block:"start"});
}
function fullScript(){
 const lines=topic().turns.map(function(t,i){return '<div class="sp-script-line"><b>Teacher:</b> '+esc(t[0])+'<br><b>Student:</b> '+esc(answer(t,i))+'<button class="sp-listen" data-play="'+i+'">🔊 Play student answer</button></div>';}).join("");
 document.getElementById("sp-review").innerHTML='<section class="sp-summary"><h3>Full model conversation – '+topicId+'</h3><p>Listen to each student response and practise saying it aloud.</p>'+lines+'<button class="btn secondary" id="sp-close">Close</button></section>';
 document.querySelectorAll("[data-play]").forEach(b=>b.onclick=()=>say(answer(topic().turns[Number(b.dataset.play)],Number(b.dataset.play)),"student"));
 document.getElementById("sp-close").onclick=()=>document.getElementById("sp-review").innerHTML="";
}
document.addEventListener("DOMContentLoaded",function(){if(app)render();});
