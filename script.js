const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const STORAGE = { notes: "studybot-notes-v1", results: "studybot-results-v1", flash: "studybot-flash-v1", recent: "studybot-recent-v1" };

const quizBank = {
  Science: [
    {q:"What is the basic unit of life?",type:"multiple",difficulty:"Easy",options:["Atom","Cell","Organ","Tissue"],answer:"Cell",explanation:"The cell is the smallest structural and functional unit of a living organism."},
    {q:"Which gas do plants absorb during photosynthesis?",type:"multiple",difficulty:"Easy",options:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],answer:"Carbon dioxide",explanation:"Plants take in carbon dioxide and water to make glucose using light energy."},
    {q:"What is the chemical symbol for water?",type:"multiple",difficulty:"Easy",options:["CO₂","O₂","H₂O","NaCl"],answer:"H₂O",explanation:"A water molecule contains two hydrogen atoms and one oxygen atom."},
    {q:"True or false: The total mass is conserved in a closed chemical reaction.",type:"boolean",difficulty:"Medium",answer:"True",explanation:"Atoms are rearranged during a chemical reaction, so total mass stays the same in a closed system."},
    {q:"What force pulls objects towards Earth?",type:"multiple",difficulty:"Easy",options:["Friction","Gravity","Magnetism","Tension"],answer:"Gravity",explanation:"Gravity is the attractive force between objects with mass."},
    {q:"Name the process plants use to make glucose using light energy.",type:"short",difficulty:"Medium",answer:"photosynthesis",explanation:"Photosynthesis converts light energy into chemical energy stored in glucose."},
    {q:"Which particle has a negative electrical charge?",type:"multiple",difficulty:"Medium",options:["Proton","Neutron","Electron","Nucleus"],answer:"Electron",explanation:"Electrons carry a negative charge; protons are positive and neutrons are neutral."},
    {q:"True or false: Sound can travel through a vacuum.",type:"boolean",difficulty:"Medium",answer:"False",explanation:"Sound needs a medium, such as air, water or a solid, to travel through."},
    {q:"What is the centre of an atom called?",type:"multiple",difficulty:"Easy",options:["Shell","Nucleus","Electron cloud","Molecule"],answer:"Nucleus",explanation:"The nucleus is the dense centre of an atom and contains protons and neutrons."},
    {q:"What is the name for a change from a liquid to a gas?",type:"short",difficulty:"Medium",answer:"evaporation",explanation:"Evaporation is the change of state from liquid to gas at the surface of a liquid."}
  ],
  Mathematics: [
    {q:"What is 15% of 200?",type:"multiple",difficulty:"Easy",options:["15","20","30","45"],answer:"30",explanation:"10% of 200 is 20 and 5% is 10, giving 30 altogether."},
    {q:"Solve: 7 × 8.",type:"short",difficulty:"Easy",answer:"56",explanation:"Seven groups of eight equals 56."},
    {q:"True or false: A triangle's interior angles add up to 180°.",type:"boolean",difficulty:"Easy",answer:"True",explanation:"The interior angles of every Euclidean triangle sum to 180°."},
    {q:"What is the value of x if x + 9 = 16?",type:"multiple",difficulty:"Easy",options:["5","7","9","25"],answer:"7",explanation:"Subtract 9 from both sides: x = 16 − 9 = 7."},
    {q:"What is the area of a rectangle 6 cm long and 4 cm wide?",type:"multiple",difficulty:"Medium",options:["10 cm²","20 cm²","24 cm²","28 cm²"],answer:"24 cm²",explanation:"Area = length × width = 6 × 4 = 24 cm²."},
    {q:"Write 0.75 as a fraction in its simplest form.",type:"short",difficulty:"Medium",answer:"3/4",explanation:"0.75 = 75/100. Divide numerator and denominator by 25 to get 3/4."},
    {q:"What is the square root of 144?",type:"multiple",difficulty:"Easy",options:["10","11","12","14"],answer:"12",explanation:"12 × 12 = 144."},
    {q:"True or false: Parallel lines meet at one point.",type:"boolean",difficulty:"Medium",answer:"False",explanation:"Parallel lines in a plane remain the same distance apart and do not meet."},
    {q:"Simplify: 3a + 2a.",type:"short",difficulty:"Medium",answer:"5a",explanation:"Like terms can be combined: 3a + 2a = 5a."},
    {q:"What is the median of 2, 5, 7, 8, 13?",type:"multiple",difficulty:"Medium",options:["5","7","8","13"],answer:"7",explanation:"The median is the middle value in an ordered list. Here it is 7."}
  ],
  English: [
    {q:"What is a metaphor?",type:"multiple",difficulty:"Easy",options:["A direct comparison saying one thing is another","A comparison using 'like' or 'as'","A repeated consonant sound","An exaggeration"],answer:"A direct comparison saying one thing is another",explanation:"A metaphor describes something as something else to create meaning or imagery."},
    {q:"True or false: A simile often uses 'like' or 'as'.",type:"boolean",difficulty:"Easy",answer:"True",explanation:"A simile compares two things using words such as 'like' or 'as'."},
    {q:"What is the main purpose of a persuasive text?",type:"multiple",difficulty:"Easy",options:["To entertain only","To convince the audience","To list random facts","To describe a setting"],answer:"To convince the audience",explanation:"Persuasive writing aims to influence the audience's opinion or actions."},
    {q:"What is alliteration?",type:"short",difficulty:"Medium",answer:"repetition of initial consonant sounds",explanation:"Alliteration is the repetition of the same or similar initial consonant sounds in nearby words."},
    {q:"Which point of view uses 'I' and 'we'?",type:"multiple",difficulty:"Easy",options:["First person","Second person","Third person","Omniscient"],answer:"First person",explanation:"First-person narration uses pronouns such as I, me, we and us."},
    {q:"True or false: A thesis statement presents the central argument of an essay.",type:"boolean",difficulty:"Medium",answer:"True",explanation:"A thesis statement communicates the main claim or argument that the essay develops."},
    {q:"What is the term for the time and place of a story?",type:"short",difficulty:"Easy",answer:"setting",explanation:"The setting establishes when and where a story takes place."},
    {q:"Which technique gives human qualities to non-human things?",type:"multiple",difficulty:"Medium",options:["Hyperbole","Personification","Onomatopoeia","Irony"],answer:"Personification",explanation:"Personification attributes human characteristics or actions to non-human things."},
    {q:"What is hyperbole?",type:"multiple",difficulty:"Medium",options:["A subtle hint","A direct quotation","Deliberate exaggeration","A sound word"],answer:"Deliberate exaggeration",explanation:"Hyperbole uses deliberate exaggeration for emphasis or effect."},
    {q:"What does the word 'contrast' mean in an analysis?",type:"short",difficulty:"Medium",answer:"show differences",explanation:"To contrast is to identify or explain differences between two or more things."}
  ]
};

const flashBank = {
  Science:[
    ["What is an atom?","The smallest unit of an element that retains its chemical properties."],
    ["What is photosynthesis?","The process plants use to convert light energy, water and carbon dioxide into glucose and oxygen."],
    ["What is the role of the nucleus in a cell?","It contains genetic material (DNA) and controls many cell activities."],
    ["State the law of conservation of mass.","Mass is neither created nor destroyed in a closed system during a chemical reaction."],
    ["What is gravity?","An attractive force between objects that have mass."]
  ],
  Mathematics:[
    ["How do you calculate the area of a rectangle?","Area = length × width."],
    ["What is a prime number?","A whole number greater than 1 with exactly two factors: 1 and itself."],
    ["What is the formula for the area of a triangle?","Area = ½ × base × perpendicular height."],
    ["What does the median represent?","The middle value in an ordered data set."],
    ["How do you convert a percentage to a decimal?","Divide the percentage by 100."]
  ],
  English:[
    ["What is a metaphor?","A direct comparison that describes one thing as another."],
    ["What is a simile?","A comparison between two things using 'like' or 'as'."],
    ["What is personification?","Giving human qualities or actions to non-human things."],
    ["What is a thesis statement?","A sentence that presents the central argument of an essay."],
    ["What is alliteration?","The repetition of initial consonant sounds in nearby words."]
  ]
};

const botResponses = [
  {keys:["hello","hi","hey"],reply:"Hi! What subject are you studying today? I can share general revision strategies and explain a few common study concepts."},
  {keys:["revise","revision","test","exam","study"],reply:"Try breaking the topic into smaller sections. Use active recall to test what you remember, then revisit the parts you found difficult. Short, focused sessions with breaks can also help."},
  {keys:["active recall","recall"],reply:"Active recall means trying to retrieve information from memory without looking at your notes. You can practise it with flashcards, practice questions or by explaining a concept from memory."},
  {keys:["flashcard","flash cards"],reply:"Put one clear question or key term on the front and a short answer on the back. Try answering before flipping the card. Keep each card focused on one idea."},
  {keys:["quiz","practice question","practice questions"],reply:"Practice questions help you check what you understand and what needs more revision. Choose a topic, attempt questions without notes, then review the explanations for mistakes."},
  {keys:["notes","summar","summary"],reply:"For useful study notes, keep the main ideas, definitions and examples. Use headings and bullet points. After summarising, check that you have not removed information you need."},
  {keys:["focus","concentrat","distract"],reply:"Choose one small task, put unrelated tabs away and work for a manageable block of time. Take a short break between blocks and decide what you will do next before restarting."},
  {keys:["memory","remember"],reply:"To remember information, revisit it over several days rather than cramming once. Test yourself, explain ideas in your own words and connect new information to examples."},
  {keys:["math","mathematics","equation"],reply:"For maths, work through an example step by step, then try a similar question without looking. If you get stuck, identify the exact step that is confusing and review that skill."},
  {keys:["science","photosynthesis","cell","atom"],reply:"For science, learn key vocabulary and practise explaining processes in the correct order. Diagrams, labelled drawings and short recall questions can help you check your understanding."},
  {keys:["english","essay","paragraph"],reply:"For an analytical paragraph, make a clear point, include relevant evidence, explain how the evidence supports your point, and link back to the question."},
  {keys:["thank"],reply:"You're welcome. Keep checking your understanding rather than only rereading your notes."},
  {keys:["help"],reply:"Try asking about revision, active recall, flashcards, quizzes, focus, memory, maths, science or English. I respond to a limited set of programmed topics."}
];

function safeRead(key, fallback) { try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; } }
function safeWrite(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { showToast("Could not save. Browser storage may be unavailable."); return false; } }
function showToast(message) { const toast = $("#toast"); toast.textContent = message; toast.classList.add("show"); clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.classList.remove("show"), 2300); }
function setRecent(name, icon) { let recent = safeRead(STORAGE.recent, []); recent = [{name,icon,time:Date.now()},...recent.filter(x=>x.name!==name)].slice(0,3); safeWrite(STORAGE.recent,recent); renderDashboard(); }
function goTo(section) {
  if (!$("#"+section)) return;
  $$(".page-section").forEach(s=>s.classList.toggle("active",s.id===section));
  $$(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.section===section));
  $("#pageName").textContent = ({dashboard:"Dashboard",chatbot:"Study chatbot",quiz:"Quiz generator",flashcards:"Flashcards",notes:"Notes summariser"})[section];
  $("#sidebar").classList.remove("open"); $("#menuToggle").setAttribute("aria-expanded","false");
  if(section!=="dashboard") setRecent($("#pageName").textContent,({chatbot:"◉",quiz:"▤",flashcards:"▣",notes:"✎"})[section]);
  window.location.hash=section;
}
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>goTo(b.dataset.go)));
$$(".nav-link").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();goTo(a.dataset.section)}));
$("#menuToggle").addEventListener("click",()=>{const open=$("#sidebar").classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open));});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("#sidebar").classList.remove("open");});
$("#todayDate").textContent=new Intl.DateTimeFormat(undefined,{weekday:"short",month:"short",day:"numeric"}).format(new Date());

function renderDashboard(){
  const results=safeRead(STORAGE.results,[]), flash=safeRead(STORAGE.flash,{});
  $("#quizCount").textContent=results.length;
  $("#averageScore").textContent=results.length?Math.round(results.reduce((a,r)=>a+r.percent,0)/results.length)+"%":"—";
  $("#cardsKnown").textContent=Object.values(flash).filter(x=>x==="know").length;
  $("#activityNote").textContent=results.length?`Your latest quiz score was ${results[0].percent}% in ${results[0].subject}. Keep practising.`:"Your activity will appear here as you use Study Bot.";
  const recent=safeRead(STORAGE.recent,[]);
  $("#recentTools").innerHTML=recent.length?recent.map(x=>`<div class="recent-item"><span>${x.icon}</span><div><strong>${escapeHTML(x.name)}</strong><small>Opened recently</small></div></div>`).join(""):'<p class="empty-small">Your recently used tools will appear here.</p>';
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
renderDashboard();
if(location.hash && $("#"+location.hash.slice(1))) goTo(location.hash.slice(1));

// Rule-based chatbot
function botReply(message){
  const clean=message.toLowerCase().replace(/[^\w\s]/g," ");
  const match=botResponses.find(item=>item.keys.some(key=>clean.includes(key)));
  return match?match.reply:"I don't have a programmed response for that question yet. Try asking about revision, active recall, flashcards, quizzes, focus, memory, maths, science or English.";
}
function addMessage(text,who){
  const row=document.createElement("div");row.className=`message ${who==="user"?"user-message":"bot-message"}`;
  const avatar=document.createElement("div");avatar.className="message-avatar";avatar.textContent=who==="user"?"Y":"S";
  const content=document.createElement("div");content.className="message-content";
  const p=document.createElement("p");p.textContent=text;
  const time=document.createElement("time");time.textContent=who==="user"?"You":"Study Bot";
  content.append(p,time);row.append(avatar,content);$("#chatMessages").append(row);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;
}
$("#chatForm").addEventListener("submit",e=>{
  e.preventDefault();const input=$("#chatInput"),message=input.value.trim();if(!message){showToast("Type a question first.");input.focus();return;}
  addMessage(message,"user");input.value="";
  window.setTimeout(()=>addMessage(botReply(message),"bot"),180);
});
$$(".suggestion").forEach(b=>b.addEventListener("click",()=>{$("#chatInput").value=b.dataset.question;$("#chatForm").requestSubmit();}));
$("#clearChat").addEventListener("click",()=>{$("#chatMessages").innerHTML='<div class="message bot-message"><div class="message-avatar">S</div><div class="message-content"><p>Conversation cleared. What would you like to study?</p><time>Study Bot</time></div></div>';showToast("Conversation cleared.");});

// Quiz engine
let quizState={questions:[],index:0,answers:[],selected:null,subject:"",locked:false};
function shuffle(array){const copy=[...array];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
function startQuiz(){
  const subject=$("#quizSubject").value,difficulty=$("#quizDifficulty").value,amount=Number($("#quizAmount").value);
  let pool=quizBank[subject].filter(q=>difficulty==="All"||q.difficulty===difficulty);
  if(!pool.length){$("#quizError").textContent="No questions match that selection.";return;}
  quizState={questions:shuffle(pool).slice(0,Math.min(amount,pool.length)),index:0,answers:[],selected:null,subject,locked:false};
  $("#quizError").textContent="";$("#quizSetup").classList.add("hidden");$("#quizResults").classList.add("hidden");$("#quizPlay").classList.remove("hidden");renderQuestion();
}
function renderQuestion(){
  const q=quizState.questions[quizState.index],total=quizState.questions.length;
  quizState.selected=null;quizState.locked=false;
  $("#quizLabel").textContent=quizState.subject.toUpperCase()+" · PRACTICE";
  $("#quizProgressText").textContent=`Question ${quizState.index+1} of ${total}`;
  $("#quizProgressBar").style.width=`${quizState.index/total*100}%`;
  $("#questionType").textContent=q.type==="multiple"?"MULTIPLE CHOICE":q.type==="boolean"?"TRUE OR FALSE":"SHORT ANSWER";
  $("#questionDifficulty").textContent=q.difficulty.toUpperCase();$("#questionText").textContent=q.q;
  $("#answerError").textContent="";$("#answerFeedback").className="answer-feedback hidden";$("#answerFeedback").textContent="";
  $("#submitAnswer").classList.remove("hidden");$("#nextQuestion").classList.add("hidden");
  const area=$("#answerArea");area.innerHTML="";
  if(q.type==="multiple"||q.type==="boolean"){
    const options=q.type==="boolean"?["True","False"]:q.options;
    options.forEach((option,i)=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.innerHTML=`<span class="option-letter">${String.fromCharCode(65+i)}</span><span>${escapeHTML(option)}</span>`;b.addEventListener("click",()=>{if(quizState.locked)return;quizState.selected=option;$$(".answer-option",area).forEach(x=>x.classList.toggle("selected",x===b));});area.append(b);});
  }else{const input=document.createElement("input");input.className="short-answer";input.id="shortAnswer";input.placeholder="Type your answer...";input.setAttribute("aria-label","Your short answer");area.append(input);}
}
function normaliseAnswer(v){return v.toLowerCase().trim().replace(/[.,!?]/g,"").replace(/\s+/g," ");}
function checkAnswer(){
  const q=quizState.questions[quizState.index];let answer=q.type==="short"?$("#shortAnswer").value.trim():quizState.selected;
  if(!answer){$("#answerError").textContent="Choose or enter an answer before continuing.";return;}
  const correct=q.type==="short"?normaliseAnswer(answer)===normaliseAnswer(q.answer):answer===q.answer;
  quizState.answers.push({question:q.q,userAnswer:answer,correctAnswer:q.answer,correct,explanation:q.explanation});
  quizState.locked=true;$("#answerError").textContent="";
  $("#answerFeedback").className=`answer-feedback ${correct?"correct":"incorrect"}`;
  $("#answerFeedback").textContent=`${correct?"Correct!":"Not quite."} ${q.explanation}`;
  $$(".answer-option").forEach(b=>{const val=b.textContent.slice(1).trim();if(val===q.answer)b.classList.add("selected");b.disabled=true;});
  if($("#shortAnswer"))$("#shortAnswer").disabled=true;
  $("#submitAnswer").classList.add("hidden");$("#nextQuestion").classList.remove("hidden");
  $("#nextQuestion").textContent=quizState.index===quizState.questions.length-1?"See results →":"Next question →";
}
function finishQuiz(){
  $("#quizPlay").classList.add("hidden");$("#quizResults").classList.remove("hidden");
  const correct=quizState.answers.filter(a=>a.correct).length,total=quizState.questions.length,percent=Math.round(correct/total*100);
  $("#resultScore").textContent=`${correct}/${total}`;$("#resultPercent").textContent=`${percent}%`;
  $("#resultHeading").textContent=percent===100?"Perfect score!":percent>=70?"Good work!":"Keep practising!";
  $("#resultMessage").textContent=percent>=70?"You have a solid result. Review the explanations to strengthen your understanding.":"Use the answer explanations to identify what to revise next.";
  $("#resultReview").innerHTML=quizState.answers.map((a,i)=>`<div class="review-item"><strong>${i+1}. ${escapeHTML(a.question)}</strong><span class="${a.correct?"good":"bad"}">${a.correct?"Correct":"Your answer: "+escapeHTML(a.userAnswer)+" · Correct answer: "+escapeHTML(a.correctAnswer)}</span><div>${escapeHTML(a.explanation)}</div></div>`).join("");
  const results=safeRead(STORAGE.results,[]);results.unshift({subject:quizState.subject,percent,date:Date.now()});safeWrite(STORAGE.results,results.slice(0,30));renderDashboard();
}
$("#startQuiz").addEventListener("click",startQuiz);$("#submitAnswer").addEventListener("click",checkAnswer);
$("#nextQuestion").addEventListener("click",()=>{if(quizState.index<quizState.questions.length-1){quizState.index++;renderQuestion();}else finishQuiz();});
$("#quitQuiz").addEventListener("click",()=>{$("#quizPlay").classList.add("hidden");$("#quizSetup").classList.remove("hidden");});
$("#retryQuiz").addEventListener("click",startQuiz);$("#backQuizSetup").addEventListener("click",()=>{$("#quizResults").classList.add("hidden");$("#quizSetup").classList.remove("hidden");});

// Flashcards
let flashCards=[],flashIndex=0,flashFlipped=false,flashSubject="Science";
function loadFlashcards(){
  flashSubject=$("#flashSubject").value;flashCards=flashBank[flashSubject].map((pair,i)=>({id:`${flashSubject}-${i}`,q:pair[0],a:pair[1]}));flashIndex=0;flashFlipped=false;renderFlashcard();
}
function renderFlashcard(){
  const card=flashCards[flashIndex],progress=safeRead(STORAGE.flash,{});
  $("#flashCounter").textContent=`Card ${flashIndex+1} of ${flashCards.length}`;
  const reviewed=flashCards.filter(c=>progress[c.id]).length,known=flashCards.filter(c=>progress[c.id]==="know").length;
  $("#flashProgressText").textContent=`${reviewed} marked · ${Math.round(reviewed/flashCards.length*100)}% reviewed`;
  $("#flashProgressBar").style.width=`${reviewed/flashCards.length*100}%`;
  $("#flashMain").textContent=flashFlipped?card.a:card.q;$("#flashLabel").textContent=flashFlipped?"ANSWER":"QUESTION";
  $("#flashHint").textContent=flashFlipped?"Click or press Enter to see question":"Click or press Enter to flip";
  $("#flashcard").setAttribute("aria-label",flashFlipped?"Show question":"Flip flashcard to reveal answer");
  $("#markKnow").classList.toggle("active",progress[card.id]==="know");$("#markRevise").classList.toggle("active",progress[card.id]==="revise");
  $("#previousCard").disabled=flashIndex===0;$("#nextCard").disabled=flashIndex===flashCards.length-1;
  $("#previousCard").style.opacity=flashIndex===0?".45":"1";$("#nextCard").style.opacity=flashIndex===flashCards.length-1?".45":"1";
}
function flipFlashcard(){flashFlipped=!flashFlipped;renderFlashcard();}
$("#flashcard").addEventListener("click",flipFlashcard);$("#flashcard").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flipFlashcard();}});
$("#previousCard").addEventListener("click",()=>{if(flashIndex>0){flashIndex--;flashFlipped=false;renderFlashcard();}});
$("#nextCard").addEventListener("click",()=>{if(flashIndex<flashCards.length-1){flashIndex++;flashFlipped=false;renderFlashcard();}});
function markFlashcard(status){const progress=safeRead(STORAGE.flash,{});progress[flashCards[flashIndex].id]=status;safeWrite(STORAGE.flash,progress);renderFlashcard();renderDashboard();}
$("#markKnow").addEventListener("click",()=>markFlashcard("know"));$("#markRevise").addEventListener("click",()=>markFlashcard("revise"));
$("#flashSubject").addEventListener("change",loadFlashcards);
$("#shuffleCards").addEventListener("click",()=>{flashCards=shuffle(flashCards);flashIndex=0;flashFlipped=false;renderFlashcard();showToast("Flashcards shuffled.");});
loadFlashcards();

// Notes: heuristic sentence ranking, not semantic or AI summarisation
const notesInput=$("#notesInput");
function updateWordCount(){const words=notesInput.value.trim().match(/\S+/g)||[];$("#wordCount").textContent=`${words.length} words`;}
notesInput.addEventListener("input",()=>{updateWordCount();$("#saveIndicator").textContent="Unsaved changes";$("#saveIndicator").classList.remove("saved");});
function makeSummary(text){
  const sentences=text.replace(/\n+/g," ").match(/[^.!?]+[.!?]?/g)?.map(s=>s.trim()).filter(s=>s.length>25)||[];
  if(!sentences.length)return [];
  const stop=new Set(["the","and","that","this","with","from","have","were","their","there","which","when","where","what","into","than","then","they","them","will","would","could","should","about","because","also","been","being","some","such","these","those","your","very","more","most","each","other","through","during","while","does","each","using","used","make","made","over","under","after","before","between","both","only","many","much","each","its","are","was","for","but","not","you","can","has","had","our","out","all","any","one","two","three","a","an","as","at","by","in","is","it","of","on","or","to","if","we"]);
  const freq={};sentences.forEach(s=>s.toLowerCase().match(/[a-z]{3,}/g)?.forEach(w=>{if(!stop.has(w))freq[w]=(freq[w]||0)+1;}));
  const ranked=sentences.map((s,i)=>{const words=s.toLowerCase().match(/[a-z]{3,}/g)||[];const score=words.reduce((sum,w)=>sum+(freq[w]||0),0)/Math.max(words.length,1)+Math.min(s.length,180)/500;return {s,i,score};});
  const count=Math.max(1,Math.min(6,Math.ceil(sentences.length*.35)));
  return ranked.sort((a,b)=>b.score-a.score).slice(0,count).sort((a,b)=>a.i-b.i).map(x=>x.s);
}
let currentSummary="";
$("#summariseNotes").addEventListener("click",()=>{
  const text=notesInput.value.trim();$("#notesError").textContent="";
  if(text.length<30){$("#notesError").textContent="Add a little more text (at least 30 characters) before creating key points.";return;}
  const points=makeSummary(text);if(!points.length){$("#notesError").textContent="Could not find complete sentences. Add sentences with punctuation and try again.";return;}
  currentSummary=points.map(x=>"• "+x).join("\n");
  $("#summaryOutput").innerHTML=`<ul class="summary-list">${points.map(x=>`<li>${escapeHTML(x)}</li>`).join("")}</ul>`;
  $("#summaryCount").textContent=`${points.length} key points`;$("#copySummary").disabled=false;showToast("Key points created.");
});
$("#copySummary").addEventListener("click",async()=>{if(!currentSummary)return;try{await navigator.clipboard.writeText(currentSummary);showToast("Summary copied.");}catch{const area=document.createElement("textarea");area.value=currentSummary;document.body.append(area);area.select();document.execCommand("copy");area.remove();showToast("Summary copied.");}});
$("#saveNotes").addEventListener("click",()=>{if(safeWrite(STORAGE.notes,notesInput.value)){$("#saveIndicator").textContent="Saved";$("#saveIndicator").classList.add("saved");showToast("Notes saved on this device.");}});
$("#clearNotes").addEventListener("click",()=>{if(!notesInput.value.trim())return;notesInput.value="";updateWordCount();$("#saveIndicator").textContent="Not saved";$("#saveIndicator").classList.remove("saved");$("#notesError").textContent="";showToast("Editor cleared. Previously saved notes remain until you save the empty editor.");});
const savedNotes=safeRead(STORAGE.notes,"");if(savedNotes){notesInput.value=savedNotes;$("#saveIndicator").textContent="Saved";$("#saveIndicator").classList.add("saved");}updateWordCount();
