// Le moteur des missions (tâches complexes) : avancement de la classe, choix, projection, impression. Identique à tous les niveaux.
// Les sujets sont chiffrés (prof/exos.bin) ; ici, seulement les chapitres publics des applis (chapitres.js).
// Rien sur les élèves n'est enregistré : seulement l'avancement de la classe, les missions en cours et les sujets déjà faits.
import { DOMS, NIVEAU } from './chapitres.js';
let SITUATIONS=[],COMP={},TYPES={};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* Dans « Dans ma classe ! » (pont-missions.js) : de quoi prévenir le portail. Sinon null. */
let pont=null;
/* Typographie : rien ne se coupe avant une ponctuation, dans un nombre (1 000), ni entre un nombre et son unité. */
const T=(s)=>String(s).replace(/ ([?!:;»€])/g,'\u00a0$1').replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').replace(/(\d) (?=(?:kg|mg|g|cL|L|m²|m|h|km|cm|mm|s|centimes|secondes|minutes|heures|jours|ans|personnes|élèves|carreaux|dates|places|équipes|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)(?![\p{L}]))/gu,'$1\u00a0').replace(/(\d) (?=[×÷])/g,'$1\u00a0').replace(/([×÷+=]) (?=\d)/g,'$1\u00a0').replace(/(niveaux?|chapitres?|séance) (?=\d)/gi,'$1\u00a0').replace(/« /g,'«\u00a0').replace(/([\p{L}’]+-(?:l[ae]s?|nous|vous|moi))(?![\p{L}])/gu,'<span style="white-space:nowrap">$1</span>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const euro=(x)=>(Number.isInteger(x)?x:x.toFixed(2).replace('.',','))+'\u00a0€';
const idx=(k,c)=>DOMS[k].ch.findIndex(([id])=>id===c);
const CLE=`${NIVEAU}-missions-v1`;let E;const lire=()=>{try{return JSON.parse(localStorage.getItem(CLE))}catch{return null}};
const propre=(e)=>({fait:Object.fromEntries(Object.keys(DOMS).map(k=>[k,(Array.isArray(e?.fait?.[k])?e.fait[k]:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<DOMS[k].ch.length)])),dom:(e?.dom??[]).filter(k=>DOMS[k]),type:TYPES[e?.type]?e.type:'',faites:e?.faites??{},vue:VUES[e?.vue]?e.vue:'recents',niv:(e?.niv??[]).filter(i=>[0,1,2].includes(i)),chap:e?.chap??{},cours:(Array.isArray(e?.cours)?e.cours:[]).filter(x=>x&&typeof x.id==='string'&&Array.isArray(x.vus)&&x.vus.length&&x.vus.every(i=>[0,1,2].includes(i))).slice(0,3)});
const VUES={recents:'Derniers chapitres',tous:'Tous les chapitres',croisees:'Missions croisées',faites:'Déjà faites'};
const garde=()=>{if(pont)return;try{localStorage.setItem(CLE,JSON.stringify(E))}catch{/* navigation privée */}};
const su=(k,i)=>E.fait[k].includes(i),dernier=(k)=>E.fait[k].length?Math.max(...E.fait[k]):-1;
const manque=(m)=>m.n.map(x=>x.split(':')).filter(([k,c])=>c==='*'?!E.fait[k].length:!su(k,idx(k,c)));
const chapNom=(k,c)=>c==='*'?'au moins un chapitre':`${c}, ${T(DOMS[k].ch[idx(k,c)][1])}`;
/* Sujet à chapitre variable : le chapitre choisi, sinon le dernier enseigné */
const chapDe=(s)=>{if(!s.v)return null;const c=E.chap[s.id];return su(s.v,c)?c:dernier(s.v)};
const phrase=(s,m)=>{const c=chapDe(s);return T(m.s.replace('{titre}',s.v&&c>=0?`« ${DOMS[s.v].ch[c][2]} »`:'un chapitre d’histoire'))};
const domsDe=(m,s)=>[...new Set([...(s?.ch?[s.ch.split(':')[0]]:[]),...m.n.map(x=>x.split(':')[0]),...(s?.avec??[])])];
/* Le chapitre principal d'une mission : 1 chapitre = 1 mission */
const chS=(s)=>{const[k,c]=s.ch.split(':');return[k,idx(k,c)]};
const enseigne=(s)=>su(...chS(s));
const nomCh=(s)=>{const[k,i]=chS(s);return`${DOMS[k].nom} ${DOMS[k].ch[i][0]} · ${T(DOMS[k].ch[i][1])}`};
let deplies=new Set(),filtreOuvert=false;
const jusque=(k,i)=>{E.fait[k]=Array.from({length:Math.max(0,Math.min(i+1,DOMS[k].ch.length))},(_,j)=>j)};
/* Le catalogue suit la progression : un seul prix à virgule tant que « Additionner des décimaux » n'est pas enseigné */
/* Une mission commencée garde son document, même si de nouveaux chapitres sont cochés entre deux séances */
let fige=null;const decimaux=()=>fige??su('cp',2);
const catalogue=()=>({t:'prix',titre:'Catalogue',l:decimaux()?[['Ballon',7.5],['Lot de plots',8.9],['Corde à sauter',4.25],['Boîte de craies',2.95],['Lot de foulards',6]]:[['Ballon',7.5],['Lot de plots',8],['Corde à sauter',4],['Boîte de craies',3],['Lot de foulards',6]]});
const docDe=(s,m)=>m.sansDoc||!s.doc?null:s.doc==='catalogue'?catalogue():s.doc;
const docHtml=(d)=>`<div class="papier"><h3>${d.titre}</h3>${d.t==='affiche'?`<p>${T(d.texte)}</p>`:`<table>${d.l.map(([a,b])=>`<tr><td>${a}</td><td>${d.brut?b:euro(b)}</td></tr>`).join('')}${(d.pied??[]).map(([a,b])=>`<tr class="pied"><td>${a}</td><td>${euro(b)}</td></tr>`).join('')}</table>${d.bas?`<p style="margin-top:.6em">${T(d.bas)}</p>`:''}`}</div>`;
const logo=(k)=>`<img src="${DOMS[k].logo}" alt="${DOMS[k].nom}" title="${DOMS[k].nom}">`;
const SEANCES=[2,3,3];
const bilan=()=>{const n=Object.fromEntries(Object.keys(COMP).map(k=>[k,0]));for(const s of SITUATIONS)if(E.faites[s.id])new Set(s.m.flatMap(m=>m.c.map(([c])=>c))).forEach(c=>n[c]++);return Object.entries(n).sort((a,b)=>a[1]-b[1])};
/* L'avancement dans un lien : uniquement des numéros de chapitres */
const codeAv=()=>Object.keys(DOMS).map(k=>`${k}.${E.fait[k].reduce((t,i)=>t+2**i,0).toString(36)}`).join(',');
const lireAv=(t)=>{for(const x of t.split(',')){const[k,v]=x.split('.');if(DOMS[k]&&/^[0-9a-z]{1,7}$/.test(v??'')){const n=parseInt(v,36);E.fait[k]=DOMS[k].ch.map((_,i)=>i).filter(i=>Math.floor(n/2**i)%2)}}};
/* ───── Missions en cours : les trois dernières projetées, retrouvées telles quelles (niveaux, chapitre, document, séance) */
const jour=()=>new Date().toLocaleDateString('fr-CA');
const joli=(d)=>new Date(d+'T12:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
const nbSe=(x)=>Math.max(...x.vus.map(k=>SEANCES[k]));
/* Un autre jour, on reprend à la séance suivante ; le même jour, à la même */
const prochaine=(x)=>Math.min(x.vu===jour()?x.se:x.se+1,nbSe(x)-1);
const lienDe=(x)=>`${location.origin}${location.pathname}#m=${x.id}.${x.vus.map(k=>k+1).join('-')}.${x.ch??''}.${prochaine(x)+1}.${x.cat?1:0}`;
const reprendre=(x,se)=>{const s=SITUATIONS.find(y=>y.id===x.id);if(s.v&&x.ch!=null)E.chap[s.id]=x.ch;projeter(s,x.vus,{se,cat:!!x.cat,debut:x.debut})};
function cours(){
  E.cours=E.cours.filter(x=>SITUATIONS.some(s=>s.id===x.id));
  $('#co').innerHTML=E.cours.length?`<h2>${E.cours.length>1?'Missions en cours':'Mission en cours'}</h2>${E.cours.map((x,i)=>{const s=SITUATIONS.find(y=>y.id===x.id),n=prochaine(x);return`<div class="enc"><div><b>${T(s.titre)}</b> · niveau${x.vus.length>1?'x':''} ${x.vus.map(k=>k+1).join(' + ')}${s.v&&x.ch!=null?` · ${T(DOMS[s.v].ch[x.ch][1])}`:''}<small>Commencée ${joli(x.debut)}. Dernière fois : ${x.vu===jour()?'aujourd’hui':joli(x.vu)}, séance ${x.se+1} sur ${nbSe(x)}.</small></div><button class="mbtn plein" data-re="${i}">Reprendre en séance ${n+1}</button><button class="mbtn" data-li="${i}">Copier le lien</button><button class="mbtn" data-te="${i}">Terminée</button><button class="lien" data-ot="${i}">Retirer</button></div>`}).join('')}`:'';
  $('#co').hidden=!E.cours.length;const de=(b,k)=>E.cours[+b.dataset[k]];
  $$('[data-re]').forEach(b=>b.onclick=()=>{const x=de(b,'re');reprendre(x,prochaine(x))});$$('[data-li]').forEach(b=>b.onclick=()=>copier(lienDe(de(b,'li')),'Lien copié : collez-le dans votre cahier journal, il rouvre cette mission telle quelle, sur n’importe quel ordinateur.'));
  $$('[data-te]').forEach(b=>b.onclick=()=>{E.faites[de(b,'te').id]=1;E.cours.splice(+b.dataset.te,1);tout()});$$('[data-ot]').forEach(b=>b.onclick=()=>{E.cours.splice(+b.dataset.ot,1);tout()});
}
let tm=0;const dire=(t)=>{const z=$('#msgm');z.textContent=t;z.hidden=false;clearTimeout(tm);tm=setTimeout(()=>{z.hidden=true},7000)};
const copier=async(u,ok)=>{try{await navigator.clipboard.writeText(u);dire(ok)}catch{prompt('Copiez ce lien :',u)}};
function ou(){
  const compOuvert=!!$('#dcomp')?.open,ouverts=$$('#ou details[open]').map(d=>d.dataset.k),TOUS=Object.keys(DOMS),L=TOUS.filter(k=>DOMS[k].spirale),reste=L.filter(k=>dernier(k)<DOMS[k].ch.length-1),min=reste.length?Math.min(...reste.map(dernier)):Math.max(...L.map(dernier));
  $('#ou').innerHTML=`<p style="margin:4px 0;color:var(--ink2)">Un tour = le chapitre suivant dans tous les sous-domaines.</p><div class="tour"><b>${min<0?'Aucun tour terminé':`${min+1} tour${min?'s':''} terminé${min?'s':''}`}</b><button class="mbtn" data-tour="-1" ${min<0?'disabled':''} aria-label="Un tour de moins">−</button><button class="mbtn plein" data-tour="1" ${reste.length?'':'disabled'}>+ Tour terminé</button></div>
  ${TOUS.map((k,n)=>{const d=DOMS[k],i=dernier(k);return `${!d.spirale&&DOMS[TOUS[n-1]]?.spirale?'<p class="btitre">Avancent à leur rythme</p>':''}<div class="dom">${logo(k)}<div><b>${d.nom}</b><small>${i<0?'Pas encore commencé':`Jusqu’à ${d.ch[i][0]} · ${T(d.ch[i][1])}`}</small></div><div class="pas"><button data-k="${k}" data-d="-1" ${i<0?'disabled':''} aria-label="${d.nom} : un chapitre de moins">−</button><button data-k="${k}" data-d="1" ${i>=d.ch.length-1?'disabled':''} aria-label="${d.nom} : un chapitre de plus">+</button></div><details data-k="${k}" ${ouverts.includes(k)?'open':''}><summary>Choisir chapitre par chapitre (${E.fait[k].length} / ${d.ch.length})</summary>${d.ch.map(([id,t],j)=>`<label><input type="checkbox" data-c="${k}:${j}" ${su(k,j)?'checked':''}><span>${id} · ${T(t)}</span></label>`).join('')}</details></div>`}).join('')}<div class="rapp"><button class="mbtn" id="lav">Copier mon avancement</button></div><details id="dcomp"><summary style="cursor:pointer;min-height:44px;padding-top:12px;font-weight:700">Les compétences déjà proposées</summary><p style="margin:0;color:var(--ink2);font-size:.95rem">D’après les sujets notés comme faits. Les moins proposées d’abord.</p><ul class="comps">${bilan().map(([c,n])=>`<li><b>${n}</b><span>${COMP[c]}</span></li>`).join('')}</ul></details>`;
  if(compOuvert)$('#dcomp').open=true;$('#lav').onclick=()=>copier(`${location.origin}${location.pathname}#a=${codeAv()}`,'Lien copié : ouvrez-le sur l’autre ordinateur, il reprendra votre avancement.');
  $$('[data-tour]').forEach(b=>b.onclick=()=>{const v=min+Number(b.dataset.tour);L.forEach(k=>{if(b.dataset.tour==='1'){if(dernier(k)<v)jusque(k,v)}else jusque(k,Math.min(v,dernier(k)))});tout()});
  $$('.pas button').forEach(b=>b.onclick=()=>{const k=b.dataset.k,i=dernier(k);if(b.dataset.d==='1')E.fait[k].push(i+1);else E.fait[k]=E.fait[k].filter(x=>x!==i);tout()});
  $$('[data-c]').forEach(b=>b.onchange=()=>{const [k,j]=b.dataset.c.split(':');E.fait[k]=b.checked?[...E.fait[k],+j]:E.fait[k].filter(x=>x!==+j);tout()});
}
function filtres(){
  $('#fi').innerHTML=`<div class="fl"><span>Les niveaux que je veux proposer</span>${[0,1,2].map(i=>`<button class="chip nvc n${i+1}" data-nv="${i}" aria-pressed="${E.niv.includes(i)}">${E.niv.includes(i)?'✓ ':''}Niveau ${i+1}<small>${['guidé','avec contrainte','ouvert'][i]}</small></button>`).join('')}</div><details class="plusf" ${filtreOuvert||E.dom.length||E.type?'open':''}><summary>Filtrer par domaine ou par type${E.dom.length||E.type?' (filtre actif)':''}</summary><div class="fl"><span>Les domaines que je veux mélanger</span>${Object.entries(DOMS).map(([k,d])=>`<button class="chip" data-dom="${k}" aria-pressed="${E.dom.includes(k)}">${`<img src="${d.logo}" alt="">`}${d.nom}</button>`).join('')}</div><div class="fl"><span>Le type de mission</span><button class="chip" data-ty="" aria-pressed="${!E.type}">Tous</button>${Object.entries(TYPES).map(([k,[i,n]])=>`<button class="chip" data-ty="${k}" aria-pressed="${E.type===k}">${i} ${n}</button>`).join('')}</div></details>`;$('.plusf').ontoggle=(e)=>{filtreOuvert=e.target.open};
  $$('[data-nv]').forEach(b=>b.onclick=()=>{const i=+b.dataset.nv,v=E.niv.includes(i)?E.niv.filter(x=>x!==i):[...E.niv,i].sort();if(v.length){E.niv=v;tout()}});
  $$('[data-dom]').forEach(b=>b.onclick=()=>{const k=b.dataset.dom;E.dom=E.dom.includes(k)?E.dom.filter(x=>x!==k):[...E.dom,k];tout()});$$('[data-ty]').forEach(b=>b.onclick=()=>{E.type=b.dataset.ty;tout()});
}
function liste(){
  const garder=(s,sansDom)=>{if(E.type&&s.type!==E.type)return null;const ms=s.m.map((m,i)=>({m,i,man:manque(m),sans:sansDom?[]:E.dom.filter(k=>!domsDe(m,s).includes(k))})).filter(x=>E.niv.includes(x.i));return ms.some(y=>!y.sans.length)&&E.dom.every(k=>ms.some(y=>!y.sans.includes(k)))?{s,ms}:null};
  const passe=(l)=>l.map(s=>garder(s)).filter(Boolean).sort((x,y)=>E.dom.includes(y.s.ch?.split(':')[0])-E.dom.includes(x.s.ch?.split(':')[0]));
  const CH=SITUATIONS.filter(s=>s.ch),ens=CH.filter(enseigne),afaire=ens.filter(s=>!E.faites[s.id]),X=SITUATIONS.filter(s=>!s.ch),possible=(x)=>x.ms.some(y=>!y.man.length);
  /* Derniers chapitres : dans chaque sous-domaine, la mission du dernier chapitre enseigné */
  const V={recents:passe(afaire.filter(s=>{const[k,i]=chS(s);return i===dernier(k)})),tous:passe(ens),croisees:passe(X).filter(possible),faites:passe(SITUATIONS.filter(s=>E.faites[s.id]))};
  const tard=E.vue==='croisees'?passe(X).filter(x=>!possible(x)):E.vue==='faites'?[]:passe(CH.filter(s=>{const[k,i]=chS(s);return !su(k,i)&&i===DOMS[k].ch.findIndex((_,j)=>!su(k,j))}));
  const carte=(s,{m,i,man,sans})=>`<article class="mis n${i+1}${man.length?' non':''}"><span class="nv">Niveau ${i+1}</span><p>${phrase(s,m)}</p>${man.length?`<p class="manque"><b>Pas encore :</b> ${man.map(([k,c])=>`${DOMS[k].nom} ${chapNom(k,c)}`).join(' ; ')}</p>`:`<div class="doms">${domsDe(m,s).map(logo).join('')}</div>${sans.length?`<p class="sans">Ce niveau n’utilise pas : ${sans.map(k=>DOMS[k].nom).join(', ')}.</p>`:''}<div class="bas"><button class="mbtn plein" data-proj="${s.id}:${i}">Projeter</button><button class="mbtn" data-fi="${s.id}:${i}">Ma fiche</button></div>`}</article>`;
  const bloc=({s,ms})=>`<section class="sit" data-s="${s.id}">${s.ch?`<p class="dech">${logo(s.ch.split(':')[0])}<span>${nomCh(s)}</span></p>`:''}<header><h3>${T(s.titre)}</h3><span class="typ">${TYPES[s.type].join(' ')}</span>${E.faites[s.id]?'<span class="typ">✓ Déjà fait</span>':''}${ms.some(x=>!x.man.length)?`<button class="mbtn" data-imp="${s.id}" style="margin-left:auto">Imprimer</button>`:''}${ms.filter(x=>!x.man.length).length>1?`<button class="mbtn" style="margin-left:0" data-tous="${s.id}">Projeter ${ms.filter(x=>!x.man.length).map(x=>x.i+1).join(' + ')}</button>`:''}</header>${s.v&&E.fait[s.v].length?`<div class="choixch"><label for="ch-${s.id}">Chapitre :</label><select id="ch-${s.id}" data-ch="${s.id}">${E.fait[s.v].slice().sort((a,b)=>a-b).map(i=>`<option value="${i}" ${i===chapDe(s)?'selected':''}>${DOMS[s.v].ch[i][0]} · ${T(DOMS[s.v].ch[i][1])}</option>`).join('')}</select></div>`:''}<div class="trois">${ms.map(x=>carte(s,x)).join('')}</div></section>`;
  const L=V[E.vue],faitesCh=ens.length-afaire.length,parDom=E.vue==='tous'&&!E.dom.length;
  const corps=parDom?Object.keys(DOMS).map(k=>[k,L.filter(x=>x.s.ch.startsWith(k+':'))]).filter(([,l])=>l.length).map(([k,l])=>`<details class="gr" data-gr="${k}" ${deplies.has(k)?'open':''}><summary>${logo(k)}<b>${DOMS[k].nom}</b><span>${l.length} mission${l.length>1?'s':''}${(n=>n?`, ${n} déjà faite${n>1?'s':''}`:'')(l.filter(x=>E.faites[x.s.id]).length)}</span></summary>${deplies.has(k)?l.map(bloc).join(''):''}</details>`).join(''):L.map(bloc).join('');
  const AIDE={recents:'La mission du dernier chapitre enseigné, dans chaque sous-domaine. Une mission faite quitte cette liste.',tous:'Une mission par chapitre, rangée par sous-domaine.',croisees:'Elles mélangent plusieurs chapitres. À prendre en plus, quand vous voulez.',faites:'À reprendre à un autre niveau, si vous le souhaitez.'};
  const vide=!Object.values(E.fait).some(l=>l.length)?'Commencez à gauche : indiquez les chapitres déjà enseignés. Les missions possibles apparaîtront ici.':E.dom.length||E.type?'Aucune mission ne réunit ces choix dans cette liste. Retirez un domaine ou un type, ou regardez « Tous les chapitres ».':{recents:'Les missions de vos derniers chapitres sont toutes faites. Regardez « Tous les chapitres » pour en rattraper une.',tous:'Aucun chapitre coché pour l’instant.',croisees:'Pas encore de mission croisée possible : avancez dans les chapitres.',faites:'Aucune mission notée comme faite pour l’instant.'}[E.vue];
  $('#li').innerHTML=`<div class="vues" role="group" aria-label="Quelles missions ?">${Object.entries(VUES).map(([v,n])=>`<button data-vue="${v}" aria-pressed="${E.vue===v}">${n} <b>${V[v].length}</b></button>`).join('')}</div><p class="info">${AIDE[E.vue]}${ens.length?` <b>${faitesCh} mission${faitesCh>1?'s':''} faite${faitesCh>1?'s':''} pour ${ens.length} chapitre${ens.length>1?'s':''} enseigné${ens.length>1?'s':''}.</b>`:''}</p>${corps||`<p class="vide">${vide}</p>`}${tard.length?`<details class="tard" ${deplies.has('+')?'open':''} data-gr="+"><summary>${E.vue==='croisees'?'Plus tard dans l’année':'Pour préparer : la mission du prochain chapitre'} (${tard.length})</summary>${deplies.has('+')?tard.map(bloc).join(''):''}</details>`:''}`;
  $$('[data-vue]').forEach(b=>b.onclick=()=>{E.vue=b.dataset.vue;tout()});
  $$('[data-gr]').forEach(d=>d.ontoggle=()=>{const k=d.dataset.gr;if(d.open===deplies.has(k))return;d.open?deplies.add(k):deplies.delete(k);tout()});
  $$('[data-ch]').forEach(b=>b.onchange=()=>{E.chap[b.dataset.ch]=+b.value;tout()});
  const de=(v)=>{const [a,b]=v.split(':');return[SITUATIONS.find(s=>s.id===a),+b]};
  $$('[data-imp]').forEach(b=>b.onclick=()=>{const s=SITUATIONS.find(x=>x.id===b.dataset.imp);imprimer(s,E.niv.filter(i=>!manque(s.m[i]).length))});
  $$('[data-proj]').forEach(b=>b.onclick=()=>{const[s,i]=de(b.dataset.proj);projeter(s,[i])});$$('[data-fi]').forEach(b=>b.onclick=()=>fiche(...de(b.dataset.fi)));$$('[data-tous]').forEach(b=>b.onclick=()=>{const s=SITUATIONS.find(x=>x.id===b.dataset.tous);projeter(s,E.niv.filter(i=>!manque(s.m[i]).length))});
}
function fiche(s,i){
  const m=s.m[i],d=$('#fiche'),doc=docDe(s,m);
  d.innerHTML=`<div class="fiche n${i+1}" style="--d:17px"><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><h2>${T(s.titre)}</h2><span class="nv">Niveau ${i+1}</span><button class="mbtn" id="fx" style="margin-left:auto">Fermer</button></div><p class="phrase">${phrase(s,m)}</p>${doc?docHtml(doc):''}<div><h3>Notions indispensables, toutes enseignées</h3><ul>${m.n.map(x=>{const[k,c]=x.split(':');return`<li><b>${DOMS[k].nom}</b> · ${c==='*'?T(DOMS[k].ch[chapDe(s)][1]):chapNom(k,c)}</li>`}).join('')}</ul>${s.avec?.length?`<p style="margin-top:6px">Mobilise aussi : ${s.avec.map(k=>DOMS[k].nom).join(', ')}.</p>`:''}</div><div><h3>Pour moi</h3><p>${T(m.note)}</p></div><div class="rel"><div><b>Pour relancer une équipe bloquée</b>« ${T(m.aide)} »</div><div><b>Pour pousser plus loin</b>« ${T(m.plus)} »</div></div><div><h3>Compétences à débattre</h3><ul class="deb">${m.c.map(([c,q])=>`<li><b>${COMP[c]}</b><i>${T(q)}</i></li>`).join('')}</ul></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="mbtn plein" id="fp">Projeter</button><button class="mbtn" id="fi1">Imprimer le sujet</button><button class="mbtn" id="fl1">Copier le lien</button><button class="mbtn" id="ff">${E.faites[s.id]?'Retirer « déjà fait »':'Noter comme fait'}</button></div></div>`;
  $('#fx').onclick=()=>d.close();$('#fp').onclick=()=>{d.close();projeter(s,[i])};$('#ff').onclick=()=>{if(E.faites[s.id])delete E.faites[s.id];else E.faites[s.id]=1;d.close();tout()};$('#fi1').onclick=()=>{d.close();imprimer(s,[i])};$('#fl1').onclick=()=>{d.close();copier(`${location.origin}${location.pathname}#m=${s.id}.${E.niv.includes(i)&&E.niv.length>1?E.niv.filter(x=>!manque(s.m[x]).length).map(x=>x+1).join('-'):i+1}${s.v?`.${chapDe(s)}`:''}`,'Lien copié : il ouvre directement la mission au tableau.')};d.showModal();
}
/* Une feuille A4 par niveau : la phrase et le document */
function imprimer(s,vus){
  const z=$('#feuille');z.innerHTML=vus.map(k=>{const m=s.m[k],doc=docDe(s,m);return`<section><div class="eq"><span>Équipe :</span><span>Date : <span style="display:inline-block;width:40mm"></span></span></div><h2>Mission · ${T(s.titre)} · niveau ${k+1}</h2><p class="ph">${phrase(s,m)}</p>${doc?docHtml(doc):''}</section>`}).join('');
  const t=Date.now();print();if(Date.now()-t<30&&window.parent!==window)dire('L’impression est bloquée dans l’aperçu : elle fonctionnera sur votre site.');
}
let fin=0,tic=0,fermer=null;
function projeter(s,vus,o={}){
  fermer?.(); // une mission déjà affichée est remplacée
  fige=o.cat??null;const cat=decimaux(),debut=o.debut??E.cours.find(x=>x.id===s.id)?.debut??jour();
  const noter=()=>{E.cours=[{id:s.id,vus:[...vus],ch:s.v?chapDe(s):null,cat,se,debut,vu:jour()},...E.cours.filter(x=>x.id!==s.id)].slice(0,3);garde()};
  const z=$('#tab');let L,nb,ETAPES,se=o.se??0;
  const peindre=()=>{L=vus.map(k=>({m:s.m[k],k}));nb=Math.max(...L.map(x=>SEANCES[x.k]));const doc=L.map(x=>docDe(s,x.m)).find(Boolean);
  ETAPES=nb===2?['Chercher : tout le monde propose, on note tout, on fait un brouillon.','Produire : on choisit, on améliore, puis on revendique 1 à 3 compétences.']:['Chercher : tout le monde propose, on note tout, on fait un brouillon.','Produire : on choisit, on améliore, on réalise la page finale.','Présenter : on montre, on écoute, puis on revendique 1 à 3 compétences.'];
  const trois=L.length>1;
  z.innerHTML=`<div class="ht"><span>${TYPES[s.type][0]} Mission · ${T(s.titre)}</span>${trois?'':`<span class="nv n${L[0].k+1}">Niveau ${L[0].k+1}</span>`}${trois?'<span style="font-weight:400">Chaque équipe choisit son niveau.</span>':''}<span class="ch" id="ch" aria-live="off"></span></div><div class="sc ${trois?'t3':doc?'doc':''}" ${trois?`style="grid-template-columns:repeat(${L.length+(doc?1:0)},minmax(0,1fr))"`:''}>${trois?L.map(x=>`<section class="n${x.k+1}"><span class="nv">Niveau ${x.k+1}</span><p class="ph">${phrase(s,x.m)}</p></section>`).join(''):`<p class="ph">${phrase(s,L[0].m)}</p>`}${doc?(trois&&L.some(x=>x.m.sansDoc)?`<div style="min-height:0;display:flex;flex-direction:column;gap:1vh"><b style="text-align:center;font-size:clamp(16px,1.4vw,24px)">${L.filter(x=>!x.m.sansDoc).length>1?'Pour les niveaux':'Pour le niveau'} ${L.filter(x=>!x.m.sansDoc).map(x=>x.k+1).join(' et ')}</b>${docHtml(doc)}</div>`:docHtml(doc)):''}</div><div class="et" id="et"></div><div class="bt">${ETAPES.map((_,k)=>`<button class="mbtn" data-se="${k}">Séance ${k+1}</button>`).join('')}<span class="sep"></span>${[0,1,2].map(k=>`<button class="mbtn chip nvc n${k+1}" data-vu="${k}" aria-pressed="${vus.includes(k)}" ${manque(s.m[k]).length?'disabled title="Une notion n’est pas encore enseignée"':''}>Niveau ${k+1}</button>`).join('')}<span class="sep"></span><button class="mbtn" data-mn="30">30 min</button><button class="mbtn" data-mn="40">40 min</button><button class="mbtn" id="pf">Plein écran</button><button class="mbtn" id="pq">Quitter</button></div>`;
  $$('[data-vu]').forEach(b=>b.onclick=()=>{const k=+b.dataset.vu,v=vus.includes(k)?vus.filter(x=>x!==k):[...vus,k].sort();if(v.length){vus=v;peindre();seance(Math.min(se,nb-1));signaler()}});boutons()};
  z.hidden=false;document.body.style.overflow='hidden';
  const seance=(k)=>{se=k;noter();$('#et').innerHTML=T(ETAPES[k]);$$('[data-se]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.se===k));ajuste()};
  const signaler=()=>pont?.seance(se+1,vus.map(k=>k+1));
  const ajuste=()=>{const c=$('.sc',z);if(!c)return;if(innerWidth<981&&!pont){$$('.ph',c).forEach(p=>p.style.fontSize='1.4rem');return}
    const tient=()=>c.scrollHeight<=c.clientHeight+1&&$$('section,.papier',c).every(e=>e.scrollHeight<=e.clientHeight+1&&e.scrollWidth<=e.clientWidth+1)&&$$('.ph,.papier',c).every(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().height<=c.clientHeight-8);
    let lo=16,hi=L.length>1?46:pont?Math.min(96,Math.max(innerWidth*.05,56)):Math.min(96,innerWidth*.05);const met=(f)=>{$$('.ph',c).forEach(p=>p.style.fontSize=f+'px');c.style.setProperty('--d',Math.max(16,Math.min(f*(L.length>1?.8:.62),pont?Math.max(innerWidth*.021,24):innerWidth*.021))+'px')};
    const cherche=()=>{let a=lo,b=hi;for(let k=0;k<9;k++){const m=(a+b)/2;met(m);if(tient())a=m;else b=m}met(a);return a};
    if(!pont||innerWidth>980){delete c.dataset.dis;cherche();return}
    /* Demi-écran : la disposition qui donne le plus grand texte */
    let mieux=['',0];for(const d of L.length>1?['col','haut','cote',...(c.querySelector('.papier')?['mixte','mixtecote']:[])]:c.querySelector('.papier')?['col','haut']:['haut']){c.dataset.dis=d;const v=cherche();if(v>mieux[1]+.5&&tient())mieux=[d,v]}
    c.dataset.dis=mieux[0]||'haut';cherche()};
  let duree='';const heure=()=>{if(!duree)return $('#ch').textContent='';const r=Math.max(0,Math.ceil((fin-Date.now())/1000));$('#ch').textContent=r?`${Math.floor(r/60)}:${String(r%60).padStart(2,'0')}`:'Temps écoulé';if(!r)clearInterval(tic)};
  function boutons(){$$('[data-se]').forEach(b=>b.onclick=()=>{const avant=se;seance(+b.dataset.se);if(se!==avant)signaler()});$$('[data-mn]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.mn===duree);b.onclick=()=>{clearInterval(tic);duree=duree===b.dataset.mn?'':b.dataset.mn;if(duree){fin=Date.now()+duree*6e4;tic=setInterval(heure,500)}boutons()}});heure();
    $('#pf').onclick=()=>pont?pont.plein():document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});$('#pq').onclick=()=>{quitter();pont?.fini()}}
  const quitter=()=>{fermer=null;fige=null;clearInterval(tic);z.hidden=true;z.innerHTML='';document.body.style.overflow='';removeEventListener('keydown',touche);removeEventListener('resize',ajuste);if(pont)return;if(document.fullscreenElement)document.exitFullscreen();tout()};
  const VERS={ArrowLeft:'avant',PageUp:'avant',ArrowRight:'apres',PageDown:'apres',Escape:'quitter'};
  const touche=(e)=>{if(pont){if(!Object.hasOwn(VERS,e.key)||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();pont.touche(VERS[e.key]);return}if(e.key==='Escape'&&!document.fullscreenElement)quitter();else if(e.key==='ArrowRight'&&se<nb-1)seance(se+1);else if(e.key==='ArrowLeft'&&se)seance(se-1)};
  fermer=quitter;addEventListener('keydown',touche);addEventListener('resize',ajuste);peindre();seance(Math.min(se,nb-1));document.fonts?.ready.then(ajuste);
}
function tout(){garde();const y=scrollY;cours();ou();filtres();liste();scrollTo(0,y)}
/* Les liens : #a=… reprend un avancement, #m=sujet.1-2.chapitre ouvre la mission au tableau */
function lien(){
  const h=decodeURIComponent(location.hash.slice(1));if(!h)return;history.replaceState(null,'',location.pathname+location.search);
  if(h.startsWith('a=')){lireAv(h.slice(2));tout();dire('Avancement repris.')}
  else if(h.startsWith('m=')){const[id,nv,c,sn,ct]=h.slice(2).split('.'),s=SITUATIONS.find(x=>x.id===id),v=(nv??'').split('-').map(x=>x-1).filter(x=>[0,1,2].includes(x));if(!s||!v.length)return;if(s.v&&c&&DOMS[s.v].ch[+c]){if(!su(s.v,+c))E.fait[s.v].push(+c);E.chap[id]=+c;tout()}projeter(s,v,{se:[1,2,3].includes(+sn)?sn-1:0,...(ct?{cat:ct==='1'}:{})})}
}
export function demarrer(donnees,sortir){
  ({SITUATIONS,COMP,TYPES}=donnees);E=propre(lire());if(!E.niv.length)E.niv=[0,1,2];
  $('#app').innerHTML=`<header class="tete"><div><h1>Missions ${NIVEAU.toUpperCase()}</h1><p>Je choisis une mission avec les notions déjà enseignées, puis je la projette.</p></div><button class="mbtn" id="verrou">🔒 Verrouiller</button></header><p class="msgm" id="msgm" role="status" hidden></p><section id="co" class="pan co" aria-label="Missions en cours" hidden></section><div class="cols"><aside class="pan"><h2>1. Où en est ma classe ?</h2><div id="ou"></div></aside><div><h2 style="margin-bottom:10px">2. Je choisis une mission</h2><div class="filtres" id="fi"></div><div id="li"></div></div></div><dialog id="fiche" aria-label="Fiche de l’enseignante"></dialog>`;
  $('#verrou').onclick=sortir;tout();lien();window.onhashchange=lien;
}
/* ───── Pour « Dans ma classe ! » : la liste des missions, la projection et la feuille, sans page ni mémoire. L'avancement de la classe est inconnu ici : aucun niveau n'est bloqué. */
const brut=(t)=>{const d=document.createElement('template');d.innerHTML=T(t);return d.content.textContent};
const CSS_FEUILLE=`.xex.mission{width:184mm;max-width:100%;color:#111}.mission h2{font-family:'Playwrite FR Moderne',cursive;font-weight:400;font-size:21px;line-height:1.6;margin:0 0 3mm}.mission .ph{font-size:26px;font-weight:700;line-height:1.4;margin:0 0 7mm}.mission .papier{border:2px solid #111;border-radius:14px;padding:5mm 6mm;font-size:20px;line-height:1.5;break-inside:avoid}.mission .papier h3{font-family:'Playwrite FR Moderne',cursive;font-weight:400;font-size:23px;line-height:1.6;text-align:center;margin:0 0 2mm}.mission .papier p{margin:0}.mission table{width:100%;border-collapse:collapse}.mission td{padding:1.6mm 0;border-bottom:2px dotted #999}.mission td:last-child{text-align:right;font-weight:700;white-space:nowrap;padding-left:5mm}.mission tr.pied td{border:0;font-weight:700}`;
export function pourPont(donnees,crochets){
  ({SITUATIONS,COMP,TYPES}=donnees);pont=crochets;
  E=propre(null);for(const k of Object.keys(DOMS))E.fait[k]=DOMS[k].ch.map((_,i)=>i);
  const code=(k)=>DOMS[k].appli,catalogueDe=(s)=>s.doc==='catalogue';
  const missions=SITUATIONS.map(s=>{const ch=s.ch?.split(':')??null;return{id:s.id,titre:brut(s.titre),type:s.type,chapitre:ch?[code(ch[0]),ch[1]]:null,avec:[...new Set(s.m.flatMap(m=>domsDe(m,s)))].filter(k=>k!==ch?.[0]).map(code),auChoix:s.v?code(s.v):null,docAuChoix:catalogueDe(s),niveaux:s.m.map((m,i)=>({phrase:brut(m.s.replace('{titre}','un chapitre d’histoire')),seances:SEANCES[i],notions:m.n.map(x=>{const[k,c]=x.split(':');return[code(k),c]})}))}});
  /* Une demande du portail, contrôlée : jamais d'exception, une raison claire */
  const lireDemande=(d)=>{
    const s=SITUATIONS.find(x=>x.id===d.mission),vus=[0,1,2].filter(i=>Array.isArray(d.niveaux)&&d.niveaux.includes(i+1));if(!s||!vus.length)return{raison:'introuvable'};
    let ch=null;if(s.v){ch=idx(s.v,String(d.chapitre??''));if(ch<0)return{raison:'chapitre'}}
    return{s,vus,ch,cat:catalogueDe(s)&&d.doc===1};
  };
  return{missions,
    projeter(d){const q=lireDemande(d);if(q.raison)return{ok:false,raison:q.raison};if(q.ch!==null)E.chap[q.s.id]=q.ch;projeter(q.s,q.vus,{se:[1,2,3].includes(d.seance)?d.seance-1:0,cat:q.cat,debut:jour()});return{ok:true,doc:q.cat?1:0}},
    feuille(d){const q=lireDemande(d);if(q.raison)return{ok:false,raison:q.raison};const avant=[fige,E.chap[q.s.id]];fige=q.cat;if(q.ch!==null)E.chap[q.s.id]=q.ch;
      const fiches=q.vus.map(k=>{const m=q.s.m[k],doc=docDe(q.s,m);return{html:`<article class="xex mission"><h2>Mission · ${T(q.s.titre)} · niveau ${k+1}</h2><p class="ph">${phrase(q.s,m)}</p>${doc?docHtml(doc):''}</article>`,css:CSS_FEUILLE,police:'Andika, sans-serif',taille:20,interligne:'1.5',parents:[]}});
      [fige]=avant;E.chap[q.s.id]=avant[1];return{ok:true,fiches}},
    ranger(){fermer?.()},
  };
}
