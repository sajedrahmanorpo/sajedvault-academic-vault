"use strict";
/* SajedVault, Sajed Rahman's personal academic vault. Local-first, no server needed. */

const ICONS = {
  home:'<path d="M4 11 12 4l8 7"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>',
  vault:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="12" r="3.4"/><path d="M12 8.6V6M12 18v-2.6M8.6 12H6M18 12h-2.6"/>',
  book:'<path d="M5 4h13a1 1 0 0 1 1 1v15H6a1 1 0 0 1-1-1z"/><path d="M5 16a1 1 0 0 1 1-1h13"/>',
  flask:'<path d="M10 3h4M11 3v6l-5.5 9A2 2 0 0 0 7.2 21h9.6a2 2 0 0 0 1.7-3L13 9V3"/><path d="M8 15h8"/>',
  board:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v3M8 21l4-2 4 2"/>',
  bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
  users:'<circle cx="9" cy="8" r="3.4"/><path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><path d="M16 5.2a3.4 3.4 0 0 1 0 5.9M17.8 15.4c1.7.7 2.8 2.3 3.2 4.6"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  spark:'<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/><path d="M19 16.5l.8 2.2 2.2.8-2.2.8L19 22.5l-.8-2.2-2.2-.8 2.2-.8z"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
  download:'<path d="M12 4v11M7 11l5 5 5-5"/><path d="M4 20h16"/>',
  upload:'<path d="M12 15V4M7 8l5-5 5 5"/><path d="M4 20h16"/>',
  pin:'<path d="M9 4h6l-1 7 3.5 3.5H6.5L10 11z"/><path d="M12 14.5V21"/>',
  note:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>',
  code:'<path d="m8 8-4.5 4L8 16M16 8l4.5 4L16 16M13.5 5l-3 14"/>',
  syllabus:'<path d="M5 4h14v16H5z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  edit:'<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="m14.5 6.5 3 3"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/>',
  copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
  send:'<path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8z"/>',
  ext:'<path d="M14 4h6v6M20 4 11 13"/><path d="M19 13.5V20H4V5h6.5"/>',
  check:'<path d="m4.5 12.5 5 5L19.5 7"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'
};
function icon(name){
  return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[name]||ICONS.note)+'</svg>';
}
document.querySelectorAll("[data-icon]").forEach(el=>{ el.innerHTML = icon(el.dataset.icon); });

const T = {
  en:{dashboard:"Dashboard",vault:"Vault",subjects:"Subjects",lab:"Lab & Viva",board:"Blackboard",notices:"Exam Notices",members:"Profiles",
    searchVault:"Search the vault",askVault:"PUKU AI",addItem:"Add item",langBtn:"বাংলা",
    brandSub:"Sajed Rahman · CSE",sideNote:"My personal vault. It stays in this browser until I export or share it.",
    footNote:"Unofficial student hub. Always confirm exam dates on the official NU notice page.",
    subDashboard:"Your semester, at a glance.",subVault:"Syllabi, notes, code and labs in one place.",
    subSubjects:"Every subject and how far you have come.",subLab:"Lab reports and viva questions, ready before the practical.",
    subBoard:"Sketch, explain, save. My own board for rough work.",subNotices:"Official NU links and your exam checklist.",
    subMembers:"Profiles on this device, starting with mine."},
  bn:{dashboard:"ড্যাশবোর্ড",vault:"ভল্ট",subjects:"বিষয়সমূহ",lab:"ল্যাব ও ভাইভা",board:"ব্ল্যাকবোর্ড",notices:"পরীক্ষার নোটিশ",members:"প্রোফাইল",
    searchVault:"ভল্টে খুঁজুন",askVault:"পুকু AI",addItem:"নতুন আইটেম",langBtn:"English",
    brandSub:"Sajed Rahman · CSE",sideNote:"আমার ব্যক্তিগত ভল্ট। এক্সপোর্ট বা শেয়ার না করা পর্যন্ত এই ব্রাউজারেই থাকে।",
    footNote:"অনানুষ্ঠানিক শিক্ষার্থী হাব। পরীক্ষার তারিখ সবসময় অফিসিয়াল NU নোটিশ পেজে যাচাই করুন।",
    subDashboard:"আপনার সেমিস্টার এক নজরে।",subVault:"সিলেবাস, নোট, কোড আর ল্যাব — সব এক জায়গায়।",
    subSubjects:"প্রতিটি বিষয় ও আপনার অগ্রগতি।",subLab:"প্র্যাক্টিক্যালের আগেই ল্যাব রিপোর্ট ও ভাইভা প্রশ্ন তৈরি।",
    subBoard:"আঁকুন, বোঝান, সেভ করুন। রাফ কাজের জন্য আমার নিজের বোর্ড।",subNotices:"অফিসিয়াল NU লিংক ও পরীক্ষার চেকলিস্ট।",
    subMembers:"এই ডিভাইসের প্রোফাইল, আমারটা দিয়েই শুরু।"}
};
const TYPE_META = {
  syllabus:{label:"Syllabus",icon:"syllabus"},
  note:{label:"Note",icon:"note"},
  code:{label:"Code",icon:"code"},
  lab:{label:"Lab",icon:"flask"}
};
const STATUS_FLOW = ["not-started","in-progress","mastered"];
const STATUS_LABEL = {"not-started":"Not started","in-progress":"In progress","mastered":"Mastered"};

const uid = ()=> "id-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7);
const nowISO = ()=> new Date().toISOString();
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function seedState(){
  const sajed = {id:"member-sajed",name:"Sajed Rahman",role:"CSE student · Rangpur",joinedAt:nowISO()};
  const subjects = [
    {id:"sub-dsa",name:"Data Structures & Algorithms",code:"CSE-301",semester:"Semester 5",credits:3},
    {id:"sub-os",name:"Operating Systems",code:"CSE-303",semester:"Semester 5",credits:3},
    {id:"sub-dbms",name:"Database Management Systems",code:"CSE-305",semester:"Semester 5",credits:3},
    {id:"sub-net",name:"Computer Networks",code:"CSE-307",semester:"Semester 6",credits:3}
  ];
  const mk=(o)=>Object.assign({id:uid(),tags:[],pinned:false,status:"not-started",starter:true,
    authorId:sajed.id,authorName:sajed.name,createdAt:nowISO(),updatedAt:nowISO(),codeBlocks:[],lab:null},o);
  const items = [
    mk({type:"syllabus",subjectId:"sub-dsa",unit:"Unit 1 · Trees & Graphs",pinned:true,status:"in-progress",
      title:"Trees, Graphs & Traversals — syllabus map",
      summary:"What to cover first: BST, AVL rotations, BFS/DFS, Dijkstra, MST.",
      markdown:"### Cover in this order\n- Binary Search Tree operations\n- AVL rotations (LL, RR, LR, RL)\n- Graph representation: matrix vs list\n- BFS, DFS, topological sort\n- Prim, Kruskal and Dijkstra\n\n### Reference\n- CLRS — Introduction to Algorithms\n- Lipschutz — Data Structures",
      tags:["exam","high-weightage"]}),
    mk({type:"lab",subjectId:"sub-dsa",unit:"Lab 4 · Divide & Conquer",pinned:true,status:"mastered",
      title:"Merge Sort lab with viva answers",
      summary:"C++ implementation, complexity table and the viva questions teachers actually ask.",
      markdown:"Merge Sort is **stable** and always O(n log n). Quick Sort is in-place but can degrade to O(n^2).",
      codeBlocks:[{filename:"merge_sort.cpp",language:"cpp",code:"#include <bits/stdc++.h>\nusing namespace std;\n\nvoid mergeSort(vector<int>& a, int l, int r){\n    if(l >= r) return;\n    int m = l + (r - l) / 2;\n    mergeSort(a, l, m);\n    mergeSort(a, m + 1, r);\n    vector<int> tmp;\n    int i = l, j = m + 1;\n    while(i <= m && j <= r) tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);\n    while(i <= m) tmp.push_back(a[i++]);\n    while(j <= r) tmp.push_back(a[j++]);\n    copy(tmp.begin(), tmp.end(), a.begin() + l);\n}"}],
      lab:{aim:"Implement Merge Sort and analyse its O(n log n) time complexity.",
        apparatus:"GCC compiler, VS Code",
        algorithm:"1. Split the array until size 1.\n2. Sort both halves recursively.\n3. Merge two sorted halves with two pointers.",
        output:"Input: 38 27 43 3 9 82 10\nSorted: 3 9 10 27 38 43 82",
        viva:["Why is Merge Sort preferred for linked lists?","What is the space complexity, and why?","When does Quick Sort degrade to O(n^2)?"]},
      tags:["lab-exam","sorting","viva"]}),
    mk({type:"note",subjectId:"sub-os",unit:"Unit 3 · Deadlocks",status:"in-progress",
      title:"Deadlock conditions & Banker's Algorithm",
      summary:"The 4 Coffman conditions and the safe-state check, in one page.",
      markdown:"### 4 necessary conditions\n1. **Mutual exclusion** — a resource is non-shareable\n2. **Hold and wait** — holding one, waiting for another\n3. **No preemption** — resources cannot be taken away\n4. **Circular wait** — a closed chain of waiting\n\n### Key formula\n`Need[i][j] = Max[i][j] - Allocation[i][j]`\n\nA state is **safe** if some sequence lets every process finish.",
      tags:["exam","deadlock"]}),
    mk({type:"code",subjectId:"sub-dbms",unit:"Lab 2 · SQL",status:"in-progress",
      title:"SQL joins cheat sheet with examples",
      summary:"INNER, LEFT, RIGHT and self join on a student/course schema.",
      markdown:"Rule of thumb: **LEFT JOIN** keeps every row from the left table, even with no match.",
      codeBlocks:[{filename:"joins.sql",language:"sql",code:"-- Students with their courses (even if none)\nSELECT s.name, c.title\nFROM students s\nLEFT JOIN enrollments e ON e.student_id = s.id\nLEFT JOIN courses c     ON c.id = e.course_id\nORDER BY s.name;"}],
      tags:["sql","lab"]}),
    mk({type:"note",subjectId:"sub-net",unit:"Unit 2 · Transport layer",
      title:"TCP vs UDP — when to use which",
      summary:"Reliability, ordering, speed: the trade-off table for the exam and for real projects.",
      markdown:"### TCP\n- Connection-oriented, reliable, ordered\n- Use for: web, file transfer, database\n\n### UDP\n- Connectionless, fast, no guarantee\n- Use for: live video, games, DNS",
      tags:["exam","tcp","udp"]}),
    mk({type:"syllabus",subjectId:"sub-os",unit:"Full course",pinned:true,
      title:"Operating Systems — full syllabus checklist",
      summary:"Processes, threads, scheduling, memory, file systems. Tick topics off as you finish.",
      markdown:"### Units\n- Process & thread management\n- CPU scheduling algorithms\n- Deadlocks\n- Memory management & paging\n- Virtual memory\n- File systems",
      tags:["checklist"]})
  ];
  return {version:1,lang:"en",theme:"light",currentMemberId:sajed.id,
    members:[sajed],subjects,items,boardNotes:"",boardSnapshots:[],
    checklist:{},geminiKey:"",starterDismissed:false,totalSemesters:8};
}

let state;
try{
  const raw = localStorage.getItem("sajedvault-v1") || localStorage.getItem("deltavault-v1");
  state = raw ? JSON.parse(raw) : seedState();
  if(!state || !Array.isArray(state.items)) state = seedState();
  if(state.totalSemesters!==12) state.totalSemesters=8;
}catch(e){ state = seedState(); }
function save(){ try{ localStorage.setItem("sajedvault-v1", JSON.stringify(state)); }catch(e){} }
save();

let view = "dashboard";
let filters = {type:"all",subject:"all",status:"all",q:""};
let subjectSemester = "all";
const t = ()=> T[state.lang] || T.en;
const subjectById = id => state.subjects.find(s=>s.id===id);
const memberById = id => state.members.find(m=>m.id===id);
const currentMember = ()=> memberById(state.currentMemberId) || state.members[0];

function md(src){
  const lines = String(src||"").split("\n"); let html="", inList=false, inOl=false;
  const inline = s => esc(s)
    .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
    .replace(/`([^`]+)`/g,"<code>$1</code>");
  const closeLists=()=>{ if(inList){html+="</ul>";inList=false;} if(inOl){html+="</ol>";inOl=false;} };
  for(const raw of lines){
    const line = raw.trimEnd();
    if(/^###\s/.test(line)){ closeLists(); html+="<h3>"+inline(line.slice(4))+"</h3>"; }
    else if(/^##\s/.test(line)){ closeLists(); html+="<h3>"+inline(line.slice(3))+"</h3>"; }
    else if(/^-\s/.test(line)){ if(inOl){html+="</ol>";inOl=false;} if(!inList){html+="<ul>";inList=true;} html+="<li>"+inline(line.slice(2))+"</li>"; }
    else if(/^\d+\.\s/.test(line)){ if(inList){html+="</ul>";inList=false;} if(!inOl){html+="<ol>";inOl=true;} html+="<li>"+inline(line.replace(/^\d+\.\s/,""))+"</li>"; }
    else if(line.trim()===""){ closeLists(); }
    else { closeLists(); html+="<p>"+inline(line)+"</p>"; }
  }
  closeLists(); return '<div class="md">'+html+"</div>";
}
function toast(msg){
  const el=document.createElement("div"); el.className="toast"; el.textContent=msg;
  document.getElementById("toastRoot").appendChild(el);
  setTimeout(()=>el.remove(),3200);
}
const NAV = [
  ["dashboard","home"],["vault","vault"],["subjects","book"],["lab","flask"],
  ["board","board"],["notices","bell"],["members","users"]
];
function renderChrome(){
  const L=t();
  document.documentElement.lang = state.lang==="bn" ? "bn" : "en";
  document.documentElement.dataset.theme = state.theme;
  document.getElementById("brandSub").textContent=L.brandSub;
  document.getElementById("paletteLabel").textContent=L.searchVault;
  document.getElementById("assistantLabel").textContent=L.askVault;
  document.getElementById("addLabel").textContent=L.addItem;
  document.getElementById("langBtn").textContent=L.langBtn;
  document.getElementById("sideNote").textContent=L.sideNote;
  document.getElementById("footNote").textContent=L.footNote;
  const counts={vault:state.items.length,subjects:state.subjects.length,
    lab:state.items.filter(i=>i.type==="lab").length,members:state.members.length};
  document.getElementById("mainNav").innerHTML = NAV.map(([key,ic])=>
    '<button type="button" data-nav="'+key+'" class="'+(view===key?"active":"")+'">'+icon(ic)+
    "<span>"+esc(L[key])+"</span>"+
    (counts[key]!=null?'<span class="count">'+counts[key]+"</span>":"")+"</button>").join("");
  document.querySelectorAll("[data-nav]").forEach(b=>b.addEventListener("click",()=>{view=b.dataset.nav;render();}));
  const me=currentMember();
  document.getElementById("memberChip").innerHTML =
    '<span class="avatar">'+esc((me.name||"?").trim().charAt(0).toUpperCase())+"</span><div><strong>"+
    esc(me.name)+"</strong><span>"+esc(me.role)+"</span></div>";
  document.getElementById("pageTitle").textContent=L[view];
  document.getElementById("pageSub").textContent=L["sub"+view.charAt(0).toUpperCase()+view.slice(1)]||"";
}
function itemCard(item){
  const sub=subjectById(item.subjectId);
  const meta=TYPE_META[item.type]||TYPE_META.note;
  return '<article class="card item-card">'+
    '<div class="item-top"><span class="type-badge '+item.type+'">'+icon(meta.icon)+meta.label+"</span>"+
    (item.starter?'<span class="tag">Starter</span>':"")+
    '<button type="button" class="pin-btn '+(item.pinned?"on":"")+'" data-pin="'+item.id+'" title="Pin">'+icon("pin")+"</button></div>"+
    '<h3 data-open="'+item.id+'">'+esc(item.title)+"</h3>"+
    '<p class="muted" style="margin:0">'+esc(item.summary)+"</p>"+
    '<div class="item-meta">'+esc(sub?sub.code+" · "+sub.name:"")+(item.unit?" · "+esc(item.unit):"")+"</div>"+
    (item.tags.length?'<div class="tags">'+item.tags.map(x=>'<span class="tag">'+esc(x)+"</span>").join("")+"</div>":"")+
    '<div class="item-foot"><button type="button" class="status-btn '+item.status+'" data-status="'+item.id+'">'+STATUS_LABEL[item.status]+"</button>"+
    '<span class="author">'+esc(item.authorName||"")+"</span></div></article>";
}
function bindItemCards(root){
  root.querySelectorAll("[data-open]").forEach(el=>el.addEventListener("click",()=>openItem(el.dataset.open)));
  root.querySelectorAll("[data-pin]").forEach(el=>el.addEventListener("click",()=>{
    const it=state.items.find(i=>i.id===el.dataset.pin); it.pinned=!it.pinned; save(); render();
  }));
  root.querySelectorAll("[data-status]").forEach(el=>el.addEventListener("click",()=>{
    const it=state.items.find(i=>i.id===el.dataset.status);
    it.status=STATUS_FLOW[(STATUS_FLOW.indexOf(it.status)+1)%STATUS_FLOW.length];
    it.updatedAt=nowISO(); save(); render();
  }));
}
function emptyState(title,body){
  return '<div class="card empty"><h3>'+esc(title)+'</h3><p>'+esc(body)+"</p></div>";
}

function viewDashboard(){
  const items=state.items;
  const mastered=items.filter(i=>i.status==="mastered").length;
  const pct=items.length?Math.round(mastered/items.length*100):0;
  const pinned=items.filter(i=>i.pinned);
  const progress=items.filter(i=>i.status==="in-progress");
  const recent=[...items].sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)).slice(0,3);
  const hasStarter=items.some(i=>i.starter);
  let h="";
  if(hasStarter && !state.starterDismissed){
    h+='<div class="banner">'+icon("spark")+'<p><strong>Starter pack is loaded.</strong> '+
      'These sample subjects and items show how SajedVault works. Edit them into your real semester, or delete them. '+
      '<button type="button" class="btn btn-small" id="dismissStarter">Got it</button></p></div>';
  }
  h+='<div class="grid grid-4">'+
    statCard(state.subjects.length,"Subjects")+
    statCard(items.length,"Vault items")+
    statCard(pct+"%","Mastered ("+mastered+" of "+items.length+")",true)+
    statCard(state.members.length,"Profiles")+"</div>";
  h+='<div class="grid grid-2"><div class="card"><div class="section-head"><h2>Continue studying</h2>'+
    '<button type="button" class="btn btn-small" data-go="vault">Open vault</button></div>';
  h+= progress.length ? progress.map(i=>miniRow(i)).join("") :
    '<p class="muted">Nothing in progress yet. Open an item and set its status to In progress.</p>';
  h+='</div><div class="card"><div class="section-head"><h2>Subject progress</h2>'+
    '<button type="button" class="btn btn-small" data-go="subjects">All subjects</button></div>';
  h+= state.subjects.map(s=>{
    const list=items.filter(i=>i.subjectId===s.id);
    const done=list.filter(i=>i.status==="mastered").length;
    const p=list.length?Math.round(done/list.length*100):0;
    return '<div style="margin-bottom:13px"><div class="row-between"><span><strong>'+esc(s.code)+'</strong> '+esc(s.name)+
      '</span><span class="muted">'+done+"/"+list.length+'</span></div>'+
      '<div class="progress" style="margin-top:5px"><i style="width:'+p+'%"></i></div></div>';
  }).join("")+"</div></div>";
  h+='<div class="card"><div class="section-head"><h2>Pinned for the exam</h2>'+
    '<button type="button" class="btn btn-small" data-go="notices">'+icon("bell")+' Exam notices</button></div>';
  h+= pinned.length ? '<div class="grid grid-3">'+pinned.map(itemCard).join("")+"</div>" :
    '<p class="muted">Pin the items you revise the night before the exam.</p>';
  h+="</div>";
  if(recent.length){
    h+='<div class="card"><div class="section-head"><h2>Recently updated</h2></div>'+
      recent.map(i=>miniRow(i)).join("")+"</div>";
  }
  return h;
}
function statCard(num,lbl,red){
  return '<div class="card stat'+(red?" red":"")+'"><div class="num">'+num+'</div><div class="lbl">'+esc(lbl)+"</div></div>";
}
function miniRow(item){
  const sub=subjectById(item.subjectId);
  return '<div class="row-between" style="padding:9px 0;border-bottom:1px solid var(--border)">'+
    '<span>'+icon((TYPE_META[item.type]||{}).icon||"note")+' <a href="#" data-open="'+item.id+'">'+esc(item.title)+"</a>"+
    '<br><small class="muted">'+esc(sub?sub.code:"")+" · "+STATUS_LABEL[item.status]+"</small></span>"+
    '<span class="muted">'+new Date(item.updatedAt).toLocaleDateString()+"</span></div>";
}

function viewVault(){
  let h='<div class="card"><div class="filters">'+
    ["all","syllabus","note","code","lab"].map(k=>
      '<button type="button" class="chip '+(filters.type===k?"active":"")+'" data-ftype="'+k+'">'+
      (k==="all"?"All":TYPE_META[k].label)+"</button>").join("")+
    '<select class="input" id="fSubject"><option value="all">All subjects</option>'+
    state.subjects.map(s=>'<option value="'+s.id+'"'+(filters.subject===s.id?" selected":"")+">"+esc(s.code+" · "+s.name)+"</option>").join("")+"</select>"+
    '<select class="input" id="fStatus"><option value="all">Any status</option>'+
    STATUS_FLOW.map(s=>'<option value="'+s+'"'+(filters.status===s?" selected":"")+">"+STATUS_LABEL[s]+"</option>").join("")+"</select>"+
    '<input class="input grow" id="fQuery" type="search" aria-label="Search vault items" placeholder="Search title, tag, topic..." value="'+esc(filters.q)+'">'+
    "</div></div>";
  const list=filteredItems();
  h+= list.length ? '<div class="grid grid-3">'+list.map(itemCard).join("")+"</div>"
    : emptyState("No items match","Try a different filter, or add the first item for this topic.");
  return h;
}
function filteredItems(){
  const q=filters.q.trim().toLowerCase();
  return state.items.filter(i=>
    (filters.type==="all"||i.type===filters.type)&&
    (filters.subject==="all"||i.subjectId===filters.subject)&&
    (filters.status==="all"||i.status===filters.status)&&
    (!q||(i.title+" "+i.summary+" "+i.markdown+" "+i.tags.join(" ")).toLowerCase().includes(q))
  ).sort((a,b)=>(b.pinned-a.pinned)||b.updatedAt.localeCompare(a.updatedAt));
}

function semesterKey(name){
  const m=String(name||"").match(/\d+/); return m?Number(m[0]):999;
}
function subjectCard(s){
  const list=state.items.filter(i=>i.subjectId===s.id);
  const done=list.filter(i=>i.status==="mastered").length;
  const pct=list.length?Math.round(done/list.length*100):0;
  const byType=["syllabus","note","code","lab"].map(k=>list.filter(i=>i.type===k).length);
  return '<article class="card subject-card"><div class="row-between"><span class="code">'+esc(s.code)+'</span>'+
    '<span class="muted">'+esc(s.semester)+" · "+esc(s.credits)+" credits</span></div>"+
    "<h3>"+esc(s.name)+"</h3>"+
    '<p class="muted" style="margin:0 0 10px">'+list.length+" items · "+byType[0]+" syllabus · "+byType[1]+" notes · "+byType[2]+" code · "+byType[3]+" labs</p>"+
    '<div class="progress red"><i style="width:'+pct+'%"></i></div>'+
    '<div style="margin-top:12px"><div class="muted" style="margin-bottom:9px">'+pct+"% mastered</div>"+
    '<div style="display:flex;gap:7px;flex-wrap:wrap"><button type="button" class="btn btn-small" data-subject-items="'+s.id+'">Items</button>'+
    '<button type="button" class="btn btn-small" data-edit-subject="'+s.id+'">Edit</button>'+
    '<button type="button" class="btn btn-small btn-danger" data-del-subject="'+s.id+'">Delete</button></div></div></article>';
}
function viewSubjects(){
  const total=state.totalSemesters===12?12:8;
  let h='<div class="row-between"><p class="muted" style="margin:0">Your degree, semester by semester. Upload or add subjects inside each semester division.</p>'+
    '<span style="display:flex;gap:9px;flex-wrap:wrap;align-items:center">'+
    '<span class="seg" role="group" aria-label="Total semesters">'+
    '<button type="button" class="seg-btn '+(total===8?"active":"")+'" data-total-sem="8">8 semesters</button>'+
    '<button type="button" class="seg-btn '+(total===12?"active":"")+'" data-total-sem="12">12 semesters</button></span>'+
    '<button type="button" class="btn" id="uploadSubjectsBtn">'+icon("upload")+' Upload semester</button>'+
    '<button type="button" class="btn btn-primary" id="addSubjectBtn">'+icon("plus")+' Add subject</button></span></div>';
  const names=Array.from({length:total},(_,i)=>"Semester "+(i+1));
  if(subjectSemester!=="all" && !names.includes(subjectSemester)) subjectSemester="all";
  h+='<div class="filters"><button type="button" class="chip '+(subjectSemester==="all"?"active":"")+'" data-semester="all">All semesters</button>'+
    names.map(sem=>{
      const n=state.subjects.filter(x=>semesterKey(x.semester)===semesterKey(sem)).length;
      return '<button type="button" class="chip '+(subjectSemester===sem?"active":"")+'" data-semester="'+sem+'">'+sem+(n?" · "+n:"")+"</button>";
    }).join("")+"</div>";
  const shown=subjectSemester==="all"?names:[subjectSemester];
  for(const sem of shown){
    const list=state.subjects.filter(x=>semesterKey(x.semester)===semesterKey(sem));
    const credits=list.reduce((n,x)=>n+(Number(x.credits)||0),0);
    h+='<section class="card semester-div"><div class="row-between"><div><h2 style="margin:0">'+sem+"</h2>"+
      '<span class="muted">'+(list.length?list.length+" subjects · "+credits+" credits":"No subjects yet")+"</span></div>"+
      '<span style="display:flex;gap:7px;flex-wrap:wrap">'+
      '<button type="button" class="btn btn-small" data-upload-sem="'+sem+'">'+icon("upload")+" Upload</button>"+
      '<button type="button" class="btn btn-small" data-add-sem="'+sem+'">'+icon("plus")+" Add</button></span></div>";
    h+=list.length
      ? '<div class="grid grid-3" style="margin-top:14px">'+list.map(subjectCard).join("")+"</div>"
      : '<p class="muted" style="margin:12px 0 0">Empty for now. Upload '+sem+' subjects, or add them one by one.</p>';
    h+="</section>";
  }
  const other=state.subjects.filter(x=>{const k=semesterKey(x.semester);return k<1||k>total;});
  if(subjectSemester==="all" && other.length){
    h+='<section class="card semester-div"><div class="row-between"><div><h2 style="margin:0">Other</h2>'+
      '<span class="muted">No semester number, or outside the range</span></div></div>'+
      '<div class="grid grid-3" style="margin-top:14px">'+other.map(subjectCard).join("")+"</div></section>";
  }
  return h;
}

function viewLab(){
  const labs=state.items.filter(i=>i.type==="lab");
  let h='<div class="banner red">'+icon("flask")+'<p><strong>Practical tomorrow?</strong> '+
    'Open a lab, run the code once, then answer each viva question out loud before revealing the hint.</p></div>';
  if(!labs.length) return h+emptyState("No labs yet","Add a lab item with aim, algorithm, output and viva questions.");
  h+='<div class="grid grid-2">'+labs.map(itemCard).join("")+"</div>";
  const viva=labs.flatMap(l=>((l.lab&&l.lab.viva)||[]).map(q=>({q,lab:l})));
  if(viva.length){
    h+='<div class="card"><div class="section-head"><h2>Viva practice</h2><span class="muted">'+viva.length+' questions</span></div>'+
      viva.map((v,idx)=>'<div class="viva-q"><button type="button" data-viva="'+idx+'">'+esc(v.q)+
        '</button><div class="viva-a" id="viva-a-'+idx+'" hidden>From <a href="#" data-open="'+v.lab.id+'">'+esc(v.lab.title)+
        '</a>. Say your answer first, then open the lab to check the algorithm and output.</div></div>').join("")+"</div>";
  }
  return h;
}

function viewBoard(){
  return '<div class="board-wrap"><div class="board-tools">'+
    ['#ffffff','#a3d65c','#d9f99d','#fde68a'].map((c,i)=>
      '<button type="button" class="swatch'+(i===0?" sel":"")+'" data-color="'+c+'" style="background:'+c+'" aria-label="Pen colour"></button>').join("")+
    '<button type="button" class="btn btn-small" id="boardClear">Clear board</button>'+
    '<button type="button" class="btn btn-small btn-red" id="boardSave">Save snapshot</button>'+
    '<span style="color:#d7e2cf;font-size:13px">Draw with mouse or finger.</span></div>'+
    '<canvas id="boardCanvas" width="1100" height="520"></canvas></div>'+
    '<div class="card"><div class="section-head"><h2>Board notes</h2><span class="muted">Saved automatically</span></div>'+
    '<textarea class="input" id="boardNotes" rows="4" aria-label="Board notes" placeholder="Write what the board means, in Bangla or English...">'+esc(state.boardNotes)+"</textarea></div>"+
    (state.boardSnapshots.length
      ? '<div class="card"><div class="section-head"><h2>Saved snapshots</h2></div><div class="snap-grid">'+
        state.boardSnapshots.map((s,i)=>'<figure style="margin:0"><img src="'+s.img+'" alt="Blackboard snapshot"><figcaption class="muted" style="font-size:12.5px;margin-top:5px">'+
          esc(new Date(s.at).toLocaleString())+' · '+esc(s.by)+' <button type="button" class="btn btn-small btn-danger" data-del-snap="'+i+'">Delete</button></figcaption></figure>').join("")+"</div></div>"
      : "");
}
function bindBoard(){
  const canvas=document.getElementById("boardCanvas"); if(!canvas) return;
  const ctx=canvas.getContext("2d");
  ctx.fillStyle="#1d261c"; ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.lineCap="round"; ctx.lineJoin="round"; ctx.lineWidth=4; ctx.strokeStyle="#ffffff";
  let drawing=false,last=null;
  const pos=e=>{ const r=canvas.getBoundingClientRect();
    return {x:(e.clientX-r.left)*canvas.width/r.width, y:(e.clientY-r.top)*canvas.height/r.height}; };
  canvas.addEventListener("pointerdown",e=>{drawing=true;last=pos(e);canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener("pointermove",e=>{ if(!drawing)return; const p=pos(e);
    ctx.beginPath(); ctx.moveTo(last.x,last.y); ctx.lineTo(p.x,p.y); ctx.stroke(); last=p; });
  ["pointerup","pointercancel"].forEach(ev=>canvas.addEventListener(ev,()=>{drawing=false;}));
  document.querySelectorAll("[data-color]").forEach(b=>b.addEventListener("click",()=>{
    ctx.strokeStyle=b.dataset.color;
    document.querySelectorAll("[data-color]").forEach(x=>x.classList.toggle("sel",x===b));
  }));
  document.getElementById("boardClear").addEventListener("click",()=>{
    ctx.fillStyle="#1d261c"; ctx.fillRect(0,0,canvas.width,canvas.height); toast("Board cleared.");
  });
  document.getElementById("boardSave").addEventListener("click",()=>{
    state.boardSnapshots.unshift({img:canvas.toDataURL("image/png"),at:nowISO(),by:currentMember().name});
    state.boardSnapshots=state.boardSnapshots.slice(0,9); save(); render(); toast("Snapshot saved.");
  });
  const notes=document.getElementById("boardNotes");
  notes.addEventListener("input",()=>{ state.boardNotes=notes.value; save(); });
  document.querySelectorAll("[data-del-snap]").forEach(b=>b.addEventListener("click",()=>{
    state.boardSnapshots.splice(Number(b.dataset.delSnap),1); save(); render();
  }));
}

const CHECKLIST = [
  ["admit","Admit card printed and checked"],
  ["routine","Exam routine saved on phone"],
  ["syllabus","Syllabus checklist reviewed per subject"],
  ["labs","Lab reports signed and viva questions practised"],
  ["past","Previous year questions solved at least once"],
  ["notice","Latest NU notice checked this week"]
];
function viewNotices(){
  return '<div class="grid grid-2"><div class="card"><div class="section-head"><h2>Official links</h2></div>'+
    '<div class="notice-links">'+
    '<a href="https://nu.ac.bd/examination-notice.php" target="_blank" rel="noopener">'+icon("bell")+
      '<span><strong>NU examination notices</strong><small>National University official notice page. CSE (Professional Honours) notices appear here.</small></span>'+icon("ext")+"</a>"+
    '<a href="https://github.com/sajedrahmanorpo/cSe.Notice" target="_blank" rel="noopener">'+icon("spark")+
      '<span><strong>CSE নোটিশ extension</strong><small>My Chrome extension that alerts only on new NU CSE examination notices.</small></span>'+icon("ext")+"</a>"+
    '<a href="https://www.nu.ac.bd/" target="_blank" rel="noopener">'+icon("book")+
      '<span><strong>National University</strong><small>Main NU website for results, forms and academic calendar.</small></span>'+icon("ext")+"</a>"+
    '</div><p class="muted" style="margin-bottom:0">SajedVault does not copy notices. It sends me to the official source, so a date here can never go stale.</p></div>'+
    '<div class="card"><div class="section-head"><h2>Exam checklist</h2><span class="muted">Saved on this device</span></div>'+
    '<ul class="checklist">'+CHECKLIST.map(([key,label])=>
      '<li><input type="checkbox" id="chk-'+key+'" data-check="'+key+'"'+(state.checklist[key]?" checked":"")+
      '><label for="chk-'+key+'">'+esc(label)+"</label></li>").join("")+"</ul></div></div>";
}

function viewMembers(){
  let h='<div class="banner">'+icon("users")+'<p><strong>My profiles.</strong> '+
    'Profiles stamp who added what on this device. To back up or share my vault, I export the workspace file. '+
    'Cloud sync for my own devices is the next version.</p></div>';
  h+='<div class="grid grid-3">'+state.members.map(m=>{
    const count=state.items.filter(i=>i.authorId===m.id).length;
    const isCurrent=m.id===state.currentMemberId;
    return '<article class="card"><div class="row-between"><span class="avatar" style="width:46px;height:46px;font-size:19px">'+
      esc((m.name||"?").trim().charAt(0).toUpperCase())+"</span>"+
      (isCurrent?'<span class="type-badge">Current</span>':"")+"</div>"+
      '<h3 style="margin-top:10px">'+esc(m.name)+'</h3><p class="muted" style="margin:0">'+esc(m.role)+"</p>"+
      '<p class="muted">'+count+" items added · joined "+new Date(m.joinedAt).toLocaleDateString()+"</p>"+
      (isCurrent?"":'<button type="button" class="btn btn-small" data-switch="'+m.id+'">Use this profile</button>')+"</article>";
  }).join("")+"</div>";
  h+='<div class="card"><div class="section-head"><h2>Add a profile</h2></div>'+
    '<form id="memberForm"><div class="form-grid">'+
    '<label class="field"><span>Name</span><input class="input" name="name" required placeholder="e.g. Study partner"></label>'+
    '<label class="field"><span>Role</span><input class="input" name="role" placeholder="e.g. Note contributor"></label>'+
    '</div><button type="submit" class="btn btn-primary">'+icon("plus")+' Add profile</button></form></div>';
  return h;
}

function closeModal(){ document.getElementById("modalRoot").innerHTML=""; }
function showModal(html,wide){
  document.getElementById("modalRoot").innerHTML=
    '<div class="modal-back" id="modalBack"><div class="modal'+(wide?" wide":"")+'" role="dialog" aria-modal="true">'+html+"</div></div>";
  document.getElementById("modalBack").addEventListener("click",e=>{ if(e.target.id==="modalBack") closeModal(); });
  document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",closeModal));
}
function openItem(id){
  const item=state.items.find(i=>i.id===id); if(!item) return;
  const sub=subjectById(item.subjectId);
  const meta=TYPE_META[item.type]||TYPE_META.note;
  let h='<div class="modal-head"><div><span class="type-badge '+item.type+'">'+icon(meta.icon)+meta.label+"</span>"+
    '<h2 style="margin-top:9px">'+esc(item.title)+"</h2>"+
    '<p class="muted" style="margin:4px 0 0">'+esc(sub?sub.code+" · "+sub.name:"")+(item.unit?" · "+esc(item.unit):"")+
    " · "+STATUS_LABEL[item.status]+" · by "+esc(item.authorName||"")+"</p></div>"+
    '<button type="button" class="icon-btn" data-close aria-label="Close">'+icon("x")+"</button></div>";
  if(item.summary) h+='<p><strong>'+esc(item.summary)+"</strong></p>";
  h+=md(item.markdown);
  (item.codeBlocks||[]).forEach((cb,idx)=>{
    h+='<div class="codeblock"><div class="codeblock-head"><span>'+esc(cb.filename||"code")+" · "+esc(cb.language||"")+
      '</span><button type="button" class="copy-btn" data-copy="'+idx+'">Copy</button></div><pre>'+esc(cb.code)+"</pre></div>";
  });
  if(item.lab){
    const L=item.lab;
    h+='<div class="lab-fields">'+
      labField("Aim",L.aim)+labField("Apparatus",L.apparatus)+
      labField("Algorithm",L.algorithm)+labField("Sample output",L.output)+"</div>";
    if(L.viva&&L.viva.length){
      h+="<h3>Viva questions</h3>"+L.viva.map((q,i)=>'<div class="viva-q"><strong>'+(i+1)+".</strong> "+esc(q)+"</div>").join("");
    }
  }
  if(item.tags.length) h+='<div class="tags" style="margin-top:12px">'+item.tags.map(x=>'<span class="tag">'+esc(x)+"</span>").join("")+"</div>";
  h+='<div class="modal-actions"><button type="button" class="btn btn-danger" id="delItem">'+icon("trash")+' Delete</button>'+
    '<button type="button" class="btn" data-close>Close</button>'+
    '<button type="button" class="btn btn-primary" id="editItem">'+icon("edit")+' Edit</button></div>';
  showModal(h,true);
  document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{
    try{ await navigator.clipboard.writeText(item.codeBlocks[Number(b.dataset.copy)].code); toast("Code copied."); }
    catch(e){ toast("Copy failed — select the code manually."); }
  }));
  document.getElementById("editItem").addEventListener("click",()=>openEditor(item));
  document.getElementById("delItem").addEventListener("click",()=>{
    if(confirm("Delete \""+item.title+"\"? This cannot be undone.")){
      state.items=state.items.filter(i=>i.id!==item.id); save(); closeModal(); render(); toast("Item deleted.");
    }
  });
}
function labField(title,body){
  return '<div class="card"><h4>'+esc(title)+"</h4>"+md(body||"—")+"</div>";
}

function openEditor(existing){
  const item=existing||{type:"note",subjectId:state.subjects[0]?state.subjects[0].id:"",unit:"",title:"",
    summary:"",markdown:"",tags:[],pinned:false,status:"not-started",codeBlocks:[],lab:null};
  const cb=(item.codeBlocks&&item.codeBlocks[0])||{filename:"",language:"",code:""};
  const lab=item.lab||{aim:"",apparatus:"",algorithm:"",output:"",viva:[]};
  const h='<div class="modal-head"><h2>'+(existing?"Edit item":"Add to the vault")+"</h2>"+
    '<button type="button" class="icon-btn" data-close aria-label="Close">'+icon("x")+"</button></div>"+
    '<form id="itemForm"><div class="form-grid">'+
    '<label class="field"><span>Title</span><input class="input" name="title" required value="'+esc(item.title)+'" placeholder="e.g. AVL rotations, explained simply"></label>'+
    '<label class="field"><span>Type</span><select class="input" name="type">'+
      Object.keys(TYPE_META).map(k=>'<option value="'+k+'"'+(item.type===k?" selected":"")+">"+TYPE_META[k].label+"</option>").join("")+"</select></label>"+
    '<label class="field"><span>Subject</span><select class="input" name="subjectId">'+
      state.subjects.map(s=>'<option value="'+s.id+'"'+(item.subjectId===s.id?" selected":"")+">"+esc(s.code+" · "+s.name)+"</option>").join("")+"</select></label>"+
    '<label class="field"><span>Unit / chapter</span><input class="input" name="unit" value="'+esc(item.unit)+'" placeholder="e.g. Unit 3 · Deadlocks"></label>'+
    "</div>"+
    '<label class="field"><span>One-line summary</span><input class="input" name="summary" value="'+esc(item.summary)+'" placeholder="What will a friend understand from this?"></label>'+
    '<label class="field"><span>Notes <small>(Markdown: ### heading, - list, **bold**, `code`)</small></span>'+
      '<textarea class="input" name="markdown" rows="7" placeholder="Write the note here, Bangla or English...">'+esc(item.markdown)+"</textarea></label>"+
    '<div class="form-grid">'+
    '<label class="field"><span>Code filename <small>(optional)</small></span><input class="input" name="cbFile" value="'+esc(cb.filename)+'" placeholder="merge_sort.cpp"></label>'+
    '<label class="field"><span>Language</span><input class="input" name="cbLang" value="'+esc(cb.language)+'" placeholder="cpp / java / python / sql"></label>'+
    "</div>"+
    '<label class="field"><span>Code <small>(optional)</small></span><textarea class="input" name="cbCode" rows="5" spellcheck="false" placeholder="Paste the code snippet...">'+esc(cb.code)+"</textarea></label>"+
    '<div id="labFields" '+(item.type==="lab"?"":"hidden")+'>'+
    '<div class="form-grid">'+
    '<label class="field"><span>Lab aim</span><input class="input" name="labAim" value="'+esc(lab.aim)+'"></label>'+
    '<label class="field"><span>Apparatus</span><input class="input" name="labApp" value="'+esc(lab.apparatus)+'"></label>'+
    "</div>"+
    '<label class="field"><span>Algorithm</span><textarea class="input" name="labAlgo" rows="3">'+esc(lab.algorithm)+"</textarea></label>"+
    '<label class="field"><span>Sample output</span><textarea class="input" name="labOut" rows="2">'+esc(lab.output)+"</textarea></label>"+
    '<label class="field"><span>Viva questions <small>(one per line)</small></span><textarea class="input" name="labViva" rows="3">'+esc((lab.viva||[]).join("\n"))+"</textarea></label></div>"+
    '<div class="form-grid">'+
    '<label class="field"><span>Tags <small>(comma separated)</small></span><input class="input" name="tags" value="'+esc(item.tags.join(", "))+'" placeholder="exam, viva, lab-exam"></label>'+
    '<label class="field"><span>Status</span><select class="input" name="status">'+
      STATUS_FLOW.map(s=>'<option value="'+s+'"'+(item.status===s?" selected":"")+">"+STATUS_LABEL[s]+"</option>").join("")+"</select></label>"+
    "</div>"+
    '<label class="checkline"><input type="checkbox" name="pinned" '+(item.pinned?"checked":"")+'> Pin for the exam</label>'+
    '<div class="modal-actions"><button type="button" class="btn" data-close>Cancel</button>'+
    '<button type="submit" class="btn btn-primary">'+icon("check")+" Save item</button></div></form>";
  showModal(h,true);
  const form=document.getElementById("itemForm");
  form.type.addEventListener("change",()=>{
    document.getElementById("labFields").hidden = form.type.value!=="lab";
  });
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const fd=new FormData(form);
    const code=String(fd.get("cbCode")||"").trim();
    const data={
      type:fd.get("type"),subjectId:fd.get("subjectId"),unit:String(fd.get("unit")||"").trim(),
      title:String(fd.get("title")||"").trim(),summary:String(fd.get("summary")||"").trim(),
      markdown:String(fd.get("markdown")||""),status:fd.get("status"),pinned:!!fd.get("pinned"),
      tags:String(fd.get("tags")||"").split(",").map(x=>x.trim()).filter(Boolean),
      codeBlocks:code?[{filename:String(fd.get("cbFile")||"code.txt").trim(),language:String(fd.get("cbLang")||"").trim(),code}]:[],
      lab:fd.get("type")==="lab"?{
        aim:String(fd.get("labAim")||"").trim(),apparatus:String(fd.get("labApp")||"").trim(),
        algorithm:String(fd.get("labAlgo")||""),output:String(fd.get("labOut")||""),
        viva:String(fd.get("labViva")||"").split("\n").map(x=>x.trim()).filter(Boolean)}:null,
      updatedAt:nowISO()
    };
    if(existing){ Object.assign(existing,data); existing.starter=false; toast("Item updated."); }
    else{
      const me=currentMember();
      state.items.unshift(Object.assign({id:uid(),starter:false,authorId:me.id,authorName:me.name,createdAt:nowISO()},data));
      toast("Added to the vault.");
    }
    save(); closeModal(); render();
  });
}

function openSubjectForm(existing,presetSemester){
  const sub=existing||{name:"",code:"",semester:presetSemester||"",credits:3};
  const h='<div class="modal-head"><h2>'+(existing?"Edit subject":"Add subject")+"</h2>"+
    '<button type="button" class="icon-btn" data-close aria-label="Close">'+icon("x")+"</button></div>"+
    '<form id="subjectForm"><div class="form-grid">'+
    '<label class="field"><span>Subject name</span><input class="input" name="name" required value="'+esc(sub.name)+'" placeholder="e.g. Compiler Design"></label>'+
    '<label class="field"><span>Course code</span><input class="input" name="code" required value="'+esc(sub.code)+'" placeholder="e.g. CSE-401"></label>'+
    '<label class="field"><span>Semester</span><input class="input" name="semester" value="'+esc(sub.semester)+'" placeholder="e.g. Semester 7"></label>'+
    '<label class="field"><span>Credits</span><input class="input" name="credits" type="number" min="0" step="0.5" value="'+esc(sub.credits)+'"></label>'+
    '</div><div class="modal-actions"><button type="button" class="btn" data-close>Cancel</button>'+
    '<button type="submit" class="btn btn-primary">'+icon("check")+" "+(existing?"Save changes":"Save subject")+"</button></div></form>";
  showModal(h);
  document.getElementById("subjectForm").addEventListener("submit",e=>{
    e.preventDefault(); const fd=new FormData(e.target);
    const data={name:String(fd.get("name")).trim(),code:String(fd.get("code")).trim(),
      semester:String(fd.get("semester")||"").trim(),credits:Number(fd.get("credits")||3)};
    if(existing){ Object.assign(existing,data); toast("Subject updated. Its items stayed attached."); }
    else{ state.subjects.push(Object.assign({id:uid()},data)); toast("Subject added."); }
    save(); closeModal(); render();
  });
}
function parseSubjectRows(text,presetSemester){
  const trimmed=String(text||"").trim();
  if(!trimmed) return [];
  if(trimmed.startsWith("[")||trimmed.startsWith("{")){
    const data=JSON.parse(trimmed);
    const rows=Array.isArray(data)?data:(data.subjects||[]);
    return rows.map(r=>({name:String(r.name||r.subject||"").trim(),code:String(r.code||"").trim(),
      semester:String(r.semester||presetSemester||"").trim(),credits:Number(r.credits||3)}))
      .filter(r=>r.name&&r.code);
  }
  return trimmed.split("\n").map(line=>line.trim()).filter(Boolean)
    .filter(line=>!/^(code|name|subject)\s*[,|]/i.test(line))
    .map(line=>{
      const parts=(line.includes("|")?line.split("|"):line.split(",")).map(x=>x.trim());
      if(parts.length<2) return null;
      /* Accept "CSE-401 | Compiler Design | Semester 7 | 3" or name first */
      const codeFirst=/^[A-Za-z]{2,}[- ]?\d/.test(parts[0]);
      return codeFirst
        ? {code:parts[0],name:parts[1]||"",semester:parts[2]||presetSemester||"",credits:Number(parts[3]||3)}
        : {name:parts[0],code:parts[1]||"",semester:parts[2]||presetSemester||"",credits:Number(parts[3]||3)};
    }).filter(r=>r&&r.name&&r.code);
}
function applySubjectRows(rows){
  let added=0,updated=0;
  for(const row of rows){
    const found=state.subjects.find(s=>s.code.toLowerCase()===row.code.toLowerCase());
    if(found){ Object.assign(found,row); updated++; }
    else{ state.subjects.push(Object.assign({id:uid()},row)); added++; }
  }
  return {added,updated};
}
function openSubjectUpload(presetSemester){
  const sem=presetSemester||"Semester 7";
  const sample="CSE-401 | Compiler Design | "+sem+" | 3\nCSE-403 | Artificial Intelligence | "+sem+" | 3\nCSE-405 | Computer Graphics Lab | "+sem+" | 1.5";
  const h='<div class="modal-head"><div><h2>Upload '+(presetSemester?esc(presetSemester)+' ':'')+'subjects</h2>'+
    '<p class="muted" style="margin:4px 0 0">Paste one subject per line, or upload a CSV / JSON file. '+
    'Same course code again means update, not duplicate. Notes and labs stay attached.</p></div>'+
    '<button type="button" class="icon-btn" data-close aria-label="Close">'+icon("x")+"</button></div>"+
    '<label class="field"><span>Subjects <small>(code | name | semester | credits)</small></span>'+
    '<textarea class="input" id="subjectPaste" rows="7" spellcheck="false" placeholder="'+esc(sample)+'"></textarea></label>'+
    '<div class="row-between"><label class="btn btn-small">'+icon("upload")+' Choose CSV / JSON file'+
    '<input type="file" id="subjectFile" accept=".csv,.json,.txt" hidden></label>'+
    '<button type="button" class="btn btn-small" id="subjectTemplate">'+icon("download")+' Download template</button></div>'+
    '<div class="modal-actions"><button type="button" class="btn" data-close>Cancel</button>'+
    '<button type="button" class="btn btn-primary" id="subjectUploadGo">'+icon("check")+' Upload / update subjects</button></div>';
  showModal(h,true);
  document.getElementById("subjectFile").addEventListener("change",e=>{
    const file=e.target.files[0]; if(!file) return;
    file.text().then(text=>{ document.getElementById("subjectPaste").value=text; toast("File loaded. Now press Upload / update."); })
      .catch(()=>toast("Could not read that file."));
  });
  document.getElementById("subjectTemplate").addEventListener("click",()=>{
    const blob=new Blob(["code,name,semester,credits\nCSE-401,Compiler Design,Semester 7,3\nCSE-403,Artificial Intelligence,Semester 7,3\n"],{type:"text/csv"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob);
    a.download="sajedvault-semester-template.csv"; a.click(); URL.revokeObjectURL(a.href);
  });
  document.getElementById("subjectUploadGo").addEventListener("click",()=>{
    let rows=[];
    try{ rows=parseSubjectRows(document.getElementById("subjectPaste").value,presetSemester); }
    catch(e){ toast("That JSON could not be read. Check the format."); return; }
    if(!rows.length){ toast("No subjects found. Use: CSE-401 | Compiler Design | Semester 7 | 3"); return; }
    const r=applySubjectRows(rows); save(); closeModal(); render();
    toast(r.added+" added, "+r.updated+" updated.");
  });
}

/* ---------- PUKU AI assistant ---------- */
let chatLog=[];
function openAssistant(){
  document.getElementById("drawerRoot").innerHTML=
    '<div class="drawer-back" id="drawerBack"></div><aside class="drawer" role="dialog" aria-label="PUKU AI">'+
    '<div class="drawer-head"><div><h2>PUKU AI</h2><p class="muted" style="margin:3px 0 0">Ami PUKU, Sajed-er vault assistant. Answers from your own notes first. '+
    'Add your own Gemini key for AI answers grounded in the vault.</p></div>'+
    '<button type="button" class="icon-btn" id="drawerClose" aria-label="Close">'+icon("x")+"</button></div>"+
    '<div class="drawer-body" id="chatBody"></div>'+
    '<div class="drawer-foot"><div class="suggest" style="margin-bottom:10px">'+
    ["What should I revise first?","Show viva questions","Deadlock explained simply","Which labs are not mastered?"]
      .map(q=>'<button type="button" data-suggest="'+esc(q)+'">'+esc(q)+"</button>").join("")+"</div>"+
    '<form class="ask-row" id="askForm"><input class="input" id="askInput" aria-label="Ask about your subjects" placeholder="Ask about your subjects..." autocomplete="off">'+
    '<button type="submit" class="btn btn-primary">'+icon("send")+"</button></form>"+
    '<details style="margin-top:11px"><summary class="muted" style="cursor:pointer">PUKU AI full power: Gemini key (optional, stays in this browser)</summary>'+
    '<div class="ask-row" style="margin-top:8px"><input class="input" id="geminiKey" type="password" aria-label="Gemini API key" placeholder="Paste your Gemini API key" value="'+esc(state.geminiKey||"")+'">'+
    '<button type="button" class="btn" id="saveKey">Save</button></div></details></div></aside>';
  const close=()=>{document.getElementById("drawerRoot").innerHTML="";};
  document.getElementById("drawerBack").addEventListener("click",close);
  document.getElementById("drawerClose").addEventListener("click",close);
  if(!chatLog.length) chatLog.push({role:"bot",html:"<p>Assalamu alaikum, ami PUKU. Ask me about anything in the vault. I will search your notes, code and labs first.</p>"});
  renderChat();
  document.querySelectorAll("[data-suggest]").forEach(b=>b.addEventListener("click",()=>askVault(b.dataset.suggest)));
  document.getElementById("askForm").addEventListener("submit",e=>{
    e.preventDefault(); const v=document.getElementById("askInput").value.trim();
    if(v){ document.getElementById("askInput").value=""; askVault(v); }
  });
  document.getElementById("saveKey").addEventListener("click",()=>{
    state.geminiKey=document.getElementById("geminiKey").value.trim(); save();
    toast(state.geminiKey?"PUKU AI is now powered by Gemini.":"Gemini key removed. PUKU AI will search locally.");
  });
}
function renderChat(){
  const body=document.getElementById("chatBody"); if(!body) return;
  body.innerHTML=chatLog.map(m=>'<div class="msg '+m.role+'">'+m.html+"</div>").join("");
  body.scrollTop=body.scrollHeight;
  body.querySelectorAll("[data-open]").forEach(a=>a.addEventListener("click",e=>{
    e.preventDefault(); document.getElementById("drawerRoot").innerHTML=""; openItem(a.dataset.open);
  }));
}
function vaultSearch(q){
  const words=q.toLowerCase().split(/[^a-z0-9\u0980-\u09FF]+/).filter(w=>w.length>2);
  return state.items.map(item=>{
    const hay=(item.title+" "+item.summary+" "+item.markdown+" "+item.tags.join(" ")+" "+
      ((item.lab&&item.lab.viva)||[]).join(" ")).toLowerCase();
    const score=words.reduce((n,w)=>n+(hay.includes(w)?1:0),0);
    return {item,score};
  }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score).slice(0,4);
}
async function askVault(q){
  chatLog.push({role:"user",html:"<p>"+esc(q)+"</p>"});
  chatLog.push({role:"bot",html:"<p>Searching the vault...</p>"});
  renderChat();
  const hits=vaultSearch(q);
  let answer="";
  if(/revise|first|priority/i.test(q)){
    const todo=state.items.filter(i=>i.status!=="mastered")
      .sort((a,b)=>(b.pinned-a.pinned));
    answer="<p>Revise in this order, pinned and unfinished first:</p><ul>"+
      todo.slice(0,5).map(i=>'<li><a href="#" data-open="'+i.id+'">'+esc(i.title)+"</a> ("+STATUS_LABEL[i.status]+")</li>").join("")+"</ul>";
  }else if(/viva/i.test(q)){
    const viva=state.items.flatMap(l=>((l.lab&&l.lab.viva)||[]).map(x=>({x,l})));
    answer=viva.length?"<p>Viva questions in the vault:</p><ul>"+
      viva.slice(0,8).map(v=>"<li>"+esc(v.x)+' — <a href="#" data-open="'+v.l.id+'">'+esc(v.l.title)+"</a></li>").join("")+"</ul>"
      :"<p>No viva questions yet. Add a lab item with viva questions.</p>";
  }else if(/lab/i.test(q)&&/not|pending|left/i.test(q)){
    const labs=state.items.filter(i=>i.type==="lab"&&i.status!=="mastered");
    answer=labs.length?"<p>Labs not mastered yet:</p><ul>"+
      labs.map(i=>'<li><a href="#" data-open="'+i.id+'">'+esc(i.title)+"</a></li>").join("")+"</ul>"
      :"<p>All labs are mastered. Bhalo kaj.</p>";
  }
  if(state.geminiKey){
    try{
      const context=hits.map(r=>"# "+r.item.title+"\n"+r.item.summary+"\n"+r.item.markdown).join("\n\n")||"No matching vault items.";
      const res=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+encodeURIComponent(state.geminiKey),{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({contents:[{parts:[{text:
          "You are PUKU AI, the personal study assistant inside SajedVault, built by Sajed Rahman, a CSE student in Rangpur, Bangladesh. "+
          "Answer simply, in the language of the question (Bangla or English). Use the vault notes below when relevant and say when they do not cover it.\n\nVAULT NOTES:\n"+
          context+"\n\nQUESTION: "+q}]}]})
      });
      const data=await res.json();
      const text=data&&data.candidates&&data.candidates[0]&&data.candidates[0].content&&
        data.candidates[0].content.parts.map(p=>p.text||"").join("");
      if(text) answer=md(text)+(hits.length?'<p class="muted">From: '+hits.map(r=>'<a href="#" data-open="'+r.item.id+'">'+esc(r.item.title)+"</a>").join(", ")+"</p>":"");
    }catch(e){ /* fall through to local answer */ }
  }
  if(!answer){
    answer=hits.length
      ? "<p>Here is what the vault has:</p>"+hits.map(r=>"<p>"+icon((TYPE_META[r.item.type]||{}).icon||"note")+
        ' <a href="#" data-open="'+r.item.id+'"><strong>'+esc(r.item.title)+"</strong></a><br>"+esc(r.item.summary)+"</p>").join("")+
        '<p class="muted">Add a Gemini key below for a full AI explanation grounded in these notes.</p>'
      : "<p>The vault has nothing on that yet. Add a note for it, or add a Gemini key below and ask again.</p>";
  }
  chatLog[chatLog.length-1]={role:"bot",html:answer};
  renderChat();
}

/* ---------- Command palette ---------- */
function openPalette(){
  document.getElementById("paletteRoot").innerHTML=
    '<div class="palette-back" id="paletteBack"><div class="palette" role="dialog" aria-label="Search">'+
    '<input id="paletteInput" aria-label="Search items and subjects" placeholder="Search items and subjects..." autocomplete="off">'+
    '<div class="palette-list" id="paletteList"></div></div></div>';
  const input=document.getElementById("paletteInput");
  const list=document.getElementById("paletteList");
  const draw=()=>{
    const q=input.value.trim().toLowerCase();
    const items=state.items.filter(i=>!q||(i.title+" "+i.summary+" "+i.tags.join(" ")).toLowerCase().includes(q)).slice(0,8);
    const subs=state.subjects.filter(s=>!q||(s.name+" "+s.code).toLowerCase().includes(q)).slice(0,4);
    list.innerHTML=
      items.map(i=>'<button type="button" data-pal-item="'+i.id+'">'+icon((TYPE_META[i.type]||{}).icon||"note")+
        "<span>"+esc(i.title)+"<small>"+esc((subjectById(i.subjectId)||{}).code||"")+" · "+TYPE_META[i.type].label+"</small></span></button>").join("")+
      subs.map(s=>'<button type="button" data-pal-subject="'+s.id+'">'+icon("book")+
        "<span>"+esc(s.name)+"<small>"+esc(s.code+" · "+s.semester)+"</small></span></button>").join("")+
      (!items.length&&!subs.length?'<p class="muted" style="padding:12px">Nothing found.</p>':"");
    list.querySelectorAll("[data-pal-item]").forEach(b=>b.addEventListener("click",()=>{
      closePalette(); openItem(b.dataset.palItem);
    }));
    list.querySelectorAll("[data-pal-subject]").forEach(b=>b.addEventListener("click",()=>{
      closePalette(); filters.subject=b.dataset.palSubject; filters.type="all"; view="vault"; render();
    }));
  };
  draw(); input.focus();
  input.addEventListener("input",draw);
  document.getElementById("paletteBack").addEventListener("click",e=>{ if(e.target.id==="paletteBack") closePalette(); });
}
function closePalette(){ document.getElementById("paletteRoot").innerHTML=""; }

/* ---------- Render + bindings ---------- */
function render(){
  renderChrome();
  const root=document.getElementById("view");
  root.innerHTML = {dashboard:viewDashboard,vault:viewVault,subjects:viewSubjects,lab:viewLab,
    board:viewBoard,notices:viewNotices,members:viewMembers}[view]();
  bindItemCards(root);
  root.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>{view=b.dataset.go;render();}));
  root.querySelectorAll("[data-open]").forEach(a=>{
    if(a.tagName==="A") a.addEventListener("click",e=>{e.preventDefault();openItem(a.dataset.open);});
  });
  const dismiss=document.getElementById("dismissStarter");
  if(dismiss) dismiss.addEventListener("click",()=>{state.starterDismissed=true;save();render();});
  if(view==="vault"){
    root.querySelectorAll("[data-ftype]").forEach(b=>b.addEventListener("click",()=>{filters.type=b.dataset.ftype;render();}));
    document.getElementById("fSubject").addEventListener("change",e=>{filters.subject=e.target.value;render();});
    document.getElementById("fStatus").addEventListener("change",e=>{filters.status=e.target.value;render();});
    const fq=document.getElementById("fQuery");
    fq.addEventListener("input",()=>{ filters.q=fq.value;
      const pos=fq.selectionStart; render();
      const again=document.getElementById("fQuery"); again.focus(); again.setSelectionRange(pos,pos); });
  }
  if(view==="subjects"){
    const add=document.getElementById("addSubjectBtn");
    if(add) add.addEventListener("click",()=>openSubjectForm(null));
    const up=document.getElementById("uploadSubjectsBtn");
    if(up) up.addEventListener("click",()=>openSubjectUpload(null));
    root.querySelectorAll("[data-total-sem]").forEach(b=>b.addEventListener("click",()=>{
      state.totalSemesters=Number(b.dataset.totalSem); subjectSemester="all"; save(); render();
      toast("Degree divided into "+state.totalSemesters+" semesters.");
    }));
    root.querySelectorAll("[data-add-sem]").forEach(b=>b.addEventListener("click",()=>{
      openSubjectForm(null,b.dataset.addSem);
    }));
    root.querySelectorAll("[data-upload-sem]").forEach(b=>b.addEventListener("click",()=>{
      openSubjectUpload(b.dataset.uploadSem);
    }));
    root.querySelectorAll("[data-semester]").forEach(b=>b.addEventListener("click",()=>{
      subjectSemester=b.dataset.semester; render();
    }));
    root.querySelectorAll("[data-edit-subject]").forEach(b=>b.addEventListener("click",()=>{
      openSubjectForm(subjectById(b.dataset.editSubject));
    }));
    root.querySelectorAll("[data-subject-items]").forEach(b=>b.addEventListener("click",()=>{
      filters.subject=b.dataset.subjectItems; filters.type="all"; view="vault"; render();
    }));
    root.querySelectorAll("[data-del-subject]").forEach(b=>b.addEventListener("click",()=>{
      const s=subjectById(b.dataset.delSubject);
      const n=state.items.filter(i=>i.subjectId===s.id).length;
      if(confirm("Delete "+s.code+" "+s.name+"?"+(n?" Its "+n+" items will also be deleted.":""))){
        state.subjects=state.subjects.filter(x=>x.id!==s.id);
        state.items=state.items.filter(i=>i.subjectId!==s.id);
        save(); render(); toast("Subject deleted.");
      }
    }));
  }
  if(view==="lab"){
    root.querySelectorAll("[data-viva]").forEach(b=>b.addEventListener("click",()=>{
      const a=document.getElementById("viva-a-"+b.dataset.viva); a.hidden=!a.hidden;
    }));
  }
  if(view==="board") bindBoard();
  if(view==="notices"){
    root.querySelectorAll("[data-check]").forEach(c=>c.addEventListener("change",()=>{
      state.checklist[c.dataset.check]=c.checked; save();
    }));
  }
  if(view==="members"){
    root.querySelectorAll("[data-switch]").forEach(b=>b.addEventListener("click",()=>{
      state.currentMemberId=b.dataset.switch; save(); render(); toast("Profile switched.");
    }));
    document.getElementById("memberForm").addEventListener("submit",e=>{
      e.preventDefault(); const fd=new FormData(e.target);
      state.members.push({id:uid(),name:String(fd.get("name")).trim(),
        role:String(fd.get("role")||"Profile").trim()||"Member",joinedAt:nowISO()});
      save(); render(); toast("Profile added.");
    });
  }
  window.scrollTo({top:0});
}

document.getElementById("addItemBtn").addEventListener("click",()=>{
  if(!state.subjects.length){ toast("Add a subject first."); view="subjects"; render(); return; }
  openEditor(null);
});
document.getElementById("assistantBtn").addEventListener("click",openAssistant);
document.getElementById("paletteBtn").addEventListener("click",openPalette);
document.getElementById("langBtn").addEventListener("click",()=>{
  state.lang=state.lang==="bn"?"en":"bn"; save(); render();
});
document.getElementById("themeBtn").addEventListener("click",()=>{
  state.theme=state.theme==="dark"?"light":"dark"; save(); renderChrome();
});
document.getElementById("exportBtn").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob); a.download="sajedvault-workspace.json"; a.click();
  URL.revokeObjectURL(a.href); toast("Workspace exported. Keep this file as my vault backup.");
});
document.getElementById("importFile").addEventListener("change",e=>{
  const file=e.target.files[0]; if(!file) return;
  file.text().then(text=>{
    const data=JSON.parse(text);
    if(!data||!Array.isArray(data.items)||!Array.isArray(data.subjects)) throw new Error("bad file");
    if(confirm("Import this workspace? It replaces the vault on this device.")){
      state=data; save(); view="dashboard"; render(); toast("Workspace imported.");
    }
  }).catch(()=>toast("That file is not a SajedVault workspace."));
  e.target.value="";
});
document.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){ e.preventDefault(); openPalette(); }
  if(e.key==="Escape"){ closeModal(); closePalette(); document.getElementById("drawerRoot").innerHTML=""; }
});
render();
