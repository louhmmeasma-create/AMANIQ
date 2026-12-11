'use strict';

/* =====================================================================
   AMANIQ — Détection de position (page séparée)
   1. La page cherche l'ouverture de la porte dans l'image (bords verticaux
      des montants + linteau), puis pose le cadre dessus.
   2. Le modèle AI local (YOLO11n PPE) repère la classe « Personne ».
   3. Danger seulement si la personne reste dans l'ouverture 2,5 s :
      un passage rapide ne déclenche pas l'alerte.
   ===================================================================== */

(function () {
  const $  = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));

  /* ---------- langue : celle de la borne ---------- */
  const LANGS = { fr:1, en:1, ar:1 };
  let lang = 'fr';
  try {
    const saved = localStorage.getItem('amaniq-kiosk-language');
    if(saved && LANGS[saved]) lang = saved;
  } catch(e) {}

  const T = {
    fr: {
      title:'Détection de position',
      sub:'Danger si une personne entre par la porte',
      camOff:'Caméra arrêtée',
      tapStart:'Touchez « Activer la caméra ».',
      camOn:'Activer la caméra',
      camStop:'Arrêter la caméra',
      camLive:'Caméra · IA',
      detect:'Détecter le cadre',
      detecting:'Analyse de l’image…',
      calib:'Calibrer le cadre',
      calibStop:'Annuler le réglage',
      calibReset:'Cadre par défaut',
      foot:'La page cherche l’ouverture de la porte dans l’image, puis pose le cadre jaune. L’alerte part seulement si le corps entier de la personne est dans l’ouverture : quelqu’un qui passe devant la porte ne la déclenche pas. Aucune image n’est envoyée.',
      doorLbl:'Ouverture de porte',
      doorAuto:'Cadre détecté',
      doorManual:'Cadre manuel',
      bannerTitle:'Danger : personne entre les montants',
      bannerSub:'La personne entre par la porte. Le responsable HSE est prévenu.',
      pos:'Position',
      safe:'Sûr',
      danger:'Danger',
      bigSafe:'Passage libre',
      bigDanger:'Personne dans le passage',
      conf:'Confiance du modèle',
      yes:'Oui',
      no:'Non',
      noteIdle:'Activez la caméra pour surveiller le passage.',
      noteLoading:'Le modèle AI se charge. Il reste sur cette machine (aucune image envoyée).',
      noteEmpty:'Personne devant la caméra. Placez-vous face à la porte.',
      noteSafe:'Personne vue, mais elle ne passe pas par l’ouverture de la porte.',
      noteDanger:'Alerte : la personne entre par la porte.',
      noteCalib:'Faites glisser sur l’image pour dessiner l’ouverture de la porte.',
      log:'Journal',
      clear:'Effacer',
      logCamOn:'Caméra activée · surveillance du passage',
      logCamOff:'Caméra arrêtée',
      logDanger:'Danger : personne entre les montants de porte',
      logSafe:'Passage libre',
      logCalib:'Cadre manuel enregistré',
      logDetected:'Ouverture de porte détectée dans l’image',
      logNotFound:'Ouverture non trouvée · dessinez le cadre à la main',
      logModel:'Modèle AI prêt · YOLO11n PPE',
      logModelFail:'Modèle AI non chargé',
      logNoCam:'Caméra refusée',
      logNoCamSupport:'Caméra non disponible dans ce navigateur',
      logNoFrames:'Pas de réponse de la caméra après 12 s',
      logEmpty:'Aucun événement.'
    },
    en: {
      title:'Position detection',
      sub:'Danger when a person enters through the door',
      camOff:'Camera off',
      tapStart:'Tap “Start camera”.',
      camOn:'Start camera',
      camStop:'Stop camera',
      camLive:'Camera · AI',
      detect:'Find the frame',
      detecting:'Reading the image…',
      calib:'Set the frame by hand',
      calibStop:'Cancel the setting',
      calibReset:'Default frame',
      foot:'The page finds the door opening in the image, then places the yellow frame. The alert starts only when the whole body of the person is inside the opening: someone who walks in front of the door does not trigger it. No image leaves this machine.',
      doorLbl:'Door opening',
      doorAuto:'Frame found',
      doorManual:'Hand frame',
      bannerTitle:'Danger: person between the door frames',
      bannerSub:'The person enters through the door. The HSE manager is alerted.',
      pos:'Position',
      safe:'Safe',
      danger:'Danger',
      bigSafe:'Doorway clear',
      bigDanger:'Person in the doorway',
      conf:'Model confidence',
      yes:'Yes',
      no:'No',
      noteIdle:'Start the camera to watch the doorway.',
      noteLoading:'The AI model is loading. It stays on this machine (no image is sent).',
      noteEmpty:'Nobody in front of the camera. Stand facing the door.',
      noteSafe:'Person seen, but not entering through the door opening.',
      noteDanger:'Alert: the person enters through the door.',
      noteCalib:'Drag on the image to draw the door opening.',
      log:'Log',
      clear:'Clear',
      logCamOn:'Camera on · doorway watched',
      logCamOff:'Camera off',
      logDanger:'Danger: person between the door frames',
      logSafe:'Doorway clear',
      logCalib:'Hand frame saved',
      logDetected:'Door opening found in the image',
      logNotFound:'No opening found · draw the frame by hand',
      logModel:'AI model ready · YOLO11n PPE',
      logModelFail:'AI model not loaded',
      logNoCam:'Camera refused',
      logNoCamSupport:'Camera not available in this browser',
      logNoFrames:'No camera answer after 12 s',
      logEmpty:'No event.'
    },
    ar: {
      title:'اكتشاف الموقع',
      sub:'خطر عندما يدخل شخص من الباب',
      camOff:'الكاميرا متوقفة',
      tapStart:'اضغط « تشغيل الكاميرا ».',
      camOn:'تشغيل الكاميرا',
      camStop:'إيقاف الكاميرا',
      camLive:'كاميرا · ذكاء اصطناعي',
      detect:'اكتشاف الإطار',
      detecting:'تحليل الصورة…',
      calib:'ضبط الإطار يدويًا',
      calibStop:'إلغاء الضبط',
      calibReset:'الإطار الافتراضي',
      foot:'تبحث الصفحة عن فتحة الباب في الصورة، ثم تضع الإطار الأصفر. يبدأ التنبيه فقط إذا كان جسم الشخص كله داخل الفتحة: من يمر أمام الباب لا يفعّله. لا تخرج أي صورة من هذا الجهاز.',
      doorLbl:'فتحة الباب',
      doorAuto:'إطار مكتشف',
      doorManual:'إطار يدوي',
      bannerTitle:'خطر: شخص بين إطاري الباب',
      bannerSub:'الشخص يدخل من الباب. تم إبلاغ مسؤول السلامة.',
      pos:'الموقع',
      safe:'آمن',
      danger:'خطر',
      bigSafe:'الممر خالٍ',
      bigDanger:'شخص في الممر',
      conf:'ثقة النموذج',
      yes:'نعم',
      no:'لا',
      noteIdle:'شغّل الكاميرا لمراقبة الممر.',
      noteLoading:'يجري تحميل نموذج الذكاء الاصطناعي. يبقى على هذا الجهاز (لا تُرسل أي صورة).',
      noteEmpty:'لا أحد أمام الكاميرا. قف مقابل الباب.',
      noteSafe:'تم رؤية شخص، لكنه لا يدخل من فتحة الباب.',
      noteDanger:'تنبيه: الشخص يدخل من الباب.',
      noteCalib:'اسحب على الصورة لرسم فتحة الباب.',
      log:'السجل',
      clear:'مسح',
      logCamOn:'الكاميرا مفعّلة · مراقبة الممر',
      logCamOff:'الكاميرا متوقفة',
      logDanger:'خطر: شخص بين إطاري الباب',
      logSafe:'الممر خالٍ',
      logCalib:'تم حفظ الإطار اليدوي',
      logDetected:'تم العثور على فتحة الباب في الصورة',
      logNotFound:'لم يتم العثور على فتحة · ارسم الإطار يدويًا',
      logModel:'نموذج الذكاء الاصطناعي جاهز · YOLO11n PPE',
      logModelFail:'لم يتم تحميل النموذج',
      logNoCam:'تم رفض الكاميرا',
      logNoCamSupport:'الكاميرا غير متوفرة في هذا المتصفح',
      logNoFrames:'لا رد من الكاميرا بعد 12 ثانية',
      logEmpty:'لا حدث.'
    }
  };
  const t = k => (T[lang] && T[lang][k]) || T.fr[k];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });

  /* ---------- éléments ---------- */
  const stage   = $('#stage');
  const video   = $('#video');
  const frameEl = $('#doorframe');
  const doorLbl = $('#door-lbl');
  const boxesEl = $('#boxes');
  const banner  = $('#banner');
  const verdict = $('#verdict');
  const btnCam  = $('#btn-cam');
  const btnFrame = $('#btn-frame');
  const btnDetect = $('#btn-detect');

  const CONF = 0.35;
  const PERSON_MIN = 0.55;    // en dessous, le modèle se trompe souvent
  const MIN_HEIGHT = 0.30;    // une personne dans l'ouverture est grande dans l'image
  const DETECT_EVERY = 260;   // ms entre deux analyses du modèle
  const HOLD = 1200;          // garde la personne vue pendant ce temps
  const INSIDE_MIN = 0.80;    // part du corps qui doit tenir dans l'ouverture
  const CAM_TIMEOUT = 12000;
  const STORE = 'amaniq-door-frame';

  const DEFAULT_FRAME = { x:0.34, y:0.12, w:0.32, h:0.80 };
  let frame = loadFrame();

  let stream = null;
  let camToken = 0;
  let camOn = false;
  let busy = false;
  let detectAt = 0;
  let runs = 0, fpsT = 0;
  let lastFrameTs = 0;
  let person = null;
  let personAt = 0;
  let danger = false;
  let calibMode = false;
  let drag = null;
  let frameAuto = false;
  let scanTimer = 0;
  const events = [];

  function clamp(v, a, b){ return Math.min(b, Math.max(a, v)); }

  function loadFrame(){
    try {
      const raw = localStorage.getItem(STORE);
      if(raw){
        const s = JSON.parse(raw);
        const f = s.frame || s;
        if(f && [f.x, f.y, f.w, f.h].every(n => typeof n === 'number' && isFinite(n))){
          frameAuto = !!s.auto;
          return { x:clamp(f.x, 0, 1), y:clamp(f.y, 0, 1), w:clamp(f.w, 0.05, 1), h:clamp(f.h, 0.05, 1) };
        }
      }
    } catch(e) {}
    return null;
  }
  function saveFrame(auto){
    frameAuto = !!auto;
    try { localStorage.setItem(STORE, JSON.stringify({ frame, auto:frameAuto })); } catch(e) {}
  }
  function frameHint(){
    if(!frame) return '';
    return frameAuto ? t('doorAuto') : t('doorManual');
  }

  function nowTime(){
    return new Date().toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit', second:'2-digit' });
  }

  function log(text, kind){
    events.unshift({ t:nowTime(), text, kind:kind || '' });
    if(events.length > 8) events.pop();
    renderLog();
  }

  function renderLog(){
    $('#log').innerHTML = events.length
      ? events.map(e => `<li class="${e.kind}"><b>${esc(e.t)}</b><span>${esc(e.text)}</span></li>`).join('')
      : `<li><span>${esc(t('logEmpty'))}</span></li>`;
  }

  function esc(s){
    return String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' })[c]);
  }

  /* ---------- horloge ---------- */
  function tickClock(){
    $('#clock').textContent = new Date().toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' });
  }
  tickClock();
  setInterval(tickClock, 20000);

  /* ---------- modèle AI ---------- */
  function loadModel(){
    $('#cam-state').innerHTML = '<i class="dot"></i> ' + esc(t('noteLoading'));
    if(!window.AI){ log(t('logModelFail'), 'bad'); return; }
    AI.load()
      .then(() => {
        log(t('logModel'), 'ok');
        if(!camOn) $('#cam-state').innerHTML = '<i class="dot ok"></i> ' + esc(t('camOff'));
      })
      .catch(err => log(t('logModelFail') + ' (' + ((err && err.message) || 'erreur') + ')', 'bad'));
  }

  /* ---------- géométrie image -> écran ---------- */
  function videoRect(){
    const vw = video.videoWidth || 640, vh = video.videoHeight || 360;
    const sw = stage.clientWidth, sh = stage.clientHeight;
    const s = Math.min(sw / vw, sh / vh);
    return { x:(sw - vw * s) / 2, y:(sh - vh * s) / 2, w:vw * s, h:vh * s };
  }

  function placeFrame(){
    if(!camOn || !frame){ frameEl.hidden = true; return; }
    const r = videoRect();
    frameEl.hidden = false;
    frameEl.style.left = (r.x + frame.x * r.w) + 'px';
    frameEl.style.top = (r.y + frame.y * r.h) + 'px';
    frameEl.style.width = (frame.w * r.w) + 'px';
    frameEl.style.height = (frame.h * r.h) + 'px';
    doorLbl.textContent = t('doorLbl') + ' · ' + frameHint();
  }

  function placeBox(d, bad){
    const r = videoRect();
    const left = r.x + d.x * r.w;
    const top = r.y + d.y * r.h;
    const w = Math.max(24, d.w * r.w);
    const h = Math.max(24, d.h * r.h);
    return `<div class="pbox${bad ? ' bad' : ''}" style="left:${left.toFixed(1)}px;top:${top.toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px">` +
      `<span class="pbox-lbl">${esc(d.name)} · ${Math.round(d.score * 100)} %</span></div>`;
  }

  /* ---------- lecture de l'image : trouver l'ouverture ---------- */
  /* Deux montants = deux longues arêtes verticales, un linteau = une
     longue arête horizontale au-dessus. Aucun modèle : que des bords. */
  function readOpening(){
    const vw = video.videoWidth, vh = video.videoHeight;
    if(!vw || !vh || video.readyState < 2) return null;

    const W = 160;
    const H = Math.max(60, Math.round(W * vh / vw));
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const cx = cv.getContext('2d', { willReadFrequently:true });
    cx.drawImage(video, 0, 0, W, H);
    const px = cx.getImageData(0, 0, W, H).data;

    const g = new Float32Array(W * H);
    for(let i = 0, p = 0; p < W * H; p++, i += 4)
      g[p] = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];

    const y0 = Math.round(H * 0.12), y1 = Math.round(H * 0.96);
    const rows = y1 - y0;
    const EDGE = 24;

    /* arêtes verticales, colonne par colonne */
    const score = new Float32Array(W);
    const cover = new Float32Array(W);
    for(let x = 1; x < W - 1; x++){
      let sum = 0, cov = 0;
      for(let y = y0; y < y1; y++){
        const v = Math.abs(g[y * W + x + 1] - g[y * W + x - 1]);
        sum += v;
        if(v > EDGE) cov++;
      }
      score[x] = sum / rows;
      cover[x] = cov / rows;
    }

    /* meilleures colonnes : arête longue et franche */
    const cols = [];
    for(let x = 2; x < W - 2; x++){
      if(cover[x] < 0.30 || score[x] < 11) continue;
      if(score[x] < score[x - 1] || score[x] < score[x + 1]) continue;
      cols.push({ x, s:score[x], c:cover[x] });
    }
    cols.sort((a, b) => b.s - a.s);
    const top = cols.slice(0, 12);

    /* paire de montants : largeur plausible, score maximal */
    let best = null;
    for(let i = 0; i < top.length; i++){
      for(let j = i + 1; j < top.length; j++){
        const a = Math.min(top[i].x, top[j].x);
        const b = Math.max(top[i].x, top[j].x);
        const w = (b - a) / W;
        if(w < 0.18 || w > 0.78) continue;
        const mid = (a + b) / 2 / W;
        const centre = 1 - Math.abs(mid - 0.5) * 1.2;      // préfère le centre
        const power = top[i].s + top[j].s + (top[i].c + top[j].c) * 30;
        const total = power * (0.55 + centre * 0.45);
        if(!best || total > best.total) best = { a, b, total, power };
      }
    }
    if(!best) return null;

    /* linteau : arête horizontale au-dessus de l'ouverture */
    let lintelY = Math.round(H * 0.10), lintelS = 0;
    const xa = best.a + 2, xb = best.b - 2;
    if(xb - xa > 6){
      for(let y = 2; y < Math.round(H * 0.70); y++){
        let acc = 0, cov = 0;
        for(let x = xa; x < xb; x++){
          const v = Math.abs(g[(y + 1) * W + x] - g[(y - 1) * W + x]);
          acc += v;
          if(v > EDGE) cov++;
        }
        const avg = acc / (xb - xa);
        const ratio = cov / (xb - xa);
        if(ratio > 0.28 && avg > lintelS){ lintelS = avg; lintelY = y; }
      }
    }

    /* bas des montants : dernière ligne où l'arête tient */
    const lastEdge = ys => {
      let last = y1;
      for(let y = y1 - 1; y >= y0; y--){
        const v = Math.abs(g[y * W + ys + 1] - g[y * W + ys - 1]);
        if(v > EDGE){ last = y; break; }
      }
      return last;
    };
    let bottom = Math.round(((lastEdge(best.a) + lastEdge(best.b)) / 2));
    if(bottom < H * 0.55) bottom = y1;
    bottom = Math.min(H - 1, Math.max(Math.round(H * 0.55), bottom));

    const rect = {
      x:(best.a) / W,
      y:lintelY / H,
      w:(best.b - best.a) / W,
      h:(bottom - lintelY) / H
    };
    if(rect.w < 0.15 || rect.h < 0.25) return null;
    return { frame:rect, power:best.power };
  }

  function detectOpening(){
    if(!camOn){ return false; }
    const found = readOpening();
    if(!found){
      log(t('logNotFound'), '');
      return false;
    }
    frame = found.frame;
    saveFrame(true);
    log(t('logDetected'), 'ok');
    placeFrame();
    paint();
    return true;
  }

  /* ---------- règle : personne dans l'ouverture ---------- */
  function overlap(a, b){
    const x1 = Math.max(a.x, b.x), y1 = Math.max(a.y, b.y);
    const x2 = Math.min(a.x + a.w, b.x + b.w), y2 = Math.min(a.y + a.h, b.y + b.h);
    return Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
  }

  /* Entre par la porte = le corps entier est dans l'ouverture.
     Quelqu'un qui passe devant la caméra a un cadre plus grand que la
     porte, ou qui dépasse des montants : il ne compte pas. */
  function inOpening(d){
    if(!frame || d.score < PERSON_MIN) return false;
    if(d.h < frame.h * MIN_HEIGHT) return false;
    if(d.w > frame.w * 0.92 || d.h > frame.h * 0.98) return false;
    const ratio = overlap(d, frame) / Math.max(1e-6, d.w * d.h);
    return ratio >= INSIDE_MIN;
  }

  /* ---------- affichage ---------- */
  function paint(){
    const chip = $('#p-state');
    const big  = $('#p-verdict');
    const note = $('#p-note');
    const inKw = $('#p-in');
    const conf = $('#p-conf');
    const now = performance.now();
    const visible = !!(person && now - personAt < HOLD);

    if(!camOn){
      if(danger) danger = false;
      chip.textContent = '—'; chip.className = 'chipc';
      big.textContent = '—'; big.className = 'big';
      inKw.textContent = '—';
      conf.textContent = '—';
      note.textContent = window.AI && AI.ready ? t('noteIdle') : t('noteLoading');
      banner.hidden = true;
      verdict.hidden = true;
      stage.classList.remove('bad');
      boxesEl.innerHTML = '';
      placeFrame();
      return;
    }

    if(!visible){
      if(danger){ danger = false; log(t('logSafe'), 'ok'); }
      chip.textContent = t('safe'); chip.className = 'chipc ok';
      big.textContent = t('bigSafe'); big.className = 'big ok';
      inKw.textContent = t('no');
      conf.textContent = '—';
      note.textContent = t('noteEmpty');
      banner.hidden = true;
      verdict.hidden = false;
      verdict.textContent = t('bigSafe');
      verdict.className = 'verdict ok';
      stage.classList.remove('bad');
      boxesEl.innerHTML = '';
      placeFrame();
      return;
    }

    const inside = inOpening(person);
    if(inside !== danger){
      danger = inside;
      log(inside ? t('logDanger') : t('logSafe'), inside ? 'bad' : 'ok');
    }

    chip.textContent = inside ? t('danger') : t('safe');
    chip.className = 'chipc ' + (inside ? 'bad' : 'ok');
    big.textContent = inside ? t('bigDanger') : t('bigSafe');
    big.className = 'big ' + (inside ? 'bad' : 'ok');
    inKw.textContent = inside ? t('yes') : t('no');
    conf.textContent = Math.round(person.score * 100) + ' %';

    note.textContent = calibMode ? t('noteCalib')
      : inside ? t('noteDanger')
      : t('noteSafe');

    banner.hidden = !inside;
    verdict.hidden = false;
    verdict.textContent = inside ? t('bigDanger') : t('bigSafe');
    verdict.className = 'verdict ' + (inside ? 'bad' : 'ok');
    stage.classList.toggle('bad', inside);

    boxesEl.innerHTML = placeBox(person, inside);
    placeFrame();
  }

  /* ---------- caméra ---------- */
  async function startCam(){
    if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
      log(t('logNoCamSupport'), 'bad');
      return;
    }

    const token = ++camToken;
    btnCam.disabled = true;
    btnCam.textContent = '…';

    const timer = setTimeout(() => {
      if(token !== camToken) return;
      camToken++;
      btnCam.disabled = false;
      btnCam.textContent = t('camOn');
      log(t('logNoFrames'), 'bad');
    }, CAM_TIMEOUT);

    try{
      const s = await navigator.mediaDevices.getUserMedia({
        video:{ facingMode:'user', width:{ ideal:1280 }, height:{ ideal:720 } }, audio:false
      });
      if(token !== camToken){ s.getTracks().forEach(tr => tr.stop()); return; }
      clearTimeout(timer);
      stream = s;
      video.srcObject = stream;
      await video.play().catch(() => {});

      camOn = true;
      person = null; personAt = 0; danger = false;
      document.body.classList.add('cam');
      stage.classList.add('live');
      btnCam.disabled = false;
      btnCam.textContent = t('camStop');
      $('#cam-state').innerHTML = '<i class="dot ok"></i> ' + esc(t('camLive'));
      log(t('logCamOn'), 'ok');
      placeFrame();
      paint();

      /* pas de cadre encore : on le cherche dans l'image */
      if(!frame){
        clearTimeout(scanTimer);
        scanTimer = setTimeout(() => { if(camOn && !frame) detectOpening(); }, 900);
      }
    }catch(err){
      clearTimeout(timer);
      if(token !== camToken) return;
      btnCam.disabled = false;
      btnCam.textContent = t('camOn');
      log(t('logNoCam') + ' (' + (err.name || 'erreur') + ')', 'bad');
    }
  }

  function stopCam(){
    if(stream){ stream.getTracks().forEach(tr => tr.stop()); stream = null; }
    video.srcObject = null;
    camToken++;
    camOn = false;
    person = null; personAt = 0; danger = false;
    busy = false;
    clearTimeout(scanTimer);
    leaveCalib();
    document.body.classList.remove('cam');
    stage.classList.remove('live', 'bad');
    btnCam.disabled = false;
    btnCam.textContent = t('camOn');
    $('#cam-state').innerHTML = '<i class="dot"></i> ' + esc(t('camOff'));
    log(t('logCamOff'), '');
    paint();
  }

  btnCam.onclick = () => { camOn ? stopCam() : startCam(); };

  /* ---------- boucle d'analyse ---------- */
  function loop(ts){
    requestAnimationFrame(loop);
    if(ts - lastFrameTs < 100) return;
    lastFrameTs = ts;

    if(ts - fpsT > 1000){
      $('#fps').textContent = runs + ' im/s';
      runs = 0;
      fpsT = ts;
    }

    if(!camOn || video.readyState < 2) return;
    placeFrame();

    const now = performance.now();
    if(!window.AI || !AI.ready || busy || now - detectAt < DETECT_EVERY) return;

    detectAt = now;
    busy = true;
    const vw = video.videoWidth, vh = video.videoHeight;
    if(!vw || !vh){ busy = false; return; }

    AI.detect(video, vw, vh, CONF)
      .then(list => {
        busy = false;
        if(!list) return;
        runs++;
        const people = list.filter(d => d.i === 5 && d.score >= PERSON_MIN).sort((a, b) => b.score - a.score);
        if(people.length){
          const next = people[0];
          person = person
            ? { ...next,
                x:person.x + (next.x - person.x) * 0.45,
                y:person.y + (next.y - person.y) * 0.45,
                w:person.w + (next.w - person.w) * 0.45,
                h:person.h + (next.h - person.h) * 0.45 }
            : next;
          personAt = performance.now();
        }
        paint();
      })
      .catch(err => {
        busy = false;
        log(t('logModelFail') + ' (' + ((err && err.message) || 'erreur') + ')', 'bad');
      });
  }
  requestAnimationFrame(loop);

  /* ---------- boutons ---------- */
  btnDetect.onclick = () => {
    if(!camOn) return;
    btnDetect.disabled = true;
    btnDetect.textContent = t('detecting');
    setTimeout(() => {
      detectOpening();
      btnDetect.disabled = false;
      btnDetect.textContent = t('detect');
    }, 40);
  };

  function enterCalib(){
    if(!camOn) return;
    calibMode = true;
    stage.classList.add('calibrating');
    btnFrame.textContent = t('calibStop');
    $('#p-note').textContent = t('noteCalib');
  }
  function leaveCalib(){
    calibMode = false;
    drag = null;
    stage.classList.remove('calibrating');
    btnFrame.textContent = t('calib');
  }
  btnFrame.onclick = () => { calibMode ? leaveCalib() : enterCalib(); };

  function pointFromEvent(e){
    const r = videoRect();
    const box = stage.getBoundingClientRect();
    return {
      x: clamp((e.clientX - box.left - r.x) / r.w, 0, 1),
      y: clamp((e.clientY - box.top - r.y) / r.h, 0, 1)
    };
  }

  stage.addEventListener('pointerdown', e => {
    if(!calibMode || !camOn) return;
    e.preventDefault();
    drag = pointFromEvent(e);
    frame = { x:drag.x, y:drag.y, w:0.05, h:0.05 };
    try { stage.setPointerCapture(e.pointerId); } catch(err) {}
    placeFrame();
  });

  stage.addEventListener('pointermove', e => {
    if(!calibMode || !drag) return;
    const p = pointFromEvent(e);
    frame = {
      x: Math.min(drag.x, p.x),
      y: Math.min(drag.y, p.y),
      w: Math.max(0.05, Math.abs(p.x - drag.x)),
      h: Math.max(0.05, Math.abs(p.y - drag.y))
    };
    placeFrame();
  });

  function endDrag(){
    if(!drag) return;
    drag = null;
    saveFrame(false);
    log(t('logCalib'), 'ok');
    leaveCalib();
    paint();
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  $('#btn-default').onclick = () => {
    frame = { ...DEFAULT_FRAME };
    saveFrame(false);
    log(t('logCalib'), 'ok');
    leaveCalib();
    paint();
  };

  $('#btn-clear').onclick = () => { events.length = 0; renderLog(); };

  window.addEventListener('resize', () => { placeFrame(); paint(); });

  paint();
  renderLog();
  loadModel();
})();
