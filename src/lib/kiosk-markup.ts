/* Full kiosk UI adapted in AMANIQ aquatic light design with YouTube-style collapsible left menu. */
export const kioskMarkup = `

<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <symbol id="i-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
    <path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>
  </symbol>
  <symbol id="i-home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>
  </symbol>
  <symbol id="i-user" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>
  </symbol>
  <symbol id="i-chart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>
  </symbol>
  <symbol id="i-shield" viewBox="0 0 24 24">
    <path d="M12 2.6 4.6 5.7v6c0 4.5 3 8.4 7.4 10.1 4.4-1.7 7.4-5.6 7.4-10.1v-6L12 2.6Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="m8.7 12.1 2.3 2.3 4.3-4.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
  <symbol id="i-shield-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
    <path d="m9 12 2 2 4-4"/>
  </symbol>
  <symbol id="i-history" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>
  </symbol>
  <symbol id="i-camera" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 18.5A2.5 2.5 0 0 1 19.5 21h-15A2.5 2.5 0 0 1 2 18.5v-10A2.5 2.5 0 0 1 4.5 6H8l1.8-2.6h4.4L16 6h3.5A2.5 2.5 0 0 1 22 8.5z"/>
    <circle cx="12" cy="13" r="4"/>
  </symbol>
  <symbol id="i-alert" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M10.3 3.9 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>
    <path d="M12 9v4"/><path d="M12 17h.01"/>
  </symbol>
  <symbol id="i-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>
  </symbol>
  <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="m20 6-11 11-5-5"/>
  </symbol>
  <symbol id="i-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
  </symbol>
  <symbol id="i-back" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 12H5"/><path d="m11 18-6-6 6-6"/>
  </symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="m9 6 6 6-6 6"/>
  </symbol>
  <symbol id="i-rotate-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="7" y="3" width="10" height="18" rx="2"/>
    <path d="M11 18h2"/>
    <path d="M3.5 9.5A8.5 8.5 0 0 0 6 17"/><path d="m2.5 6.5.6 3.4 3.4-.6"/>
  </symbol>
  <symbol id="i-gear" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.9 11a2 2 0 1 1 0 4 1.7 1.7 0 0 0-1.5 1z"/>
  </symbol>
  <symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
  </symbol>
  <symbol id="i-bolt" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z"/>
  </symbol>
  <symbol id="i-book" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 5.5v15"/><path d="M9 8h7"/><path d="M9 12h5"/>
  </symbol>
  <symbol id="i-worker" viewBox="0 0 120 170">
    <path d="M30 130h60v14H30z" fill="currentColor" opacity=".2"/>
    <path d="M18 168c0-34 19-58 42-58s42 24 42 58z" fill="currentColor"/>
    <circle cx="60" cy="52" r="22" fill="currentColor"/>
    <path d="M32 46a28 28 0 0 1 56 0 4 4 0 0 1-4 4H36a4 4 0 0 1-4-4z" fill="currentColor"/>
    <path d="M60 18v-6" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
  </symbol>
</svg>

<div id="app" class="yt-open">

  <!-- ================= TOP BAR (LOGO AU-DESSUS DU MENU GAUCHE) ================= -->
  <header class="yt-topbar">
    <div class="yt-top-left">
      <button class="icon-btn" id="btn-menu" aria-label="Ouvrir ou fermer le menu" aria-expanded="true" aria-controls="yt-sidebar">
        <svg><use href="#i-menu"/></svg>
      </button>
      <a href="/" class="yt-brand" aria-label="AMANIQ, retour à l’accueil du site">
        <img src="/assets/amaniq-logo.png" alt="" class="yt-logo" />
        <span class="yt-brand-text">
          <span class="yt-wordmark">AMANIQ</span>
          <span class="yt-sub">Démo borne · Tablette de zone</span>
        </span>
      </a>
    </div>

    <div class="yt-top-right">
      <button class="chip" id="btn-zone">
        <svg><use href="#i-pin"/></svg><span data-zone-name>Atelier embouteillage</span>
      </button>
      <span class="time-pill" data-clock>10:28</span>
      <button class="icon-btn" id="btn-demo" aria-label="Réglages"><svg><use href="#i-gear"/></svg></button>
      <a class="yt-home-link" href="/">Accueil site</a>
    </div>
  </header>

  <div class="yt-shell">

    <!-- ================= MENU LATÉRAL GAUCHE STYLE YOUTUBE ================= -->
    <aside class="yt-sidebar" id="yt-sidebar" aria-label="Navigation borne">
      <div class="yt-sidebar-waves" aria-hidden="true">
        <canvas class="yt-sidebar-waves-canvas"></canvas>
        <span class="yt-sidebar-waves-veil"></span>
      </div>
      <nav class="yt-nav">
        <button class="yt-item active" data-nav="idle" title="Accueil borne">
          <span class="yt-ico"><svg><use href="#i-home"/></svg></span>
          <span class="yt-lbl">Accueil</span>
        </button>
        <button class="yt-item" data-nav="scan" title="Scan caméra EPI">
          <span class="yt-ico"><svg><use href="#i-camera"/></svg></span>
          <span class="yt-lbl">Scan caméra EPI</span>
        </button>
        <button class="yt-item" data-nav="checkin" title="Identification ouvrier">
          <span class="yt-ico"><svg><use href="#i-user"/></svg></span>
          <span class="yt-lbl">Identification</span>
        </button>
        <button class="yt-item" data-nav="report" title="Signaler un risque">
          <span class="yt-ico"><svg><use href="#i-alert"/></svg></span>
          <span class="yt-lbl">Signaler un risque</span>
        </button>
        <button class="yt-item" data-nav="form" title="Formation flash">
          <span class="yt-ico"><svg><use href="#i-book"/></svg></span>
          <span class="yt-lbl">Formation flash</span>
        </button>
        <button class="yt-item" data-nav="reflexe" title="Réflexe Sécurité">
          <span class="yt-ico"><svg><use href="#i-shield-check"/></svg></span>
          <span class="yt-lbl">Réflexe Sécurité</span>
        </button>
        <button class="yt-item" data-nav="dash" title="Pilotage HSE">
          <span class="yt-ico"><svg><use href="#i-chart"/></svg></span>
          <span class="yt-lbl">Pilotage HSE</span>
        </button>

        <div class="yt-sep" role="separator"></div>

        <a class="yt-item" href="/camera/index.html" title="Calibration IA avancée">
          <span class="yt-ico"><svg><use href="#i-shield"/></svg></span>
          <span class="yt-lbl">Calibration IA</span>
        </a>
        <button class="yt-item" id="nav-demo" title="Réglages démo">
          <span class="yt-ico"><svg><use href="#i-gear"/></svg></span>
          <span class="yt-lbl">Réglages démo</span>
        </button>
        <a class="yt-item" href="/" title="Landing page AMANIQ">
          <span class="yt-ico"><svg><use href="#i-back"/></svg></span>
          <span class="yt-lbl">Landing page</span>
        </a>
      </nav>

    </aside>

    <div class="yt-scrim" id="yt-scrim" aria-hidden="true"></div>

    <!-- ================= CONTENU PRINCIPAL ================= -->
    <main class="yt-main">

      <!-- ================= ACCUEIL ================= -->
      <section class="screen" id="s-idle">
        <div class="home">
          <section class="hero">
            <span class="clock" data-clock>10:28</span>
            <span class="date" data-date>mardi 8 décembre</span>
            <p class="hero-hint"><span class="dot"></span> Touchez l’écran ou utilisez le menu à gauche</p>
            <span class="assist-chip" id="kpi-inline">—</span>
          </section>

          <section class="actions">
            <button class="action-card filled" id="btn-start">
              <span class="action-ico"><svg><use href="#i-camera"/></svg></span>
              <span class="action-body">
                <span class="action-title">Contrôle EPI</span>
                <span class="action-sub">Caméra de zone · Détection IA en direct</span>
              </span>
              <span class="action-go"><svg><use href="#i-arrow"/></svg></span>
            </button>

            <button class="action-card tonal" id="btn-report">
              <span class="action-ico"><svg><use href="#i-alert"/></svg></span>
              <span class="action-body">
                <span class="action-title">Signaler un risque</span>
                <span class="action-sub">Photo, zone et gravité en 2 touches</span>
              </span>
              <span class="action-go"><svg><use href="#i-arrow"/></svg></span>
            </button>

          <button type="button" class="tip-card" id="btn-tip">
            <span class="tip-ico"><svg><use href="#i-bolt"/></svg></span>
            <span class="tip-main">
              <span class="tip-kicker">Rappel du jour · <span id="tip-kicker">—</span></span>
              <span class="tip-line" id="tip-line">—</span>
            </span>
            <span class="tip-state" id="tip-state">Lire</span>
          </button>
          </section>

          <section class="card feed-card">
            <div class="card-head">
              <h2 class="title-medium">Aujourd’hui</h2>
              <div class="head-actions">
                <button class="text-btn" id="btn-form">Formation flash</button>
                <button class="text-btn" id="btn-dash">Pilotage HSE</button>
              </div>
            </div>
            <ul class="feed" id="idle-feed"></ul>
          </section>

          <p class="challenge" id="challenge">
            <svg><use href="#i-bolt"/></svg> Défi du jour : 1 risque signalé avant 14 h · +20 points
          </p>
        </div>
      </section>

      <!-- ================= IDENTIFICATION ================= -->
      <section class="screen" id="s-checkin">
        <div class="screen-head">
          <button class="icon-btn" data-back aria-label="Retour"><svg><use href="#i-back"/></svg></button>
          <div class="screen-titles">
            <span class="screen-title">Identification</span>
            <span class="screen-sub">Zone · <span data-zone-name></span></span>
          </div>
        </div>

        <div class="split">
          <section class="card grow">
            <p class="eyebrow">Étape 1 sur 3</p>
            <h1 class="headline">Qui êtes-vous ?</h1>
            <p class="body-text">Touchez votre nom pour ouvrir immédiatement le scan caméra.</p>
            <div class="people" id="people"></div>
          </section>

          <section class="card info-card">
            <span class="info-ico"><svg><use href="#i-camera"/></svg></span>
            <h2 class="title-large">Contrôle IA automatique</h2>
            <p class="body-text">La caméra s’ouvre avec notre modèle IA local YOLO11n PPE pour détecter casque et gilet en temps réel.</p>
            <ul class="bullets">
              <li>Vos points sont ajoutés à votre score</li>
              <li>Le responsable HSE voit les écarts</li>
              <li>Vos données restent sur la tablette</li>
            </ul>
            <button class="btn btn-primary" id="btn-quick-scan">
              <svg><use href="#i-camera"/></svg> Lancer le scan visiteur
            </button>
          </section>
        </div>
      </section>

      <!-- ================= CONTRÔLE EPI (CAMÉRA + MODÈLE IA) ================= -->
      <section class="screen" id="s-scan">
        <div class="screen-head">
          <button class="icon-btn" data-back aria-label="Retour"><svg><use href="#i-back"/></svg></button>
          <div class="screen-titles">
            <span class="screen-title">Contrôle EPI en direct</span>
            <span class="screen-sub">Caméra + Modèle IA local · <span data-zone-name></span></span>
          </div>
        </div>

        <div class="split">
          <div class="cam">
            <div class="cam-view" id="cam-view">
              <video id="scan-video" autoplay muted playsinline></video>
              <img class="scan-photo" id="scan-photo" alt="" />
              <div class="scan-boxes" id="scan-boxes" aria-hidden="true"></div>
              <div class="cam-box"></div>
              <svg class="worker"><use href="#i-worker"/></svg>
              <div class="scanline"></div>
              <div class="cam-tag"><span class="rec"></span> <span id="cam-tag-text">Caméra de zone · live</span></div>
              <div class="cam-ai-pill" id="cam-ai-pill">Modèle IA : initialisation…</div>
            </div>

            <div class="cam-bar">
              <div class="cam-status" id="cam-status">Ouverture de la caméra…</div>
              <div class="cam-actions">
                <button class="btn btn-primary" id="btn-scan-validate">
                  <svg><use href="#i-check"/></svg> Valider le contrôle
                </button>
                <button class="btn btn-ghost" id="btn-scan-retry">Réessayer caméra</button>
                <button class="btn btn-ghost" id="btn-scan-sim">Simuler le contrôle</button>
              </div>
            </div>
          </div>

          <section class="card">
            <p class="eyebrow" id="scan-who">—</p>
            <h1 class="headline">EPI requis</h1>
            <ul class="checks" id="checks"></ul>
            <div class="ai-readout" id="scan-ai-readout">
              <b>Détection IA en attente</b>
              <span>Placez-vous face à la caméra pour détecter votre casque et votre gilet.</span>
            </div>
            <p class="rule" id="scan-rule"></p>
          </section>
        </div>
      </section>

      <!-- ================= RÉSULTAT ================= -->
      <section class="screen" id="s-result">
        <div class="result" id="result"></div>
      </section>

      <!-- ================= SIGNALEMENT ================= -->
      <section class="screen" id="s-report">
        <div class="screen-head">
          <button class="icon-btn" data-back aria-label="Retour"><svg><use href="#i-back"/></svg></button>
          <div class="screen-titles">
            <span class="screen-title">Signaler un risque</span>
            <span class="screen-sub">Zone · <span data-zone-name></span></span>
          </div>
        </div>

        <div class="report-grid">
          <section class="card">
            <p class="eyebrow">Étape 1 sur 2</p>
            <h1 class="headline">Quel risque ?</h1>
            <div class="cats" id="cats"></div>
            <p class="eyebrow">Gravité</p>
            <div class="sev" id="sev"></div>
            <button class="btn btn-primary wide" id="btn-send">
              <svg><use href="#i-alert"/></svg> Envoyer le signalement
            </button>
          </section>

          <section class="card vertical">
            <h2 class="title-large">Détection automatique</h2>
            <div class="meta-row"><span>Zone</span><b data-zone-name></b></div>
            <div class="meta-row"><span>Heure</span><b data-clock></b></div>
            <div class="meta-row"><span>Déclaré par</span><b id="report-who">—</b></div>
            <div class="reward">
              <b>+30 points</b>
              <span>Chaque signalement est validé par le responsable HSE.</span>
            </div>
            <p class="body-text small">Une alerte part immédiatement. L’action est suivie dans le tableau de pilotage.</p>
          </section>
        </div>
      </section>

      <!-- ================= FORMATION FLASH ================= -->
      <section class="screen" id="s-form">
        <div class="screen-head">
          <button class="icon-btn" data-back aria-label="Retour"><svg><use href="#i-back"/></svg></button>
          <div class="screen-titles">
            <span class="screen-title">Formation flash</span>
            <span class="screen-sub">Auto-formation · <span data-zone-name></span></span>
          </div>
        </div>

        <div class="form-grid">
          <section class="card">
            <div class="form-body">
              <p class="eyebrow">Étape 1 sur 2 · Vidéo et QCM</p>
              <h1 class="headline" id="form-title">—</h1>
              <div class="sim-video">
                <span class="sim-tag"><i class="rec"></i> Simulation</span>
                <svg class="sim-worker"><use href="#i-worker"/></svg>
                <span class="sim-impact"></span>
                <p id="form-video-text">—</p>
              </div>
              <p class="body-text" id="form-why-text">—</p>
              <div class="quiz" id="quiz"></div>
            </div>
            <button class="btn btn-primary wide" id="btn-quiz">Valider mes réponses</button>
          </section>

          <section class="card vertical">
            <p class="eyebrow">Apprenant</p>
            <h2 class="title-large" id="form-who">—</h2>
            <div class="meta-row"><span>Déclencheur</span><b id="form-why">—</b></div>
            <div class="meta-row"><span>Module</span><b id="form-ppe">—</b></div>
            <div class="meta-row"><span>QCM</span><b id="form-count">—</b></div>
            <div class="reward">
              <b>+50 points</b>
              <span>Formation validée = 50 points. Le responsable HSE voit la progression par ouvrier.</span>
            </div>
            <p class="body-text small">La formation se déclenche après 3 non-conformités. Elle est personnelle et reste sur la tablette.</p>
          </section>
        </div>
      </section>

      <!-- ================= PILOTAGE ================= -->
      <section class="screen scroll" id="s-dash">
        <div class="screen-head">
          <button class="icon-btn" data-back aria-label="Retour"><svg><use href="#i-back"/></svg></button>
          <div class="screen-titles">
            <span class="screen-title">Pilotage HSE</span>
            <span class="screen-sub">Aujourd’hui · Vue superviseur</span>
          </div>
        </div>

        <div class="kpis" id="kpis"></div>

        <div class="dash-cols">
          <section class="card">
            <div class="card-head"><h2 class="title-medium">Signalements</h2></div>
            <ul class="tickets" id="tickets"></ul>
          </section>
          <section class="card">
            <h2 class="title-medium">Conformité par zone</h2>
            <div class="zonebars" id="zonebars"></div>
            <h2 class="title-medium" style="margin-top:8px">Classement</h2>
            <ol class="lb" id="lb"></ol>
          </section>
        </div>

        <section class="card train-card">
          <div class="card-head">
            <h2 class="title-medium">Formation et prévention</h2>
            <span class="eyebrow">3 écarts = formation flash</span>
          </div>
          <ul class="tickets" id="train-list"></ul>
          <div class="insight" id="train-insight"></div>
        </section>
      </section>

      <!-- ================= RÉFLEXE SÉCURITÉ ================= -->
      <section class="screen scroll" id="s-reflexe">
        <div class="reflexe-header">
          <div class="screen-head">
            <button class="icon-btn" data-back aria-label="Retour"><svg><use href="#i-back"/></svg></button>
            <div class="screen-titles">
              <div class="reflexe-title-row">
                <span class="reflexe-ico-badge"><svg><use href="#i-shield-check"/></svg></span>
                <h1 class="headline">Réflexe Sécurité</h1>
              </div>
              <p class="body-text">Un petit geste aujourd'hui, une journée plus sûre demain.</p>
            </div>
          </div>

          <div class="reflexe-toolbar">
            <span class="assist-chip" data-date-full>—</span>
            <label class="reflexe-worker-wrap">
              <span>Profil :</span>
              <select id="reflexe-worker-select" aria-label="Choisir le collaborateur"></select>
            </label>
            <div class="reflexe-mode-tabs" role="tablist" aria-label="Espace Réflexe Sécurité">
              <button class="reflexe-mode-btn active" id="tab-reflexe-collab" role="tab" aria-selected="true">Espace collaborateur</button>
              <button class="reflexe-mode-btn" id="tab-reflexe-hse" role="tab" aria-selected="false">Espace responsable HSE</button>
            </div>
          </div>
        </div>

        <!-- VUE COLLABORATEUR -->
        <div id="reflexe-collab-view" class="reflexe-layout">
          <div class="reflexe-top-grid">
            <!-- 2. Le conseil du jour -->
            <section class="reflexe-daily-card" id="reflexe-daily-card"></section>

            <!-- 4. Mini-défi sécurité -->
            <section class="card reflexe-quiz-card" id="reflexe-quiz-card"></section>
          </div>

          <!-- 3. Découvrir les autres conseils : À ne pas oublier -->
          <section class="card reflexe-discover-card">
            <div class="card-head">
              <div>
                <p class="eyebrow">Sensibilisation</p>
                <h2 class="title-large">À ne pas oublier</h2>
              </div>
              <span class="reflexe-count-pill" id="reflexe-lib-count">—</span>
            </div>
            <div class="reflexe-cat-pills" id="reflexe-cats" role="tablist" aria-label="Catégories de risques"></div>
            <div class="reflexe-tips-grid" id="reflexe-library"></div>
          </section>

          <!-- 5. Historique -->
          <section class="card reflexe-history-card">
            <div class="card-head">
              <div class="reflexe-hist-head">
                <svg><use href="#i-history"/></svg>
                <h2 class="title-medium">Historique de mes conseils reçus</h2>
              </div>
              <span class="eyebrow" id="reflexe-hist-count">—</span>
            </div>
            <ul class="reflexe-hist-list" id="reflexe-history"></ul>
          </section>
        </div>

        <!-- VUE RESPONSABLE HSE -->
        <div id="reflexe-hse-view" class="reflexe-hse-layout" hidden>
          <section class="card reflexe-hse-form-card">
            <div class="card-head">
              <div>
                <p class="eyebrow">Administration HSE</p>
                <h2 class="title-large" id="hse-form-heading">Ajouter un conseil sécurité</h2>
              </div>
              <span class="assist-chip" id="hse-ai-badge">Bibliothèque IA : prête</span>
            </div>

            <form id="hse-tip-form" class="hse-form">
              <input type="hidden" id="hse-tip-id" value="" />
              <div class="hse-form-row">
                <label class="hse-field">
                  <span>Titre accrocheur (court et clair)</span>
                  <input type="text" id="hse-tip-title" required maxlength="90" placeholder="Ex : Casque attaché avant d'entrer" />
                </label>
                <label class="hse-field">
                  <span>Catégorie de risque</span>
                  <select id="hse-tip-cat" required></select>
                </label>
              </div>

              <label class="hse-field">
                <span>Conseil pratique et court (accessible à tous)</span>
                <textarea id="hse-tip-body" rows="3" required maxlength="240" placeholder="Ex : Attachez votre jugulaire avant de passer la porte de l'atelier. Un choc peut faire tomber un casque non attaché."></textarea>
              </label>

              <div class="hse-form-row">
                <label class="hse-field">
                  <span>Zone associée</span>
                  <select id="hse-tip-zone"></select>
                </label>
                <label class="hse-field">
                  <span>Poste ciblé</span>
                  <select id="hse-tip-poste"></select>
                </label>
                <label class="hse-check-field">
                  <input type="checkbox" id="hse-tip-valid" checked />
                  <span>Validé par le responsable HSE</span>
                </label>
              </div>

              <div class="hse-form-actions">
                <button type="submit" class="btn btn-primary" id="hse-tip-submit">Enregistrer le conseil</button>
                <button type="button" class="btn btn-ghost" id="hse-tip-cancel" hidden>Annuler la modification</button>
              </div>
            </form>
          </section>

          <section class="card">
            <div class="card-head">
              <div>
                <p class="eyebrow">Bibliothèque de contenus</p>
                <h2 class="title-medium">Tous les conseils (validation & affectation)</h2>
              </div>
              <span class="eyebrow" id="hse-list-stats">—</span>
            </div>
            <ul class="reflexe-hse-list" id="hse-tips-list"></ul>
          </section>
        </div>
      </section>

    </main>
  </div>

</div>

<div class="scrim" id="tip">
  <div class="sheet">
    <div class="sheet-head">
      <h2 class="title-large">Rappel du jour</h2>
      <button class="icon-btn" id="tip-close" aria-label="Fermer"><svg><use href="#i-x"/></svg></button>
    </div>
    <p class="eyebrow" id="tip-date">—</p>
    <div class="tip-full">
      <span class="tip-ico"><svg><use href="#i-bolt"/></svg></span>
      <div>
        <h3 id="tip-theme">—</h3>
        <p class="body-text" id="tip-text">—</p>
      </div>
    </div>
    <div class="tip-why" id="tip-why"></div>
    <div class="tip-week-head">
      <p class="eyebrow">Cette semaine</p>
      <span class="tip-streak" id="tip-streak">—</span>
    </div>
    <div class="week" id="tip-week"></div>
    <button class="btn btn-primary wide" id="tip-read">J’ai lu le rappel</button>
    <p class="body-text small">Un rappel par jour, au début du poste. Aucun contrôle, aucune note.</p>
  </div>
</div>

<div class="scrim" id="rotate" role="dialog" aria-modal="true" aria-labelledby="rotate-title">
  <div class="sheet rotate-sheet">
    <span class="rotate-icon" aria-hidden="true"><svg><use href="#i-rotate-phone"/></svg></span>
    <h2 class="title-large" id="rotate-title">Utilisez le mode paysage pour une meilleure expérience</h2>
    <p class="body-text">Tournez votre téléphone. Le mode paysage montre mieux la borne.</p>
    <button class="link" id="rotate-keep">Rester en mode portrait</button>
  </div>
</div>

<div class="scrim" id="demo">
  <div class="sheet">
    <div class="sheet-head">
      <h2 class="title-large">Réglages</h2>
      <button class="icon-btn" id="demo-close" aria-label="Fermer"><svg><use href="#i-x"/></svg></button>
    </div>

    <div class="sheet-lang">
      <p class="eyebrow">Langue</p>
      <div class="yt-lang" role="group" aria-label="Langue">
        <button type="button" data-lang="fr" aria-pressed="true">FR</button>
        <button type="button" data-lang="en" aria-pressed="false">EN</button>
        <button type="button" data-lang="ar" aria-pressed="false">AR</button>
      </div>
    </div>

    <div class="set-row">
      <span class="setting-body">
        <b>Messages de sensibilisation</b>
        <span>Un message au hasard pendant la journée</span>
      </span>
      <button type="button" class="switch" id="set-aware" role="switch" aria-checked="true" aria-label="Messages de sensibilisation"><i></i></button>
    </div>
    <button type="button" class="link set-fire" id="fire-aware">Afficher un message maintenant</button>

    <a class="setting" href="/camera/index.html">
      <span class="setting-ico"><svg><use href="#i-camera"/></svg></span>
      <span class="setting-body">
        <b>Calibration caméra</b>
        <span>Détection du casque en direct · page séparée</span>
      </span>
      <svg class="setting-go"><use href="#i-arrow"/></svg>
    </a>

    <a class="setting" href="/position/index.html">
      <span class="setting-ico"><svg><use href="#i-pin"/></svg></span>
      <span class="setting-body">
        <b>Détection de position</b>
        <span>Danger si une personne entre par la porte</span>
      </span>
      <svg class="setting-go"><use href="#i-arrow"/></svg>
    </a>

    <p class="eyebrow demo-head">Mode démo</p>
    <p class="eyebrow">Zone de la tablette</p>
    <div class="opts" id="demo-zones"></div>
    <p class="eyebrow">Photo du contrôle simulé</p>
    <div class="opts" id="demo-cam">
      <button data-cam="rand">Aléatoire</button>
      <button data-cam="ok">Travailleur équipé</button>
      <button data-cam="fail">Personne sans EPI</button>
    </div>
    <button class="link danger" id="demo-reset">Réinitialiser les données de démo</button>
  </div>
</div>

<div class="toasts" id="toasts" role="status" aria-live="polite"></div>
`;
