(function () {
'use strict';

/* ===================== données de démo ===================== */
/* la zone ne demande que les EPI que la caméra sait vérifier :
   un EPI non contrôlable ne doit pas bloquer ni passer pour conforme */
const ZONES = [
  { id:'emb', name:'Atelier embouteillage', ppe:['casque','gilet'] },
  { id:'exp', name:'Quai d’expédition',     ppe:['casque','gilet'] },
  { id:'fro', name:'Chambre froide',        ppe:['casque','gilet'] },
  { id:'mnt', name:'Atelier maintenance',   ppe:['casque','gilet'] }
];

const PPE = {
  casque:'Casque de protection',
  gilet:'Gilet réfléchissant',
  chaussures:'Chaussures de sécurité',
  lunettes:'Lunettes de protection',
  gants:'Gants anti-coupure'
};

/* le modèle IA ne voit que le casque et le gilet :
   les autres EPI ne sont ni conformes ni manquants, ils sont non vérifiés */
const AI_PPE = ['casque', 'gilet'];
const ppeChecked = k => AI_PPE.includes(k);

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
  { id:'epi',     label:'Équipements de protection (EPI)', icon:'hard-hat' },
  { id:'machine', label:'Machines et équipements',         icon:'cog' },
  { id:'manut',   label:'Manutention',                     icon:'package' },
  { id:'chute',   label:'Risques de chute',                icon:'triangle-alert' },
  { id:'chim',    label:'Produits chimiques',              icon:'flask-conical' },
  { id:'hygiene', label:'Hygiène et environnement',        icon:'droplets' }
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

/* rappels du jour : une phrase par jour, choisie selon la zone */
const DAILY_TIPS = [
  { theme:'Réflexe EPI', zones:null,
    text:'Casque, gilet, chaussures : trois secondes de contrôle avant de franchir la porte de zone.',
    why:'Un EPI oublié se voit au contrôle. Un EPI mal fixé ne se voit pas : vérifiez la jugulaire et le scratch du gilet avant d’entrer.' },
  { theme:'Signaler', zones:null,
    text:'Un risque signalé vaut mieux qu’un accident évité par chance.',
    why:'Signaler n’est pas dénoncer. Le signalement ferme la boucle : la zone est corrigée et le responsable HSE suit l’action.' },
  { theme:'Sol mouillé', zones:['emb'],
    text:'Une flaque près de la remplisseuse ne se voit pas sous les bacs. Signalez-la avant la prochaine équipe.',
    why:'La chute sur sol mouillé est la première cause d’accident dans l’atelier. Un signalement de 30 secondes évite des semaines d’arrêt.' },
  { theme:'Machine', zones:['emb'],
    text:'Un convoyeur à l’arrêt peut redémarrer à distance. Ne l’enjambez jamais, même pour deux secondes.',
    why:'La ligne repart depuis la salle de commande, sans voir la zone. Le passage se fait par la porte prévue, jamais par-dessus le tapis.' },
  { theme:'Bruit', zones:['emb'],
    text:'Le bruit de la ligne fatigue sans faire mal. Mettez les bouchons avant d’entrer, pas après.',
    why:'Une exposition forte et courte suffit à abîmer l’audition. Les protections auditives se mettent à la porte de la zone.' },
  { theme:'Chariot', zones:['exp'],
    text:'Regardez les yeux du conducteur de chariot. S’il ne vous regarde pas, il ne vous voit pas.',
    why:'Le chariot s’arrête en quelques mètres seulement. Le contact visuel vaut mieux qu’un coup de klaxon.' },
  { theme:'Chute d’objets', zones:['exp'],
    text:'Rien ne se pose au-dessus d’un passage : la palette qui a l’air stable est souvent celle qui tombe.',
    why:'Les charges se rangent au sol ou dans les racks, jamais contre un mur ou sur un transpalette en attente.' },
  { theme:'Visibilité', zones:['exp'],
    text:'Un gilet sale ne renvoie plus la lumière. Échangez-le au magasin dès qu’il est taché.',
    why:'Le gilet réfléchissant rend visible à 100 m. Une fois taché ou déchiré, il ne renvoie plus la lumière des phares.' },
  { theme:'Froid', zones:['fro'],
    text:'Pas plus de 20 minutes d’affilée en chambre négative. Sortez, réchauffez vos mains, puis revenez.',
    why:'Le corps perd de la chaleur plus vite qu’il n’en produit. Les mains engourdies lâchent les charges sans prévenir.' },
  { theme:'Sol gelé', zones:['fro'],
    text:'Au froid, les semelles durcissent et glissent. Pas courts, mains libres, appuis à plat.',
    why:'La glissade est la première cause de chute en chambre froide. On marche en petits pas et on garde une main libre pour l’appui.' },
  { theme:'Gants', zones:['fro'],
    text:'Un gant humide colle au métal froid. Changez-le avant de toucher les chariots.',
    why:'L’humidité dans le gant accélère le froid et provoque des gelures. Une paire de rechange est disponible au sas.' },
  { theme:'Consignation', zones:['mnt'],
    text:'Avant d’ouvrir une armoire : couper, consigner, vérifier l’absence de tension.',
    why:'Une machine peut être réalimentée par un autre poste. Le cadenas personnel est la seule preuve que personne ne la remettra sous tension.' },
  { theme:'Projections', zones:['mnt'],
    text:'Les lunettes se portent avant de nettoyer, pas après la première projection.',
    why:'Les éclats vont vite et ne préviennent pas. Les lunettes de zone se portent par-dessus les lunettes de vue.' },
  { theme:'Câble', zones:['mnt'],
    text:'Un câble dénudé se signale même s’il fonctionne encore.',
    why:'Un câble abîmé chauffe puis lâche. Le signalement est immédiat, la réparation attend le service maintenance.' }
];

/* ===================== état ===================== */
const KEY = 'sotherma-safe-v1';

function seed(){
  return {
    zone:'emb',
    cam:'rand',
    tips:{},
    worker:null,
    aware:true,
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
      '1121':{ count:1, byPpe:{ chaussures:1 } },
      '1093':{ count:2, byPpe:{ gilet:1, casque:1 } }
    },
    formations:{
      '1077':{ module:'gilet', title:'Voir et être vu', score:2, total:2, at:'08:05' }
    },
    reports:[
      { id:'S-014', cat:'Fuite / sol glissant', zone:'emb', sev:'Élevé', at:'09:12', status:'À traiter' },
      { id:'S-013', cat:'Palette mal rangée',   zone:'exp', sev:'Moyen', at:'08:40', status:'En cours'  },
      { id:'S-012', cat:'Câble dénudé',         zone:'mnt', sev:'Élevé', at:'07:55', status:'Traité'   },
      { id:'S-011', cat:'Chariot sans avertisseur', zone:'exp', sev:'Faible', at:'07:20', status:'Traité', doneAt:'08:15' },
      { id:'S-010', cat:'Extincteur masqué',        zone:'fro', sev:'Moyen',  at:'06:50', status:'Traité',  doneAt:'07:30' },
      { id:'S-009', cat:'Porte coupe-feu bloquée',  zone:'emb', sev:'Élevé',  at:'06:35', status:'En cours' },
      { id:'S-008', cat:'Éclairage défaillant',     zone:'fro', sev:'Faible', at:'06:10', status:'Traité',  doneAt:'08:00' }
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
const uiLocale = () => (window.SafeI18n ? window.SafeI18n.locale() : 'fr-FR');
const nowTime = () => new Date().toLocaleTimeString(uiLocale(), { hour:'2-digit', minute:'2-digit' });

function esc(s){
  return String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

/* notification en haut à droite : glisse depuis le bord, barre de temps,
   disparaît seule ; un clic la réduit puis la fait sortir */
const NOTE_MS = 3800;
/* une phrase de sensibilisation reste plus longtemps à l’écran */
const NOTE_LIFE = { aware: 8000 };
const NOTE_ICON = { info:'i-bell', ok:'i-check', warn:'i-alert', aware:'i-shield' };

function toast(msg, tone = 'info', ms){
  const box = $('#toasts');
  if(!box) return;
  /* la carte est traduite à sa création, motifs compris (« Zone : … ») */
  if(window.SafeI18n) msg = window.SafeI18n.t(msg);
  while(box.children.length >= 3) box.lastElementChild.remove();

  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'note ' + tone;
  el.innerHTML =
    `<span class="note-ico"><svg><use href="#${NOTE_ICON[tone] || NOTE_ICON.info}"/></svg></span>` +
    `<span class="note-text">${esc(msg)}</span>` +
    `<span class="note-bar"><i></i></span>`;

  const life = ms || NOTE_LIFE[tone] || NOTE_MS;
  el.querySelector('.note-bar i').style.animationDuration = life + 'ms';

  box.prepend(el);
  el._timer = setTimeout(() => dismissNote(el), life);
  el.onclick = () => {
    clearTimeout(el._timer);
    el.classList.add('shrink');
    setTimeout(() => dismissNote(el), 150);
  };
}

function dismissNote(el){
  if(!el.isConnected || el.classList.contains('out')) return;
  clearTimeout(el._timer);
  el.classList.add('out');
  setTimeout(() => el.remove(), 340);
}

/* messages de sensibilisation, tirés au hasard pendant la journée */
const AWARENESS = [
  'Le réflexe qui sauve : regarder avant de franchir une porte de zone.',
  'Une zone propre est une zone sûre. Rangez un outil avant de partir.',
  'Signaler n’est pas dénoncer : c’est protéger la personne qui vient après vous.',
  'Boire de l’eau toutes les heures évite la fatigue de fin de poste.',
  'Mains libres, pas courts : la règle en zone humide.',
  'Un collègue distrait ? Parlez-lui avant qu’il ne se blesse.',
  'Le gilet se vérifie en trois secondes : fermé, propre, réfléchissant.',
  'La précipitation de fin de poste cause plus d’accidents que la machine.',
  'Cinq minutes de rangement évitent une chute.',
  'L’entraide entre collègues est la meilleure des protections.',
  'Un casque choqué se remplace, même s’il paraît intact.',
  'Le dernier contrôle de la journée vaut autant que le premier.',
  'Un bruit fort fatigue sans faire mal : protégez vos oreilles.',
  'Personne ne connaît mieux votre poste que vous. Vos idées comptent.',
  'Rangez les câbles au sol : une chute coûte plus cher qu’un détour.',
  'Un doute sur une machine ? Demandez avant de démarrer.',
  'Le gant protège la main, pas l’imprudence.',
  'Signalez une fuite tout de suite : une flaque devient une glissade.',
  'Lisez l’écran de contrôle avant de toucher aux commandes.',
  'Deux minutes d’étirement au démarrage évitent un tour de rein.',
  'Un extincteur dégagé est un extincteur utilisable.',
  'En zone froide, gants et bonnet : le froid endort les réflexes.',
  'Portez une charge à la fois, jamais deux.',
  'Un poste bien éclairé évite une erreur de lecture.'
];

let awareLast = -1;
let awareTimer = null;
let awarePool = [];

/* sac mélangé : chaque phrase passe une fois avant de revenir */
function nextAwareness(){
  if(!awarePool.length){
    awarePool = AWARENESS.map((_, i) => i);
    for(let i = awarePool.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = awarePool[i];
      awarePool[i] = awarePool[j];
      awarePool[j] = tmp;
    }
    /* jamais deux fois la même phrase de suite, même entre deux sacs */
    if(awarePool.length > 1 && awarePool[0] === awareLast){
      const tmp = awarePool[0];
      awarePool[0] = awarePool[1];
      awarePool[1] = tmp;
    }
  }
  return awarePool.shift();
}

function awarenessPing(){
  if(!AWARENESS.length) return;
  const i = nextAwareness();
  awareLast = i;
  toast(AWARENESS[i], 'aware');
}

/* tirage automatique : seulement si l’option est active et sans feuille ouverte */
function maybeAwareness(){
  if(!state.aware) return false;
  if(document.visibilityState !== 'visible' || $('.scrim.on')) return false;
  awarenessPing();
  return true;
}

function scheduleAwareness(){
  awareTimer = setTimeout(() => {
    maybeAwareness();
    scheduleAwareness();
  }, 30000 + Math.random() * 25000);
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

/* Fond animé de la barre latérale (Shader Waves, WebGL).
   Même rendu que src/components/amaniq/ShaderWaves.tsx, en version vanilla.
   Le composant officiel React Bits Pro n'est pas installé : la registry demande
   une licence (REACTBITS_LICENSE_KEY). */
const WAVES_VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const WAVES_FRAG = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_res;
uniform vec3 u_color1;
uniform vec3 u_color2;
uniform float u_frequency;
uniform float u_intensity;
uniform float u_complexity;
uniform float u_transparent;

float waveLayer(vec2 uv, float freq, float phase, float angle) {
  float s = sin(angle);
  float c = cos(angle);
  vec2 rot = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c);
  float w1 = sin(rot.x * freq + phase + sin(rot.y * freq * 0.7 - phase * 0.65));
  float w2 = cos(rot.y * freq * 1.15 - phase * 0.8 + sin(rot.x * freq * 0.55 + phase * 0.45));
  return (w1 + w2) * 0.5;
}

void main() {
  vec2 aspect = vec2(max(1.0, u_res.x) / max(1.0, u_res.y), 1.0);
  vec2 uv = (v_uv - 0.5) * aspect * (1.2 + u_frequency * 1.8);

  float t = u_time;
  float f = 2.4 + u_frequency * 3.0;
  float comp = clamp(u_complexity, 0.1, 1.0);

  float acc = 0.0;
  acc += waveLayer(uv, f * 0.85, t * 1.1, 0.35) * 0.55;
  acc += waveLayer(uv + vec2(0.4, -0.3), f * (1.25 + comp * 0.8), -t * 0.85, 1.15) * 0.35;
  acc += waveLayer(uv - vec2(0.25, 0.55), f * (1.85 + comp * 1.4), t * 1.35, -0.65) * (0.18 + comp * 0.18);

  float energy = clamp(0.5 + acc * 0.24 * u_intensity, 0.0, 1.0);
  float crest = pow(energy, 1.45);
  vec3 col = mix(u_color2, u_color1, crest);
  col += u_color1 * smoothstep(0.68, 1.0, crest) * 0.28;

  float alpha = u_transparent > 0.5 ? mix(0.62, 0.96, crest) : 1.0;
  gl_FragColor = vec4(col, alpha);
}
`;

function hexToRgbNorm(hex){
  const clean = String(hex).replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean.padEnd(6, '0');
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  return [Number.isFinite(r) ? r : 0.17, Number.isFinite(g) ? g : 0.59, Number.isFinite(b) ? b : 1];
}

function compileWaveShader(gl, type, source){
  const shader = gl.createShader(type);
  if(!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if(!gl.getShaderParameter(shader, gl.COMPILE_STATUS)){
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function initSidebarWaves(){
  const sidebar = $('#yt-sidebar');
  const layer = sidebar && sidebar.querySelector('.yt-sidebar-waves');
  const canvas = layer && layer.querySelector('canvas');
  if(!sidebar || !layer || !canvas) return;

  const options = { speed:0.2, color1:'#2c96ff', color2:'#0A0A0A', frequency:0.5, intensity:3, complexity:0.5, transparent:true };
  const gl = canvas.getContext('webgl', { alpha:true, antialias:false, powerPreference:'low-power' });
  if(!gl) return;

  const vs = compileWaveShader(gl, gl.VERTEX_SHADER, WAVES_VERT);
  const fs = compileWaveShader(gl, gl.FRAGMENT_SHADER, WAVES_FRAG);
  if(!vs || !fs) return;

  const program = gl.createProgram();
  if(!program) return;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(program, 'a_pos');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uTime = gl.getUniformLocation(program, 'u_time');
  const uRes = gl.getUniformLocation(program, 'u_res');
  const uColor1 = gl.getUniformLocation(program, 'u_color1');
  const uColor2 = gl.getUniformLocation(program, 'u_color2');
  const uFreq = gl.getUniformLocation(program, 'u_frequency');
  const uIntensity = gl.getUniformLocation(program, 'u_intensity');
  const uComplexity = gl.getUniformLocation(program, 'u_complexity');
  const uTransparent = gl.getUniformLocation(program, 'u_transparent');

  const c1 = hexToRgbNorm(options.color1);
  const c2 = hexToRgbNorm(options.color2);
  gl.uniform3f(uColor1, c1[0], c1[1], c1[2]);
  gl.uniform3f(uColor2, c2[0], c2[1], c2[2]);
  gl.uniform1f(uFreq, options.frequency);
  gl.uniform1f(uIntensity, options.intensity);
  gl.uniform1f(uComplexity, options.complexity);
  gl.uniform1f(uTransparent, options.transparent ? 1.0 : 0.0);

  const updateSize = () => {
    const hCss = Math.max(1, sidebar.scrollHeight);
    const wCss = Math.max(1, sidebar.clientWidth);
    const dpr = window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.floor(wCss * dpr));
    const h = Math.max(1, Math.floor(hCss * dpr));
    layer.style.height = hCss + 'px';
    if(canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
    paint(performance.now());
  };

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = performance.now();
  let rafId = 0;

  function paint(now){
    const elapsed = ((now - start) / 1000) * options.speed * 3.2;
    gl.uniform1f(uTime, elapsed);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function loop(now){
    paint(now);
    rafId = window.requestAnimationFrame(loop);
  }

  updateSize();
  if(!reduceMotion) rafId = window.requestAnimationFrame(loop);

  const ro = new ResizeObserver(updateSize);
  ro.observe(sidebar);

  const onVisibility = () => {
    if(reduceMotion) return;
    if(document.visibilityState === 'visible'){
      if(!rafId) rafId = window.requestAnimationFrame(loop);
    }else if(rafId){
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };
  document.addEventListener('visibilitychange', onVisibility);

  window.__safeSidebarWavesCleanup = () => {
    if(rafId) window.cancelAnimationFrame(rafId);
    rafId = 0;
    ro.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    gl.deleteBuffer(buf);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteProgram(program);
  };
}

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
const SCREENS = ['idle','checkin','scan','result','report','form','reflexe','dash','calib'];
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
/* la simulation remplace le direct : une ouverture caméra en retard ne doit pas reprendre la main */
let simMode = false;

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

/* la page détection s'ouvre dans la borne ; la quitter la décharge et coupe la caméra */
const CALIB_CSS = `
  .bar .icon-btn { display: none; }
  body { background: radial-gradient(65% 45% at 15% 0%, rgba(96,165,250,.42), transparent 65%), linear-gradient(180deg, #edf5ff 0%, #d6e8fd 100%); }
  .stage { background: radial-gradient(120% 95% at 50% 8%, #cfe2fd 0%, #a6c8f7 78%); }
`;
const CALIB_DARK_CSS = `
  html { filter: invert(.93) hue-rotate(180deg); background: #f3f6fc; min-height: 100%; }
  video { filter: invert(1) hue-rotate(180deg); }
`;

function styleCalib(){
  const frame = $('#calib-frame');
  const doc = frame && frame.contentDocument;
  if(!doc || !doc.head) return;
  let style = doc.getElementById('amq-embed');
  if(!style){
    style = doc.createElement('style');
    style.id = 'amq-embed';
    doc.head.appendChild(style);
  }
  style.textContent = CALIB_CSS + (document.documentElement.dataset.theme === 'dark' ? CALIB_DARK_CSS : '');
}

function syncCalib(open){
  const frame = $('#calib-frame');
  if(!frame) return;
  if(open){
    frame.onload = styleCalib;
    frame.src = '/camera/index.html';
  }else if(frame.getAttribute('src')){
    frame.onload = null;
    frame.removeAttribute('src');
    frame.replaceWith(frame.cloneNode(false));
  }
}

function go(id){
  clearScan();
  closeMobileSidebar();
  current = id;
  document.documentElement.dataset.screen = id;
  document.documentElement.dataset.skin = (id === 'reflexe' || id === 'report' || id === 'form') ? 'rx' : '';
  SCREENS.forEach(s => {
    const el = $('#s-' + s);
    if(el) el.classList.toggle('on', s === id);
  });
  syncZone();
  syncNav(id);
  if(id === 'idle') renderIdle();
  if(id === 'checkin') renderPeople();
  syncCalib(id === 'calib');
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
    if(current !== 'idle' && current !== 'scan' && current !== 'calib') go('idle');
  }, 100000);
}

/* ===================== horloge ===================== */
function tick(){
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  $$('[data-clock]').forEach(el => { el.textContent = hh + ':' + mm; });
  const date = d.toLocaleDateString(uiLocale(), { weekday:'long', day:'numeric', month:'long' });
  $$('[data-date]').forEach(el => { el.textContent = date; });
  const dateFull = d.toLocaleDateString(uiLocale(), { weekday:'long', day:'numeric', month:'long', year:'numeric' });
  $$('[data-date-full]').forEach(el => { el.textContent = dateFull; });
}

/* ===================== rappel du jour ===================== */
function tipDayKey(d = new Date()){
  const p = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}

function tipOfDay(){
  const d = new Date();
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const pool = DAILY_TIPS.filter(t => !t.zones || t.zones.includes(state.zone));
  return pool[day % pool.length];
}

function weekStrip(){
  const out = [];
  for(let i = 6; i >= 0; i--){
    const d = new Date();
    d.setDate(d.getDate() - i);
    out.push({
      l: d.toLocaleDateString(uiLocale(), { weekday:'narrow' }),
      read: !!state.tips[tipDayKey(d)],
      today: i === 0
    });
  }
  return out;
}

/* jours lus d’affilée, en comptant la veille si aujourd’hui n’est pas encore lu */
function tipStreak(){
  let n = 0;
  const d = new Date();
  if(!state.tips[tipDayKey(d)]) d.setDate(d.getDate() - 1);
  while(state.tips[tipDayKey(d)]){
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

function renderTipCard(){
  const t = tipOfDay();
  const read = state.tips[tipDayKey()];
  const kicker = $('#tip-kicker');
  if(!kicker) return;
  kicker.textContent = t.theme;
  $('#tip-line').textContent = t.text;
  const st = $('#tip-state');
  st.textContent = read ? 'Lu' : 'Lire';
  st.classList.toggle('read', !!read);
}

function renderTipSheet(){
  const t = tipOfDay();
  const read = state.tips[tipDayKey()];
  const n = tipStreak();

  $('#tip-date').textContent =
    new Date().toLocaleDateString(uiLocale(), { weekday:'long', day:'numeric', month:'long' }) +
    ' · ' + currentZone().name;
  $('#tip-theme').textContent = t.theme;
  $('#tip-text').textContent = t.text;
  $('#tip-why').textContent = t.why;
  $('#tip-streak').textContent = n ? 'Série : ' + n + ' jour' + (n > 1 ? 's' : '') : 'Pas encore de série';
  $('#tip-week').innerHTML = weekStrip().map(d =>
    `<span class="wd${d.read ? ' read' : ''}${d.today ? ' today' : ''}"><i></i><b>${esc(d.l)}</b></span>`).join('');

  const b = $('#tip-read');
  if(read){
    b.textContent = 'Lu aujourd’hui à ' + read;
    b.disabled = true;
  }else{
    b.textContent = 'J’ai lu le rappel';
    b.disabled = false;
  }
}

function openTip(){
  renderTipSheet();
  $('#tip').classList.add('on');
}

function closeTip(){
  $('#tip').classList.remove('on');
}

function markTipRead(){
  const k = tipDayKey();
  if(state.tips[k]) return;
  state.tips[k] = nowTime();
  save();
  renderTipCard();
  renderTipSheet();
  const n = tipStreak();
  toast('Rappel lu · série de ' + n + ' jour' + (n > 1 ? 's' : ''), 'ok');
}

/* ===================== accueil ===================== */
/* les graphiques sont en React (HomeDashboard.tsx) : on leur envoie les données à chaque ouverture */
function renderIdle(){
  renderTipCard();
  syncZone();
  const count = s => state.reports.filter(r => r.status === s).length;
  const gaps = {};
  Object.values(state.fails).forEach(f => Object.entries(f.byPpe || {}).forEach(([k, n]) => { gaps[k] = (gaps[k] || 0) + n; }));
  window.__amaniqHome = {
    checks: state.stats.checks,
    conform: state.stats.conform,
    rate: conformRate(),
    reports: { todo: count('À traiter'), doing: count('En cours'), done: count('Traité') },
    zones: ZONES.map(z => ({ name: z.name, rate: state.zoneConf[z.id], now: z.id === state.zone })),
    formed: Object.keys(state.formations).length,
    people: PEOPLE.length,
    recent: state.reports.slice(0, 6).map(r => ({ id: r.id, cat: r.cat, zone: zoneName(r.zone), sev: r.sev, at: r.at, status: r.status })),
    ppeGaps: Object.entries(gaps).map(([k, n]) => ({ name: PPE[k] || k, count: n })).sort((x, y) => y.count - x.count)
  };
  window.dispatchEvent(new CustomEvent('amaniq:home'));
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

  /* La zone décide des EPI vérifiés. On affiche le cadre qui correspond au
     verdict courant, pour que les cadres en direct annoncent le même résultat
     que les bulles de contrôle et que l'écran final. */
  const z = currentZone();
  const out = detections.filter(d => d.i === 5);
  const paintVerdict = (verdict, okId, badId) => {
    if(verdict === null) return;
    const id = verdict ? okId : badId;
    const d = detections.filter(x => x.i === id).sort((a, b) => b.score - a.score)[0];
    if(d) out.push(d);
  };
  if(z.ppe.includes('casque')) paintVerdict(liveHelmetVerdict, 0, 2);
  if(z.ppe.includes('gilet')) paintVerdict(liveVestVerdict, 7, 4);

  const relevant = out.sort((a, b) => b.score - a.score).slice(0, 5);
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

async function startLiveCamera(){
  liveScanVideo = $('#scan-video');

  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    $('#cam-status').textContent = 'Caméra indisponible sur ce navigateur.';
    setAiPill('Caméra indisponible', 'bad');
    setAiReadout('Caméra non détectée', 'Utilisez le bouton Simuler pour tester le parcours.', 'bad');
    return;
  }
  if(!window.isSecureContext){
    $('#cam-status').textContent = 'La caméra nécessite HTTPS ou localhost.';
    setAiPill('Contexte non sécurisé', 'bad');
    return;
  }

  $('#cam-status').textContent = 'Ouverture de la caméra et du modèle IA…';
  setAiPill('Demande caméra…', '');

  try{
    liveScanStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal:'user' }, width: { ideal:1280 }, height: { ideal:720 } },
      audio: false
    });
    if(current !== 'scan' || simMode){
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
    if(current !== 'scan' || simMode) return;

    if(!ok){
      $('#cam-status').textContent = 'Caméra active · modèle IA indisponible (mode manuel)';
      setAiPill('IA indisponible', 'bad');
      setAiReadout('Modèle IA non chargé', 'Vous pouvez valider manuellement ou simuler le contrôle.', 'bad');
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

      /* EPI sans classe dans le modèle : jamais vert, ils restent en attente */
      z.ppe.forEach(k => {
        if(k === 'casque' || k === 'gilet') return;
        setCheckItem(k, 'wait', 'En attente');
      });

      if(liveHelmetVerdict){
        liveSteadyCount++;
        const remaining = Math.max(0, Math.ceil((18 - liveSteadyCount) * 0.21));
        /* la pastille ne répète pas le texte du cadre : verdict seul */
        setAiPill('Conforme', 'ready');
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
        setAiPill('Non conforme', 'bad');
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
      setAiPill('Personne détectée', '');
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

    /* dessin après les verdicts : les cadres collent aux bulles */
    renderBoundingBoxes(detections, vw, vh);
  }catch(error){
    $('#cam-status').textContent = 'Caméra active · erreur temporaire de détection';
  }finally{
    liveScanBusy = false;
  }
}

function finishCurrentScan(){
  if(current !== 'scan') return;
  const z = currentZone();
  const fails = [];
  if(liveHelmetVerdict === false && z.ppe.includes('casque')) fails.push('casque');
  if(liveVestVerdict === false && z.ppe.includes('gilet')) fails.push('gilet');
  finishScan(fails);
}

/* photos de démonstration : le modèle IA juge la photo choisie */
const SIM_PHOTOS = {
  pass: [
    { src:'/assets/sim-pass-1.jpg', alt:'Ouvrier en tenue complète : casque et gilet', expectFail:false },
    { src:'/assets/sim-pass-2.jpg', alt:'Ouvrier avec casque, gilet et lunettes de protection', expectFail:false },
    { src:'/assets/sim-pass-3.jpg', alt:'Ouvrier avec casque orange et gilet jaune', expectFail:false },
    { src:'/assets/sim-pass-4.jpg', alt:'Ouvrier en casque, gilet et chaussures de sécurité', expectFail:false }
  ],
  fail: [
    { src:'/assets/sim-fail-1.jpg', alt:'Personne en atelier, sans casque ni gilet', expectFail:true },
    { src:'/assets/sim-fail-3.jpg', alt:'Personne en chemise, sans casque ni gilet', expectFail:true }
  ]
};

/* sac mélangé : chaque photo passe une fois avant de revenir,
   et jamais deux fois la même photo de suite */
let simBag = [];
let simBagMode = '';
let simLastSrc = '';

function simPool(mode){
  return mode === 'ok' ? SIM_PHOTOS.pass
    : mode === 'fail' ? SIM_PHOTOS.fail
    : SIM_PHOTOS.pass.concat(SIM_PHOTOS.fail);
}

function pickSimPhoto(){
  const mode = state.cam;
  if(mode !== simBagMode){
    simBagMode = mode;
    simBag = [];
  }
  if(!simBag.length){
    simBag = simPool(mode).slice();
    for(let i = simBag.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = simBag[i];
      simBag[i] = simBag[j];
      simBag[j] = tmp;
    }
    const last = simBag.length - 1;
    if(simBag.length > 1 && simBag[last].src === simLastSrc){
      const tmp = simBag[last];
      simBag[last] = simBag[last - 1];
      simBag[last - 1] = tmp;
    }
  }
  const pick = simBag.pop();
  simLastSrc = pick.src;
  return pick;
}

function showSimPhoto(pick){
  const img = $('#scan-photo');
  const view = $('#cam-view');
  if(!img || !view || !pick) return;
  img.src = pick.src;
  img.alt = pick.alt;
  view.classList.remove('live');
  view.classList.add('photo');
  const boxes = $('#scan-boxes');
  if(boxes) boxes.innerHTML = '';
}

function hideSimPhoto(){
  const img = $('#scan-photo');
  const view = $('#cam-view');
  if(view) view.classList.remove('photo');
  if(img) img.removeAttribute('src');
}

/* verdict à partir des classes du modèle : casque 0, sans casque 2, sans gilet 4, gilet 7 */
function verdictFromPhoto(detections, z){
  const best = i => (detections || []).filter(d => d.i === i).sort((a, b) => b.score - a.score)[0];
  const helmet = best(0), noHelmet = best(2), vest = best(7), noVest = best(4);
  const helmetOk = !!helmet && (!noHelmet || helmet.score >= noHelmet.score);
  const vestOk = !!vest && (!noVest || vest.score >= noVest.score);
  /* tous les EPI de la zone reconnus manquants sur la photo */
  const fails = [];
  if(!helmetOk && z.ppe.includes('casque')) fails.push('casque');
  if(!vestOk && z.ppe.includes('gilet')) fails.push('gilet');
  return { fails, helmet };
}

async function simulateScan(){
  const z = currentZone();
  const items = $$('#checks .check');
  /* la simulation remplace le direct : on coupe la caméra et ses détections */
  simMode = true;
  clearScan();

  const pick = pickSimPhoto();
  showSimPhoto(pick);
  setAiPill('Simulation', '');
  setAiReadout('Contrôle simulé', 'Analyse de la photo par le modèle IA local…');
  $('#cam-status').textContent = 'Simulation du contrôle EPI…';

  /* attendre la photo sans bloquer : img.decode() peut ne jamais répondre */
  const img = $('#scan-photo');
  if(img && !img.complete){
    await new Promise(resolve => {
      const done = () => {
        img.removeEventListener('load', done);
        img.removeEventListener('error', done);
        resolve();
      };
      img.addEventListener('load', done);
      img.addEventListener('error', done);
      setTimeout(done, 1500);
    });
  }

  const ready = await ensureLiveAi();
  if(current !== 'scan') return;

  let failKeys = [];
  const detections = (ready && window.AI && window.AI.ready && img && img.naturalWidth)
    ? await window.AI.detect(img, img.naturalWidth, img.naturalHeight, 0.35)
    : [];
  if(current !== 'scan') return;

  if(ready && window.AI && window.AI.ready){
    const verdict = verdictFromPhoto(detections, z);
    failKeys = verdict.fails;
    const pct = Math.round(((verdict.helmet && verdict.helmet.score) || 0) * 100);
    if(failKeys.length){
      setAiPill('Photo non conforme', 'bad');
      setAiReadout('Équipement manquant détecté sur la photo', 'EPI de zone non reconnu : le contrôle sera refusé.', 'bad');
    }else{
      setAiPill(pct ? `Casque · ${pct} %` : 'Photo conforme', 'ready');
      setAiReadout('Photo conforme', 'Casque et gilet reconnus par le modèle sur la photo.', 'ok');
    }
  }else{
    /* modèle indisponible : on garde la démo jouable, photo et résultat restent liés */
    if(pick.expectFail){
      failKeys = [z.ppe.includes('casque') ? 'casque' : z.ppe[z.ppe.length - 1]];
    }
    setAiPill('Modèle IA indisponible', 'bad');
    setAiReadout('Modèle IA non chargé', 'Résultat tiré de la photo, sans analyse du modèle.', 'bad');
  }

  items.forEach((li, i) => {
    scanTimers.push(setTimeout(() => {
      if(current !== 'scan') return;
      paintCheck(li, failKeys);
    }, 320 + i * 380));
  });

  scanTimers.push(setTimeout(() => {
    if(current !== 'scan') return;
    finishScan(failKeys);
  }, 550 + items.length * 380));
}

function startScan(){
  const z = currentZone();
  const w = state.worker;
  simMode = false;
  hideSimPhoto();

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

function paintCheck(li, fails){
  const k = li.dataset.k;
  const bad = fails.includes(k);
  const checked = ppeChecked(k);
  setCheckItem(k, bad ? 'bad' : checked ? 'ok' : 'wait',
    bad ? 'Manquant' : checked ? 'OK' : 'Non vérifié');
}

function ppePills(z, fails){
  return z.ppe.map(k => fails.includes(k)
    ? `<span class="pill bad">${PPE[k]}</span>`
    : ppeChecked(k)
      ? `<span class="pill">${PPE[k]}</span>`
      : `<span class="pill wait">${PPE[k]}<i>Non vérifié</i></span>`).join('');
}

function finishScan(fails){
  const z = currentZone();
  const w = state.worker || { id:'0000', name:'Visiteur' };
  fails = fails || [];

  /* quand le contrôle se termine, les bulles prennent le résultat final */
  $$('#checks .check').forEach(li => paintCheck(li, fails));

  state.stats.checks += 1;

  if(fails.length){
    state.reports.unshift({
      id:'S-' + String(state.seq++).padStart(3, '0'),
      cat:'EPI manquant — ' + fails.map(k => PPE[k]).join(' + '),
      zone:z.id, sev:'Moyen', at:nowTime(), status:'À traiter', by:w.id
    });
    if(w.id && w.id !== '0000'){
      const f = state.fails[w.id] || (state.fails[w.id] = { count:0, byPpe:{} });
      f.count += 1;
      fails.forEach(k => { f.byPpe[k] = (f.byPpe[k] || 0) + 1; });
    }
    state.streak = 0;
    save();
    showFail(fails);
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
    <div class="pills">${ppePills(z, [])}</div>
    <div class="pts">+${pts} points${state.streak >= 3 ? '<span>série de ' + state.streak + '</span>' : ''}</div>
    ${rank ? `<p class="muted small">${rank.pos}<sup>${rank.pos === 1 ? 'er' : 'e'}</sup> de la semaine · ${state.scores[w.id].pts} points</p>` : ''}
    <div class="actions">
      <button class="btn btn-primary" id="btn-done">Terminer</button>
    </div>`;
  $('#btn-done').onclick = () => go('idle');
}

function showFail(fails){
  const z = currentZone();
  fails = fails || [];
  const needTraining = state.worker && state.worker.id !== '0000' &&
    trainingStatus(state.worker).state === 'need';

  $('#result').className = 'result fail';
  $('#result').innerHTML = `
    <div class="badge-ico"><svg><use href="#i-x"/></svg></div>
    <p class="eyebrow">Contrôle terminé · ${nowTime()}</p>
    <h1>EPI manquant</h1>
    <p class="muted">${fails.map(k => `<span>${PPE[k]}</span>`).join(' · ')} · ${esc(z.name)}</p>
    <div class="pills">${ppePills(z, fails)}</div>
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

  $('#btn-fix').onclick = () => go('scan');
  $('#btn-signal').onclick = () => go('report');
  $('#btn-quit').onclick = () => go('idle');
  if($('#btn-train')) $('#btn-train').onclick = () => openForm(state.worker.id);
}

/* ===================== signalement ===================== */
let pick = { cat:null, sev:'Moyen' };

const RX_CAT_ICO = { sol:['droplets','hygiene'], elec:['zap','chute'], machine:['cog','machine'], chim:['flask-conical','chim'], epi:['hard-hat','epi'], autre:['circle-help','manut'] };

function renderReport(){
  pick = { cat:null, sev:'Moyen' };
  syncZone();
  $('#report-who').textContent = state.worker ? state.worker.name : 'Visiteur';

  $('#cats').innerHTML = CATS.map(c => `
    <button class="rp-cat cat-${RX_CAT_ICO[c.id][1]}" data-cat="${c.id}"><span class="rx-inline-ico">${rxIco(RX_CAT_ICO[c.id][0])}</span>${c.n}<small>${c.s}</small></button>`).join('');

  $('#sev').innerHTML = SEV.map(s => `
    <button class="${s.c}${s.id === 'Moyen' ? ' sel' : ''}" data-sev="${s.id}"><i></i>${s.id}</button>`).join('');
}

function selectCat(id){
  pick.cat = id;
  $$('#cats [data-cat]').forEach(b => b.classList.toggle('sel', b.dataset.cat === id));
}

function selectSev(id){
  pick.sev = id;
  $$('#sev [data-sev]').forEach(b => b.classList.toggle('sel', b.dataset.sev === id));
}

function sendReport(){
  if(!pick.cat){     toast('Choisissez d’abord un type de risque', 'warn'); return; }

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
  formState = { worker:person, module:moduleFor(person), answers:{}, step:0 };
  state.worker = person;
  save();
  go('form');
}

function renderForm(){
  if(!formState){
    const p = state.worker || PEOPLE[0];
    formState = { worker:p, module:moduleFor(p), answers:{}, step:0 };
  }
  const { worker, module } = formState;
  const f = state.fails[worker.id];
  const done = state.formations[worker.id];

  $('#form-who').textContent = worker.name + ' · ' + worker.id;
  $('#form-why').textContent = done ? 'Déjà formé à ' + done.at
    : f && f.count >= TRAIN_AT ? f.count + ' non-conformités ce mois'
    : f && f.count ? f.count + ' non-conformité' + (f.count > 1 ? 's' : '')
    : 'Prévention';
  $('#form-ppe').textContent = PPE[module.id];
  $('#form-count').textContent = module.quiz.length + ' questions';
  renderFormStep();
}

/* une étape à la fois : 0 = module (simulation), 1..n = questions du QCM */
function renderFormStep(){
  const { module, answers, step } = formState;
  const n = module.quiz.length;

  $('#fq-step').textContent = step === 0 ? module.title : 'Question ' + step + ' sur ' + n;
  $('#fq-count').textContent = step === 0 ? 'QCM de ' + n + ' questions' : formAnsweredCount() + ' réponse' + (formAnsweredCount() > 1 ? 's' : '');
  const pct = Math.round(step / n * 100);
  $('#fq-fill').style.width = pct + '%';
  $('#fq-bar').setAttribute('aria-valuenow', pct);

  if(step === 0){
    $('#fq-stage').innerHTML = `
      <div class="fq-intro">
        <h1 class="fq-title">${esc(module.title)}</h1>
        <div class="sim-video">
          <span class="sim-tag"><i class="rec"></i> Simulation</span>
          <svg class="sim-worker"><use href="#i-worker"/></svg>
          <span class="sim-impact"></span>
          <p>${esc(module.video)}</p>
        </div>
        <p class="fq-why">${esc(module.why)}</p>
      </div>`;
  }else{
    const q = module.quiz[step - 1];
    $('#fq-stage').innerHTML = `
      <div class="fq-q">
        <h2 class="fq-qtext">${esc(q.q)}</h2>
        <div class="fq-opts">
          ${q.a.map((a, oi) => `<button class="fq-opt${answers[step - 1] === oi ? ' sel' : ''}" data-o="${oi}" aria-pressed="${answers[step - 1] === oi}"><span class="fq-letter">${'ABCD'[oi]}</span><span class="fq-opt-txt">${esc(a)}</span></button>`).join('')}
        </div>
      </div>`;
  }

  $('#fq-prev').hidden = step === 0;
  const next = $('#btn-quiz');
  next.textContent = step === 0 ? 'Commencer le QCM' : step < n ? 'Question suivante' : 'Valider mes réponses';
  next.disabled = step > 0 && answers[step - 1] == null;
}

function formAnsweredCount(){
  return Object.keys(formState.answers).length;
}

function formNext(){
  if(!formState) return;
  const n = formState.module.quiz.length;
  if(formState.step === 0){ formState.step = 1; renderFormStep(); return; }
  if(formState.answers[formState.step - 1] == null){ toast('Choisissez une réponse', 'warn'); return; }
  if(formState.step < n){ formState.step += 1; renderFormStep(); return; }
  submitQuiz();
}

function formPrev(){
  if(!formState || formState.step === 0) return;
  formState.step -= 1;
  renderFormStep();
}

function submitQuiz(){
  if(!formState) return;
  const qs = formState.module.quiz;
  if(qs.some((q, i) => formState.answers[i] == null)){     toast('Répondez à toutes les questions', 'warn'); return; }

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
  const { worker, module, answers } = formState;
  const pct = Math.round(ok / total * 100);
  const recap = module.quiz.map((q, i) => {
    const good = answers[i] === q.ok;
    return `<li class="fr-item ${good ? 'good' : 'bad'}">
      <span class="fr-mark"><svg><use href="#${good ? 'i-check' : 'i-x'}"/></svg></span>
      <span class="fr-txt">
        <span class="fr-q">${esc(q.q)}</span>
        ${good ? '' : `<span class="fr-a">Bonne réponse : ${esc(q.a[q.ok])}</span>`}
      </span>
    </li>`;
  }).join('');

  $('#result').className = 'result form-result ' + (pass ? 'pass' : 'fail');
  $('#result').innerHTML = `
    <div class="fr-ring" style="--p:${pct}" role="img" aria-label="${ok} bonnes réponses sur ${total}">
      <b>${ok}<small>/${total}</small></b>
    </div>
    <p class="fr-status">${pass ? 'Formation validée' : 'QCM à revoir'} · ${nowTime()}</p>
    <h1>${pass ? 'Module terminé' : 'Pas encore'}</h1>
    <p class="muted">${esc(worker.name)} · ${esc(module.title)}</p>
    <ul class="fr-recap">${recap}</ul>
    ${pass
      ? `<div class="fr-pts">+50 points</div><p class="muted small">La formation est enregistrée. Le responsable HSE la voit dans le pilotage.</p>`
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
    $('#btn-again').onclick = () => { formState.answers = {}; formState.step = 0; go('form'); };
    $('#btn-quit2').onclick = () => go('idle');
  }
}

/* ===================== Réflexe Sécurité (v2 · design système Accueil) ===================== */
let reflexeCatFilter = 'all';
let reflexeMode = 'collab';
let reflexeSel = null;            /* réponse choisie avant validation */
const reflexeOpen = new Set();    /* conseils dépliés ("Lire la suite") */

const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const reflexeCatInfo = id => REFLEXE_CATS.find(c => c.id === id) || REFLEXE_CATS[0];

/* petit traducteur local pour les nouveaux libellés (le reste passe par SafeI18n) */
const rxT = (fr, en) => (/^en/i.test(uiLocale()) ? en : fr);

/* icônes Lucide inline (mêmes tracés que lucide-react) */
const RX_ICONS = {
  'circle-help':'<circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" />',
  'siren':'<path d="M7 18v-6a5 5 0 1 1 10 0v6" /><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z" /><path d="M21 12h1" /><path d="M18.5 4.5 18 5" /><path d="M2 12h1" /><path d="M12 2v1" /><path d="m4.929 4.929.707.707" /><path d="M12 12v6" />',
  'send':'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /><path d="m21.854 2.147-10.94 10.939" />',
  'droplets':'<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" /><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />',
  'zap':'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />',
  'shield-check':'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" />',
  'hard-hat':'<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" /><path d="M14 6a6 6 0 0 1 6 6v3" /><path d="M4 15v-3a6 6 0 0 1 6-6" /><rect x="2" y="15" width="20" height="4" rx="1" />',
  'cog':'<path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" /><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /><path d="M12 2v2" /><path d="M12 22v-2" /><path d="m17 20.66-1-1.73" /><path d="M11 10.27 7 3.34" /><path d="m20.66 17-1.73-1" /><path d="m3.34 7 1.73 1" /><path d="M14 12h8" /><path d="M2 12h2" /><path d="m20.66 7-1.73 1" /><path d="m3.34 17 1.73-1" /><path d="m17 3.34-1 1.73" /><path d="m11 13.73-4 6.93" />',
  'package':'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /><path d="M12 22V12" /><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7" /><path d="m7.5 4.27 9 5.15" />',
  'triangle-alert':'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" />',
  'droplets':'<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" /><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />',
  'flask-conical':'<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /><path d="M6.453 15h11.094" /><path d="M8.5 2h7" />',
  'clipboard-check':'<rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="m9 14 2 2 4-4" />',
  'graduation-cap':'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
  'circle-check-big':'<path d="M21.801 10A10 10 0 1 1 17 3.335" /><path d="m9 11 3 3L22 4" />',
  'circle-x':'<circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" />',
  'check':'<path d="M20 6 9 17l-5-5" />',
  'calendar-days':'<path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /><path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" /><path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" />',
  'map-pin':'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" />',
  'sun':'<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />',
  'moon':'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />',
  'trophy':'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />',
  'flame':'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />',
  'target':'<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />',
  'sparkles':'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /><path d="M20 3v4" /><path d="M22 5h-4" /><path d="M4 17v2" /><path d="M5 18H3" />',
  'award':'<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" /><circle cx="12" cy="8" r="6" />',
  'history':'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" />',
  'badge-check':'<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" /><path d="m9 12 2 2 4-4" />',
  'arrow-right':'<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  'chevron-down':'<path d="m6 9 6 6 6-6" />',
  'lightbulb':'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" />',
  'book-open-check':'<path d="M12 21V7" /><path d="m16 12 2 2 4-4" /><path d="M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3" />',
  'user-round':'<circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" />',
  'zap':'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />',
  'trending-up':'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />',
};

const rxIco = (name, cls) =>
  `<svg class="rx-i${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${RX_ICONS[name] || ''}</svg>`;
const REDUCED_MOTION = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

/* ---------- thème clair / sombre ---------- */
const RX_THEME_KEY = 'amaniq-theme';
function rxGetTheme(){
  try{ return localStorage.getItem(RX_THEME_KEY) === 'dark' ? 'dark' : 'light'; }catch(e){ return 'light'; }
}
function rxApplyTheme(t){
  document.documentElement.dataset.theme = t;
  try{ localStorage.setItem(RX_THEME_KEY, t); }catch(e){}
  const ico = $('#amq-theme-ico');
  if(ico) ico.innerHTML = rxIco(t === 'dark' ? 'sun' : 'moon');
  const btn = $('#amq-theme');
  if(btn) btn.setAttribute('aria-label', t === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre');
}
document.documentElement.dataset.theme = rxGetTheme();

/* ---------- compteur animé ---------- */
function rxCountUp(root){
  $$('[data-rx-count]', root).forEach(el => {
    const to = Number(el.dataset.rxCount) || 0;
    if(REDUCED_MOTION() || to === 0){ el.textContent = to; return; }
    const t0 = performance.now();
    const run = now => {
      const p = Math.min(1, (now - t0) / 900);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if(p < 1) requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
  });
}

/* données de démonstration : 6 jours passés pour remplir la progression */
function seedReflexeDemo(){
  if(state.reflexeSeeded) return;
  state.reflexeSeeded = true;
  const z = ZONES[0].id;
  const pat = [1,1,1,1,0,1];
  for(let i = 1; i <= 6; i++){
    const d = new Date(); d.setDate(d.getDate() - i);
    const k = dayKey(d);
    PEOPLE.forEach((p, pi) => {
      if(pat[(i + pi) % 6]) state.reflexeAckByDate[`${k}:${p.id}:${z}`] = 'rx-' + (1 + (i + pi) % 8);
    });
    if(i !== 5){
      const q = selectDailyQuiz(k);
      state.reflexeQuizByDate[k] = (i === 3) ? (q.ok + 1) % q.options.length : q.ok;
    }
  }
  save();
}

function ensureReflexeState(){
  if(!Array.isArray(state.reflexeTips) || !state.reflexeTips.length){
    state.reflexeTips = JSON.parse(JSON.stringify(REFLEXE_SEED_TIPS));
  }
  if(!Array.isArray(state.reflexeHistory)) state.reflexeHistory = [];
  if(!state.reflexeAckByDate) state.reflexeAckByDate = {};
  if(!state.reflexeQuizByDate) state.reflexeQuizByDate = {};
  seedReflexeDemo();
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
  syncZone();
  $$('[data-rx-ico]').forEach(el => { el.innerHTML = rxIco(el.dataset.rxIco); });
  rxApplyTheme(rxGetTheme());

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
  renderReflexeProgress();
}

/* ---------- B · conseil du jour ---------- */
function renderReflexeDaily(w){
  const z = currentZone();
  const key = todayKey();
  const ackKey = `${key}:${w.id}:${z.id}`;
  const tip = selectDailyReflexeTip(key, z.id, w.team);
  const cat = reflexeCatInfo(tip.cat);
  const acked = !!state.reflexeAckByDate[ackKey];

  $('#reflexe-daily-card').className = `rx-card rx-daily cat-${cat.id}`;
  $('#reflexe-daily-card').innerHTML = `
    <div class="rx-daily-top">
      <div class="rx-daily-meta">
        <div class="rx-badges">
          <span class="rx-pill cat">${rxIco(cat.icon)}${esc(cat.label)}</span>
        </div>
      </div>
      <span class="rx-picto" aria-hidden="true">${rxIco(cat.icon)}</span>
    </div>
    <h2 class="rx-daily-title">${esc(tip.title)}</h2>
    <p class="rx-daily-body">${esc(tip.body)}</p>
    <div class="rx-daily-foot">
      <button class="rx-btn primary lg${acked ? ' done' : ''}" id="btn-reflexe-ack" ${acked ? 'disabled' : ''}>
        ${rxIco(acked ? 'circle-check-big' : 'check')}<span>${acked ? 'Compris · +15 points' : 'J’ai compris'}</span>
      </button>
      <span class="rx-hse">${rxIco('badge-check')}Validé HSE</span>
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
      renderReflexeProgress();
      toast('Réflexe validé · +15 points ajoutés', 'ok');
    };
  }
}

/* ---------- C · quiz interactif ---------- */
function renderReflexeQuiz(){
  const key = todayKey();
  const q = selectDailyQuiz(key);
  const answered = state.reflexeQuizByDate[key];
  const hasAnswer = answered !== undefined && answered !== null;
  const isOk = hasAnswer && answered === q.ok;
  const picked = hasAnswer ? answered : reflexeSel;

  $('#reflexe-quiz-card').innerHTML = `
    <div class="rx-quiz-head">
      <span class="rx-step">Quiz</span>
      <span class="rx-quiz-ico" aria-hidden="true">${rxIco(hasAnswer ? (isOk ? 'trophy' : 'lightbulb') : 'target')}</span>
    </div>
    <h2 class="rx-quiz-q">${esc(q.q)}</h2>
    <div class="rx-opts" role="radiogroup" aria-label="${esc(q.q)}">
      ${q.options.map((opt, idx) => {
        let cls = 'rx-opt';
        let state_ico = '';
        if(hasAnswer){
          if(idx === q.ok){ cls += ' ok'; state_ico = rxIco('circle-check-big'); }
          else if(idx === answered){ cls += ' bad'; state_ico = rxIco('circle-x'); }
          else cls += ' dim';
        }else if(picked === idx){
          cls += ' sel';
        }
        return `<button type="button" class="${cls}" data-rq="${idx}" role="radio" aria-checked="${picked === idx}" ${hasAnswer ? 'disabled' : ''}>
          <span class="rx-letter">${'ABCD'[idx]}</span>
          <span class="rx-opt-t">${esc(opt)}</span>
          <span class="rx-opt-s">${state_ico}</span>
        </button>`;
      }).join('')}
    </div>
    ${hasAnswer
      ? `<div class="rx-feedback ${isOk ? 'ok' : 'bad'}" role="status">
          <span class="rx-fb-ico">${rxIco(isOk ? 'circle-check-big' : 'lightbulb')}</span>
          <div class="rx-fb-txt">
            <b>${isOk ? rxT('Bonne réponse', 'Correct answer') : rxT('À retenir', 'Keep in mind')}</b>
            <p>${esc(q.exp)}</p>
          </div>
          <span class="rx-pts${isOk ? '' : ' none'}">${isOk ? '+10 points' : '0 point'}</span>
        </div>`
      : `<div class="rx-quiz-foot">
          <span class="rx-pts none">+10 pts</span>
          <button type="button" class="rx-btn primary" id="rx-quiz-submit" ${picked === null ? 'disabled' : ''}>${rxIco('check')}<span>${rxT('Valider ma réponse', 'Submit answer')}</span></button>
        </div>`}`;

  if(!hasAnswer){
    $$('#reflexe-quiz-card [data-rq]').forEach(btn => {
      btn.onclick = () => {
        reflexeSel = Number(btn.dataset.rq);
        renderReflexeQuiz();
      };
    });
    const submit = $('#rx-quiz-submit');
    if(submit){
      submit.onclick = () => {
        if(reflexeSel === null) return;
        state.reflexeQuizByDate[key] = reflexeSel;
        if(reflexeSel === q.ok) addPoints(activeReflexeWorker(), 10);
        reflexeSel = null;
        save();
        renderReflexeQuiz();
        renderReflexeProgress();
      };
    }
  }
}

/* ---------- D + E · connaissances et bibliothèque ---------- */
function renderReflexeLibrary(){
  ensureReflexeState();
  const validated = state.reflexeTips.filter(t => t.validated);
  $('#reflexe-cats').innerHTML =
    `<button class="rx-filter${reflexeCatFilter === 'all' ? ' on' : ''}" data-rcat="all" role="tab" aria-selected="${reflexeCatFilter === 'all'}">${rxIco('shield-check')}<span>Toutes (${validated.length})</span></button>` +
    REFLEXE_CATS.map(c => {
      const n = validated.filter(t => t.cat === c.id).length;
      return `<button class="rx-filter cat-${c.id}${reflexeCatFilter === c.id ? ' on' : ''}" data-rcat="${c.id}" role="tab" aria-selected="${reflexeCatFilter === c.id}">${rxIco(c.icon)}<span>${esc(c.label)} (${n})</span></button>`;
    }).join('');

  const list = reflexeCatFilter === 'all'
    ? validated
    : validated.filter(t => t.cat === reflexeCatFilter);

  $('#reflexe-lib-count').textContent = `${list.length} conseil${list.length > 1 ? 's' : ''} validé${list.length > 1 ? 's' : ''}`;
  $('#reflexe-library').innerHTML = list.map((t, i) => {
    const cat = reflexeCatInfo(t.cat);
    const open = reflexeOpen.has(t.id);
    const zoneLabel = !t.zones || t.zones.includes('all')
      ? 'Toutes zones'
      : t.zones.map(zoneName).join(', ');
    return `<article class="rx-tip cat-${cat.id}${open ? ' open' : ''}" style="--d:${Math.min(i, 8) * 45}ms">
      <div class="rx-tip-head">
        <span class="rx-tip-ico">${rxIco(cat.icon)}</span>
        <span class="rx-tip-cat">${esc(cat.label)}</span>
      </div>
      <span class="rx-badge-ok">${rxIco('badge-check')}Validé HSE</span>
      <h3 class="rx-tip-title">${esc(t.title)}</h3>
      <p class="rx-tip-body">${esc(t.body)}</p>
      <div class="rx-tip-foot">
        <span></span>
        <button type="button" class="rx-more" data-rtip="${esc(t.id)}" aria-expanded="${open}">${open ? rxT('Réduire', 'Show less') : rxT('Lire la suite', 'Read more')}${rxIco('chevron-down')}</button>
      </div>
    </article>`;
  }).join('') || `<p class="rx-empty">${rxIco('shield-check')}Aucun conseil validé dans cette catégorie.</p>`;

  $$('#reflexe-cats [data-rcat]').forEach(btn => {
    btn.onclick = () => {
      reflexeCatFilter = btn.dataset.rcat;
      renderReflexeLibrary();
    };
  });
  $$('#reflexe-library [data-rtip]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.rtip;
      if(reflexeOpen.has(id)) reflexeOpen.delete(id); else reflexeOpen.add(id);
      const card = btn.closest('.rx-tip');
      const now = reflexeOpen.has(id);
      card.classList.toggle('open', now);
      btn.setAttribute('aria-expanded', now ? 'true' : 'false');
      btn.firstChild.textContent = now ? rxT('Réduire', 'Show less') : rxT('Lire la suite', 'Read more');
    };
  });
}

/* ---------- F · progression de sensibilisation ---------- */
function rxProgressData(w){
  ensureReflexeState();
  const ackDates = new Set(Object.keys(state.reflexeAckByDate).filter(k => k.split(':')[1] === w.id).map(k => k.split(':')[0]));
  const days = [];
  for(let i = 6; i >= 0; i--){
    const d = new Date();
    d.setDate(d.getDate() - i);
    const k = dayKey(d);
    const qa = state.reflexeQuizByDate[k];
    const answered = qa !== undefined && qa !== null;
    days.push({
      key:k,
      label:d.toLocaleDateString(uiLocale(), { weekday:'short' }).replace('.', '').slice(0, 3),
      tip:ackDates.has(k),
      quiz:answered,
      quizOk:answered && qa === selectDailyQuiz(k).ok,
      today:i === 0
    });
  }
  const quizKeys = Object.keys(state.reflexeQuizByDate).filter(k => state.reflexeQuizByDate[k] !== null && state.reflexeQuizByDate[k] !== undefined);
  const quizOk = quizKeys.filter(k => state.reflexeQuizByDate[k] === selectDailyQuiz(k).ok).length;
  const weekActive = days.filter(d => d.tip || d.quiz).length;
  let streak = 0;
  for(let i = days.length - 1; i >= 0; i--){
    if(days[i].tip || days[i].quiz) streak++;
    else if(i === days.length - 1) continue;   /* aujourd'hui pas encore fait : la série reste en vie */
    else break;
  }
  const pts = (state.scores[w.id] && state.scores[w.id].pts) || 0;
  return {
    days, streak, weekActive, pts,
    tips:ackDates.size,
    weekTips:days.filter(d => d.tip).length,
    quizDone:quizKeys.length,
    quizOk,
    rate:quizKeys.length ? Math.round(quizOk / quizKeys.length * 100) : 0,
    reflexePts:ackDates.size * 15 + quizOk * 10
  };
}

function renderReflexeProgress(){
  const w = activeReflexeWorker();
  const p = rxProgressData(w);
  const R = 46;
  const C = 2 * Math.PI * R;
  const off = C * (1 - p.weekActive / 7);

  const stats = [
    { ico:'clipboard-check', cls:'blue', label:'Conseils lus', v:p.tips, sub:`${p.weekTips} ${rxT('cette semaine', 'this week')}` },
    { ico:'graduation-cap', cls:'sky', label:rxT('Résultats du quiz', 'Quiz results'), v:p.quizOk, of:p.quizDone, sub:`${rxT('Réussite', 'Success')} ${p.rate} %` },
    { ico:'trophy', cls:'teal', label:rxT('Points gagnés', 'Points earned'), v:p.pts, sub:`${p.reflexePts} ${rxT('points Réflexe', 'Reflex points')}` },
    { ico:'flame', cls:'warn', label:rxT('Série en cours', 'Current streak'), v:p.streak, unit:rxT(p.streak > 1 ? 'jours' : 'jour', p.streak > 1 ? 'days' : 'day'), sub:rxT('jours consécutifs actifs', 'consecutive active days') }
  ];

  $('#reflexe-progress').innerHTML = `
    <div class="rx-stats">
      ${stats.map((s, i) => `<article class="rx-card rx-stat ${s.cls}" style="--d:${i * 60}ms">
        <header><span class="rx-kico">${rxIco(s.ico)}</span><h3>${esc(s.label)}</h3></header>
        <div class="rx-kval"><b data-rx-count="${s.v}">${s.v}</b>${s.of !== undefined ? `<span> / ${s.of}</span>` : ''}${s.unit ? `<span> ${esc(s.unit)}</span>` : ''}</div>
      </article>`).join('')}
    </div>
    <article class="rx-card rx-week" style="--d:240ms">
      <div class="rx-card-head">
        <h3 class="rx-title-m" style="margin:0!important">${rxT('Semaine', 'Week')}</h3>
        <span class="rx-legend"><i class="tip"></i>${rxT('Conseil lu', 'Tip read')}<i class="quiz"></i>${rxT('Quiz réussi', 'Quiz passed')}</span>
      </div>
      <div class="rx-week-body">
        <div class="rx-ring" role="img" aria-label="${p.weekActive} / 7">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle class="trk" cx="60" cy="60" r="${R}"></circle>
            <circle class="val" cx="60" cy="60" r="${R}" stroke-dasharray="${C.toFixed(1)}" style="--c:${C.toFixed(1)};--o:${off.toFixed(1)}"></circle>
          </svg>
          <div><b data-rx-count="${p.weekActive}">${p.weekActive}</b><span>/ 7</span></div>
        </div>
        <div class="rx-bars" role="img" aria-label="${rxT('Activité des 7 derniers jours', 'Activity over the last 7 days')}">
          ${p.days.map((d, i) => `<div class="rx-day${d.today ? ' today' : ''}">
            <div class="rx-col">
              <i class="seg quiz${d.quizOk ? ' on' : ''}" style="--i:${i}"></i>
              <i class="seg tip${d.tip ? ' on' : ''}" style="--i:${i}"></i>
            </div>
            <span>${esc(d.label)}</span>
          </div>`).join('')}
        </div>
      </div>
    </article>`;
  rxCountUp($('#reflexe-progress'));
}

function renderReflexeHistory(){
  if(!$('#reflexe-history')) return;
  ensureReflexeState();
  const hist = state.reflexeHistory;
  $('#reflexe-hist-count').textContent = `${hist.length} reçu${hist.length > 1 ? 's' : ''}`;
  $('#reflexe-history').innerHTML = hist.map(h => {
    const cat = reflexeCatInfo(h.cat);
    return `<li class="rx-hist-item cat-${cat.id}">
      <span class="rx-tip-ico">${rxIco(cat.icon)}</span>
      <span class="rx-hist-main">
        <b>${esc(h.title)}</b>
        <small>${esc(cat.label)} · ${esc(zoneName(h.zone))} · ${esc(h.date)}</small>
      </span>
      <span class="rx-badge-ok">${rxIco('check')}Compris</span>
    </li>`;
  }).join('') || `<li class="rx-empty">${rxIco('history')}Aucun conseil consulté pour le moment.</li>`;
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
        <b><span class="rx-inline-ico cat-${cat.id}">${rxIco(cat.icon)}</span>${esc(t.title)}</b>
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
  toast(reopen ? 'Signalement ' + id + ' rouvert' : 'Signalement ' + id + ' traité · boucle fermée', 'ok');
}

function renderDash(){
  const open = state.reports.filter(r => r.status !== 'Traité').length;
  const formed = Object.keys(state.formations).length;

  $('#kpis').innerHTML = [
    { v:state.stats.checks, l:'Contrôles' },
    { v:conformRate() + ' %', l:'Conformité' },
    { v:open, l:'Signalements ouverts' },
    { v:formed + ' / ' + PEOPLE.length, l:'Formations validées' },
    { v:weekStrip().filter(d => d.read).length + ' / 7', l:'Rappels du jour lus' }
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
  const sw = $('#set-aware');
  if(sw) sw.setAttribute('aria-checked', state.aware ? 'true' : 'false');
}

function openDemo(){
  closeMobileSidebar();
  renderDemo();
  $('#demo').classList.add('on');
}

function closeDemo(){
  $('#demo').classList.remove('on');
}

/* ===================== téléphone : mode paysage ===================== */
const PORTRAIT_KEY = 'amaniq-kiosk-portrait-ok';
let rotateMql = null;
let rotateMqlHandler = null;
let rotateResizeHandler = null;

/* vrai seulement sur un téléphone tenu verticalement */
function isPhonePortrait(){
  const w = window.innerWidth;
  const h = window.innerHeight;
  return h > w && w <= 820;
}

function closeRotate(){
  const el = $('#rotate');
  if(el) el.classList.remove('on');
}

function keepPortrait(){
  try{ sessionStorage.setItem(PORTRAIT_KEY, '1'); }catch(e){}
  closeRotate();
}

function showRotateIfNeeded(){
  try{ if(sessionStorage.getItem(PORTRAIT_KEY)) return; }catch(e){}
  if(!isPhonePortrait()) return;
  const el = $('#rotate');
  if(el) el.classList.add('on');
}

/* passage portrait → paysage : la page se ferme seule */
function onRotateViewport(){
  if(!isPhonePortrait()) closeRotate();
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
    closeTip();
    closeDemo();
    if($('#rotate') && $('#rotate').classList.contains('on')) keepPortrait();
    closeMobileSidebar();
  }
}

function wire(){
  $('#btn-menu').onclick = toggleSidebar;
  $('#yt-scrim').onclick = closeMobileSidebar;

  $$('[data-lang]').forEach(btn => {
    btn.onclick = () => { if(window.SafeI18n) window.SafeI18n.set(btn.dataset.lang); };
  });

  $$('#yt-sidebar .yt-item[data-nav]').forEach(btn => {
    btn.onclick = () => {
      const target = btn.dataset.nav;
      if(target === 'form'){ openForm(state.worker && state.worker.id); return; }
      go(target);
    };
  });
  $('#nav-demo').onclick = openDemo;
  if($('#demo-calib')) $('#demo-calib').onclick = e => { e.preventDefault(); closeDemo(); go('calib'); };

  $('#btn-quick-scan').onclick = () => { state.worker = null; go('scan'); };

  $('#btn-scan-validate').onclick = finishCurrentScan;
  $('#btn-scan-retry').onclick = () => startScan();
  $('#btn-scan-sim').onclick = simulateScan;

  $('#fq-stage').addEventListener('click', e => {
    const b = e.target.closest('.fq-opt');
    if(!b || !formState || formState.step === 0) return;
    formState.answers[formState.step - 1] = Number(b.dataset.o);
    $$('#fq-stage .fq-opt').forEach(o => {
      const on = Number(o.dataset.o) === formState.answers[formState.step - 1];
      o.classList.toggle('sel', on);
      o.setAttribute('aria-pressed', on);
    });
    $('#btn-quiz').disabled = false;
    $('#fq-count').textContent = formAnsweredCount() + ' réponse' + (formAnsweredCount() > 1 ? 's' : '');
  });
  $('#btn-quiz').onclick = formNext;
  $('#fq-prev').onclick = formPrev;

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

  $('#amq-theme').onclick = () => { rxApplyTheme(rxGetTheme() === 'dark' ? 'light' : 'dark'); styleCalib(); };
  rxApplyTheme(rxGetTheme());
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
      toast('Conseil modifié', 'ok');
    }else{
      state.reflexeTips.unshift(entry);
      toast('Nouveau conseil ajouté à la bibliothèque', 'ok');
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
        toast(tip.validated ? 'Conseil validé pour diffusion' : 'Conseil mis en pause', tip.validated ? 'ok' : 'warn');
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
      toast('Conseil supprimé', 'warn');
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

  $('#demo-close').onclick = closeDemo;

  $('#set-aware').onclick = () => {
    state.aware = !state.aware;
    save();
    renderDemo();
    if(state.aware) awarenessPing();
  };
  $('#fire-aware').onclick = awarenessPing;

  $('#btn-tip').onclick = openTip;
  $('#tip-close').onclick = closeTip;
  $('#tip-read').onclick = markTipRead;
  $('#tip').addEventListener('click', e => { if(e.target.id === 'tip') closeTip(); });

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

  $('#rotate-keep').onclick = keepPortrait;
  rotateMql = window.matchMedia('(orientation: portrait)');
  rotateMqlHandler = onRotateViewport;
  if(rotateMql.addEventListener) rotateMql.addEventListener('change', rotateMqlHandler);
  else if(rotateMql.addListener) rotateMql.addListener(rotateMqlHandler);
  rotateResizeHandler = onRotateViewport;
  window.addEventListener('resize', rotateResizeHandler);
  window.addEventListener('orientationchange', rotateResizeHandler);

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
document.addEventListener('amaniq:lang', () => {
  tick();
  if(current === 'idle') renderIdle();
  if(current === 'checkin') renderPeople();
  if(current === 'dash') renderDash();
  if(current === 'report') renderReport();
  if(current === 'form') renderForm();
  if(current === 'reflexe') renderReflexe();
  if($('#tip').classList.contains('on')) renderTipSheet();
});

wire();
scheduleAwareness();
initSidebarWaves();
syncSidebarAria();
go('idle');
tick();
showRotateIfNeeded();
const clockInterval = setInterval(tick, 15000);
keepAwake();

window.__safeCleanup = function(){
  delete document.documentElement.dataset.screen;
  delete document.documentElement.dataset.skin;
  if(window.__safeSidebarWavesCleanup) window.__safeSidebarWavesCleanup();
  clearInterval(clockInterval);
  clearTimeout(idleTimer);
  clearTimeout(awareTimer);
  clearScan();
  document.removeEventListener('visibilitychange', onVisibilityChange);
  document.removeEventListener('keydown', onKeyDown);
  window.removeEventListener('resize', syncSidebarAria);
  if(rotateMql && rotateMqlHandler){
    if(rotateMql.removeEventListener) rotateMql.removeEventListener('change', rotateMqlHandler);
    else if(rotateMql.removeListener) rotateMql.removeListener(rotateMqlHandler);
  }
  if(rotateResizeHandler){
    window.removeEventListener('resize', rotateResizeHandler);
    window.removeEventListener('orientationchange', rotateResizeHandler);
  }
  document.removeEventListener('pointerdown', resetIdleTimer);
  document.removeEventListener('keydown', resetIdleTimer);
  document.removeEventListener('pointerdown', ripple);
  if(wakeLock && wakeLock.release) wakeLock.release().catch(() => {});
};
}());
