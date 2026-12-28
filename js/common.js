const STORE_KEY = "english8_final_review_v1_2";
function readState(){try{return JSON.parse(localStorage.getItem(STORE_KEY))||{completed:[],scores:{},answers:{}}}catch(e){return {completed:[],scores:{},answers:{}}}}
function saveState(s){localStorage.setItem(STORE_KEY,JSON.stringify(s))}
// Audio files are stored in the repository root: /Sai1.mp3, /Sai2.mp3, /Sai3.mp3.
const WRONG_AUDIO_BASE = new URL("../", document.currentScript.src);
let lastWrongSound = -1;
let wrongAudioPlayer = null;
function playSynthTone(ok){
 try{
  const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;
  const ctx=new Ctx(), now=ctx.currentTime;
  const notes=ok?[523.25,659.25,783.99]:[260,196];
  notes.forEach((freq,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=ok?"sine":"triangle";o.frequency.value=freq;g.gain.setValueAtTime(.0001,now+i*.12);g.gain.exponentialRampToValueAtTime(.16,now+i*.12+.025);g.gain.exponentialRampToValueAtTime(.0001,now+i*.12+.19);o.connect(g);g.connect(ctx.destination);o.start(now+i*.12);o.stop(now+i*.12+.21)});
  setTimeout(()=>ctx.close(),700);
 }catch(e){}
}
function playTone(ok){
 if(ok){playSynthTone(true);return}
 let pick=Math.floor(Math.random()*3);
 if(pick===lastWrongSound)pick=(pick+1+Math.floor(Math.random()*2))%3;
 lastWrongSound=pick;
 try{
  if(wrongAudioPlayer){wrongAudioPlayer.pause();wrongAudioPlayer.currentTime=0}
  wrongAudioPlayer=new Audio(new URL(`Sai${pick+1}.mp3`,WRONG_AUDIO_BASE).href);
  wrongAudioPlayer.onerror=()=>playSynthTone(false);
  const playback=wrongAudioPlayer.play();
  if(playback&&typeof playback.catch==="function")playback.catch(()=>playSynthTone(false));
 }catch(e){playSynthTone(false)}
}
function stageIndex(id){return STAGES.findIndex(x=>x.id===id)}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function passageFor(stage){if(stage==="cloze-test")return CLOZE;if(stage==="reading")return READING;return ""}
function shuffleInPlace(items){
 const a=[...items];
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
function remapOptionLabels(text,oldToNew){
 return String(text||"").replace(/(^|\n)([A-D])\./g,(match,prefix,letter)=>{
  const oldIndex=letter.charCodeAt(0)-65;
  return prefix+String.fromCharCode(65+(oldToNew[oldIndex]??oldIndex))+".";
 });
}
function stageQuestions(id){
 let items=QUESTIONS.filter(q=>q.stage===id).map(q=>({...q}));
 // Keep the Reading passage's five questions in their authored order.
 if(id!=="reading") items=shuffleInPlace(items);
 // Shuffle every MCQ's options, including Reading, while preserving answer keys.
 return items.map(q=>{
  if(!Array.isArray(q.opts)) return q;
  const oldOptions=[...q.opts],order=shuffleInPlace(oldOptions.map((_,i)=>i));
  const oldToNew=[];order.forEach((oldIndex,newIndex)=>oldToNew[oldIndex]=newIndex);
  q.opts=order.map(i=>oldOptions[i]);
  q.a=oldToNew[q.a];
  q.ex=remapOptionLabels(q.ex,oldToNew);
  q.vi=remapOptionLabels(q.vi,oldToNew);
  q.tip=remapOptionLabels(q.tip,oldToNew);
  return q;
 });
}
function headerHTML(){return `<header><div class="school">ENGLISH REVIEW • SCHOOL YEAR 2026–2027</div><h1 class="brand">ENGLISH 8 – FINAL SEMESTER</h1><p class="subtitle">The Final Semester Challenge</p><div class="mascot" aria-label="rabbit">🐰</div></header>`}
function renderHome(){
 const state=readState();
 document.title="English 8 – Final Semester Challenge";
 const cards=STAGES.map((s,i)=>{
  const prevDone=i===0||state.completed.includes(STAGES[i-1].id),done=state.completed.includes(s.id);
  return `<a class="stage ${prevDone?"":"locked"} ${done?"done":""}" href="parts/${s.id}.html"><span class="stage-num">${done?"✓":String(i+1).padStart(2,"0")}</span><span><strong>${esc(s.title)}</strong><small>${esc(s.range)} • ${done?"Completed":prevDone?"Ready to start":"Complete the previous stage first"}</small></span></a>`;
 }).join("");
 const total=STAGES.reduce((n,s)=>n+(state.scores[s.id]||0),0);
 document.getElementById("app").innerHTML=`<div class="panel">${headerHTML()}<div class="speech">Chào mừng em đến với hành trình ôn tập Tiếng Anh 8! Hãy hoàn thành lần lượt 7 chặng để chinh phục 38 câu hỏi nhé!</div><div class="stats"><span>🏁 Hoàn thành: ${state.completed.length}/7</span><span>⭐ Điểm luyện tập: ${total}/38</span></div><h2>Learning Journey</h2><div class="grid">${cards}</div><section class="sp-home-entry"><div><span class="sp-kicker">NEW • SPEAKING</span><h2>Speaking Practice</h2><p class="muted">Luyện hội thoại theo hai mã đề nói 801 và 802 – Guided Practice, Model Conversation và Exam Simulation.</p></div><a class="btn pink" href="parts/speaking.html">Start speaking practice →</a></section><div class="actions"><button class="btn pink" id="reset">Reset progress</button></div><p class="muted">Tiến trình được lưu trên trình duyệt này. Hãy dùng cùng một thiết bị/trình duyệt để tiếp tục.</p></div><div class="footer">🐰 Learn a little every day, and you will go a long way!</div>`;
 document.getElementById("reset").onclick=()=>{if(confirm("Bạn có chắc muốn xóa toàn bộ tiến trình và điểm đã lưu?")){localStorage.removeItem(STORE_KEY);renderHome()}};
}
function normalize(s){return s.toLowerCase().trim().replace(/[“”"']/g,"").replace(/[.!?]+$/,"").replace(/\s+/g," ").replace(/\s+([,.!?])/g,"$1")}
function renderStage(id){
 const stage=STAGES.find(s=>s.id===id);if(!stage){location.href="../index.html";return}
 const state=readState(),idx=stageIndex(id);
 if(idx>0&&!state.completed.includes(STAGES[idx-1].id)){location.href="../index.html";return}
 const qs=stageQuestions(id);let pos=0,correct=0,wrong=0,locked=false;
 document.title=stage.title+" | English 8";
 const app=document.getElementById("app");
 function draw(){
  if(pos>=qs.length){finish();return}
  locked=false;const q=qs[pos],globalNum=q.n;
  let passage=passageFor(id);
  app.innerHTML=`<div class="panel">${headerHTML()}<div class="topline"><a class="btn secondary" href="../index.html">← Home</a><span class="pill">${esc(stage.range)}</span><span class="pill">Question ${pos+1}/${qs.length}</span></div><div class="progress"><span style="width:${pos/qs.length*100}%"></span></div>${passage?`<div class="passage">${esc(passage)}${id==="cloze-test"?'<div class="glossary"><b>Glossary:</b> slow down: sống chậm lại; routine: thói quen; expert: chuyên gia; quality time: thời gian chất lượng.</div>': '<div class="glossary"><b>Glossary:</b> ancestor: tổ tiên; ancient brick tower: tháp gạch cổ; solemn: trang nghiêm; brocade cloth: vải thổ cẩm.</div>'}</div>`:""}<div class="label">${esc(stage.title)} • Question ${globalNum}</div><div class="question">${esc(q.q).replace(/\n/g,"<br>")}</div>${q.opts?`<div class="options">${q.opts.map((o,i)=>`<button class="option" data-choice="${i}">${String.fromCharCode(65+i)}. ${esc(o)}</button>`).join("")}</div>`:`<label class="label" for="answer">Your answer</label><input class="input-answer" id="answer" autocomplete="off" placeholder="Type your complete sentence here..."><div class="actions"><button class="btn" id="check">Check Answer</button><button class="btn secondary" id="show">Show answer & explanation</button></div>`}<div id="feedback"></div><div class="actions" id="next-wrap"></div><div class="stats"><span>✓ Correct: ${correct}</span><span>✗ Incorrect: ${wrong}</span></div></div>`;
  if(q.opts)app.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>answerMC(Number(b.dataset.choice)));
  else {document.getElementById("check").onclick=()=>answerText();document.getElementById("show").onclick=()=>showTextAnswer(false)}
 }
 function showFeedback(isCorrect, q, userText=""){
  const fb=document.getElementById("feedback");
  fb.innerHTML=`<div class="feedback ${isCorrect?"good":"bad"}"><h3>${isCorrect?"🎉 Excellent! Correct answer.":"💡 Let's learn from this answer."}</h3><p><b>Correct answer:</b> ${esc(q.opts?String.fromCharCode(65+q.a)+". "+q.opts[q.a]:q.answer)}</p>${userText?`<p><b>Your answer:</b> ${esc(userText)}</p>`:""}<p><span class="label">Explanation</span><br>${esc(q.ex)}</p><p><span class="label">Vietnamese translation</span><br>${esc(q.vi)}</p><p><span class="label">Remember</span><br>${esc(q.tip)}</p></div>`;
  document.getElementById("next-wrap").innerHTML=`<button class="btn" id="next">${pos===qs.length-1?"Finish stage":"Next question →"}</button>`;
  document.getElementById("next").onclick=()=>{pos++;draw()};
 }
 function answerMC(choice){
  if(locked)return;locked=true;const q=qs[pos],ok=choice===q.a;ok?correct++:wrong++;playTone(ok);
  app.querySelectorAll("[data-choice]").forEach((b,i)=>{b.disabled=true;if(i===q.a)b.classList.add("correct");if(i===choice&&!ok)b.classList.add("wrong")});
  showFeedback(ok,q, q.opts[choice]);
  const stat=app.querySelector(".stats");stat.innerHTML=`<span>✓ Correct: ${correct}</span><span>✗ Incorrect: ${wrong}</span>`;
 }
 function answerText(){
  if(locked)return;const q=qs[pos],v=document.getElementById("answer").value.trim();if(!v){alert("Em hãy nhập câu trả lời trước nhé!");return}
  const ok=normalize(v)===normalize(q.answer);locked=true;ok?correct++:wrong++;playTone(ok);document.getElementById("answer").disabled=true;
  showFeedback(ok,q,v);app.querySelector(".stats").innerHTML=`<span>✓ Correct: ${correct}</span><span>✗ Incorrect: ${wrong}</span>`;
 }
 function showTextAnswer(countAsWrong){
  if(locked)return;const q=qs[pos];locked=true;if(countAsWrong){wrong++;playTone(false)}
  document.getElementById("answer").disabled=true;showFeedback(false,q,document.getElementById("answer").value.trim()||"(No answer)");app.querySelector(".stats").innerHTML=`<span>✓ Correct: ${correct}</span><span>✗ Incorrect: ${wrong}</span>`;
 }
 function finish(){
  const percent=Math.round(correct/qs.length*100);
  const required=Math.ceil(qs.length*0.8);
  const passed=correct>=required;
  const next=STAGES[idx+1];

  if(passed){
   const previous=state.scores[id]||0;
   state.completed=[...new Set([...state.completed,id])];
   state.scores[id]=Math.max(previous,correct);
   state.answers[id]={correct,wrong,at:new Date().toISOString(),passed:true};
   saveState(state);
   app.innerHTML=`<div class="panel result">${headerHTML()}<div class="speech">🎉 Chúc mừng em! Em đã vượt qua chặng ${idx+1}: ${esc(stage.title)}.</div><div class="result-score">${correct}/${qs.length}</div><h2>${percent}% correct</h2><div class="stats"><span>✓ Correct: ${correct}</span><span>✗ Incorrect: ${wrong}</span></div><p>${correct===qs.length?"Perfect! Em đã làm rất tốt!":"Good job! Em đã đạt yêu cầu tối thiểu 80%."}</p><p class="muted">Chặng này đã được mở khóa. ${next?"Em có thể tiếp tục sang chặng tiếp theo.":"Em đã hoàn thành toàn bộ hành trình!"}</p><div class="actions" style="justify-content:center"><a class="btn secondary" href="../index.html">Back to journey</a>${next?`<a class="btn" href="${next.id}.html">Continue to ${esc(next.title)} →</a>`:`<a class="btn" href="../index.html">View final results →</a>`}</div><p class="muted">Điểm cao nhất của chặng được lưu trên trình duyệt này.</p></div>`;
  }else{
   // A failed attempt is not saved. The learner must restart this stage from Question 1.
   delete state.answers[id];
   saveState(state);
   app.innerHTML=`<div class="panel result">${headerHTML()}<div class="speech">💪 Em chưa đạt điều kiện để mở chặng tiếp theo. Hãy xem lại lời giải và thử sức một lần nữa nhé!</div><div class="result-score">${correct}/${qs.length}</div><h2>${percent}% correct</h2><div class="stats"><span>✓ Correct: ${correct}</span><span>✗ Incorrect: ${wrong}</span></div><p><b>Yêu cầu:</b> Cần đúng ít nhất ${required}/${qs.length} câu (80%) để vượt qua chặng này.</p><p class="muted">Toàn bộ câu trả lời của lượt làm chưa đạt sẽ được đặt lại. Khi bấm “Try again”, em sẽ bắt đầu lại từ câu đầu tiên.</p><div class="actions" style="justify-content:center"><button class="btn pink" id="retry">↻ Reset answers & try again</button><a class="btn secondary" href="../index.html">Back to journey</a></div></div>`;
   document.getElementById("retry").onclick=()=>{pos=0;correct=0;wrong=0;draw()};
  }
 }
 draw();
}
document.addEventListener("DOMContentLoaded",()=>{const app=document.getElementById("app");if(app){const id=app.dataset.stage;if(id)renderStage(id);else renderHome()}});
