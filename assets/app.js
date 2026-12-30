'use strict';
const banks = new Map();
function register(key,rows){ banks.set(key,rows); }
const modules={
 'eq-oral':['Économie quantitative','Oral · Réponds à voix haute, illustre avec un exemple, puis compare ta démarche aux points attendus.'],
 horizon:['SASE · Horizon','Quatre quiz en anglais, avec corrections en français. Fais les quatre dans l’ordre. Les durées sont des repères d’entraînement.',4],
 psycho:['SASE · Psychotechnique','Cinq étapes en 30 minutes. En concours, avance dans l’ordre sans retour. Les images de mémoire apparaissent 10 secondes sur demande. En révision, prends ton temps.',1],
 'sase-oral':['SASE','Oral · Présente ton parcours réel et entraîne-toi à voix haute.'],
 'aepp-oral':['Analyse économique et politiques publiques','Oral · Adapte les exemples à ton parcours. Vérifie les données d’actualité avant ton entretien.'],
 'cs-ecrit':['Computer Science · Cycle préparatoire','QCM à réponse unique · Sans calculatrice. Les séries de 30 sont des entraînements libres.',5],
 'medecine-ecrit':['Médecine et Pharmacie','Banque commune · Sélection exacte, sans pénalité ni crédit partiel. Quatre séries de 60, 15 questions par discipline.',4],
 archi:['Diplôme d’Architecte','Technique · Culture, plans, espace et logique. Entraînement sans calculatrice inspiré de 2025. Les figures sont schématiques, utilise les cotes.',3],
 soins:['Soins infirmiers','Biologie, mathématiques et culture générale · Deux sessions d’entraînement inspirées de 2023.',4],
 resma:['RESMA · Ingénierie électrique','Études techniques · Travaille avec une feuille pour les schémas et les calculs. Thèmes et durées inspirés de 2021 et 2023.',2],
 tuif:['Technologies industrielles pour l’usine du futur','Problèmes techniques · Exercices obligatoires et au choix. Formats 2021 et 2022.',2]
};
const $=s=>document.querySelector(s), home=$('#accueil'), work=$('#work');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const letter=i=>String.fromCharCode(65+i);
let key,rows,session,interval,category='',term='',page=0,random=null,opened=false;
// One temporary attempt per page in this tab. Never store the bank or personal identifiers.
const localPage=!['http:','https:'].includes(location.protocol);
const slot='um6pn:t3:'+location.pathname;
let volatile=false;
function forget(){
 try {sessionStorage.removeItem(slot)} catch {volatile=true}
}
function save(){
 const {i,pos,values,started,chosen,shown}=session;
 try {
  sessionStorage.setItem(slot,JSON.stringify({key,i,pos,values,started,chosen,shown,locked:!!session.locked}));
  volatile=false;
 }catch {forget();volatile=true}
 const status=$('#save');
 const message=volatile?'Reprise indisponible. Garde cette page ouverte sans actualiser.':'Sauvegarde temporaire dans cet onglet';
 if(status&&status.textContent!==message)status.textContent=message;
}
function draft(){
 try {
  const d=JSON.parse(sessionStorage.getItem(slot));
  if(d===null)return null;
  if(typeof d.key==='string'&&Object.prototype.hasOwnProperty.call(modules,d.key)&&Number.isInteger(d.i)&&d.i>0&&d.i<=modules[d.key][2])return d;
 }catch {}
 forget();return null;
}
function restore(){
 const d=draft();
 if(!d||d.key!==key)return false;
 try {
  const {i,chosen,pos,values,started,shown}=d;
  const all=series(i),opts=new Set(all.map(q=>q.optional).filter(Boolean));
  if(!Array.isArray(chosen)||chosen.length!==(key==='tuif'?2:0)||new Set(chosen).size!==chosen.length||chosen.some(x=>!opts.has(x)))throw Error();
  const items=all.filter(q=>!q.optional||chosen.includes(q.optional));
  if(!Number.isInteger(pos)||!items[pos]||!Number.isSafeInteger(started)||started<=0||started>Date.now()||
     !Array.isArray(values)||values.length>items.length||!values.every((v,j)=>{
      const q=items[j];
      return v===null||(q.choices?Array.isArray(v)&&v.length<=(q.correct.length===1?1:q.choices.length)&&
       v.every((x,k)=>Number.isInteger(x)&&x>=0&&x<q.choices.length&&(!k||x>v[k-1])):typeof v==='string');
     })||!Number.isSafeInteger(shown)||shown<0||shown>Date.now())throw Error();
  session={items,i,chosen,pos,values,started,shown,locked:d.locked===true,end:minutes(i)?started+minutes(i)*60000:0};
 }catch {forget();return false}
 runExam();return true;
}
function runExam(){
 document.documentElement.classList.add('in-exam');
 clearInterval(interval);
 interval=setInterval(tick,500);
 draw();
}
function filterPortal(){
 let n=0;
 document.querySelectorAll('.program-card').forEach(c=>{
  const synonyms={'archi':'architecture','medecine-ecrit':c.textContent.includes('Pharmacy')?'pharmacie':'médecine','tuif':'TUIF','resma':'RESMA','eq-oral':'EQ','aepp-oral':'AEPP'};
  const label=c.textContent+' '+(c.dataset.search||'')+' '+(synonyms[c.querySelector('a')?.hash.slice(1)]||'');
  c.hidden=!norm(label).includes(norm($('#finder').value.trim()))||($('#available').getAttribute('aria-pressed')==='true'&&!c.querySelector('a'));
  if(!c.hidden)n++;
 });
 $('#count').textContent=n+' formation'+(n===1?'':'s');
}
$('#finder').oninput=filterPortal;
$('#available').onclick=e=>{e.target.setAttribute('aria-pressed',String(e.target.getAttribute('aria-pressed')!=='true'));filterPortal()};
filterPortal();
// A file provider may grant access only to the original URI.
if(localPage)document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(!link||e.defaultPrevented||e.button!==0)return;
 e.preventDefault();
 route(link.getAttribute('href').slice(1));
});
function syncHash(id){
 if(localPage)return;
 try{history.replaceState(null,'','#'+id)}catch{ /* Some local viewers restrict URL changes. */ }
}
// Multiple visits while the same bank loads share a single request.
const pendingBanks=new Set();
function route(id=location.hash.slice(1)){
 const saved=!session&&draft();
 if(saved&&id!==saved.key){id=saved.key;syncHash(id)}
 if(session&&!session.finished){
  if(id!==key)syncHash(key);
  return;
 }
 session=null;clearInterval(interval);
 const active=Object.prototype.hasOwnProperty.call(modules,id);
 home.hidden=active;work.hidden=!active;
 key=id;
 if(!active){
  work.textContent='';
  (document.getElementById(id)||home).scrollIntoView();
  return
 }
 function start(){
  if(key!==id)return;
  rows=banks.get(id);term=category='';page=0;opened=false;random=null;if(!restore())revision();
 }
 if(banks.has(id))return start();
 work.innerHTML='<p>Chargement des questions…</p>';
 if(pendingBanks.has(id))return;
 pendingBanks.add(id);
 const script=document.createElement('script');
 script.src='data/'+id+'.js';script.onload=script.onerror=()=>{
  pendingBanks.delete(id);
  script.remove();
  if(key!==id||session)return;
  if(banks.has(id))return start();
  work.innerHTML='<a href="#accueil">Accueil</a> · Banque indisponible. Vérifie le dossier data ou utilise la version autonome.';
 };
 document.head.append(script);
}
const topBar=()=>'<a class="back-home" href="#accueil">← Retour à l’accueil</a><header class="hero"><span class="kicker">UM6P-Niger · '+rows.length+' fiches</span><h1>'+modules[key][0]+'</h1><p>'+modules[key][1]+'</p></header>';
const btn=(id,label,cls='')=>'<button type="button" class="'+cls+'" data-act="'+id+'">'+label+'</button>';
function tabs(exam){
 return '<div class="switches">'+btn('revision','Révision',exam?'':'solid')+(modules[key][2]?btn('exams','Concours blanc',exam?'solid':''):'')+'</div>';
}
function revision(){
 session=null;
 const options=[...new Set(rows.map(q=>q.cat))];
 for(let i=1;i<=(modules[key][2]||0);i++)options.push('cb'+i);
 work.innerHTML=topBar()+tabs(false)+'<div class="tools"><input id="search" type="search" aria-label="Recherche par notion" placeholder="Rechercher une notion…" value="'+esc(term)+'"><select id="topic" aria-label="Catégorie"><option value="">Toutes les notions</option>'+options.map(t=>'<option value="'+esc(t)+'">'+esc(/^cb\d$/.test(t)?examName(+t[2]):t)+'</option>').join('')+'</select>'+btn('clear','Effacer')+'</div><div class="lineup">'+btn('random','Question aléatoire')+btn('toggle','Tout ouvrir / fermer')+'</div><div id="result"></div>';
 $('#topic').value=category;
 $('#topic').onchange=e=>{category=e.target.value;resetList()};
 $('#search').oninput=e=>{term=e.target.value;resetList()};
 list();scrollTo(0,0);
}
function resetList(){page=0;random=null;opened=false;list()}
function series(i){let code='cb'+i;return rows.filter(q=>q.exams.includes(code)).sort((a,b)=>(a.exam_order?.[code]||0)-(b.exam_order?.[code]||0))}
function pool(){
 const base=/^cb\d$/.test(category)?series(+category[2]):rows.filter(q=>!category||category===q.cat);
 return base.filter(q=>norm([q.prompt,q.cat,q.notion,q.explanation,q.answerHtml?.replace(/<[^>]+>/g,' '),...(q.choices||[])].join(' ')).includes(norm(term.trim())));
}
function list(){
 const all=pool(), visible=random?[random]:all.slice(page*12,page*12+12);
 const nav=random?btn('list','Retour à la liste'):('<div class="pages">'+(page?btn('prev','← Précédente'):'')+' '+(all.length?'Page '+(page+1)+' / '+Math.ceil(all.length/12):'')+' '+(all.length>(page+1)*12?btn('next','Suivante →'):'')+'</div>');
 $('#result').innerHTML='<div class="caption" role="status">'+all.length+(all.length===1?' résultat':' résultats')+' · Corrections de la page courante</div>'+nav+(visible.length?'':'<p>Aucune fiche trouvée. Essaie un autre mot ou efface les filtres.</p>')+visible.map(q=>card(q)).join('')+(visible.length>2?nav:'');
}
function solution(q){
 const explanation=q.answerHtml||'<strong>'+(q.choices?q.correct.map(i=>letter(i)+'. '+esc(q.choices[i])).join(' · '):'')+'</strong>\n'+esc(q.explanation)+(q.notion?'\nNotion · '+esc(q.notion):'');
 return '<div class="solution">'+explanation+'</div>';
}
function card(q,mode='study',value=null){
 const figure=mode!=='exam'&&q.memory?q.memory:q.stimulus?'<div class="figure">'+q.stimulus+'</div>'+(q.stimulus.includes('<svg')?btn('zoom','Agrandir / réduire'):''):'';
 const review=mode==='review', multi=q.correct?.length>1;
 const response=q.choices?q.choices.map((c,i)=>'<label class="option" lang="'+(key==='horizon'?'en':'fr')+'"><input type="'+(multi?'checkbox':'radio')+'" name="'+esc(q.id)+'" value="'+i+'" '+(value?.includes(i)?'checked ':'')+(review?'disabled':'')+'><span><b>'+letter(i)+'.</b> '+esc(c)+'</span></label>').join(''):
 review?'<p class="record">'+esc(value||'Sans réponse')+'</p>':'<textarea autocomplete="off" spellcheck="false" aria-label="Ta réponse" placeholder="Note tes idées ou les étapes de ton calcul…">'+esc(value)+'</textarea>';
 return '<article class="sheet" data-id="'+esc(q.id)+'"><div class="caption">'+esc(q.id)+(q.repeatOf?' · Rappel de '+esc(q.repeatOf):'')+' · '+esc(q.cat)+' · '+(q.choices?multi?'Plusieurs réponses':'Une réponse':'Réponse libre')+'</div><div class="question-text" lang="'+(key==='horizon'?'en':'fr')+'">'+esc(q.prompt)+'</div>'+figure+response+
 (review?'<h3>Correction proposée</h3>'+solution(q):mode==='study'? (q.choices?'<div class="lineup">'+btn('check','Vérifier ma réponse')+'<span class="feedback" role="status"></span></div>':'')+'<details '+(opened?'open':'')+'><summary>Correction proposée</summary>'+solution(q)+'</details>':'')+'</article>';
}
function examName(i){
 if(key==='horizon')return ['Sciences','Compréhension','Mathématiques','Logique'][i-1];
 if(key==='psycho')return 'Parcours en cinq étapes';
 return ({soins:['Biologie et maths · A','Culture générale · A','Biologie et maths · B','Culture générale · B'],resma:['Session 2021','Session 2023'],tuif:['Session 2021','Session 2022']})[key]?.[i-1]||'Série '+i;
}
function minutes(i){return ({horizon:12,psycho:30,archi:60,soins:i%2?120:90,resma:180,tuif:180})[key]||0}
function exams(){
 document.documentElement.classList.remove('in-exam');
 session=null;
 let html=topBar()+tabs(true)+'<p class="banner">Sujets originaux d’entraînement. Le découpage et les exercices peuvent différer du sujet d’origine. Les corrections restent masquées jusqu’à la remise. La tentative se sauvegarde temporairement dans cet onglet si le navigateur le permet. Le chrono continue. Quand tu changes de fenêtre, les questions se masquent jusqu’à la reprise. Remettre ou abandonner supprime la sauvegarde. Ne saisis aucune donnée personnelle.</p><p class="shared-note"><strong>Appareil partagé</strong> · Remets ta copie ou abandonne l’épreuve, puis quitte le bilan avant de fermer l’onglet.</p>';
 for(let i=1;i<=modules[key][2];i++){
  const set=series(i), optional=[...new Set(set.map(q=>q.optional).filter(Boolean))];
  html+='<section class="sheet"><h2>'+examName(i)+'</h2><p>'+(minutes(i)?minutes(i)+' min · ':'Temps libre · ')+(optional.length?'Choisis deux exercices en complément du tronc commun.':set.length+' questions')+'</p><p>'+
  (key==='archi'?'Barème de l’épreuve technique 2025 · Réponse juste +3 points · Réponse fausse 0 point · Sans réponse −1 point.':set.some(q=>!q.choices)?'Autoévaluation guidée des réponses libres après remise. Le bilan automatique couvre uniquement les questions à choix.':'1 point par sélection exacte. Erreur ou absence 0.')+'</p>'+
  optional.map(o=>'<label class="option"><input type="checkbox" value="'+esc(o)+'">'+esc(o)+'</label>').join('')+
  btn('start'+i,'Commencer','solid')+'<span role="alert"></span></section>';
 }
 work.innerHTML=html;scrollTo(0,0)
}
function start(i,box){
 const chosen=box?Array.from(box.querySelectorAll('input:checked'),x=>x.value):[];
 if(key==='tuif'&&chosen.length!==2){box.querySelector('[role=alert]').textContent=' Sélectionne exactement deux exercices.';return}
 const items=series(i).filter(x=>!x.optional||chosen.includes(x.optional));
 const started=Date.now();
 session={items,values:[],i,pos:0,chosen,shown:0,end:minutes(i)?started+minutes(i)*60000:0,started};
 runExam();
}
function tick(){
 if(!session||session.finished)return;
 const n=Math.ceil((session.end?session.end-Date.now():Date.now()-session.started)/1000);
 if(session.end&&n<=0)return finish(true);
 const panel=$('#exposure');
 if(panel&&session.shown){
  const remaining=Math.ceil((session.shown+10000-Date.now())/1000);
  if(remaining<=0)return draw();
  $('#seconds').textContent=remaining+' s';
 }
 $('#clock').textContent=(session.end?'Restant ':'Écoulé ')+Math.floor(n/60)+' min '+String(n%60).padStart(2,'0')+' s';
}
function read(article){
 const field=article.querySelector('textarea');
 return field?field.value:Array.from(article.querySelectorAll('input:checked'),x=>+x.value)
}
function answered(v){return !!(typeof v==='string'?v.trim():v?.length)}
function exact(q,v){return !!v&&q.correct.length===v.length&&q.correct.every((x,i)=>x===v[i])}
function lockExam(){
 if(!session||session.finished||session.locked)return;
 session.locked=true;
 save();
 draw();
}
function draw(){
 if(session.locked){
  work.innerHTML='<section class="sheet exam-lock" aria-labelledby="lockTitle"><span class="kicker">Concours blanc</span><h1 id="lockTitle">Épreuve verrouillée</h1><p>Le chronomètre continue. Tes réponses restent en place.</p><p id="clock" role="timer"></p>'+btn('resume','Reprendre l’épreuve','solid')+'<p id="save" role="status"></p></section>';
  scrollTo(0,0);
  tick();
  return;
 }
 const {items,values,pos,i,shown}=session;
 const linear=key==='psycho',q=items[pos];
 const exposure=q.memory&&(!shown||Date.now()<shown+10000);
 const body=exposure?'<section id="exposure" class="sheet"><h2>'+esc(q.cat)+'</h2>'+
   (shown?'<p>Mémorise les positions · <b id="seconds"></b></p>'+q.memory:
    '<p>Observe la grille pendant 10 secondes, puis réponds de mémoire.</p>'+btn('reveal','Voir la grille','solid'))+'</section>':
    card(q,'exam',values[pos])+'<div class="lineup">'+(pos&&!linear?btn('back','← Précédente'):'')+btn('erase','Effacer la réponse')+(pos<items.length-1?btn('forward',linear?'Valider et continuer':'Suivante →','solid'):'')+'</div><p id="stepHint" role="alert"></p>';
 const sections=key==='resma'?(i===1?['Ingénierie électrique','Ingénierie électrique','Ingénierie électrique','Instrumentation','Instrumentation','Thermodynamique']:['Machines','Conversion','Énergies','Énergies','Énergies','Fluides','Fluides']):[];
 const label=sections.length?sections[Math.floor(pos/5)]+' · Étude '+(1+Math.floor(pos/5)):key==='tuif'?'Exercice '+(1+Math.floor(pos/5))+(items[pos].optional?' · Au choix':' · Obligatoire'):'';
 work.innerHTML='<div class="timer"><b>'+examName(i)+' · '+(pos+1)+' / '+items.length+'</b><span id="clock" role="timer"></span></div>'+
 '<div class="refresh-bar">'+btn('refresh','Rafraîchir l’affichage')+'<span id="refreshInfo" role="status">'+(localPage?'Ce bouton conserve la copie sans rouvrir le fichier.':'La tentative et le chrono continuent.')+'</span></div>'+
 (label?'<p class="caption">'+label+' · Étape '+(pos%5+1)+' / 5</p>':'')+body+'<p id="save" class="caption" role="status"></p><p id="progress"></p>'+(linear?'':'<div class="navgrid">'+items.map((q,j)=>'<button data-act="go'+j+'" aria-current="'+(j===pos)+'">'+(j+1)+'</button>').join('')+'</div>')+'<div class="lineup">'+(!linear||pos===items.length-1&&!exposure?btn('submit','Remettre ma copie','finish'):'')+btn('cancel','Abandonner')+'</div><div id="confirm"></div>';
 progress();scrollTo(0,0);tick();
 if(!session.finished){
  const heading=$('.timer');heading.tabIndex=-1;heading.focus({preventScroll:true});
 }
}
function progress(){
 save();
 const s=session;
 $('#progress').textContent=s.items.length-s.values.filter(answered).length+(key==='psycho'?' sans réponse · Avance sans retour.':' sans réponse · Les numéros verts sont renseignés.');
 document.querySelectorAll('.navgrid button').forEach((b,i)=>{
  const ok=answered(s.values[i]);b.classList.toggle('done',ok);
  b.setAttribute('aria-label','Question '+(i+1)+(ok?', renseignée':', sans réponse'));
 });
}
function finish(auto=false){
 document.documentElement.classList.remove('in-exam');
 clearInterval(interval);
 forget();
 const s=session;s.finished=true;
 const groups=new Map();
 let score=0,total=0,blank=0,free=0,good=0,missing=0;
 const review=s.items.map((q,i)=>{
  const v=s.values[i],ok=answered(v),test=!!q.choices;
  if(!groups.has(q.cat))groups.set(q.cat,{good:0,n:0,free:0});
  const g=groups.get(q.cat);
  if(!ok)blank++;
  let status=ok?'À autoévaluer':'Sans réponse';
  if(test){
   total++;g.n++;
   if(!ok){missing++;if(key==='archi')score--}
   else if(exact(q,v)){status='Correct';score+=key==='archi'?3:1;good++;g.good++}
   else status='Incorrect';
  }else{free++;g.free++}
  const self=!test&&ok?'<label>Ton appréciation <select class="assess"><option value="">À évaluer</option><option>À reprendre</option><option>Partiellement acquis</option><option>Acquis</option></select></label>':'';
  return '<h2>'+(i+1)+' · '+status+'</h2>'+card(q,'review',v)+self;
 }).join('');
 work.innerHTML=topBar()+'<div class="sheet"><h2>'+(auto?'Temps écoulé · ':'')+'Bilan · '+examName(s.i)+'</h2><p>'+blank+' sans réponse sur '+s.items.length+'</p>'+
 (total?'<h2>Score des questions à choix · '+score+' / '+total*(key==='archi'?3:1)+'</h2><p>'+good+' bonnes · '+(total-good-missing)+' erreurs · '+missing+' non traitées</p>':'')+
 (free?'<p>'+free+' réponses libres à évaluer. Compare ta démarche au corrigé. Vérifie les hypothèses, les étapes, les unités et la conclusion. Pour un texte, vérifie la fidélité aux idées, la structure et la langue.</p><p id="selfcount" role="status">Indique ton appréciation sous chaque réponse libre renseignée.</p>':'')+
 '<p class="shared-note">Sur un appareil partagé, quitte ce bilan avant de fermer l’onglet.</p>'+
 [...groups].map(([name,g])=>'<div>'+esc(name)+' · '+(g.n?g.good+'/'+g.n+' justes ':'')+(g.free?g.free+' libres':'')+'</div>').join('')+'<div class="lineup">'+(key==='horizon'&&s.i<4?btn('nextQuiz','Quiz suivant · '+examName(s.i+1),'solid'):'')+btn('exams','Autre série')+btn('revision','Réviser')+'</div></div>'+review;
 scrollTo(0,0);
}
work.addEventListener('input',e=>{
 if(e.target.matches('.assess')){
  const scores=[...work.querySelectorAll('.assess')].map(x=>x.selectedIndex);
  $('#selfcount').textContent=['À évaluer','À reprendre','Partiellement acquis','Acquis'].map((label,i)=>label+' · '+scores.filter(x=>x===i).length).join(' / ');
  return
 }
 const a=e.target.closest('article');if(!a)return;
 if(session&&!session.finished){if(session.end&&Date.now()>=session.end)return finish(true);session.values[session.pos]=read(a);progress();$('#confirm').textContent=''}
 else if(a.querySelector('.feedback'))a.querySelector('.feedback').textContent='';
});
work.onclick=e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const id=b.dataset.act,a=b.closest('article');
 if(id==='zoom'){a.querySelector('.figure').classList.toggle('zoom');return}
 if(session&&!session.finished){
  if(session.end&&Date.now()>=session.end)return finish(true);
  if(session.locked){
   if(id==='resume'&&!document.hidden){session.locked=false;draw()}
   return
  }
  if(id==='refresh'){
   // Redraw from memory, without requesting the local file again.
   const current=work.querySelector('article');
   if(current)session.values[session.pos]=read(current);
   draw();
   if(!session.finished)$('#refreshInfo').textContent='Affichage actualisé. Le chrono continue.';
   return
  }
  if(['submit','cancel'].includes(id)){
   $('#confirm').innerHTML='<div class="banner">'+(id==='submit'?'Terminer et afficher les corrections ?':'Quitter et effacer cette tentative ?')+' '+btn(id==='submit'?'yes':'quit','Confirmer')+btn('no','Continuer')+'</div>';$('#confirm').scrollIntoView();$('#confirm button').focus();return
  }
  if(id==='yes')return finish();
  if(id==='quit'){forget();clearInterval(interval);return exams()}
  if(id==='no'){$('#confirm').textContent='';$('.timer').focus();return}
  if(id==='back')session.pos--;
  if(id==='reveal'&&!session.shown){session.shown=Date.now();return draw()}
  if(id==='forward'){
   if(key==='psycho'&&!answered(session.values[session.pos])){$('#stepHint').textContent='Choisis une réponse pour avancer.';return}
   session.pos++;session.shown=0;
  }
  if(id==='erase')session.values[session.pos]=null;
  if(id.startsWith('go'))session.pos=+id.slice(2);
  return draw()
 }
 if(id==='nextQuiz'&&key==='horizon'&&session?.finished&&session.i<4)return start(session.i+1);
 if(id==='revision')return revision();
 if(id==='exams')return exams();
 if(id.startsWith('start'))return start(+id.slice(5),b.parentElement);
 if(id==='check'){
  const v=read(a),q=rows.find(q=>q.id===a.dataset.id),f=a.querySelector('.feedback');
  f.classList.toggle('pass',exact(q,v));f.textContent=!v.length?'Sélectionne une réponse.':exact(q,v)?'Correct.':'Incorrect. Consulte la correction.';return
 }
 if(id==='toggle'){opened=!opened;work.querySelectorAll('details').forEach(d=>d.open=opened);return}
 if(id==='clear'){category=term='';random=null;opened=false;page=0;return revision()}
 if(id==='random'){const found=pool();const arr=found.filter(q=>q!==random&&(!q.repeatOf||!found.some(x=>x.id===q.repeatOf)));random=arr[Math.floor(Math.random()*arr.length)]||random;opened=false}
 if(id==='list')random=null;
 if(id==='prev')page--;
 if(id==='next')page++;
 list();$('#result').scrollIntoView();
};
let leaving=false;
window.addEventListener('pagehide',()=>{leaving=true});
window.addEventListener('pageshow',e=>{
 leaving=false;
 if(e.persisted&&session&&!session.finished){
  if(!volatile&&!draft()){clearInterval(interval);exams();return}
  draw();
 }
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if(!leaving)lockExam()}
 else tick();
});
window.addEventListener('blur',()=>{if(!leaving)lockExam()});
window.addEventListener('focus',()=>{
 tick();
 if(session?.locked&&!session.finished)work.querySelector('[data-act="resume"]')?.focus();
});
window.addEventListener('hashchange',()=>route());
window.addEventListener('beforeunload',e=>{if(volatile&&session&&!session.finished){e.preventDefault();e.returnValue=''}});
route();
