# AMANIQ — Prévention intelligente des risques industriels

AMANIQ est la démonstration présentée au **SOTHERMA Innovation Camp du 12 décembre 2026**. Elle réunit deux faces :

- un **site vitrine** qui présente le problème, la solution et le contact ;
- une **borne de zone** sur tablette qui contrôle les équipements de protection individuelle (EPI), enregistre les signalements, forme les équipes et donne au responsable HSE une vue claire de la zone.

La démo est statique et utilise des données fictives. Tout tourne dans le navigateur, sans backend.

La borne continue le prototype [APAHAPI/SOTHERMA-SAFE-CHALLENGE](https://github.com/APAHAPI/SOTHERMA-SAFE-CHALLENGE), commencé par un membre de l'équipe en HTML, CSS et JavaScript simples.

![Page d'accueil AMANIQ](docs/screenshots/landing-hero.png)

## Sommaire

- [Ce que montre la démo](#ce-que-montre-la-démo)
- [L'événement et les partenaires](#lévénement-et-les-partenaires)
- [Voir la démo](#voir-la-démo)
- [Aperçu en images](#aperçu-en-images)
- [Le site vitrine](#le-site-vitrine)
- [La borne de zone](#la-borne-de-zone)
- [Parcours type sur la borne](#parcours-type-sur-la-borne)
- [Module caméra et position](#module-caméra-et-position)
- [Langues](#langues)
- [Architecture du projet](#architecture-du-projet)
- [Installation et lancement](#installation-et-lancement)
- [Commandes](#commandes)
- [Données, limites et sécurité](#données-limites-et-sécurité)
- [Accessibilité](#accessibilité)
- [Photos et crédits](#photos-et-crédits)
- [Dépannage](#dépannage)

## Ce que montre la démo

| Besoin | Réponse dans AMANIQ |
| --- | --- |
| Vérifier les EPI avant l'entrée en zone | Contrôle caméra simulé ou modèle IA local, résultat immédiat et photo |
| Remonter un danger rapidement | Signalement en quelques secondes, avec catégorie et gravité |
| Faire vivre la sécurité au quotidien | Conseil du jour, mini-défi et bibliothèque de conseils validés HSE |
| Corriger les écarts | Formation flash après 3 non-conformités, quiz et score |
| Piloter la prévention | Tableau de bord, conformité par zone, traitement des signalements |

La démonstration est pensée pour un site industriel de type SOTHERMA : quatre zones (embouteillage, expédition, chambre froide, maintenance) et des profils d'ouvriers fictifs.

## L'événement et les partenaires

AMANIQ a été préparé pour le **SOTHERMA Innovation Camp du 12 décembre 2026**. Le défi : rendre la prévention plus simple et plus rapide dans une usine d'embouteillage.

Seul SOTHERMA est confirmé comme entreprise à l'origine du défi. La liste complète des organisateurs et des partenaires de l'édition 2026 n'est pas confirmée : elle n'est donc pas citée ici. Pour la connaître, consultez le programme officiel de l'événement.

### Origine : la suite d'un ancien dépôt

La borne ne part pas d'une simple inspiration. Elle continue le travail commencé par un membre de l'équipe dans [APAHAPI/SOTHERMA-SAFE-CHALLENGE](https://github.com/APAHAPI/SOTHERMA-SAFE-CHALLENGE). Ce prototype est une application de borne en HTML, CSS et JavaScript simples, avec détection de casque locale et données dans `localStorage`.

Ce dépôt reprend ce travail et le prolonge :

- un site vitrine avec hero eau, solution interactive et contact ;
- un tableau de bord React sur l'accueil de la borne, avec traductions ;
- l'espace **Réflexe Sécurité** et le **Pilotage HSE** enrichi ;
- une page de détection de position devant une porte ;
- l'affichage téléphone en paysage et les trois langues.

## Voir la démo

Après le lancement (voir [Installation](#installation-et-lancement)) :

- site vitrine : `http://localhost:8080/`
- borne de zone : `http://localhost:8080/kiosk`
- caméra IA plein écran : `http://localhost:8080/camera/index.html`
- détection de position : `http://localhost:8080/position/index.html`

Le bouton **Voir la démo** du site mène directement à la borne.

## Aperçu en images

### Site vitrine

| Solution en trois piliers | La borne de zone |
| --- | --- |
| ![Section solution](docs/screenshots/landing-solution.png) | ![Accueil de la borne](docs/screenshots/kiosk-home.png) |

### Écrans de la borne

| Contrôle EPI | Signalement |
| --- | --- |
| ![Résultat du contrôle EPI](docs/screenshots/kiosk-scan-result.png) | ![Signalement d'un risque](docs/screenshots/kiosk-report.png) |

| Réflexe Sécurité | Pilotage HSE |
| --- | --- |
| ![Conseil du jour et mini-défi](docs/screenshots/kiosk-reflexe.png) | ![Tableau de bord HSE](docs/screenshots/kiosk-hse.png) |

### Caméra et petit écran

| Page caméra | Borne sur téléphone, en paysage |
| --- | --- |
| ![Page caméra](docs/screenshots/camera.png) | ![Borne en mode paysage](docs/screenshots/kiosk-landscape.png) |

## Le site vitrine

La page `/` est découpée en sections :

1. **Hero eau** — le titre AMANIQ est rempli par une vidéo d'eau en boucle, avec image de secours.
2. **Solution** — trois onglets avec photo et texte : contrôle EPI, signalement des risques, pilotage HSE.
3. **Problème** — chiffres clés, chaîne « symptôme → cause racine » et limites des méthodes classiques.
4. **Prévention** — trois étapes : je m'identifie, mon équipement est contrôlé, j'entre ou je corrige.
5. **Contact** — liens WhatsApp, LinkedIn, Facebook et Instagram.

<img src="docs/screenshots/landing-mobile.png" alt="Page d'accueil sur téléphone" width="320" />

Le site s'adapte au téléphone (vérifié à 390 px de large) et suit le mouvement réduit du système : les animations et la vidéo du titre s'arrêtent si `prefers-reduced-motion` est actif.

## La borne de zone

La borne est une application plein écran, pensée pour une tablette posée à l'entrée d'une zone. Le menu latéral donne accès à huit écrans :

| Écran | Ce qu'on y fait |
| --- | --- |
| **Accueil** | Tableau de bord du jour : contrôles, conformité, signalements, formations, évolution, écarts EPI, activité |
| **Scan caméra EPI** | Caméra en direct ou simulation, EPI requis par zone, résultat conforme ou non conforme |
| **Identification** | Choix de l'ouvrier, zone assignée, statut de formation, écarts, score |
| **Signaler un risque** | Catégorie, gravité, photo, description, suivi des signalements récents |
| **Formation flash** | Modules courts, points à retenir, quiz de validation, historique |
| **Réflexe Sécurité** | Conseil du jour, mini-défi, bibliothèque de conseils, espace responsable HSE |
| **Pilotage HSE** | Indicateurs, conformité par zone, classement, actions correctives, formations |
| **Calibration IA** | Seuil de confiance, classes reconnues, test du détecteur, lien vers la page caméra |

Deux écrans de réglage complètent la borne : **Réglages démo** (langue, zone par défaut, animations réduites, contraste, réinitialisation des données) et le retour au site.

Le résultat d'un contrôle donne des points au profil actif. Un signalement en donne aussi. Après trois non-conformités, la borne propose une formation flash.

## Parcours type sur la borne

1. L'ouvrier choisit son profil sur l'écran **Identification**.
2. Il lance le **contrôle EPI**. La caméra vérifie les équipements, ou la simulation tire un résultat.
3. Si tout est conforme, l'accès est autorisé et des points sont ajoutés.
4. Sinon, la borne propose **Je corrige** (refaire le contrôle) ou **Signaler** (ouvrir un signalement).
5. Un responsable HSE retrouve les signalements dans **Pilotage HSE** et change leur statut : à traiter, en cours, traité.
6. Le tableau de bord et les graphiques se mettent à jour avec ces actions.

## Module caméra et position

Le dossier `public/camera/` contient une page autonome de calibration. Elle charge un modèle ONNX local depuis `public/camera/vendor/ai/` et détecte le casque et l'absence de casque.

- Le traitement se fait dans le navigateur (WebAssembly). Aucune image n'est envoyée à l'extérieur.
- L'accès caméra et la géolocalisation demandent `localhost` ou un site HTTPS, et l'autorisation de l'utilisateur.
- Si la caméra est refusée, la borne reste utilisable avec le mode simulation.

La page `public/position/` cherche l'ouverture d'une porte dans l'image, puis place un cadre dessus. Elle alerte seulement si tout le corps d'une personne est dans l'ouverture : quelqu'un qui passe devant la porte ne déclenche pas l'alerte. Le cadre peut aussi se régler à la main.

Le module caméra est une démonstration de calibration. Il ne remplace pas encore le contrôle simulé de la borne et ne vérifie pas automatiquement tous les EPI.

## Langues

Trois langues sont disponibles : **français**, **anglais** et **arabe**, avec sens de lecture droite à gauche pour l'arabe.

- Le site utilise i18next (`src/i18n/`).
- La borne utilise son propre dictionnaire dans `public/safe/i18n.js`.
- Le tableau de bord React de la borne passe ses textes par ce même dictionnaire, avec `src/components/amaniq/kioskText.ts`. Un seul sélecteur suffit donc pour tout l'écran.
- Le choix de langue est gardé dans `localStorage` et partagé entre le site et la borne.

## Architecture du projet

```
src/
  routes/            Routes TanStack Start : / (site) et /kiosk (borne)
  components/amaniq/ Site vitrine et tableau de bord de la borne
  components/ui/     Composants d'interface (Radix + Tailwind)
  i18n/              Dictionnaires du site (fr, en, ar)
  lib/               Markup de la borne, utilitaires
  styles.css         Styles du site
public/
  safe/              Borne : markup, app.js, styles.css, i18n.js
  camera/            Page caméra et modèle ONNX local
  position/          Détection de position
  assets/            Logo, photos, vidéo d'eau
docs/screenshots/    Captures d'écran de ce README
```

La borne garde le code d'origine en JavaScript simple, chargé par `src/routes/kiosk.tsx` :

- le markup est dans `src/lib/kiosk-markup.ts` ;
- la logique est dans `public/safe/app.js` ;
- les styles sont dans `public/safe/styles.css` ;
- la langue est dans `public/safe/i18n.js`.

Le tableau de bord d'accueil est un composant React (`src/components/amaniq/HomeDashboard.tsx`) qui lit les données de la borne par l'événement `amaniq:home`.

### Technologies

| Partie | Outils |
| --- | --- |
| Site | React 19, TanStack Start, TanStack Router, Tailwind CSS 4, i18next |
| Graphiques | Recharts |
| Interface | Radix UI, lucide-react |
| Borne | HTML, CSS et JavaScript simples |
| Modèle caméra | ONNX Runtime Web et YOLO11n PPE local |
| Build et tests | Vite 8, Vitest, ESLint, Prettier |

## Installation et lancement

Prérequis : Node.js 20 ou plus récent (LTS conseillé) et npm.

```bash
npm install
npm run dev
```

Ouvrir l'URL affichée par Vite. Avec la configuration actuelle : `http://localhost:8080`.

Pour une version de production :

```bash
npm run build
npm run preview
```

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run build:dev` | Build en mode développement |
| `npm run preview` | Prévisualiser le build |
| `npm run test` | Tests Vitest |
| `npm run test:watch` | Tests en mode veille |
| `npm run lint` | Analyse ESLint |
| `npm run format` | Formatage Prettier |

## Données, limites et sécurité

- **Pas de backend.** Les scores, signalements, formations et conseils sont stockés dans le navigateur, sous la clé `localStorage` `sotherma-safe-v1`.
- **Données fictives.** Les chiffres, profils et signalements de départ sont une démonstration. Ils ne représentent pas un site réel.
- **Pas de partage entre appareils.** Deux tablettes ne voient pas les mêmes données, et aucune notification réelle n'est envoyée au service HSE.
- **Réinitialisation.** L'écran **Réglages démo** remet les données de départ.
- **Secrets.** Aucune clé d'API ne doit être ajoutée au code du navigateur. Les migrations de base de données ne se modifient pas à la main : le projet est relié à Lovable, qui gère ce schéma.

## Accessibilité

- Les animations respectent `prefers-reduced-motion` : la vidéo du titre ne démarre pas et les transitions sont réduites.
- Les écrans de la borne ont des libellés `aria` et des contrastes prévus pour un usage sur tablette.
- L'arabe passe la page en `dir="rtl"`.
- Les formulaires affichent leurs erreurs en texte, pas seulement par la couleur.
- L'écran de réglages propose un contraste renforcé sur les cartes.

## Photos et crédits

Les photos de démonstration de la borne sont dans `public/assets/` :

- `sim-pass-1.jpg` à `sim-pass-4.jpg` : ouvrier avec casque et gilet ;
- `sim-fail-1.jpg` et `sim-fail-3.jpg` : personne sans équipement.

La borne les tire dans un ordre mélangé : chaque photo passe une fois avant de revenir, et jamais deux fois de suite.

Les photos viennent d'Unsplash, sous licence Unsplash (usage libre, attribution non obligatoire) :

- https://unsplash.com/photos/2nFyTJ8TqUo
- https://unsplash.com/photos/9kYa--GkBPs
- https://unsplash.com/photos/ogmenj2NGho
- https://unsplash.com/photos/YnCgSPej-ac

Le titre du hero est un texte rempli par une vidéo d'eau en boucle (`public/assets/water-loop.mp4` et `.webm`, image de secours `water-poster.jpg`), dans `src/components/amaniq/VideoText.tsx`. Le composant `BottleIntro.tsx` reste dans le dépôt mais n'est plus affiché.

## Dépannage

| Problème | Cause probable | Solution |
| --- | --- | --- |
| La caméra ne s'ouvre pas | Page servie en HTTP hors `localhost`, ou permission refusée | Utiliser `localhost`, autoriser la caméra, ou passer en mode simulation |
| Le modèle IA reste hors ligne | Fichiers ONNX absents ou navigateur sans WebAssembly | Vérifier `public/camera/vendor/ai/`, utiliser un navigateur récent |
| Les données ont disparu | Navigation privée ou `localStorage` vidé | Recharger la démo ; les données de départ reviennent |
| La page est vide après un build | Route ou asset manquant | Relancer `npm run build` et lire la sortie d'erreur |

## Feuille de route

Les prochains points suivis sont dans [`roadmap.md`](roadmap.md) : remplacement du titre actuel par le composant Mesh Lettering sous licence, et vérifications d'affichage sur ordinateur et téléphone.

---

Démonstration SOTHERMA. Données simulées. Projet présenté au SOTHERMA Innovation Camp du 12 décembre 2026. La borne continue le prototype [APAHAPI/SOTHERMA-SAFE-CHALLENGE](https://github.com/APAHAPI/SOTHERMA-SAFE-CHALLENGE), commencé par un membre de l'équipe.
