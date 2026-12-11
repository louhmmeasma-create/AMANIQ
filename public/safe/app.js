(function () {
'use strict';

/* ===================== données de démo ===================== */
const ZONES = [
  { id:'emb', name:'Atelier embouteillage', ppe:['casque','gilet','chaussures','lunettes'] },
  { id:'exp', name:'Quai d’expédition',     ppe:['casque','gilet','chaussures'] },
  { id:'fro', name:'Chambre froide',        ppe:['casque','gilet','gants','chaussures'] },
  { id:'mnt', name:'Atelier maintenance',   ppe:['casque','lunettes','gants','chaussures'] }
];

const PPE = {
  casque:'Casque de protection',
  gilet:'Gilet réfléchissant',
  chaussures:'Chaussures de sécurité',
  lunettes:'Lunettes de protection',
  gants:'Gants anti-coupure'
};

const PEOPLE = [
  { id:'1042', name:'Amine Belhaj',   team:'Ligne 2',        hue:42 },
  { id:'1077', name:'Salma Idrissi',  team:'Expédition',     hue:210 },
  { id:'1093', name:'Youssef Amrani', team:'Maintenance',    hue:150 },
  { id:'1108', name:'Nadia Ouchen',   team:'Qualité',        hue:280 },
  { id:'1121', name:'Réda Bakkali',   team:'Quai',           hue:15 },
  { id:'1134', name:'Hind Fassi',     team:'Chambre froide', hue:190 }
];

const CATS = [
  { id:'sol',    n:'Sol glissant',      s:'Fuite, huile, eau' },
  { id:'elec',   n:'Électricité',       s:'Câble, prise, tableau' },
  { id:'machine',n:'Machine',           s:'Protection, arrêt' },
  { id:'chim',   n:'Produit chimique',  s:'Fuite, étiquette' },
  { id:'epi',    n:'EPI manquant',      s:'Casque, gilet, gants' },
  { id:'autre',  n:'Autre risque',      s:'À décrire au HSE' }
];

const SEV = [
  { id:'Faible', c:'low' },
  { id:'Moyen',  c:'mid' },
  { id:'Élevé',  c:'high' }
];

/* seuil de déclenchement de l'auto-formation (écarts cumulés) */
const TRAIN_AT = 3;

const MODULES = {
  casque:{
    title:'Le casque qui sauve',
    video:'Simulation : un outil tombe de 3 m. Sans casque, le choc est direct. Avec casque, la force est répartie.',
    why:'Le casque se met avant d’entrer en zone et la jugulaire se fixe avant de marcher. Un casque choqué se remplace.',
    quiz:[
      { q:'Un outil tombe de 3 mètres. Que fait le casque ?', a:['Il arrête l’objet','Il répartit le choc sur la tête','Il protège seulement du bruit'], ok:1 },
      { q:'Quand fixez-vous la jugulaire ?', a:['Jamais, c’est plus confortable','Toujours, avant d’entrer en zone','Seulement en hauteur'], ok:1 },
      { q:'Votre casque a reçu un choc fort. Vous…', a:['Continuez avec le même casque','Le montrez au HSE et le remplacez','Le rangez pour le prochain poste'], ok:1 }
    ]
  },
  gilet:{
    title:'Voir et être vu',
    video:'Simulation : un chariot recule. Le conducteur ne voit que les silhouettes claires et réfléchissantes.',
    why:'Le gilet réfléchissant rend visible à 100 m. Un gilet déchiré ou sale ne renvoie plus la lumière.',
    quiz:[
      { q:'Le gilet réfléchissant sert à…', a:['Être vu par les conducteurs d’engins','Tenir chaud','Protéger des produits chimiques'], ok:0 },
      { q:'Un gilet déchiré…', a:['Reste conforme','Se remplace tout de suite','Se porte sous la veste'], ok:1 }
    ]
  },
  chaussures:{
    title:'Les pieds d’abord',
    video:'Simulation : une palette glisse du chariot. La coque de sécurité bloque le choc sur les orteils.',
    why:'La coque protège des chutes d’objets et la semelle anti-dérapante protège des sols mouillés.',
    quiz:[
      { q:'Les chaussures de sécurité protègent contre…', a:['La chute d’objets et la glissade','Le froid seulement','La poussière'], ok:0 },
      { q:'La semelle est usée. Vous…', a:['Attendez la fin du mois','Demandez un remplacement','Ajoutez une semelle fine'], ok:1 }
    ]
  },
  lunettes:{
    title:'Protéger les yeux',
    video:'Simulation : une projection part de la ligne. Les lunettes arrêtent les éclats avant l’œil.',
    why:'Les projections vont vite et ne préviennent pas. Les lunettes de zone se portent par-dessus les lunettes de vue.',
    quiz:[
      { q:'Les lunettes de protection servent contre…', a:['Le soleil seulement','Les projections et la poussière','Le bruit'], ok:1 },
      { q:'Vous portez des lunettes de vue. Vous…', a:['Enlevez toute protection','Portez une protection adaptée par-dessus ou sur mesure','Ne portez rien'], ok:1 }
    ]
  },
  gants:{
    title:'La bonne paire',
    video:'Simulation : une tôle coupe. Le gant anti-coupure arrête la lame, la main reste intacte.',
    why:'Le gant se choisit selon le risque : coupure, chaleur ou produit chimique. Un gant troué ne protège plus.',
    quiz:[
      { q:'Avant de choisir des gants, il faut…', a:['Connaître le risque (coupure, chimique)','Prendre la plus grande taille','Prendre n’importe quelle paire'], ok:0 },
      { q:'Un gant troué…', a:['Se garde pour les petites tâches','Se remplace tout de suite','Se répare avec du ruban'], ok:1 }
    ]
  }
};

const REFLEXE_CATS = [
  { id:'epi',     label:'Équipements de protection (EPI)', icon:'🪖' },
  { id:'machine', label:'Machines et équipements',         icon:'⚙️' },
  { id:'manut',   label:'Manutention',                     icon:'📦' },
  { id:'chute',   label:'Risques de chute',                icon:'⚠️' },
  { id:'chim',    label:'Produits chimiques',              icon:'🧪' },
  { id:'hygiene', label:'Hygiène et environnement',        icon:'💧' }
];

const REFLEXE_SEED_TIPS = [
  {
    id:'rx-1',
    cat:'epi',
    title:'Casque attaché avant d’entrer',
    body:'Attachez la jugulaire de votre casque avant de franchir la porte de l’atelier. En cas de choc ou de mouvement brusque, le casque reste bien en place.',
    zones:['emb','exp','fro','mnt'],
    postes:['Ligne 2','Expédition','Maintenance','Qualité','Quai','Chambre froide'],
    validated:true
  },
  {
    id:'rx-2',
    cat:'chute',
    title:'Sol mouillé : signalez et sécurisez',
    body:'Si vous voyez de l’eau ou de l’huile au sol près de la ligne d’embouteillage, posez un cône et prévenez la borne tout de suite. Un sol sec évite une chute grave.',
    zones:['emb','fro'],
    postes:['Ligne 2','Chambre froide','Qualité'],
    validated:true
  },
  {
    id:'rx-3',
    cat:'machine',
    title:'Arrêt complet avant toute intervention',
    body:'Ne passez jamais la main près d’un convoyeur ou d’une machine en marche. Coupez et consignez l’équipement avant de débloquer une bouteille.',
    zones:['emb','mnt'],
    postes:['Ligne 2','Maintenance'],
    validated:true
  },
  {
    id:'rx-4',
    cat:'manut',
    title:'Pliez les genoux, gardez le dos droit',
    body:'Pour soulever un pack ou un carton, approchez la charge du corps et poussez avec les jambes. Ne tournez jamais le dos en portant une charge.',
    zones:['exp','emb','fro'],
    postes:['Expédition','Quai','Ligne 2','Chambre froide'],
    validated:true
  },
  {
    id:'rx-5',
    cat:'chim',
    title:'Lisez l’étiquette avant d’ouvrir',
    body:'Vérifiez toujours le bidon et mettez gants et lunettes avant de manipuler un produit de nettoyage ou de désinfection. Ne transvasez jamais sans étiquette.',
    zones:['emb','mnt','fro'],
    postes:['Qualité','Maintenance','Ligne 2'],
    validated:true
  },
  {
    id:'rx-6',
    cat:'hygiene',
    title:'Zone propre, geste sûr',
    body:'Rangez les films plastiques, cartons et outils dès la fin de la tâche et jetez les déchets dans le bon bac. Un passage dégagé protège toute l’équipe.',
    zones:['emb','exp','fro','mnt'],
    postes:['Ligne 2','Expédition','Quai','Qualité','Maintenance','Chambre froide'],
    validated:true
  },
  {
    id:'rx-7',
    cat:'epi',
    title:'Gilet fermé pour être bien visible',
    body:'Fermez votre gilet réfléchissant sur le quai et près des chariots élévateurs. Un gilet ouvert ou sale réduit votre visibilité de moitié.',
    zones:['exp','emb'],
    postes:['Expédition','Quai'],
    validated:true
  },
  {
    id:'rx-8',
    cat:'chute',
    title:'Trois points d’appui sur les marches',
    body:'En montant ou descendant d’un quai ou d’une passerelle, gardez toujours une main sur la rampe. Ne marchez jamais en regardant un écran.',
    zones:['exp','mnt','fro'],
    postes:['Quai','Expédition','Maintenance','Chambre froide'],
    validated:true
  }
];

const REFLEXE_QUIZZES = [
  {
    id:'qz-1',
    q:'Que faire si tu remarques une fuite d’eau sur le sol ?',
    options:[
      'Continuer le travail et attendre la fin du poste',
      'Baliser la zone, éviter le passage et signaler immédiatement',
      'Passer vite par-dessus sans prévenir personne'
    ],
    ok:1,
    exp:'Un sol mouillé est la première cause de glissade. En balisant et en signalant tout de suite, tu protèges tous tes collègues.'
  },
  {
    id:'qz-2',
    q:'Une bouteille reste coincée sur le convoyeur en mouvement. Quel est le bon réflexe ?',
    options:[
      'L’attraper rapidement à la main sans arrêter la ligne',
      'Appuyer sur l’arrêt de sécurité avant d’intervenir',
      'Utiliser un outil métallique pendant que ça tourne'
    ],
    ok:1,
    exp:'On n’intervient jamais sur une machine en mouvement. L’arrêt complet évite tout risque de pincement ou d’entraînement.'
  },
  {
    id:'qz-3',
    q:'Tu dois porter un carton lourd vers une palette. Comment protéger ton dos ?',
    options:[
      'Plier les genoux, garder le dos droit et la charge près du corps',
      'Garder les jambes tendues et se pencher en avant',
      'Tirer le carton d’une seule main en tournant le buste'
    ],
    ok:0,
    exp:'Ce sont les jambes qui doivent fournir l’effort, jamais la colonne vertébrale.'
  },
  {
    id:'qz-4',
    q:'Avant d’utiliser un produit de nettoyage concentré, que dois-tu vérifier ?',
    options:[
      'Rien si l’odeur semble légère',
      'L’étiquette de danger et les EPI demandés (gants, lunettes)',
      'Uniquement la date de fabrication'
    ],
    ok:1,
    exp:'L’étiquette indique en 3 secondes si des gants ou des lunettes sont obligatoires contre les éclaboussures.'
  }
];

/* ===================== état ===================== */
const KEY = 'sotherma-safe-v1';

function seed(){
  return {
    zone:'emb',
    cam:'ok',
    worker:null,
    streak:0,
    stats:{ checks:41, conform:36 },
    zoneConf:{ emb:88, exp:94, fro:76, mnt:82 },
    scores:{
      '1077':{ name:'Salma Idrissi',   pts:240 },
      '1042':{ name:'Amine Belhaj',   pts:180 },
      '1093':{ name:'Youssef Amrani', pts:120 },
      '1108':{ name:'Nadia Ouchen',   pts:95  },
      '1121':{ name:'Réda Bakkali',   pts:80  }
    },
    fails:{
      '1042':{ count:3, byPpe:{ casque:2, gilet:1 } },
      '1121':{ count:1, byPpe:{ chaussures:1 } }
    },
    formations:{
      '1077':{ module:'gilet', title:'Voir et être vu', score:2, total:2, at:'08:05' }
    },
    reports:[
      { id:'S-014', cat:'Fuite / sol glissant', zone:'emb', sev:'Élevé', at:'09:12', status:'À traiter' },
      { id:'S-013', cat:'Palette mal rangée',   zone:'exp', sev:'Moyen', at:'08:40', status:'En cours'  },
      { id:'S-012', cat:'Câble dénudé',         zone:'mnt', sev:'Élevé', at:'07:55', status:'Traité'   },
      { id:'S-011', cat:'Chariot sans avertisseur', zone:'exp', sev:'Faible', at:'07:20', status:'Traité' }
    ],
    reflexeTips: JSON.parse(JSON.stringify(REFLEXE_SEED_TIPS)),
    reflexeHistory:[
      { tipId:'rx-4', title:'Pliez les genoux, gardez le dos droit', cat:'manut', zone:'exp', date:'Hier' },
      { tipId:'rx-6', title:'Zone propre, geste sûr', cat:'hygiene', zone:'emb', date:'Avant-hier' }
    ],
    reflexeAckByDate:{},
    reflexeQuizByDate:{},
    seq:15
  };
}

function load(){
  try{
    const raw = localStorage.getItem(KEY);
    if(!raw) return seed();
    const saved = JSON.parse(raw);
    const s = Object.assign(seed(), saved);
    s.worker = null;
    return s;
  }catch(e){ return seed(); }
}

let state = load();

function save(){
  try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){}
}

/* ===================== outils ===================== */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const currentZone = () => ZONES.find(z => z.id === state.zone) || ZONES[0];
const zoneName = id => (ZONES.find(z => z.id === id) || {}).name || '—';
const conformRate = () => state.stats.checks ? Math.round(state.stats.conform / state.stats.checks * 100) : 0;
const nowTime = () => new Date().toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' });

function esc(s){
  return String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function toast(msg){
  const el = $('#toast');
  if(!el) return;
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('on'), 2400);
}

function addPoints(w, pts){
  if(!w || !w.id) return;
  const entry = state.scores[w.id] || (state.scores[w.id] = { name:w.name, pts:0 });
  entry.name = w.name;
  entry.pts += pts;
}

function ranking(){
  return Object.entries(state.scores)
    .map(([id, v]) => ({ id, name:v.name, pts:v.pts }))
    .sort((a, b) => b.pts - a.pts);
}

function rankOf(id){
  const i = ranking().findIndex(r => r.id === id);
  return i < 0 ? null : { pos:i + 1, total:ranking().length };
}

/* ===================== menu latéral YouTube ===================== */
const isMobileLayout = () => window.innerWidth <= 900;

function syncSidebarAria(){
  const app = $('#app');
  const btn = $('#btn-menu');
  if(!app || !btn) return;
  const open = isMobileLayout()
    ? app.classList.contains('yt-mobile-open')
    : app.classList.contains('yt-open');
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function toggleSidebar(){
  const app = $('#app');
  if(!app) return;
  if(isMobileLayout()){
    app.classList.toggle('yt-mobile-open');
  }else{
    app.classList.toggle('yt-open');
  }
  syncSidebarAria();
}

function closeMobileSidebar(){
  const app = $('#app');
  if(!app) return;
  app.classList.remove('yt-mobile-open');
  syncSidebarAria();
}

function syncNav(screenId){
  $$('#yt-sidebar .yt-item[data-nav]').forEach(el => {
    el.classList.toggle('active', el.dataset.nav === screenId);
  });
}

/* ===================== navigation ===================== */
const SCREENS = ['idle','checkin','scan','result','report','form','reflexe','dash'];
let current = 'idle';
let scanTimers = [];
let liveScanStream = null;
let liveScanVideo = null;
let liveScanInterval = null;
let liveHelmetVerdict = null;
let liveVestVerdict = null;
let livePendingHelmet = null;
let liveHelmetStreak = 0;
let liveSteadyCount = 0;
let liveScanBusy = false;
let liveAiReady = false;
let aiScriptPromise = null;

function stopLiveScan(){
  if(liveScanInterval){ clearInterval(liveScanInterval); liveScanInterval = null; }
  if(liveScanStream){
    liveScanStream.getTracks().forEach(track => track.stop());
    liveScanStream = null;
  }
  if(liveScanVideo) liveScanVideo.srcObject = null;
  liveHelmetVerdict = null;
  liveVestVerdict = null;
  livePendingHelmet = null;
  liveHelmetStreak = 0;
  liveSteadyCount = 0;
  liveScanBusy = false;
  const view = $('#cam-view');
  if(view) view.classList.remove('live');
  const boxes = $('#scan-boxes');
  if(boxes) boxes.innerHTML = '';
}

function clearScan(){
  scanTimers.forEach(clearTimeout);
  scanTimers = [];
  stopLiveScan();
}

function syncZone(){
  $$('[data-zone-name]').forEach(el => { el.textContent = currentZone().name; });
}

function go(id){
  clearScan();
  closeMobileSidebar();
  current = id;
  SCREENS.forEach(s => {
    const el = $('#s-' + s);
    if(el) el.classList.toggle('on', s === id);
  });
  syncZone();
  syncNav(id);
  if(id === 'idle') renderIdle();
  if(id === 'checkin') renderPeople();
  if(id === 'scan') startScan();
  if(id === 'dash') renderDash();
  if(id === 'report') renderReport();
  if(id === 'form') renderForm();
  if(id === 'reflexe') renderReflexe();
  resetIdleTimer();
}

/* retour à l'accueil après inactivité */
let idleTimer;
function resetIdleTimer(){
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    if(current !== 'idle' && current !== 'scan') go('idle');
  }, 100000);
}

/* ===================== horloge ===================== */
function tick(){
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  $$('[data-clock]').forEach(el => { el.textContent = hh + ':' + mm; });
  const date = d.toLocaleDateString('fr-FR', { weekday:'long', day:'numeric', month:'long' });
  $$('[data-date]').forEach(el => { el.textContent = date; });
  const dateFull = d.toLocaleDateString('fr-FR', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
  $$('[data-date-full]').forEach(el => { el.textContent = dateFull; });
}

/* ===================== accueil ===================== */
function renderIdle(){
  syncZone();
  const open = state.reports.filter(r => r.status !== 'Traité').length;
  $('#kpi-inline').textContent =
    `${state.stats.checks} contrôles · ${conformRate()} % conformes`;

  const need = PEOPLE.filter(p => trainingStatus(p).state === 'need').length;

  const feed = [
    `<b>${state.stats.checks}</b> contrôles EPI aujourd’hui · <b>${conformRate()} %</b> conformes`,
    open
      ? `<b>${open}</b> signalement${open > 1 ? 's' : ''} en attente de traitement`
      : 'Aucun signalement en attente',
    need
      ? `<b>${need}</b> ouvrier${need > 1 ? 's' : ''} en attente de formation`
      : 'Aucune formation en attente',
    state.zoneConf[state.zone] < 80
      ? `Zone fragile : ${state.zoneConf[state.zone]} % de conformité cette semaine`
      : `Bon réflexe : ${state.zoneConf[state.zone]} % de conformité cette semaine`
  ];
  $('#idle-feed').innerHTML = feed.map(t => `<li>${t}</li>`).join('');
}

/* ===================== identification ===================== */
function renderPeople(){
  $('#people').innerHTML = PEOPLE.map(p => `
    <button class="person" data-person="${p.id}">
      <span class="avatar" style="--h:${p.hue}">${p.name.split(' ').map(x => x[0]).join('')}</span>
      <span>
        <span class="p-name">${esc(p.name)}</span>
        <span class="p-team">${esc(p.team)} · ${p.id}</span>
      </span>
    </button>`).join('');
}

function chooseWorker(id){
  const p = PEOPLE.find(x => x.id === id);
  if(!p) return;
  state.worker = p;
  save();
  go('scan');
}

/* ===================== contrôle caméra + modèle IA ===================== */
function loadScript(src){
  return new Promise((resolve, reject) => {
    const existing = $$('script').find(s => s.src && s.src.endsWith(src));
    if(existing){ resolve(); return; }
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Chargement IA impossible'));
    document.body.appendChild(script);
  });
}

async function ensureLiveAi(){
  if(liveAiReady && window.AI && window.AI.ready) return true;
  if(!aiScriptPromise){
    aiScriptPromise = (async () => {
      await loadScript('/camera/vendor/ai/ort.min.js');
      await loadScript('/camera/detect-ai.js');
      await window.AI.load();
      liveAiReady = true;
      return true;
    })();
  }
  try{
    return await aiScriptPromise;
  }catch(error){
    aiScriptPromise = null;
    return false;
  }
}

function setAiPill(text, cls){
  const pill = $('#cam-ai-pill');
  if(!pill) return;
  pill.textContent = text;
  pill.className = 'cam-ai-pill' + (cls ? ' ' + cls : '');
}

function setAiReadout(title, sub, cls){
  const box = $('#scan-ai-readout');
  if(!box) return;
  box.className = 'ai-readout' + (cls ? ' ' + cls : '');
  box.innerHTML = `<b>${esc(title)}</b><span>${esc(sub)}</span>`;
}

function setCheckItem(key, status, label){
  const item = document.querySelector(`.check[data-k="${key}"]`);
  if(!item) return;
  item.classList.remove('ok', 'bad');
  if(status === 'ok'){
    item.classList.add('ok');
    item.querySelector('.ico').textContent = '✓';
    item.querySelector('.st').textContent = label || 'OK';
  }else if(status === 'bad'){
    item.classList.add('bad');
    item.querySelector('.ico').textContent = '✕';
    item.querySelector('.st').textContent = label || 'Manquant';
  }else{
    item.querySelector('.ico').textContent = '…';
    item.querySelector('.st').textContent = label || 'Analyse';
  }
}

function renderBoundingBoxes(detections, vw, vh){
  const container = $('#scan-boxes');
  const view = $('#cam-view');
  if(!container || !view) return;
  if(!detections || !detections.length){
    container.innerHTML = '';
    return;
  }

  const cw = view.clientWidth;
  const ch = view.clientHeight;
  if(!cw || !ch || !vw || !vh) return;

  /* object-fit: cover mapping + miroir horizontal pour correspondre à scaleX(-1) */
  const s = Math.max(cw / vw, ch / vh);
  const ox = (cw - vw * s) / 2;
  const oy = (ch - vh * s) / 2;

  const relevant = detections.filter(d => [0, 1, 2, 3, 4, 5, 7].includes(d.i)).slice(0, 5);
  container.innerHTML = relevant.map(d => {
    const mirroredX = 1 - d.x - d.w;
    const left = Math.max(4, ox + mirroredX * vw * s);
    const top = Math.max(4, oy + d.y * vh * s);
    const width = Math.max(24, d.w * vw * s);
    const height = Math.max(24, d.h * vh * s);

    const isBad = d.i === 2 || d.i === 3 || d.i === 4;
    const isInfo = d.i === 5;
    const cls = isBad ? 'bad' : isInfo ? 'info' : '';
    const pct = Math.round(d.score * 100);
    return `<div class="scan-bbox ${cls}" style="left:${left.toFixed(1)}px;top:${top.toFixed(1)}px;width:${width.toFixed(1)}px;height:${height.toFixed(1)}px">
      <span class="scan-bbox-lbl">${esc(d.name)} · ${pct} %</span>
    </div>`;
  }).join('');
}

function showCameraFallbackControls(showRetry, showSim){
  const retry = $('#btn-scan-retry');
  const sim = $('#btn-scan-sim');
  if(retry) retry.hidden = !showRetry;
  if(sim) sim.hidden = !showSim;
}

async function startLiveCamera(){
  liveScanVideo = $('#scan-video');
  showCameraFallbackControls(false, false);

  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    $('#cam-status').textContent = 'Caméra indisponible sur ce navigateur.';
    setAiPill('Caméra indisponible', 'bad');
    setAiReadout('Caméra non détectée', 'Utilisez le bouton Simuler pour tester le parcours.', 'bad');
    showCameraFallbackControls(false, true);
    return;
  }
  if(!window.isSecureContext){
    $('#cam-status').textContent = 'La caméra nécessite HTTPS ou localhost.';
    setAiPill('Contexte non sécurisé', 'bad');
    showCameraFallbackControls(false, true);
    return;
  }

  $('#cam-status').textContent = 'Ouverture de la caméra et du modèle IA…';
  setAiPill('Demande caméra…', '');

  try{
    liveScanStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal:'user' }, width: { ideal:1280 }, height: { ideal:720 } },
      audio: false
    });
    if(current !== 'scan'){
      liveScanStream.getTracks().forEach(track => track.stop());
      liveScanStream = null;
      return;
    }
    liveScanVideo.srcObject = liveScanStream;
    await liveScanVideo.play().catch(() => {});

    const view = $('#cam-view');
    if(view) view.classList.add('live');
    $('#cam-status').textContent = 'Caméra ouverte · chargement du modèle IA…';
    setAiPill('Chargement YOLO11n…', '');

    const ok = await ensureLiveAi();
    if(current !== 'scan') return;

    if(!ok){
      $('#cam-status').textContent = 'Caméra active · modèle IA indisponible (mode manuel)';
      setAiPill('IA indisponible', 'bad');
      setAiReadout('Modèle IA non chargé', 'Vous pouvez valider manuellement ou simuler le contrôle.', 'bad');
      showCameraFallbackControls(true, true);
      return;
    }

    $('#cam-status').textContent = 'Caméra + modèle IA actifs · placez-vous face à la caméra';
    setAiPill('IA YOLO11n active', 'ready');
    setAiReadout('Analyse en direct…', 'Le modèle détecte le casque et les EPI sur le flux vidéo.');
    liveScanInterval = setInterval(detectLiveFrame, 210);
  }catch(error){
    const name = error && error.name;
    if(name === 'NotAllowedError'){
      $('#cam-status').textContent = 'Accès caméra refusé · autorisez la caméra dans le navigateur.';
    }else if(name === 'NotFoundError'){
      $('#cam-status').textContent = 'Aucune caméra trouvée sur cet appareil.';
    }else{
      $('#cam-status').textContent = 'Impossible d’activer la caméra.';
    }
    setAiPill('Caméra bloquée', 'bad');
    setAiReadout('Caméra inaccessible', 'Réessayez ou utilisez la simulation pour continuer la démo.', 'bad');
    showCameraFallbackControls(true, true);
  }
}

async function detectLiveFrame(){
  if(liveScanBusy || current !== 'scan' || !liveScanVideo || liveScanVideo.readyState < 2 || !window.AI || !window.AI.ready) return;
  liveScanBusy = true;
  try{
    const vw = liveScanVideo.videoWidth;
    const vh = liveScanVideo.videoHeight;
    if(!vw || !vh) return;

    const detections = await window.AI.detect(liveScanVideo, vw, vh, 0.35);
    if(current !== 'scan') return;

    renderBoundingBoxes(detections, vw, vh);

    const helmet = detections && detections.find(d => d.i === 0);
    const withoutHelmet = detections && detections.find(d => d.i === 2);
    const vest = detections && detections.find(d => d.i === 7);
    const withoutVest = detections && detections.find(d => d.i === 4);
    const person = detections && detections.find(d => d.i === 5);

    const z = currentZone();

    if(helmet || withoutHelmet){
      const rawOk = !!helmet && (!withoutHelmet || helmet.score >= withoutHelmet.score);
      if(rawOk === livePendingHelmet) liveHelmetStreak++;
      else { livePendingHelmet = rawOk; liveHelmetStreak = 1; }

      if(liveHelmetVerdict === null || liveHelmetStreak >= 2){
        if(liveHelmetVerdict !== rawOk){
          liveSteadyCount = 0;
        }
        liveHelmetVerdict = rawOk;
      }

      const confPct = Math.round(((rawOk ? helmet.score : withoutHelmet.score) || 0) * 100);
      setCheckItem('casque', liveHelmetVerdict ? 'ok' : 'bad', liveHelmetVerdict ? `OK (${confPct}%)` : 'Manquant');

      /* Valider les autres EPI de zone lorsqu'une personne équipée est analysée */
      z.ppe.forEach(k => {
        if(k === 'casque') return;
        if(k === 'gilet') return;
        setCheckItem(k, liveHelmetVerdict ? 'ok' : 'wait', liveHelmetVerdict ? 'OK' : 'En attente');
      });

      if(liveHelmetVerdict){
        liveSteadyCount++;
        const remaining = Math.max(0, Math.ceil((18 - liveSteadyCount) * 0.21));
        setAiPill(`Casque · ${confPct} %`, 'ready');
        setAiReadout(
          `Casque détecté (${confPct} %)`,
          remaining > 0
            ? `Maintenez la position · validation dans ${remaining} s ou cliquez sur Valider.`
            : 'Contrôle conforme · validation en cours…',
          'ok'
        );
        $('#cam-status').textContent = remaining > 0
          ? `Casque détecté (${confPct} %) · validation auto dans ${remaining} s`
          : 'Contrôle conforme · enregistrement…';
      }else{
        liveSteadyCount++;
        const remaining = Math.max(0, Math.ceil((20 - liveSteadyCount) * 0.21));
        setAiPill(`Sans casque · ${confPct} %`, 'bad');
        setAiReadout(
          `Alerte : aucun casque (${confPct} %)`,
          remaining > 0
            ? `Mettez votre casque ou cliquez sur Valider (${remaining} s).`
            : 'Non-conformité confirmée…',
          'bad'
        );
        $('#cam-status').textContent = `Sans casque détecté (${confPct} %)`;
      }

      if((liveHelmetVerdict && liveSteadyCount >= 18) || (!liveHelmetVerdict && liveSteadyCount >= 20)){
        finishCurrentScan();
        return;
      }
    }else if(person){
      const pct = Math.round(person.score * 100);
      setAiPill(`Personne · ${pct} %`, '');
      setAiReadout('Personne détectée', 'Approchez la tête face à la caméra pour vérifier le casque.');
      $('#cam-status').textContent = 'Personne détectée · vérification du casque…';
    }else{
      setAiPill('IA active · en attente', '');
      setAiReadout('Aucune détection', 'Placez votre tête et vos épaules dans le cadre.');
      $('#cam-status').textContent = 'Caméra active · placez-vous dans le cadre';
    }

    if(z.ppe.includes('gilet')){
      if(vest || withoutVest){
        liveVestVerdict = !!vest && (!withoutVest || vest.score >= withoutVest.score);
        const vp = Math.round(((liveVestVerdict ? vest.score : withoutVest.score) || 0) * 100);
        setCheckItem('gilet', liveVestVerdict ? 'ok' : 'bad', liveVestVerdict ? `OK (${vp}%)` : 'Manquant');
      }
    }
  }catch(error){
    $('#cam-status').textContent = 'Caméra active · erreur temporaire de détection';
  }finally{
    liveScanBusy = false;
  }
}

function finishCurrentScan(){
  if(current !== 'scan') return;
  const z = currentZone();
  let failKey = null;
  if(liveHelmetVerdict === false && z.ppe.includes('casque')){
    failKey = 'casque';
  }else if(liveVestVerdict === false && z.ppe.includes('gilet')){
    failKey = 'gilet';
  }else if(liveHelmetVerdict === null && state.cam === 'fail'){
    failKey = z.ppe[z.ppe.length - 1];
  }
  finishScan(failKey);
}

function simulateScan(){
  const z = currentZone();
  const failKey = state.cam === 'fail' ? z.ppe[z.ppe.length - 1] : null;
  const items = $$('#checks .check');
  showCameraFallbackControls(false, false);
  $('#cam-status').textContent = 'Simulation du contrôle EPI…';

  items.forEach((li, i) => {
    scanTimers.push(setTimeout(() => {
      if(current !== 'scan') return;
      const bad = li.dataset.k === failKey;
      setCheckItem(li.dataset.k, bad ? 'bad' : 'ok', bad ? 'Manquant' : 'OK');
    }, 320 + i * 380));
  });

  scanTimers.push(setTimeout(() => {
    if(current !== 'scan') return;
    finishScan(failKey);
  }, 550 + items.length * 380));
}

function startScan(){
  const z = currentZone();
  const w = state.worker;

  $('#scan-who').textContent = w ? `${w.name} · ${w.id}` : 'Visiteur (scan rapide)';
  $('#scan-rule').textContent =
    'Règle de la zone : ' + z.ppe.map(k => PPE[k].toLowerCase()).join(', ') + ' obligatoires.';
  $('#cam-status').textContent = 'Ouverture de la caméra…';

  $('#checks').innerHTML = z.ppe.map(k => `
    <li class="check" data-k="${k}">
      <span class="ico">…</span>
      <span class="nm">${PPE[k]}</span>
      <span class="st">Analyse</span>
    </li>`).join('');

  setAiReadout('Initialisation caméra & IA…', 'Autorisez la caméra pour démarrer la détection YOLO11n.');
  startLiveCamera();
}

function finishScan(failKey){
  const z = currentZone();
  const w = state.worker || { id:'0000', name:'Visiteur' };

  state.stats.checks += 1;

  if(failKey){
    state.reports.unshift({
      id:'S-' + String(state.seq++).padStart(3, '0'),
      cat:'EPI manquant — ' + PPE[failKey],
      zone:z.id, sev:'Moyen', at:nowTime(), status:'À traiter', by:w.id
    });
    if(w.id && w.id !== '0000'){
      const f = state.fails[w.id] || (state.fails[w.id] = { count:0, byPpe:{} });
      f.count += 1;
      f.byPpe[failKey] = (f.byPpe[failKey] || 0) + 1;
    }
    state.streak = 0;
    save();
    showFail(failKey);
  }else{
    state.stats.conform += 1;
    state.streak += 1;
    const pts = 40 + (state.streak >= 3 ? 10 : 0);
    addPoints(w, pts);
    save();
    showPass(pts);
  }
  go('result');
}

function showPass(pts){
  const z = currentZone();
  const w = state.worker || { name:'Visiteur' };
  const rank = rankOf(w.id);

  $('#result').className = 'result pass';
  $('#result').innerHTML = `
    <div class="badge-ico"><svg><use href="#i-check"/></svg></div>
    <p class="eyebrow">Contrôle terminé · ${nowTime()}</p>
    <h1>Accès autorisé</h1>
    <p class="muted">${esc(w.name)} · ${esc(z.name)}</p>
    <div class="pills">${z.ppe.map(k => `<span class="pill">${PPE[k]}</span>`).join('')}</div>
    <div class="pts">+${pts} points${state.streak >= 3 ? '<span>série de ' + state.streak + '</span>' : ''}</div>
    ${rank ? `<p class="muted small">${rank.pos}<sup>${rank.pos === 1 ? 'er' : 'e'}</sup> de la semaine · ${state.scores[w.id].pts} points</p>` : ''}
    <div class="actions">
      <button class="btn btn-primary" id="btn-done">Terminer</button>
    </div>`;
  $('#btn-done').onclick = () => go('idle');
}

function showFail(failKey){
  const z = currentZone();
  const needTraining = state.worker && state.worker.id !== '0000' &&
    trainingStatus(state.worker).state === 'need';

  $('#result').className = 'result fail';
  $('#result').innerHTML = `
    <div class="badge-ico"><svg><use href="#i-x"/></svg></div>
    <p class="eyebrow">Contrôle terminé · ${nowTime()}</p>
    <h1>EPI manquant</h1>
    <p class="muted">${PPE[failKey]} · ${esc(z.name)}</p>
    <div class="pills">
      ${z.ppe.map(k => `<span class="pill${k === failKey ? ' bad' : ''}">${PPE[k]}</span>`).join('')}
    </div>
    <p class="muted small">Non-conformité enregistrée. Le responsable HSE est prévenu.</p>
    ${needTraining && state.worker
      ? `<p class="train-hint">${state.fails[state.worker.id].count} écarts ce mois : une formation flash est requise.</p>`
      : ''}
    <div class="actions">
      <div class="row">
        <button class="btn btn-primary" id="btn-fix">Je corrige</button>
        <button class="btn btn-ghost" id="btn-signal">Signaler</button>
      </div>
      ${needTraining && state.worker
        ? `<button class="btn btn-ghost" id="btn-train">Formation flash · ${esc(moduleFor(state.worker).ppe)}</button>`
        : ''}
      <button class="link" id="btn-quit">Terminer sans points</button>
    </div>`;

  $('#btn-fix').onclick = () => { state.cam = 'ok'; save(); go('scan'); };
  $('#btn-signal').onclick = () => go('report');
  $('#btn-quit').onclick = () => go('idle');
  if($('#btn-train')) $('#btn-train').onclick = () => openForm(state.worker.id);
}

/* ===================== signalement ===================== */
let pick = { cat:null, sev:'Moyen' };

function renderReport(){
  pick = { cat:null, sev:'Moyen' };
  syncZone();
  $('#report-who').textContent = state.worker ? state.worker.name : 'Visiteur';

  $('#cats').innerHTML = CATS.map(c => `
    <button class="cat" data-cat="${c.id}">${c.n}<span>${c.s}</span></button>`).join('');

  $('#sev').innerHTML = SEV.map(s => `
    <button class="${s.c}${s.id === 'Moyen' ? ' sel' : ''}" data-sev="${s.id}">${s.id}</button>`).join('');
}

function selectCat(id){
  pick.cat = id;
  $$('#cats .cat').forEach(b => b.classList.toggle('sel', b.dataset.cat === id));
}

function selectSev(id){
  pick.sev = id;
  $$('#sev button').forEach(b => b.classList.toggle('sel', b.dataset.sev === id));
}

function sendReport(){
  if(!pick.cat){ toast('Choisissez d’abord un type de risque'); return; }

  const cat = CATS.find(c => c.id === pick.cat).n;
  const z = currentZone();
  const id = 'S-' + String(state.seq++).padStart(3, '0');

  state.reports.unshift({
    id, cat, zone:z.id, sev:pick.sev, at:nowTime(), status:'À traiter',
    by:state.worker ? state.worker.id : null
  });

  if(state.worker) addPoints(state.worker, 30);
  save();

  $('#result').className = 'result pass';
  $('#result').innerHTML = `
    <div class="badge-ico"><svg><use href="#i-check"/></svg></div>
    <p class="eyebrow">Signalement envoyé · ${nowTime()}</p>
    <h1>Merci</h1>
    <p class="muted">${esc(cat)} · ${esc(z.name)} · gravité ${pick.sev.toLowerCase()}</p>
    <p class="ticket-no">Ticket ${id}</p>
    ${state.worker ? '<div class="pts">+30 points</div>' : ''}
    <p class="muted small">Le responsable HSE reçoit l’alerte. Le suivi est visible dans le pilotage.</p>
    <div class="actions">
      <button class="btn btn-primary" id="btn-done">Terminer</button>
    </div>`;
  $('#btn-done').onclick = () => go('idle');

  go('result');
}

/* ===================== formation flash ===================== */
let formState = null;

function moduleFor(person){
  const f = person && state.fails[person.id];
  let key = null;
  if(f && f.byPpe){
    key = Object.keys(f.byPpe).sort((a, b) => f.byPpe[b] - f.byPpe[a])[0] || null;
  }
  if(!key || !MODULES[key]) key = currentZone().ppe[0];
  return Object.assign({ id:key, ppe:PPE[key] }, MODULES[key] || MODULES.casque);
}

function trainingStatus(person){
  const done = state.formations[person.id];
  if(done) return { state:'done', label:'Formé' };
  const f = state.fails[person.id];
  const n = f ? f.count : 0;
  if(n >= TRAIN_AT) return { state:'need', label:'Formation requise' };
  return { state:'ok', label: n ? n + ' écart' + (n > 1 ? 's' : '') : 'Aucun écart' };
}

function openForm(id){
  const person = PEOPLE.find(p => p.id === id) || state.worker || PEOPLE[0];
  formState = { worker:person, module:moduleFor(person), answers:{} };
  state.worker = person;
  save();
  go('form');
}

function renderForm(){
  if(!formState){
    const p = state.worker || PEOPLE[0];
    formState = { worker:p, module:moduleFor(p), answers:{} };
  }
  const { worker, module } = formState;
  const f = state.fails[worker.id];
  const done = state.formations[worker.id];

  $('#form-title').textContent = module.title;
  $('#form-video-text').textContent = module.video;
  $('#form-why-text').textContent = module.why;
  $('#form-who').textContent = worker.name + ' · ' + worker.id;
  $('#form-why').textContent = done ? 'Déjà formé à ' + done.at
    : f && f.count >= TRAIN_AT ? f.count + ' non-conformités ce mois'
    : f && f.count ? f.count + ' non-conformité' + (f.count > 1 ? 's' : '')
    : 'Prévention';
  $('#form-ppe').textContent = PPE[module.id];
  $('#form-count').textContent = module.quiz.length + ' questions';
  renderQuiz();
}

function renderQuiz(){
  const { module, answers } = formState;
  $('#quiz').innerHTML = module.quiz.map((q, qi) => `
    <div class="q">
      <p class="q-txt"><b>${qi + 1}.</b> ${esc(q.q)}</p>
      <div class="q-opts">
        ${q.a.map((a, oi) => `<button class="q-opt${answers[qi] === oi ? ' sel' : ''}" data-q="${qi}" data-o="${oi}">${esc(a)}</button>`).join('')}
      </div>
    </div>`).join('');
}

function submitQuiz(){
  if(!formState) return;
  const qs = formState.module.quiz;
  if(qs.some((q, i) => formState.answers[i] == null)){ toast('Répondez à toutes les questions'); return; }

  const ok = qs.reduce((n, q, i) => n + (formState.answers[i] === q.ok ? 1 : 0), 0);
  const pass = ok >= Math.ceil(qs.length * 0.66);
  const w = formState.worker;

  if(pass){
    state.formations[w.id] = { module:formState.module.id, title:formState.module.title, score:ok, total:qs.length, at:nowTime() };
    addPoints(w, 50);
    save();
  }
  showFormResult(pass, ok, qs.length);
}

function showFormResult(pass, ok, total){
  const { worker, module } = formState;
  $('#result').className = 'result ' + (pass ? 'pass' : 'fail');
  $('#result').innerHTML = `
    <div class="badge-ico"><svg><use href="#${pass ? 'i-check' : 'i-x'}"/></svg></div>
    <p class="eyebrow">${pass ? 'Formation validée' : 'QCM à revoir'} · ${nowTime()}</p>
    <h1>${pass ? 'Module terminé' : 'Pas encore'}</h1>
    <p class="muted">${esc(worker.name)} · ${esc(module.title)}</p>
    <div class="score-ring">${ok}<span>/${total}</span></div>
    ${pass
      ? `<div class="pts">+50 points</div><p class="muted small">La formation est enregistrée. Le responsable HSE la voit dans le pilotage.</p>`
      : `<p class="muted small">Il faut ${Math.ceil(total * 0.66)} bonnes réponses. Relisez le module et réessayez.</p>`}
    <div class="actions">
      ${pass
        ? `<button class="btn btn-primary" id="btn-done">Terminer</button><button class="link" id="btn-dash2">Voir le pilotage HSE</button>`
        : `<button class="btn btn-primary" id="btn-again">Réessayer</button><button class="link" id="btn-quit2">Plus tard</button>`}
    </div>`;
  go('result');
  if(pass){
    $('#btn-done').onclick = () => go('idle');
    $('#btn-dash2').onclick = () => go('dash');
  }else{
    $('#btn-again').onclick = () => { formState.answers = {}; go('form'); };
    $('#btn-quit2').onclick = () => go('idle');
  }
}

/* ===================== Réflexe Sécurité ===================== */
let reflexeCatFilter = 'all';
let reflexeMode = 'collab';

const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const reflexeCatInfo = id => REFLEXE_CATS.find(c => c.id === id) || REFLEXE_CATS[0];

function ensureReflexeState(){
  if(!Array.isArray(state.reflexeTips) || !state.reflexeTips.length){
    state.reflexeTips = JSON.parse(JSON.stringify(REFLEXE_SEED_TIPS));
  }
  if(!Array.isArray(state.reflexeHistory)) state.reflexeHistory = [];
  if(!state.reflexeAckByDate) state.reflexeAckByDate = {};
  if(!state.reflexeQuizByDate) state.reflexeQuizByDate = {};
}

function activeReflexeWorker(){
  return state.worker || PEOPLE[0];
}

/* Interface prête pour une future génération IA basée sur les contenus validés HSE */
window.AMANIQ_REFLEXE_AI = {
  getValidatedLibrary(){
    ensureReflexeState();
    return state.reflexeTips.filter(t => t.validated);
  },
  provider: null,
  async generatePersonalizedTip(context){
    const lib = this.getValidatedLibrary();
    if(typeof this.provider === 'function'){
      return this.provider(context, lib);
    }
    return selectDailyReflexeTip(todayKey(), context.zoneId, context.poste);
  }
};

function hashDay(str){
  let h = 0;
  for(let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

function selectDailyReflexeTip(dateStr, zoneId, poste){
  ensureReflexeState();
  const validated = state.reflexeTips.filter(t => t.validated);
  const pool = validated.length ? validated : state.reflexeTips;

  /* Priorité aux conseils adaptés au poste et à la zone de l'employé */
  const matched = pool.filter(t => {
    const zOk = !t.zones || !t.zones.length || t.zones.includes('all') || t.zones.includes(zoneId);
    const pOk = !t.postes || !t.postes.length || t.postes.includes('all') || (poste && t.postes.includes(poste));
    return zOk && pOk;
  });
  const candidates = matched.length ? matched : pool;

  /* Anti-répétition : exclure les 7 derniers conseils déjà reçus si possible */
  const recentIds = new Set(state.reflexeHistory.slice(0, 7).map(h => h.tipId));
  const fresh = candidates.filter(t => !recentIds.has(t.id));
  const finalPool = fresh.length ? fresh : candidates;

  const idx = hashDay(`${dateStr}:${zoneId}:${poste || ''}`) % finalPool.length;
  return finalPool[idx];
}

function selectDailyQuiz(dateStr){
  const idx = hashDay(dateStr) % REFLEXE_QUIZZES.length;
  return REFLEXE_QUIZZES[idx];
}

function renderReflexe(){
  ensureReflexeState();
  tick();

  const sel = $('#reflexe-worker-select');
  const w = activeReflexeWorker();
  if(sel){
    sel.innerHTML = PEOPLE.map(p =>
      `<option value="${p.id}"${p.id === w.id ? ' selected' : ''}>${esc(p.name)} · ${esc(p.team)}</option>`
    ).join('');
  }

  $('#tab-reflexe-collab').classList.toggle('active', reflexeMode === 'collab');
  $('#tab-reflexe-collab').setAttribute('aria-selected', reflexeMode === 'collab' ? 'true' : 'false');
  $('#tab-reflexe-hse').classList.toggle('active', reflexeMode === 'hse');
  $('#tab-reflexe-hse').setAttribute('aria-selected', reflexeMode === 'hse' ? 'true' : 'false');
  $('#reflexe-collab-view').hidden = reflexeMode !== 'collab';
  $('#reflexe-hse-view').hidden = reflexeMode !== 'hse';

  if(reflexeMode === 'hse'){
    renderReflexeHse();
    return;
  }

  renderReflexeDaily(w);
  renderReflexeQuiz();
  renderReflexeLibrary();
  renderReflexeHistory();
}

function renderReflexeDaily(w){
  const z = currentZone();
  const key = todayKey();
  const ackKey = `${key}:${w.id}:${z.id}`;
  const tip = selectDailyReflexeTip(key, z.id, w.team);
  const cat = reflexeCatInfo(tip.cat);
  const acked = !!state.reflexeAckByDate[ackKey];

  $('#reflexe-daily-card').innerHTML = `
    <div class="reflexe-daily-top">
      <div>
        <p class="eyebrow">Le conseil du jour · ${esc(w.name)}</p>
        <div class="reflexe-badges" style="margin-top:8px">
          <span class="reflexe-badge">${cat.icon} ${esc(cat.label)}</span>
          <span class="reflexe-badge zone">${esc(z.name)} · ${esc(w.team)}</span>
        </div>
      </div>
      <span class="reflexe-picto" aria-hidden="true">${cat.icon}</span>
    </div>
    <h2 class="reflexe-daily-title">${esc(tip.title)}</h2>
    <p class="reflexe-daily-body">${esc(tip.body)}</p>
    <div class="reflexe-daily-foot">
      <button class="btn btn-primary${acked ? ' reflexe-ack-done' : ''}" id="btn-reflexe-ack" ${acked ? 'disabled' : ''}>
        <svg><use href="#i-check"/></svg> ${acked ? 'Compris · +15 points' : 'J’ai compris'}
      </button>
      <span class="reflexe-ai-note">Adapté à votre poste · contenu validé HSE</span>
    </div>`;

  const btn = $('#btn-reflexe-ack');
  if(btn && !acked){
    btn.onclick = () => {
      state.reflexeAckByDate[ackKey] = tip.id;
      state.reflexeHistory.unshift({
        tipId:tip.id,
        title:tip.title,
        cat:tip.cat,
        zone:z.id,
        date:`Aujourd’hui · ${nowTime()}`
      });
      if(state.reflexeHistory.length > 20) state.reflexeHistory.pop();
      addPoints(w, 15);
      save();
      renderReflexeDaily(w);
      renderReflexeHistory();
      toast('Réflexe validé · +15 points ajoutés');
    };
  }
}

function renderReflexeQuiz(){
  const key = todayKey();
  const q = selectDailyQuiz(key);
  const answered = state.reflexeQuizByDate[key];
  const hasAnswer = answered !== undefined && answered !== null;
  const isOk = hasAnswer && answered === q.ok;

  $('#reflexe-quiz-card').innerHTML = `
    <div>
      <p class="eyebrow">Mini-défi sécurité du jour</p>
      <h2 class="reflexe-quiz-q" style="margin-top:8px">${esc(q.q)}</h2>
    </div>
    <div class="reflexe-quiz-opts">
      ${q.options.map((opt, idx) => {
        let cls = 'reflexe-qopt';
        if(hasAnswer){
          if(idx === q.ok) cls += ' ok';
          else if(idx === answered) cls += ' bad';
        }
        return `<button class="${cls}" data-rq="${idx}" ${hasAnswer ? 'disabled' : ''}>${esc(opt)}</button>`;
      }).join('')}
    </div>
    ${hasAnswer
      ? `<div class="reflexe-quiz-exp ${isOk ? 'ok' : 'bad'}"><b>${isOk ? 'Bravo ! +10 points · ' : 'À retenir : '}</b>${esc(q.exp)}</div>`
      : '<p class="body-text small">Choisissez la bonne réaction pour gagner +10 points.</p>'}`;

  if(!hasAnswer){
    $$('#reflexe-quiz-card [data-rq]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.rq);
        state.reflexeQuizByDate[key] = idx;
        if(idx === q.ok) addPoints(activeReflexeWorker(), 10);
        save();
        renderReflexeQuiz();
      };
    });
  }
}

function renderReflexeLibrary(){
  ensureReflexeState();
  const validated = state.reflexeTips.filter(t => t.validated);
  $('#reflexe-cats').innerHTML =
    `<button class="reflexe-cat-pill${reflexeCatFilter === 'all' ? ' active' : ''}" data-rcat="all">Toutes (${validated.length})</button>` +
    REFLEXE_CATS.map(c => {
      const n = validated.filter(t => t.cat === c.id).length;
      return `<button class="reflexe-cat-pill${reflexeCatFilter === c.id ? ' active' : ''}" data-rcat="${c.id}">${c.icon} ${esc(c.label)} (${n})</button>`;
    }).join('');

  const list = reflexeCatFilter === 'all'
    ? validated
    : validated.filter(t => t.cat === reflexeCatFilter);

  $('#reflexe-lib-count').textContent = `${list.length} conseil${list.length > 1 ? 's' : ''} validé${list.length > 1 ? 's' : ''}`;
  $('#reflexe-library').innerHTML = list.map(t => {
    const cat = reflexeCatInfo(t.cat);
    const zoneLabel = !t.zones || t.zones.includes('all')
      ? 'Toutes zones'
      : t.zones.map(zoneName).join(', ');
    return `<article class="reflexe-tip-item">
      <div class="reflexe-tip-head">
        <span class="reflexe-tip-cat">${cat.icon} ${esc(cat.label)}</span>
        <span class="tag done">Validé HSE</span>
      </div>
      <h3 class="reflexe-tip-title">${esc(t.title)}</h3>
      <p class="reflexe-tip-body">${esc(t.body)}</p>
      <div class="reflexe-tip-meta">Zones : ${esc(zoneLabel)}</div>
    </article>`;
  }).join('') || '<p class="body-text">Aucun conseil validé dans cette catégorie.</p>';

  $$('#reflexe-cats [data-rcat]').forEach(btn => {
    btn.onclick = () => {
      reflexeCatFilter = btn.dataset.rcat;
      renderReflexeLibrary();
    };
  });
}

function renderReflexeHistory(){
  ensureReflexeState();
  const hist = state.reflexeHistory;
  $('#reflexe-hist-count').textContent = `${hist.length} reçu${hist.length > 1 ? 's' : ''}`;
  $('#reflexe-history').innerHTML = hist.map(h => {
    const cat = reflexeCatInfo(h.cat);
    return `<li class="reflexe-hist-item">
      <span class="t-main">
        <span class="t-cat">${cat.icon} ${esc(h.title)}</span>
        <span class="t-sub">${esc(cat.label)} · ${esc(zoneName(h.zone))} · ${esc(h.date)}</span>
      </span>
      <span class="tag done">Compris</span>
    </li>`;
  }).join('') || '<li class="body-text">Aucun conseil consulté pour le moment.</li>';
}

function renderReflexeHse(){
  ensureReflexeState();
  const catSel = $('#hse-tip-cat');
  const zoneSel = $('#hse-tip-zone');
  const posteSel = $('#hse-tip-poste');

  if(catSel && !catSel.options.length){
    catSel.innerHTML = REFLEXE_CATS.map(c => `<option value="${c.id}">${esc(c.label)}</option>`).join('');
  }
  if(zoneSel && !zoneSel.options.length){
    zoneSel.innerHTML = `<option value="all">Toutes les zones</option>` +
      ZONES.map(z => `<option value="${z.id}">${esc(z.name)}</option>`).join('');
  }
  if(posteSel && !posteSel.options.length){
    const postes = Array.from(new Set(PEOPLE.map(p => p.team)));
    posteSel.innerHTML = `<option value="all">Tous les postes</option>` +
      postes.map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join('');
  }

  const validCount = state.reflexeTips.filter(t => t.validated).length;
  $('#hse-ai-badge').textContent = `Bibliothèque IA : ${validCount} validés`;
  $('#hse-list-stats').textContent = `${state.reflexeTips.length} conseils · ${validCount} actifs`;

  $('#hse-tips-list').innerHTML = state.reflexeTips.map(t => {
    const cat = reflexeCatInfo(t.cat);
    const zLbl = !t.zones || t.zones.includes('all') ? 'Toutes zones' : t.zones.map(zoneName).join(', ');
    const pLbl = !t.postes || t.postes.includes('all') ? 'Tous postes' : t.postes.join(', ');
    return `<li class="hse-tip-row">
      <div class="hse-tip-info">
        <b>${cat.icon} ${esc(t.title)}</b>
        <p>${esc(t.body)}</p>
        <span>${esc(cat.label)} · ${esc(zLbl)} · ${esc(pLbl)}</span>
      </div>
      <div class="hse-tip-btns">
        <span class="tag ${t.validated ? 'done' : 'work'}">${t.validated ? 'Validé HSE' : 'À valider'}</span>
        <button class="treat" data-hse-toggle="${t.id}">${t.validated ? 'Suspendre' : 'Valider'}</button>
        <button class="treat quiet" data-hse-edit="${t.id}">Modifier</button>
        <button class="treat quiet" data-hse-del="${t.id}">Supprimer</button>
      </div>
    </li>`;
  }).join('');
}

function resetHseForm(){
  $('#hse-tip-id').value = '';
  $('#hse-tip-title').value = '';
  $('#hse-tip-body').value = '';
  $('#hse-tip-cat').value = 'epi';
  $('#hse-tip-zone').value = 'all';
  $('#hse-tip-poste').value = 'all';
  $('#hse-tip-valid').checked = true;
  $('#hse-form-heading').textContent = 'Ajouter un conseil sécurité';
  $('#hse-tip-submit').textContent = 'Enregistrer le conseil';
  $('#hse-tip-cancel').hidden = true;
}

/* ===================== pilotage ===================== */
function markDone(id, reopen){
  const r = state.reports.find(x => x.id === id);
  if(!r) return;
  r.status = reopen ? 'À traiter' : 'Traité';
  if(reopen) delete r.doneAt;
  else r.doneAt = nowTime();
  save();
  renderDash();
  renderIdle();
  toast(reopen ? 'Signalement ' + id + ' rouvert' : 'Signalement ' + id + ' traité · boucle fermée');
}

function renderDash(){
  const open = state.reports.filter(r => r.status !== 'Traité').length;
  const formed = Object.keys(state.formations).length;

  $('#kpis').innerHTML = [
    { v:state.stats.checks, l:'Contrôles' },
    { v:conformRate() + ' %', l:'Conformité' },
    { v:open, l:'Signalements ouverts' },
    { v:formed + ' / ' + PEOPLE.length, l:'Formations validées' }
  ].map(k => `<div class="kpi"><div class="v">${k.v}</div><div class="l">${k.l}</div></div>`).join('');

  const cls = { 'À traiter':'open', 'En cours':'work', 'Traité':'done' };

  $('#tickets').innerHTML = state.reports.slice(0, 8).map(r => {
    const color = r.sev === 'Élevé' ? 'var(--error)' : r.sev === 'Moyen' ? '#d97706' : 'var(--ok)';
    const done = r.status === 'Traité';
    return `<li class="ticket">
      <span class="sevdot" style="background:${color}"></span>
      <span class="t-main">
        <span class="t-cat">${esc(r.cat)}</span>
        <span class="t-sub">${r.id} · ${esc(zoneName(r.zone))} · ${r.at}${done && r.doneAt ? ' → traité à ' + r.doneAt : ''}</span>
      </span>
      <span class="tag ${cls[r.status] || 'open'}">${r.status}</span>
      ${done
        ? `<button class="treat quiet" data-reopen="${r.id}">Rouvrir</button>`
        : `<button class="treat" data-done="${r.id}">Traiter</button>`}
    </li>`;
  }).join('') || '<li class="t-sub">Aucun signalement.</li>';

  $('#zonebars').innerHTML = ZONES.map(z => {
    const v = state.zoneConf[z.id] || 0;
    const cls2 = v < 80 ? 'low' : v < 90 ? 'mid' : '';
    return `<div>
      <div class="zb-head"><span>${esc(z.name)}</span><b>${v} %</b></div>
      <div class="bar"><i class="${cls2}" style="width:${v}%"></i></div>
    </div>`;
  }).join('');

  const me = state.worker ? state.worker.id : null;
  $('#lb').innerHTML = ranking().slice(0, 5).map((r, i) => `
    <li class="${r.id === me ? 'me' : ''}">
      <span class="pos">${i + 1}</span>
      <span class="nm">${esc(r.name)}</span>
      <span class="pt">${r.pts}</span>
    </li>`).join('');

  $('#train-list').innerHTML = PEOPLE.map(p => {
    const st = trainingStatus(p);
    const f = state.fails[p.id];
    const done = state.formations[p.id];
    const sub = done
      ? 'Formé à ' + done.at + ' · QCM ' + done.score + '/' + done.total
      : (f && f.count ? f.count + ' écart' + (f.count > 1 ? 's' : '') + ' · module ' + moduleFor(p).ppe : 'Aucun écart ce mois');
    return `<li class="train">
      <span class="avatar sm">${p.name.split(' ').map(x => x[0]).join('')}</span>
      <span class="t-main">
        <span class="t-cat">${esc(p.name)}</span>
        <span class="t-sub">${esc(sub)}</span>
      </span>
      <span class="tag ${st.state === 'need' ? 'open' : st.state === 'done' ? 'done' : 'plain'}">${st.label}</span>
      ${st.state === 'need' ? `<button class="treat" data-form="${p.id}">Lancer</button>` : ''}
    </li>`;
  }).join('');

  const byPpe = {};
  Object.values(state.fails).forEach(f =>
    Object.entries(f.byPpe || {}).forEach(([k, v]) => { byPpe[k] = (byPpe[k] || 0) + v; }));
  const top = Object.entries(byPpe).sort((a, b) => b[1] - a[1])[0];
  $('#train-insight').innerHTML = top
    ? `<b>Priorité du mois : ${PPE[top[0]]}</b><span>${top[1]} non-conformité${top[1] > 1 ? 's' : ''} sur ce thème. Programmez une sensibilisation en début de poste et dans l’auto-formation.</span>`
    : `<b>Aucune priorité</b><span>Les écarts sont faibles ce mois. Continuez les contrôles de zone.</span>`;
}

/* ===================== mode démo ===================== */
function renderDemo(){
  $('#demo-zones').innerHTML = ZONES.map(z =>
    `<button data-zone="${z.id}" class="${z.id === state.zone ? 'sel' : ''}">${esc(z.name)}</button>`).join('');
  $$('#demo-cam button').forEach(b =>
    b.classList.toggle('sel', b.dataset.cam === state.cam));
}

function openDemo(){
  closeMobileSidebar();
  renderDemo();
  $('#demo').classList.add('on');
}

function closeDemo(){
  $('#demo').classList.remove('on');
}

/* ===================== ondes Material (ripple) ===================== */
const RIPPLE_TARGETS = '.btn,.action-card,.person,.cat,.sev button,.chip,.icon-btn,.text-btn,.link,.opts button,.yt-item';

function ripple(e){
  const el = e.target.closest(RIPPLE_TARGETS);
  if(!el) return;
  const r = el.getBoundingClientRect();
  const d = Math.max(r.width, r.height) * 1.1;
  const s = document.createElement('span');
  s.className = 'ripple';
  s.style.width = s.style.height = d + 'px';
  s.style.left = (e.clientX - r.left - d / 2) + 'px';
  s.style.top = (e.clientY - r.top - d / 2) + 'px';
  el.appendChild(s);
  setTimeout(() => s.remove(), 600);
}

/* ===================== liens ===================== */
function onKeyDown(e){
  if(e.key === 'Escape'){
    closeDemo();
    closeMobileSidebar();
  }
}

function wire(){
  $('#btn-menu').onclick = toggleSidebar;
  $('#yt-scrim').onclick = closeMobileSidebar;

  $$('#yt-sidebar .yt-item[data-nav]').forEach(btn => {
    btn.onclick = () => {
      const target = btn.dataset.nav;
      if(target === 'form'){ openForm(state.worker && state.worker.id); return; }
      go(target);
    };
  });
  $('#nav-demo').onclick = openDemo;

  $('#btn-start').onclick  = () => go('checkin');
  $('#btn-quick-scan').onclick = () => { state.worker = null; go('scan'); };
  $('#btn-report').onclick = () => go('report');
  $('#btn-dash').onclick   = () => go('dash');
  $('#btn-form').onclick   = () => openForm(state.worker && state.worker.id);

  $('#btn-scan-validate').onclick = finishCurrentScan;
  $('#btn-scan-retry').onclick = () => startScan();
  $('#btn-scan-sim').onclick = simulateScan;

  $('#quiz').addEventListener('click', e => {
    const b = e.target.closest('[data-q]');
    if(!b || !formState) return;
    formState.answers[b.dataset.q] = Number(b.dataset.o);
    $$('#quiz .q').forEach((q, qi) =>
      $$('.q-opt', q).forEach(o => o.classList.toggle('sel', formState.answers[qi] === Number(o.dataset.o))));
  });
  $('#btn-quiz').onclick = submitQuiz;

  $('#tickets').addEventListener('click', e => {
    const done = e.target.closest('[data-done]');
    const again = e.target.closest('[data-reopen]');
    if(done) markDone(done.dataset.done, false);
    if(again) markDone(again.dataset.reopen, true);
  });

  $('#train-list').addEventListener('click', e => {
    const b = e.target.closest('[data-form]');
    if(b) openForm(b.dataset.form);
  });

  $('#btn-zone').onclick = () => {
    const i = ZONES.findIndex(z => z.id === state.zone);
    const next = ZONES[(i + 1) % ZONES.length];
    state.zone = next.id;
    save();
    syncZone();
    renderIdle();
    if(current === 'report') renderReport();
    if(current === 'scan') startScan();
    if(current === 'reflexe') renderReflexe();
    toast('Zone : ' + next.name);
  };

  $('#reflexe-worker-select').onchange = e => {
    const p = PEOPLE.find(x => x.id === e.target.value);
    if(p){ state.worker = p; save(); renderReflexe(); }
  };

  $('#tab-reflexe-collab').onclick = () => { reflexeMode = 'collab'; renderReflexe(); };
  $('#tab-reflexe-hse').onclick = () => { reflexeMode = 'hse'; renderReflexe(); };
  $('#hse-tip-cancel').onclick = resetHseForm;

  $('#hse-tip-form').onsubmit = e => {
    e.preventDefault();
    ensureReflexeState();
    const id = $('#hse-tip-id').value;
    const title = $('#hse-tip-title').value.trim();
    const body = $('#hse-tip-body').value.trim();
    const cat = $('#hse-tip-cat').value;
    const zoneVal = $('#hse-tip-zone').value;
    const posteVal = $('#hse-tip-poste').value;
    const validated = $('#hse-tip-valid').checked;
    if(!title || !body) return;

    const entry = {
      id: id || ('rx-' + Date.now()),
      cat,
      title,
      body,
      zones: [zoneVal],
      postes: [posteVal],
      validated
    };
    if(id){
      const idx = state.reflexeTips.findIndex(t => t.id === id);
      if(idx >= 0) state.reflexeTips[idx] = entry;
      toast('Conseil modifié');
    }else{
      state.reflexeTips.unshift(entry);
      toast('Nouveau conseil ajouté à la bibliothèque');
    }
    save();
    resetHseForm();
    renderReflexeHse();
  };

  $('#hse-tips-list').addEventListener('click', e => {
    const toggleBtn = e.target.closest('[data-hse-toggle]');
    const editBtn = e.target.closest('[data-hse-edit]');
    const delBtn = e.target.closest('[data-hse-del]');
    ensureReflexeState();

    if(toggleBtn){
      const tip = state.reflexeTips.find(t => t.id === toggleBtn.dataset.hseToggle);
      if(tip){
        tip.validated = !tip.validated;
        save();
        renderReflexeHse();
        toast(tip.validated ? 'Conseil validé pour diffusion' : 'Conseil mis en pause');
      }
    }else if(editBtn){
      const tip = state.reflexeTips.find(t => t.id === editBtn.dataset.hseEdit);
      if(tip){
        $('#hse-tip-id').value = tip.id;
        $('#hse-tip-title').value = tip.title;
        $('#hse-tip-body').value = tip.body;
        $('#hse-tip-cat').value = tip.cat;
        $('#hse-tip-zone').value = (tip.zones && tip.zones[0]) || 'all';
        $('#hse-tip-poste').value = (tip.postes && tip.postes[0]) || 'all';
        $('#hse-tip-valid').checked = !!tip.validated;
        $('#hse-form-heading').textContent = 'Modifier un conseil';
        $('#hse-tip-submit').textContent = 'Mettre à jour';
        $('#hse-tip-cancel').hidden = false;
        $('#s-reflexe').scrollTo({ top:0, behavior:'smooth' });
      }
    }else if(delBtn){
      const delId = delBtn.dataset.hseDel;
      state.reflexeTips = state.reflexeTips.filter(t => t.id !== delId);
      save();
      renderReflexeHse();
      toast('Conseil supprimé');
    }
  });

  $('#people').addEventListener('click', e => {
    const b = e.target.closest('[data-person]');
    if(b) chooseWorker(b.dataset.person);
  });

  $('#cats').addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if(b) selectCat(b.dataset.cat);
  });

  $('#sev').addEventListener('click', e => {
    const b = e.target.closest('[data-sev]');
    if(b) selectSev(b.dataset.sev);
  });

  $('#btn-send').onclick = sendReport;

  $$('[data-back]').forEach(b => { b.onclick = () => go('idle'); });

  $('#btn-demo').onclick  = openDemo;
  $('#demo-close').onclick = closeDemo;

  $('#demo-zones').addEventListener('click', e => {
    const b = e.target.closest('[data-zone]');
    if(!b) return;
    state.zone = b.dataset.zone;
    save();
    syncZone();
    renderDemo();
    renderIdle();
  });

  $('#demo-cam').addEventListener('click', e => {
    const b = e.target.closest('[data-cam]');
    if(!b) return;
    state.cam = b.dataset.cam;
    save();
    renderDemo();
  });

  $('#demo-reset').onclick = () => {
    try{ localStorage.removeItem(KEY); }catch(e){}
    state = seed();
    save();
    closeDemo();
    go('idle');
    toast('Données de démo réinitialisées');
  };

  $('#demo').addEventListener('click', e => {
    if(e.target.id === 'demo') closeDemo();
  });

  document.addEventListener('keydown', onKeyDown);
  window.addEventListener('resize', syncSidebarAria);

  /* activité = on repousse le retour automatique */
  ['pointerdown','keydown'].forEach(ev =>
    document.addEventListener(ev, resetIdleTimer, { passive:true }));

  document.addEventListener('pointerdown', ripple, { passive:true });

  /* Précharge le modèle ONNX en arrière-plan pour ouverture instantanée au scan */
  setTimeout(() => { ensureLiveAi(); }, 350);
}

/* ===================== écran toujours allumé ===================== */
let wakeLock = null;
async function keepAwake(){
  try{
    if('wakeLock' in navigator && !wakeLock){
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    }
  }catch(e){}
}
function onVisibilityChange(){
  if(document.visibilityState === 'visible') keepAwake();
}
document.addEventListener('visibilitychange', onVisibilityChange);

/* ===================== démarrage ===================== */
wire();
syncSidebarAria();
go('idle');
tick();
const clockInterval = setInterval(tick, 15000);
keepAwake();

window.__safeCleanup = function(){
  clearInterval(clockInterval);
  clearTimeout(idleTimer);
  clearScan();
  document.removeEventListener('visibilitychange', onVisibilityChange);
  document.removeEventListener('keydown', onKeyDown);
  window.removeEventListener('resize', syncSidebarAria);
  document.removeEventListener('pointerdown', resetIdleTimer);
  document.removeEventListener('keydown', resetIdleTimer);
  document.removeEventListener('pointerdown', ripple);
  if(wakeLock && wakeLock.release) wakeLock.release().catch(() => {});
};
}());
