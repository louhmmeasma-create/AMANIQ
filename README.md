# AMANIQ — Prévention intelligente des risques industriels

Projet React (Vite + TanStack Start) enrichi avec les fonctionnalités complètes du prototype SOTHERMA SAFE.

## Prérequis
- Node.js 20+ (Node.js LTS recommandé)
- npm

## Installation et lancement
Depuis le dossier du projet :

```bash
npm install
npm run dev
```

Ouvrir l'URL affichée par Vite (généralement http://localhost:3000).

## Pages
- `/` : landing page AMANIQ
- `/kiosk` : borne de zone (contrôle EPI de démonstration, signalement, formation flash et pilotage HSE)
- `/camera/index.html` : calibration caméra avec modèle YOLO/ONNX local et suivi GPS / simulation de zone
- `/position/index.html` : détection de position, danger si une personne se tient entre les montants de porte

## Fonctionnalités de la borne
- Sélection de la zone et identification d'un ouvrier
- Contrôle EPI simulé par zone (résultat aléatoire ou forcé, photo assortie), résultat et points
- Signalement de risques avec catégorie et gravité
- Formation flash déclenchée après 3 non-conformités, QCM et score
- Tableau de bord HSE, traitement et réouverture des signalements
- Persistance locale via `localStorage`

## Module caméra IA
Le module `/camera/index.html` charge le modèle ONNX local depuis `public/camera/vendor/ai/`.
Il nécessite un navigateur compatible et l'autorisation caméra. `getUserMedia` et la géolocalisation sont généralement disponibles sur `localhost` ou un site HTTPS.
Le module `/position/index.html` cherche l'ouverture de la porte dans l'image (montants et linteau), puis pose le cadre dessus. Le même modèle repère la personne et alerte seulement si tout son corps est dans l'ouverture : quelqu'un qui passe devant la porte ne déclenche pas l'alerte. Le cadre se règle aussi à la main dans la page.
La caméra IA est un module de calibration indépendant : elle détecte le casque / l'absence de casque. Elle ne remplace pas encore le contrôle simulé de la borne et ne vérifie pas automatiquement tous les EPI.

## Photos de démonstration
`public/assets/sim-pass-1.jpg` à `sim-pass-4.jpg` montrent un ouvrier avec casque et gilet, `sim-fail-1.jpg` et `sim-fail-3.jpg` une personne sans équipement.
La borne tire ces photos dans un ordre mélangé : chaque photo passe une fois avant de revenir, et jamais deux fois de suite.
Les photos d'origine venaient d'Unsplash, sous licence Unsplash (usage libre, attribution non obligatoire).
- https://unsplash.com/photos/2nFyTJ8TqUo
- https://unsplash.com/photos/9kYa--GkBPs
- https://unsplash.com/photos/ogmenj2NGho
- https://unsplash.com/photos/YnCgSPej-ac

## Données
Le prototype utilise des données fictives stockées dans le navigateur. Il n'y a pas de backend partagé entre plusieurs appareils ni de notification réelle vers un service HSE.

## Commandes
```bash
npm run dev       # développement
npm run build     # build production
npm run test      # tests
npm run lint      # analyse statique
```

## Animation d'ouverture AMANIQ

La landing page affiche une introduction cinématique d'environ 3,85 secondes lors de la première visite : deux bouteilles se croisent, un impact aquatique apparaît, puis le logo AMANIQ et son slogan révèlent la page existante. L'animation utilise Framer Motion, sans vidéo ni GIF, et possède une version allégée sur mobile. Elle respecte `prefers-reduced-motion`.

L'affichage est mémorisé dans `localStorage` sous la clé `amaniq-intro-seen-v1`. Pour rejouer l'introduction pendant les tests, ouvrez la console du navigateur et exécutez :

```js
localStorage.removeItem("amaniq-intro-seen-v1");
location.reload();
```
