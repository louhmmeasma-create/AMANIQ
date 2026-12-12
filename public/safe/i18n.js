/* AMANIQ kiosk translations (FR source, EN and AR).
   The kiosk markup and the demo app stay in French; this module swaps the text
   in place, so the whole screen changes language without a reload. */
(function () {
  'use strict';

  var STORAGE = 'amaniq-kiosk-language';
  var APP_STORAGE = 'amaniq-language';
  var LANGS = ['fr', 'en', 'ar'];

  var en = {
    // top bar + nav
    'Accueil': 'Home',
    'Scan caméra EPI': 'PPE camera scan',
    'Identification': 'Identification',
    'Signaler un risque': 'Report a risk',
    'Formation flash': 'Flash training',
    'Réflexe Sécurité': 'Safety reflex',
    'Pilotage HSE': 'HSE dashboard',
    'Calibration IA': 'AI calibration',
    'Réglages démo': 'Demo settings',
    'Landing page': 'Landing page',
    'Accueil site': 'Site home',
    'Ouvrir ou fermer le menu': 'Open or close the menu',
    'Messages de sensibilisation': 'Awareness messages',
    'Un message au hasard pendant la journée': 'A random message during the day',
    'Afficher un message maintenant': 'Show a message now',
    'Le réflexe qui sauve : regarder avant de franchir une porte de zone.': 'The reflex that saves: look before you cross a zone door.',
    'Une zone propre est une zone sûre. Rangez un outil avant de partir.': 'A clean zone is a safe zone. Put a tool away before you leave.',
    'Signaler n’est pas dénoncer : c’est protéger la personne qui vient après vous.': 'Reporting is not telling on someone: it protects the person after you.',
    'Boire de l’eau toutes les heures évite la fatigue de fin de poste.': 'Drink water every hour to avoid end-of-shift fatigue.',
    'Mains libres, pas courts : la règle en zone humide.': 'Free hands, short steps: the rule in wet zones.',
    'Un collègue distrait ? Parlez-lui avant qu’il ne se blesse.': 'A distracted colleague? Talk to them before they get hurt.',
    'Le gilet se vérifie en trois secondes : fermé, propre, réfléchissant.': 'Check the vest in three seconds: closed, clean, reflective.',
    'La précipitation de fin de poste cause plus d’accidents que la machine.': 'The end-of-shift rush causes more accidents than the machine.',
    'Cinq minutes de rangement évitent une chute.': 'Five minutes of tidying avoid a fall.',
    'L’entraide entre collègues est la meilleure des protections.': 'Helping each other is the best protection.',
    'Un casque choqué se remplace, même s’il paraît intact.': 'A helmet that took a hit is replaced, even if it looks intact.',
    'Le dernier contrôle de la journée vaut autant que le premier.': 'The last check of the day counts as much as the first.',
    'Un bruit fort fatigue sans faire mal : protégez vos oreilles.': 'Loud noise tires you without hurting: protect your ears.',
    'Personne ne connaît mieux votre poste que vous. Vos idées comptent.': 'Nobody knows your post better than you. Your ideas count.',
    'Rangez les câbles au sol : une chute coûte plus cher qu’un détour.': 'Coil cables on the floor: a fall costs more than a detour.',
    'Un doute sur une machine ? Demandez avant de démarrer.': 'Not sure about a machine? Ask before you start it.',
    'Le gant protège la main, pas l’imprudence.': 'A glove protects the hand, not carelessness.',
    'Signalez une fuite tout de suite : une flaque devient une glissade.': 'Report a leak at once: a puddle becomes a slip.',
    'Lisez l’écran de contrôle avant de toucher aux commandes.': 'Read the control screen before you touch the controls.',
    'Deux minutes d’étirement au démarrage évitent un tour de rein.': 'Two minutes of stretching at the start avoid a back strain.',
    'Un extincteur dégagé est un extincteur utilisable.': 'A clear extinguisher is a usable extinguisher.',
    'En zone froide, gants et bonnet : le froid endort les réflexes.': 'In a cold zone, gloves and a hat: cold numbs your reflexes.',
    'Portez une charge à la fois, jamais deux.': 'Carry one load at a time, never two.',
    'Un poste bien éclairé évite une erreur de lecture.': 'A well-lit post avoids a misread.',
    'Caméra indisponible sur ce navigateur.': 'Camera not available in this browser.',
    'Caméra indisponible': 'Camera not available',
    'Caméra non détectée': 'No camera found',
    'Utilisez le bouton Simuler pour tester le parcours.': 'Use the Simulate button to test the flow.',
    'La caméra nécessite HTTPS ou localhost.': 'The camera needs HTTPS or localhost.',
    'Contexte non sécurisé': 'Not a secure context',
    'Ouverture de la caméra et du modèle IA…': 'Opening the camera and the AI model…',
    'Demande caméra…': 'Asking for the camera…',
    'Caméra ouverte · chargement du modèle IA…': 'Camera open · loading the AI model…',
    'Chargement YOLO11n…': 'Loading YOLO11n…',
    'Caméra active · modèle IA indisponible (mode manuel)': 'Camera on · AI model unavailable (manual mode)',
    'IA indisponible': 'AI unavailable',
    'Modèle IA non chargé': 'AI model not loaded',
    'Vous pouvez valider manuellement ou simuler le contrôle.': 'You can validate by hand or simulate the check.',
    'Caméra + modèle IA actifs · placez-vous face à la caméra': 'Camera and AI model on · stand in front of the camera',
    'IA YOLO11n active': 'YOLO11n AI active',
    'Analyse en direct…': 'Live analysis…',
    'Le modèle détecte le casque et les EPI sur le flux vidéo.': 'The model detects the helmet and the PPE on the video feed.',
    'Accès caméra refusé · autorisez la caméra dans le navigateur.': 'Camera access denied · allow the camera in the browser.',
    'Aucune caméra trouvée sur cet appareil.': 'No camera on this device.',
    'Impossible d’activer la caméra.': 'Cannot start the camera.',
    'Caméra bloquée': 'Camera blocked',
    'Caméra inaccessible': 'Camera unreachable',
    'Réessayez ou utilisez la simulation pour continuer la démo.': 'Try again or use the simulation to continue the demo.',
    'Analyse': 'Analysing',
    'En attente': 'Waiting',
    'Non vérifié': 'Not verified',
    'Utilisez le mode paysage pour une meilleure expérience': 'Use landscape mode for better experience',
    'Tournez votre téléphone. Le mode paysage montre mieux la borne.': 'Turn your phone. Landscape mode shows the kiosk better.',
    'Rester en mode portrait': 'Keep portrait mode',
    'Manquant': 'Missing',
    'Initialisation caméra & IA…': 'Starting the camera and the AI…',
    'Autorisez la caméra pour démarrer la détection YOLO11n.': 'Allow the camera to start YOLO11n detection.',
    'Simulation du contrôle EPI…': 'Simulating the PPE check…',
    'Casque détecté': 'Helmet detected',
    'Alerte : aucun casque': 'Alert: no helmet',
    'Sans casque détecté': 'No helmet detected',
    'Contrôle conforme · validation en cours…': 'Check passed · validating…',
    'Contrôle conforme · enregistrement…': 'Check passed · saving…',
    'Non-conformité confirmée…': 'Non-compliance confirmed…',
    'Personne détectée': 'Person detected',
    'Approchez la tête face à la caméra pour vérifier le casque.': 'Bring your head close to the camera to check the helmet.',
    'Personne détectée · vérification du casque…': 'Person detected · checking the helmet…',
    'IA active · en attente': 'AI active · waiting',
    'Aucune détection': 'No detection',
    'Placez votre tête et vos épaules dans le cadre.': 'Put your head and shoulders in the frame.',
    'Caméra active · placez-vous dans le cadre': 'Camera on · stand in the frame',
    'Caméra active · erreur temporaire de détection': 'Camera on · temporary detection error',
    'Casque': 'Helmet',
    'Sans casque': 'No helmet',
    'Personne': 'Person',
    'Gilet': 'Vest',
    'Aléatoire': 'Random',
    'Contrôle simulé': 'Simulated check',
    'Photo de démonstration · analyse en cours.': 'Demo photo · analysis running.',
    'Simulation · aléatoire': 'Simulation · random',
    'Photo du contrôle simulé': 'Photo of the simulated check',
    'Travailleur équipé': 'Worker in full PPE',
    'Personne sans EPI': 'Person without PPE',
    'Analyse de la photo par le modèle IA local…': 'The local AI model analyses the photo…',
    'Photo non conforme': 'Photo not compliant',
    'Équipement manquant détecté sur la photo': 'Missing equipment detected in the photo',
    'EPI de zone non reconnu : le contrôle sera refusé.': 'Zone PPE not recognised: the check will be refused.',
    'Photo conforme': 'Photo compliant',
    'Casque et gilet reconnus par le modèle sur la photo.': 'The model recognised the helmet and the vest in the photo.',
    'Résultat tiré de la photo, sans analyse du modèle.': 'Result taken from the photo, without a model run.',
    'Langue': 'Language',
    'Retour': 'Back',
    'Navigation borne': 'Kiosk navigation',
    'Démo borne · Tablette de zone': 'Zone tablet demo',
    'Atelier embouteillage': 'Bottling workshop',
    'Quai d’expédition': 'Shipping dock',
    'Chambre froide': 'Cold room',
    'Atelier maintenance': 'Maintenance workshop',
    // home
    'Touchez l’écran ou utilisez le menu à gauche': 'Tap the screen or use the menu on the left',
    'Contrôle EPI': 'PPE check',
    'Caméra de zone · Détection IA en direct': 'Zone camera · Live AI detection',
    'Photo, zone et gravité en 2 touches': 'Photo, zone and severity in 2 taps',
    'Aujourd’hui': 'Today',
    'Défi du jour : 1 risque signalé avant 14 h · +20 points': 'Daily challenge: 1 risk reported before 2 pm · +20 points',
    // check-in
    'Zone ·': 'Zone ·',
    'Étape 1 sur 3': 'Step 1 of 3',
    'Qui êtes-vous ?': 'Who are you?',
    'Touchez votre nom pour ouvrir immédiatement le scan caméra.': 'Tap your name to start the camera scan right away.',
    'Contrôle IA automatique': 'Automatic AI check',
    'La caméra s’ouvre avec notre modèle IA local YOLO11n PPE pour détecter casque et gilet en temps réel.': 'The camera starts with our local YOLO11n PPE model to detect helmet and vest in real time.',
    'Vos points sont ajoutés à votre score': 'Your points are added to your score',
    'Le responsable HSE voit les écarts': 'The HSE manager sees the gaps',
    'Vos données restent sur la tablette': 'Your data stays on the tablet',
    'Lancer le scan visiteur': 'Start visitor scan',
    // scan
    'Contrôle EPI en direct': 'Live PPE check',
    'Caméra + Modèle IA local ·': 'Camera + local AI model ·',
    'Ouverture de la caméra…': 'Opening the camera…',
    'Valider le contrôle': 'Confirm the check',
    'Réessayer caméra': 'Retry camera',
    'Simuler le contrôle': 'Simulate the check',
    'EPI requis': 'Required PPE',
    'Détection IA en attente': 'AI detection pending',
    'Placez-vous face à la caméra pour détecter votre casque et votre gilet.': 'Stand in front of the camera to detect your helmet and vest.',
    'Caméra de zone · live': 'Zone camera · live',
    'Modèle IA : initialisation…': 'AI model: starting…',
    // report
    'Étape 1 sur 2': 'Step 1 of 2',
    'Quel risque ?': 'Which risk?',
    'Gravité': 'Severity',
    'Envoyer le signalement': 'Send the report',
    'Détection automatique': 'Automatic detection',
    'Zone': 'Zone',
    'Heure': 'Time',
    'Déclaré par': 'Reported by',
    '+30 points': '+30 points',
    'Chaque signalement est validé par le responsable HSE.': 'Each report is checked by the HSE manager.',
    'Une alerte part immédiatement. L’action est suivie dans le tableau de pilotage.': 'An alert goes out at once. The action is tracked in the dashboard.',
    // risk categories
    'Sol glissant': 'Slippery floor',
    'Fuite, huile, eau': 'Leak, oil, water',
    'Électricité': 'Electricity',
    'Câble, prise, tableau': 'Cable, socket, panel',
    'Machine': 'Machine',
    'Protection, arrêt': 'Guard, stop',
    'Produit chimique': 'Chemical product',
    'Fuite, étiquette': 'Leak, label',
    'EPI manquant': 'Missing PPE',
    'Casque, gilet, gants': 'Helmet, vest, gloves',
    'Autre risque': 'Other risk',
    'À décrire au HSE': 'Describe it to HSE',
    // severity + status
    'Faible': 'Low',
    'Moyen': 'Medium',
    'Élevé': 'High',
    'À traiter': 'To handle',
    'En cours': 'In progress',
    'Traité': 'Done',
    'Formé': 'Trained',
    'Formation requise': 'Training required',
    'Aucun écart': 'No gap',
    'Visiteur': 'Visitor',
    'Visiteur (scan rapide)': 'Visitor (quick scan)',
    // PPE names
    'Casque de protection': 'Protective helmet',
    'Gilet réfléchissant': 'Hi-vis vest',
    'Chaussures de sécurité': 'Safety shoes',
    'Lunettes de protection': 'Safety glasses',
    'Gants anti-coupure': 'Cut-resistant gloves',
    // feed fragments
    'contrôles EPI aujourd’hui ·': 'PPE checks today ·',
    'conformes': 'compliant',
    'signalement': 'report',
    'signalements': 'reports',
    'en attente de traitement': 'waiting to be handled',
    'Aucun signalement en attente': 'No report waiting',
    'ouvrier': 'worker',
    'ouvriers': 'workers',
    'en attente de formation': 'waiting for training',
    'Aucune formation en attente': 'No training waiting',
    'Bon réflexe :': 'Good reflex:',
    'Zone fragile :': 'Weak zone:',
    '% de conformité cette semaine': '% compliance this week',
    'contrôles ·': 'checks ·',
    '% conformes': '% compliant',
    // training
    'Auto-formation ·': 'Self-training ·',
    'Étape 1 sur 2 · Vidéo et QCM': 'Step 1 of 2 · Video and quiz',
    'Simulation': 'Simulation',
    'Valider mes réponses': 'Submit my answers',
    'Apprenant': 'Learner',
    'Déclencheur': 'Trigger',
    'Module': 'Module',
    'QCM': 'Quiz',
    '+50 points': '+50 points',
    'Formation validée = 50 points. Le responsable HSE voit la progression par ouvrier.': 'Training passed = 50 points. The HSE manager sees each worker progress.',
    'La formation se déclenche après 3 non-conformités. Elle est personnelle et reste sur la tablette.': 'Training starts after 3 non-compliances. It is personal and stays on the tablet.',
    // dashboard
    'Aujourd’hui · Vue superviseur': 'Today · Supervisor view',
    'Contrôles': 'Checks',
    'Conformité': 'Compliance',
    'Signalements ouverts': 'Open reports',
    'Formations validées': 'Passed trainings',
    'Traiter': 'Handle',
    'Rouvrir': 'Reopen',
    'Lancer': 'Start',
    'Aucun écart ce mois': 'No gap this month',
    '1 écart': '1 gap',
    '2 non-conformités sur ce thème. Programmez une sensibilisation en début de poste et dans l’auto-formation.': '2 non-compliances on this theme. Plan a briefing at shift start and in self-training.',
    'Fuite / sol glissant': 'Leak / slippery floor',
    'Palette mal rangée': 'Badly stored pallet',
    'Câble dénudé': 'Bare cable',
    'Chariot sans avertisseur': 'Truck without horn',
    'Signalements': 'Reports',
    'Conformité par zone': 'Compliance by zone',
    'Classement': 'Ranking',
    'Formation et prévention': 'Training and prevention',
    '3 écarts = formation flash': '3 gaps = flash training',
    // safety reflex
    'Un petit geste aujourd\'hui, une journée plus sûre demain.': 'A small action today, a safer day tomorrow.',
    'Profil :': 'Profile:',
    'Espace collaborateur': 'Worker area',
    'Espace responsable HSE': 'HSE manager area',
    'Sensibilisation': 'Awareness',
    'À ne pas oublier': 'Do not forget',
    'Historique de mes conseils reçus': 'History of tips received',
    'Administration HSE': 'HSE administration',
    'Ajouter un conseil sécurité': 'Add a safety tip',
    'Bibliothèque IA : prête': 'AI library: ready',
    'Titre accrocheur (court et clair)': 'Catchy title (short and clear)',
    'Catégorie de risque': 'Risk category',
    'Conseil pratique et court (accessible à tous)': 'Short practical tip (for everyone)',
    'Zone associée': 'Related zone',
    'Poste ciblé': 'Target position',
    'Validé par le responsable HSE': 'Approved by the HSE manager',
    'Enregistrer le conseil': 'Save the tip',
    'Annuler la modification': 'Cancel the change',
    'Bibliothèque de contenus': 'Content library',
    'Tous les conseils (validation & affectation)': 'All tips (approval & assignment)',
    // reflex categories
    'Équipements de protection (EPI)': 'Protective equipment (PPE)',
    'Machines et équipements': 'Machines and equipment',
    'Manutention': 'Handling',
    'Risques de chute': 'Fall risks',
    'Produits chimiques': 'Chemical products',
    'Hygiène et environnement': 'Hygiene and environment',
    // demo sheet
    'Réglages': 'Settings',
    'Fermer': 'Close',
    'Calibration caméra': 'Camera calibration',
    'Détection du casque en direct · page séparée': 'Live helmet detection · separate page',
    'Détection de position': 'Position detection',
    'Danger si une personne entre par la porte': 'Danger when a person enters through the door',
    'Mode démo': 'Demo mode',
    'Zone de la tablette': 'Tablet zone',
    'Résultat caméra (si mode simulé)': 'Camera result (simulated mode)',
    'Conforme': 'Compliant',
    'Non conforme': 'Non-compliant',
    'Réinitialiser les données de démo': 'Reset demo data',
    // results
    'Accès autorisé': 'Access granted',
    'Terminer': 'Finish',
    'Contrôle terminé ·': 'Check finished ·',
    'Contrôle terminé': 'Check finished',
    'Non-conformité enregistrée. Le responsable HSE est prévenu.': 'Non-compliance recorded. The HSE manager is alerted.',
    'Je corrige': 'I fix it',
    'Signaler': 'Report',
    'Terminer sans points': 'Finish without points',
    'Merci': 'Thank you',
    'Signalement envoyé ·': 'Report sent ·',
    'Signalement envoyé': 'Report sent',
    'Le responsable HSE reçoit l’alerte. Le suivi est visible dans le pilotage.': 'The HSE manager gets the alert. Tracking shows in the dashboard.',
    'de la semaine ·': 'of the week ·',
    'points': 'points',
    // toasts
    'Choisissez d’abord un type de risque': 'Choose a risk type first',
    'Répondez à toutes les questions': 'Answer all the questions',
    'Réflexe validé · +15 points ajoutés': 'Reflex confirmed · +15 points added',
    'Données de démo réinitialisées': 'Demo data reset',
    'Conseil supprimé': 'Tip deleted',
    'Conseil modifié': 'Tip changed',
    'Nouveau conseil ajouté à la bibliothèque': 'New tip added to the library',
    'Conseil validé pour diffusion': 'Tip approved for publication',
    'Conseil mis en pause': 'Tip paused',
    'Zone :': 'Zone:',
    // reflex UI
    'Choisir le collaborateur': 'Choose the worker',
    'J’ai compris': 'I understand',
    'Adapté à votre poste · contenu validé HSE': 'Fits your position · HSE-approved content',
    'Choisissez la bonne réaction pour gagner +10 points.': 'Pick the right reaction to earn +10 points.',
    'Validé HSE': 'HSE approved',
    'Compris': 'Understood',
    'Hier': 'Yesterday',
    'Avant-hier': 'Two days ago',
    'Catégories de risques': 'Risk categories',
    'Espace Réflexe Sécurité': 'Safety reflex area',
    'Mini-défi sécurité du jour': 'Safety mini-challenge of the day',
    'Toutes': 'All',
    'Ligne 2': 'Line 2',
    'Expédition': 'Shipping',
    'Qualité': 'Quality',
    'Quai': 'Dock',
    'Maintenance': 'Maintenance',
    // reflex tips
    'Casque attaché avant d’entrer': 'Helmet strapped before you enter',
    'Attachez la jugulaire de votre casque avant de franchir la porte de l’atelier. En cas de choc ou de mouvement brusque, le casque reste bien en place.': 'Fasten your helmet chin strap before you cross the workshop door. In a shock or a sudden movement, the helmet stays in place.',
    'Sol mouillé : signalez et sécurisez': 'Wet floor: report and secure',
    'Si vous voyez de l’eau ou de l’huile au sol près de la ligne d’embouteillage, posez un cône et prévenez la borne tout de suite. Un sol sec évite une chute grave.': 'If you see water or oil on the floor near the bottling line, put a cone and alert the kiosk at once. A dry floor prevents a serious fall.',
    'Arrêt complet avant toute intervention': 'Full stop before any work',
    'Ne passez jamais la main près d’un convoyeur ou d’une machine en marche. Coupez et consignez l’équipement avant de débloquer une bouteille.': 'Never put your hand near a conveyor or a running machine. Stop and lock out the equipment before you clear a bottle.',
    'Pliez les genoux, gardez le dos droit': 'Bend your knees, keep your back straight',
    'Pour soulever un pack ou un carton, approchez la charge du corps et poussez avec les jambes. Ne tournez jamais le dos en portant une charge.': 'To lift a pack or a box, hold the load close and push with your legs. Never twist your back while carrying a load.',
    'Lisez l’étiquette avant d’ouvrir': 'Read the label before you open',
    'Vérifiez toujours le bidon et mettez gants et lunettes avant de manipuler un produit de nettoyage ou de désinfection. Ne transvasez jamais sans étiquette.': 'Always check the container and wear gloves and glasses before you handle a cleaning or sanitising product. Never decant without a label.',
    'Zone propre, geste sûr': 'Clean zone, safe action',
    'Rangez les films plastiques, cartons et outils dès la fin de la tâche et jetez les déchets dans le bon bac. Un passage dégagé protège toute l’équipe.': 'Put away plastic film, boxes and tools at the end of the task and drop waste in the right bin. A clear walkway protects the whole team.',
    'Gilet fermé pour être bien visible': 'Closed vest to stay visible',
    'Fermez votre gilet réfléchissant sur le quai et près des chariots élévateurs. Un gilet ouvert ou sale réduit votre visibilité de moitié.': 'Close your hi-vis vest on the dock and near forklifts. An open or dirty vest halves your visibility.',
    'Trois points d’appui sur les marches': 'Three points of contact on steps',
    'En montant ou descendant d’un quai ou d’une passerelle, gardez toujours une main sur la rampe. Ne marchez jamais en regardant un écran.': 'When you go up or down a dock or a walkway, always keep one hand on the rail. Never walk while looking at a screen.',
    // safety quizzes
    'Que faire si tu remarques une fuite d’eau sur le sol ?': 'What do you do if you see water leaking on the floor?',
    'Continuer le travail et attendre la fin du poste': 'Keep working and wait for the end of the shift',
    'Baliser la zone, éviter le passage et signaler immédiatement': 'Mark the area, keep people away and report it at once',
    'Passer vite par-dessus sans prévenir personne': 'Step over it quickly and tell no one',
    'Un sol mouillé est la première cause de glissade. En balisant et en signalant tout de suite, tu protèges tous tes collègues.': 'A wet floor is the first cause of slips. Mark it and report it at once to protect your colleagues.',
    'Une bouteille reste coincée sur le convoyeur en mouvement. Quel est le bon réflexe ?': 'A bottle is stuck on a moving conveyor. What is the right reflex?',
    'L’attraper rapidement à la main sans arrêter la ligne': 'Grab it quickly by hand without stopping the line',
    'Appuyer sur l’arrêt de sécurité avant d’intervenir': 'Press the safety stop before you reach in',
    'Utiliser un outil métallique pendant que ça tourne': 'Use a metal tool while it runs',
    'On n’intervient jamais sur une machine en mouvement. L’arrêt complet évite tout risque de pincement ou d’entraînement.': 'Never work on a moving machine. A full stop removes any risk of pinching or dragging.',
    'Tu dois porter un carton lourd vers une palette. Comment protéger ton dos ?': 'You must carry a heavy box to a pallet. How do you protect your back?',
    'Plier les genoux, garder le dos droit et la charge près du corps': 'Bend your knees, keep your back straight and the load close',
    'Garder les jambes tendues et se pencher en avant': 'Keep your legs straight and lean forward',
    'Tirer le carton d’une seule main en tournant le buste': 'Pull the box with one hand and twist your torso',
    'Ce sont les jambes qui doivent fournir l’effort, jamais la colonne vertébrale.': 'Your legs must do the work, never your spine.',
    'Avant d’utiliser un produit de nettoyage concentré, que dois-tu vérifier ?': 'Before you use a concentrated cleaning product, what must you check?',
    'Rien si l’odeur semble légère': 'Nothing if the smell seems mild',
    'L’étiquette de danger et les EPI demandés (gants, lunettes)': 'The hazard label and the required PPE (gloves, glasses)',
    'Uniquement la date de fabrication': 'Only the production date',
    'L’étiquette indique en 3 secondes si des gants ou des lunettes sont obligatoires contre les éclaboussures.': 'The label tells you in 3 seconds if gloves or glasses are required against splashes.',
    // training modules
    'Le casque qui sauve': 'The helmet that saves',
    'Simulation : un outil tombe de 3 m. Sans casque, le choc est direct. Avec casque, la force est répartie.': 'Simulation: a tool falls from 3 m. Without a helmet the shock is direct. With a helmet the force is spread.',
    'Le casque se met avant d’entrer en zone et la jugulaire se fixe avant de marcher. Un casque choqué se remplace.': 'Put the helmet on before you enter the zone and fasten the strap before you walk. A helmet that took a shock must be replaced.',
    'Un outil tombe de 3 mètres. Que fait le casque ?': 'A tool falls from 3 metres. What does the helmet do?',
    'Il arrête l’objet': 'It stops the object',
    'Il répartit le choc sur la tête': 'It spreads the shock over the head',
    'Il protège seulement du bruit': 'It only protects from noise',
    'Quand fixez-vous la jugulaire ?': 'When do you fasten the chin strap?',
    'Jamais, c’est plus confortable': 'Never, it is more comfortable',
    'Toujours, avant d’entrer en zone': 'Always, before you enter the zone',
    'Seulement en hauteur': 'Only when working at height',
    'Votre casque a reçu un choc fort. Vous…': 'Your helmet took a strong shock. You…',
    'Continuez avec le même casque': 'Keep the same helmet',
    'Le montrez au HSE et le remplacez': 'Show it to HSE and replace it',
    'Le rangez pour le prochain poste': 'Store it for the next shift',
    'Voir et être vu': 'See and be seen',
    'Simulation : un chariot recule. Le conducteur ne voit que les silhouettes claires et réfléchissantes.': 'Simulation: a truck backs up. The driver only sees light, reflective shapes.',
    'Le gilet réfléchissant rend visible à 100 m. Un gilet déchiré ou sale ne renvoie plus la lumière.': 'The hi-vis vest makes you visible at 100 m. A torn or dirty vest no longer reflects light.',
    'Le gilet réfléchissant sert à…': 'The hi-vis vest is used to…',
    'Être vu par les conducteurs d’engins': 'Be seen by machine drivers',
    'Tenir chaud': 'Stay warm',
    'Protéger des produits chimiques': 'Protect from chemicals',
    'Un gilet déchiré…': 'A torn vest…',
    'Reste conforme': 'Stays compliant',
    'Se remplace tout de suite': 'Must be replaced at once',
    'Se porte sous la veste': 'Goes under the jacket',
    'Les pieds d’abord': 'Feet first',
    'Simulation : une palette glisse du chariot. La coque de sécurité bloque le choc sur les orteils.': 'Simulation: a pallet slides off the truck. The safety toe cap blocks the shock.',
    'La coque protège des chutes d’objets et la semelle anti-dérapante protège des sols mouillés.': 'The toe cap protects from falling objects and the anti-slip sole protects on wet floors.',
    'Les chaussures de sécurité protègent contre…': 'Safety shoes protect against…',
    'La chute d’objets et la glissade': 'Falling objects and slips',
    'Le froid seulement': 'Cold only',
    'La poussière': 'Dust',
    'La semelle est usée. Vous…': 'The sole is worn. You…',
    'Attendez la fin du mois': 'Wait until the end of the month',
    'Demandez un remplacement': 'Ask for a replacement',
    'Ajoutez une semelle fine': 'Add a thin insole',
    'Protéger les yeux': 'Protect your eyes',
    'Simulation : une projection part de la ligne. Les lunettes arrêtent les éclats avant l’œil.': 'Simulation: a projection leaves the line. The glasses stop the splinters before the eye.',
    'Les projections vont vite et ne préviennent pas. Les lunettes de zone se portent par-dessus les lunettes de vue.': 'Projections are fast and give no warning. Zone glasses are worn over prescription glasses.',
    'Les lunettes de protection servent contre…': 'Safety glasses protect against…',
    'Le soleil seulement': 'Sun only',
    'Les projections et la poussière': 'Projections and dust',
    'Le bruit': 'Noise',
    'Vous portez des lunettes de vue. Vous…': 'You wear prescription glasses. You…',
    'Enlevez toute protection': 'Remove all protection',
    'Portez une protection adaptée par-dessus ou sur mesure': 'Wear suitable protection over them or custom glasses',
    'Ne portez rien': 'Wear nothing',
    'La bonne paire': 'The right pair',
    'Simulation : une tôle coupe. Le gant anti-coupure arrête la lame, la main reste intacte.': 'Simulation: a metal sheet cuts. The cut-resistant glove stops the blade, the hand stays intact.',
    'Le gant se choisit selon le risque : coupure, chaleur ou produit chimique. Un gant troué ne protège plus.': 'Choose the glove for the risk: cut, heat or chemical. A glove with a hole no longer protects.',
    'Avant de choisir des gants, il faut…': 'Before you choose gloves, you must…',
    'Connaître le risque (coupure, chimique)': 'Know the risk (cut, chemical)',
    'Prendre la plus grande taille': 'Take the largest size',
    'Prendre n’importe quelle paire': 'Take any pair',
    'Un gant troué…': 'A glove with a hole…',
    'Se garde pour les petites tâches': 'Is kept for small tasks',
    'Se répare avec du ruban': 'Is repaired with tape',
    // rappel du jour
    'Rappel du jour': 'Daily reminder',
    'Lire': 'Read',
    'Lu': 'Read',
    'Cette semaine': 'This week',
    'J’ai lu le rappel': 'I read the reminder',
    'Un rappel par jour, au début du poste. Aucun contrôle, aucune note.': 'One reminder a day, at the start of the shift. No check, no score.',
    'Rappels du jour lus': 'Daily reminders read',
    'Pas encore de série': 'No streak yet',
    'Réflexe EPI': 'PPE reflex',
    'Signaler': 'Reporting',
    'Sol mouillé': 'Wet floor',
    'Machine': 'Machine',
    'Bruit': 'Noise',
    'Chariot': 'Forklift',
    'Chute d’objets': 'Falling objects',
    'Visibilité': 'Visibility',
    'Froid': 'Cold',
    'Sol gelé': 'Frozen floor',
    'Gants': 'Gloves',
    'Consignation': 'Lockout',
    'Projections': 'Splashes',
    'Câble': 'Cable',
    'Casque, gilet, chaussures : trois secondes de contrôle avant de franchir la porte de zone.': 'Helmet, vest, shoes: three seconds of checking before you cross the zone door.',
    'Un EPI oublié se voit au contrôle. Un EPI mal fixé ne se voit pas : vérifiez la jugulaire et le scratch du gilet avant d’entrer.': 'A forgotten PPE shows at the check. A badly fixed PPE does not show: check the chin strap and the vest hook-and-loop before you enter.',
    'Un risque signalé vaut mieux qu’un accident évité par chance.': 'A reported risk is better than an accident avoided by luck.',
    'Signaler n’est pas dénoncer. Le signalement ferme la boucle : la zone est corrigée et le responsable HSE suit l’action.': 'Reporting is not telling on someone. A report closes the loop: the zone is fixed and the HSE manager follows the action.',
    'Une flaque près de la remplisseuse ne se voit pas sous les bacs. Signalez-la avant la prochaine équipe.': 'A puddle near the filler hides under the crates. Report it before the next shift.',
    'La chute sur sol mouillé est la première cause d’accident dans l’atelier. Un signalement de 30 secondes évite des semaines d’arrêt.': 'A fall on a wet floor is the first cause of accidents in the plant. A 30-second report avoids weeks off work.',
    'Un convoyeur à l’arrêt peut redémarrer à distance. Ne l’enjambez jamais, même pour deux secondes.': 'A stopped conveyor can restart from a distance. Never step over it, even for two seconds.',
    'La ligne repart depuis la salle de commande, sans voir la zone. Le passage se fait par la porte prévue, jamais par-dessus le tapis.': 'The line restarts from the control room, with no view of the zone. Always use the door, never step over the belt.',
    'Le bruit de la ligne fatigue sans faire mal. Mettez les bouchons avant d’entrer, pas après.': 'The noise of the line tires you without hurting. Put the earplugs in before you enter, not after.',
    'Une exposition forte et courte suffit à abîmer l’audition. Les protections auditives se mettent à la porte de la zone.': 'A short loud exposure is enough to damage hearing. Hearing protection goes on at the zone door.',
    'Regardez les yeux du conducteur de chariot. S’il ne vous regarde pas, il ne vous voit pas.': 'Look at the forklift driver’s eyes. If he does not look at you, he does not see you.',
    'Le chariot s’arrête en quelques mètres seulement. Le contact visuel vaut mieux qu’un coup de klaxon.': 'A forklift stops in only a few metres. Eye contact is better than a horn.',
    'Rien ne se pose au-dessus d’un passage : la palette qui a l’air stable est souvent celle qui tombe.': 'Nothing is stored above a walkway: the pallet that looks stable is often the one that falls.',
    'Les charges se rangent au sol ou dans les racks, jamais contre un mur ou sur un transpalette en attente.': 'Loads go on the floor or in the racks, never against a wall or on a waiting pallet truck.',
    'Un gilet sale ne renvoie plus la lumière. Échangez-le au magasin dès qu’il est taché.': 'A dirty vest no longer reflects light. Swap it at the store as soon as it is stained.',
    'Le gilet réfléchissant rend visible à 100 m. Une fois taché ou déchiré, il ne renvoie plus la lumière des phares.': 'A reflective vest makes you visible at 100 m. Once stained or torn, it no longer reflects headlights.',
    'Pas plus de 20 minutes d’affilée en chambre négative. Sortez, réchauffez vos mains, puis revenez.': 'No more than 20 minutes in a row in the negative chamber. Go out, warm your hands, then come back.',
    'Le corps perd de la chaleur plus vite qu’il n’en produit. Les mains engourdies lâchent les charges sans prévenir.': 'The body loses heat faster than it makes it. Numb hands drop loads without warning.',
    'Au froid, les semelles durcissent et glissent. Pas courts, mains libres, appuis à plat.': 'In the cold, soles harden and slip. Short steps, free hands, flat footing.',
    'La glissade est la première cause de chute en chambre froide. On marche en petits pas et on garde une main libre pour l’appui.': 'Slipping is the first cause of falls in a cold room. Walk in small steps and keep one hand free for support.',
    'Un gant humide colle au métal froid. Changez-le avant de toucher les chariots.': 'A wet glove sticks to cold metal. Change it before you touch the trolleys.',
    'L’humidité dans le gant accélère le froid et provoque des gelures. Une paire de rechange est disponible au sas.': 'Moisture inside the glove speeds up the cold and causes frostbite. A spare pair is available at the airlock.',
    'Avant d’ouvrir une armoire : couper, consigner, vérifier l’absence de tension.': 'Before you open a cabinet: switch off, lock out, check for no voltage.',
    'Une machine peut être réalimentée par un autre poste. Le cadenas personnel est la seule preuve que personne ne la remettra sous tension.': 'A machine can be powered from another station. Your personal padlock is the only proof that nobody will switch it back on.',
    'Les lunettes se portent avant de nettoyer, pas après la première projection.': 'Wear the glasses before you clean, not after the first splash.',
    'Les éclats vont vite et ne préviennent pas. Les lunettes de zone se portent par-dessus les lunettes de vue.': 'Splinters are fast and give no warning. Zone glasses go over prescription glasses.',
    'Un câble dénudé se signale même s’il fonctionne encore.': 'A bare cable is reported even if it still works.',
    'Un câble abîmé chauffe puis lâche. Le signalement est immédiat, la réparation attend le service maintenance.': 'A damaged cable heats up and then fails. Report it at once; the repair waits for the maintenance team.',

    // tableau de bord d'accueil
    'Démo': 'Demo',
    'Historique démo': 'Demo history',
    'par rapport à hier': 'compared with yesterday',
    'vs hier': 'vs yesterday',
    'pt vs hier': 'pt vs yesterday',
    'Donnée de démonstration (simulée)': 'Demo data (simulated)',
    'Données de démonstration partielles': 'Partial demo data',
    'Les évolutions « vs hier », l’historique du graphique et les contrôles de l’activité marqués « Démo » sont simulés.': 'Changes “vs yesterday”, the chart history and activity checks marked “Demo” are simulated.',
    'Cet indicateur n’est pas ventilé par zone': 'This indicator is not split by zone',
    'Toutes zones': 'All zones',
    'Toutes les zones': 'All zones',
    'Chargement du tableau de bord': 'Loading the dashboard',
    'Tableau de bord sécurité': 'Safety dashboard',
    'Toutes les zones industrielles': 'All industrial zones',
    'Zone · {zone}': 'Zone · {zone}',
    'Filtrer par zone': 'Filter by zone',
    'Conformité EPI': 'PPE compliance',
    'Contrôles du jour': 'Today’s checks',
    'Contrôles du jour · toutes zones': 'Today’s checks · all zones',
    'Conformité EPI {rate} pour cent, {ok} contrôles conformes sur {total}': 'PPE compliance {rate} per cent, {ok} compliant checks out of {total}',
    'Objectif {target} % atteint': 'Target {target} % reached',
    '{gap} pt sous l’objectif de {target} %': '{gap} pt below the {target} % target',
    '{ok} conformes sur {total} contrôles': '{ok} compliant out of {total} checks',
    'État des signalements': 'Report status',
    'Aucun signalement': 'No report',
    'Rien à traiter pour cette sélection.': 'Nothing to handle for this selection.',
    '{total} signalements : {todo} à traiter, {doing} en cours, {done} traités': '{total} reports: {todo} to handle, {doing} in progress, {done} done',
    'au total': 'in total',
    'Objectif cible : {target} %': 'Target: {target} %',
    'Conformité par zone : {list}': 'Compliance by zone: {list}',
    'Objectif {target} %': 'Target {target} %',
    'Conforme (≥ {target} %)': 'Compliant (≥ {target} %)',
    'Sous l’objectif': 'Below target',
    'Évolution de la conformité': 'Compliance trend',
    '{period} derniers jours': 'Last {period} days',
    'sur la période': 'over the period',
    'Période du graphique': 'Chart period',
    '{n} j': '{n} d',
    'Évolution de la conformité sur {period} jours, de {from} % à {to} %': 'Compliance trend over {period} days, from {from} % to {to} %',
    'Écarts EPI par équipement': 'PPE gaps by equipment',
    '{total} écarts détectés au total · toutes zones': '{total} gaps detected in total · all zones',
    '{total} écart détecté au total · toutes zones': '{total} gap detected in total · all zones',
    'Aucun écart EPI': 'No PPE gap',
    'Aucun équipement manquant n’a été enregistré.': 'No missing equipment has been recorded.',
    'Écarts EPI : {list}': 'PPE gaps: {list}',
    'Référence': 'Reference',
    'Priorité': 'Priority',
    'Signalé': 'Reported',
    'Aujourd’hui · {at}': 'Today · {at}',
    'Aujourd’hui, {at}': 'Today, {at}',
    'Aujourd’hui': 'Today',
    'Statut': 'Status',
    'Signalé par': 'Reported by',
    'Collaborateur': 'Worker',
    'Traité à': 'Handled at',
    'Alerte HSE': 'HSE alert',
    'Ouvrir dans Pilotage HSE': 'Open in HSE dashboard',
    'Alertes et actions prioritaires': 'Priority alerts and actions',
    '{n} alertes ouvertes · triées par priorité': '{n} open alerts · sorted by priority',
    '{n} alerte ouverte · triées par priorité': '{n} open alert · sorted by priority',
    'Tout voir': 'See all',
    'Aucune alerte': 'No alert',
    'Aucun signalement pour cette sélection.': 'No report for this selection.',
    'Consulter {id} : {cat}': 'Open {id}: {cat}',
    'Consulter': 'Open',
    'Activité récente': 'Recent activity',
    'Dernières actions sur le site': 'Latest actions on site',
    'Aucune activité': 'No activity',
    'Les actions apparaîtront ici dès qu’elles seront enregistrées.': 'Actions appear here as soon as they are recorded.',
    'Ouvrir le scan caméra EPI': 'Open the PPE camera scan',
    'Ouvrir le pilotage HSE': 'Open the HSE dashboard',
    'Ouvrir la formation flash': 'Open flash training',
    'Conformes': 'Compliant',
    'Écarts': 'Gaps',
    'Traités': 'Done',
    'Formés': 'Trained',
    'Effectif': 'Headcount',
    'Participation': 'Participation',
    'Conformité des zones': 'Zone compliance',
    'Signalements ouverts': 'Open reports',
    'Formations validées': 'Training passed',
    'Sous le seuil': 'Below threshold',
    'Objectif': 'Target',
    'Par statut de traitement · toutes zones': 'By status · all zones',
    'Par statut · {zone}': 'By status · {zone}',
    'Navigation principale': 'Main navigation',
    'Notifications, {n} signalement à traiter': 'Notifications, {n} report to handle',
    'Notifications': 'Notifications',
    'Alertes ouvertes': 'Open alerts',
    'Aucune alerte ouverte. Tout est sous contrôle.': 'No open alert. Everything is under control.',
    'Responsable HSE': 'HSE manager',
    'Pilotage sécurité': 'Safety supervision',
    'Profil': 'Profile',
    'Changer de collaborateur': 'Switch worker',
    'Critique': 'Critical',
    'Contrôle EPI effectué': 'PPE check done',
    'Nouveau risque signalé': 'New risk reported',
    'Action corrective créée': 'Corrective action created',
    'Action corrective clôturée': 'Corrective action closed',
    'Formation validée': 'Training passed',
    'Zone déclarée conforme': 'Zone declared compliant',
    'Écart détecté': 'Gap detected',
    'Validée': 'Passed',
    'Système': 'System'
  };

  var ar = {
    'Accueil': 'الرئيسية',
    'Scan caméra EPI': 'مسح معدات الحماية بالكاميرا',
    'Identification': 'التعريف',
    'Signaler un risque': 'الإبلاغ عن خطر',
    'Formation flash': 'تدريب سريع',
    'Réflexe Sécurité': 'ردّ فعل السلامة',
    'Pilotage HSE': 'لوحة السلامة',
    'Calibration IA': 'معايرة الذكاء الاصطناعي',
    'Réglages démo': 'إعدادات العرض',
    'Landing page': 'الصفحة الرئيسية',
    'Accueil site': 'موقع الشركة',
    'Ouvrir ou fermer le menu': 'فتح أو إغلاق القائمة',
    'Langue': 'اللغة',
    'Messages de sensibilisation': 'رسائل التوعية',
    'Un message au hasard pendant la journée': 'رسالة عشوائية خلال اليوم',
    'Afficher un message maintenant': 'اعرض رسالة الآن',
    'Le réflexe qui sauve : regarder avant de franchir une porte de zone.': 'العادة التي تنقذ: انظر قبل أن تعبر باب المنطقة.',
    'Une zone propre est une zone sûre. Rangez un outil avant de partir.': 'منطقة نظيفة منطقة آمنة. أعد الأداة إلى مكانها قبل المغادرة.',
    'Signaler n’est pas dénoncer : c’est protéger la personne qui vient après vous.': 'الإبلاغ ليس وشاية: إنه حماية للشخص الذي يأتي بعدك.',
    'Boire de l’eau toutes les heures évite la fatigue de fin de poste.': 'اشرب الماء كل ساعة لتجنب تعب آخر الوردية.',
    'Mains libres, pas courts : la règle en zone humide.': 'يدان حرتان وخطوات قصيرة: القاعدة في المناطق المبللة.',
    'Un collègue distrait ? Parlez-lui avant qu’il ne se blesse.': 'زميل شارد الذهن؟ كلمه قبل أن يتعرض للأذى.',
    'Le gilet se vérifie en trois secondes : fermé, propre, réfléchissant.': 'تُفحص السترة في ثلاث ثوانٍ: مقفلة، نظيفة، عاكسة.',
    'La précipitation de fin de poste cause plus d’accidents que la machine.': 'العجلة في آخر الوردية تسبب حوادث أكثر من الآلة.',
    'Cinq minutes de rangement évitent une chute.': 'خمس دقائق من الترتيب تمنع سقوطًا.',
    'L’entraide entre collègues est la meilleure des protections.': 'التعاون بين الزملاء هو أفضل حماية.',
    'Un casque choqué se remplace, même s’il paraît intact.': 'الخوذة التي تلقت ضربة تُستبدل حتى لو بدت سليمة.',
    'Le dernier contrôle de la journée vaut autant que le premier.': 'آخر فحص في اليوم يساوي الأول.',
    'Un bruit fort fatigue sans faire mal : protégez vos oreilles.': 'الضجيج القوي يتعب دون أن يؤلم: احمِ أذنيك.',
    'Personne ne connaît mieux votre poste que vous. Vos idées comptent.': 'لا أحد يعرف موقعك أكثر منك. أفكارك مهمة.',
    'Rangez les câbles au sol : une chute coûte plus cher qu’un détour.': 'اجمع الكابلات عن الأرض: السقوط يكلف أكثر من الالتفاف.',
    'Un doute sur une machine ? Demandez avant de démarrer.': 'شك في آلة؟ اسأل قبل التشغيل.',
    'Le gant protège la main, pas l’imprudence.': 'القفاز يحمي اليد، لا الإهمال.',
    'Signalez une fuite tout de suite : une flaque devient une glissade.': 'أبلغ عن التسرب فورًا: البركة تصبح زحلقة.',
    'Lisez l’écran de contrôle avant de toucher aux commandes.': 'اقرأ شاشة التحكم قبل لمس الأزرار.',
    'Deux minutes d’étirement au démarrage évitent un tour de rein.': 'دقيقتان من التمدد في البداية تمنعان إصابة الظهر.',
    'Un extincteur dégagé est un extincteur utilisable.': 'طفاية حرية الوصول طفاية قابلة للاستخدام.',
    'En zone froide, gants et bonnet : le froid endort les réflexes.': 'في المنطقة الباردة، قفازات وقبعة: البرد يخدر ردود الفعل.',
    'Portez une charge à la fois, jamais deux.': 'احمل حمولة واحدة في المرة، لا اثنتين.',
    'Un poste bien éclairé évite une erreur de lecture.': 'إضاءة جيدة تمنع قراءة خاطئة.',
    'Caméra indisponible sur ce navigateur.': 'الكاميرا غير متاحة في هذا المتصفح.',
    'Caméra indisponible': 'الكاميرا غير متاحة',
    'Caméra non détectée': 'لم يتم العثور على كاميرا',
    'Utilisez le bouton Simuler pour tester le parcours.': 'استخدم زر المحاكاة لتجربة المسار.',
    'La caméra nécessite HTTPS ou localhost.': 'الكاميرا تحتاج HTTPS أو localhost.',
    'Contexte non sécurisé': 'سياق غير آمن',
    'Ouverture de la caméra et du modèle IA…': 'فتح الكاميرا ونموذج الذكاء الاصطناعي…',
    'Demande caméra…': 'طلب الكاميرا…',
    'Caméra ouverte · chargement du modèle IA…': 'الكاميرا مفتوحة · تحميل نموذج الذكاء الاصطناعي…',
    'Chargement YOLO11n…': 'تحميل YOLO11n…',
    'Caméra active · modèle IA indisponible (mode manuel)': 'الكاميرا تعمل · النموذج غير متاح (الوضع اليدوي)',
    'IA indisponible': 'الذكاء الاصطناعي غير متاح',
    'Modèle IA non chargé': 'لم يتم تحميل النموذج',
    'Vous pouvez valider manuellement ou simuler le contrôle.': 'يمكنك التحقق يدويًا أو محاكاة الفحص.',
    'Caméra + modèle IA actifs · placez-vous face à la caméra': 'الكاميرا والنموذج يعملان · قف أمام الكاميرا',
    'IA YOLO11n active': 'ذكاء YOLO11n يعمل',
    'Analyse en direct…': 'تحليل مباشر…',
    'Le modèle détecte le casque et les EPI sur le flux vidéo.': 'يكشف النموذج الخوذة ومعدات الحماية في الفيديو.',
    'Accès caméra refusé · autorisez la caméra dans le navigateur.': 'تم رفض الوصول إلى الكاميرا · اسمح بها في المتصفح.',
    'Aucune caméra trouvée sur cet appareil.': 'لا توجد كاميرا على هذا الجهاز.',
    'Impossible d’activer la caméra.': 'تعذر تشغيل الكاميرا.',
    'Caméra bloquée': 'الكاميرا محظورة',
    'Caméra inaccessible': 'لا يمكن الوصول إلى الكاميرا',
    'Réessayez ou utilisez la simulation pour continuer la démo.': 'أعد المحاولة أو استخدم المحاكاة لمتابعة العرض.',
    'Analyse': 'قيد التحليل',
    'En attente': 'في الانتظار',
    'Non vérifié': 'غير مُتحقَّق منه',
    'Utilisez le mode paysage pour une meilleure expérience': 'استخدم الوضع الأفقي لتجربة أفضل',
    'Tournez votre téléphone. Le mode paysage montre mieux la borne.': 'أدر هاتفك. الوضع الأفقي يعرض البوابة بشكل أفضل.',
    'Rester en mode portrait': 'البقاء في الوضع الرأسي',
    'Manquant': 'مفقود',
    'Initialisation caméra & IA…': 'تهيئة الكاميرا والذكاء الاصطناعي…',
    'Autorisez la caméra pour démarrer la détection YOLO11n.': 'اسمح بالكاميرا لبدء كشف YOLO11n.',
    'Simulation du contrôle EPI…': 'محاكاة فحص المعدات…',
    'Casque détecté': 'تم كشف الخوذة',
    'Alerte : aucun casque': 'تنبيه: لا خوذة',
    'Sans casque détecté': 'لم يتم كشف خوذة',
    'Contrôle conforme · validation en cours…': 'الفحص مطابق · جارٍ التحقق…',
    'Contrôle conforme · enregistrement…': 'الفحص مطابق · جارٍ التسجيل…',
    'Non-conformité confirmée…': 'تم تأكيد المخالفة…',
    'Personne détectée': 'تم كشف شخص',
    'Approchez la tête face à la caméra pour vérifier le casque.': 'قرّب رأسك من الكاميرا للتحقق من الخوذة.',
    'Personne détectée · vérification du casque…': 'تم كشف شخص · جارٍ التحقق من الخوذة…',
    'IA active · en attente': 'الذكاء الاصطناعي يعمل · في الانتظار',
    'Aucune détection': 'لا كشف',
    'Placez votre tête et vos épaules dans le cadre.': 'ضع رأسك وكتفيك داخل الإطار.',
    'Caméra active · placez-vous dans le cadre': 'الكاميرا تعمل · قف داخل الإطار',
    'Caméra active · erreur temporaire de détection': 'الكاميرا تعمل · خطأ مؤقت في الكشف',
    'Casque': 'خوذة',
    'Sans casque': 'بدون خوذة',
    'Personne': 'شخص',
    'Gilet': 'سترة',
    'Aléatoire': 'عشوائي',
    'Contrôle simulé': 'فحص محاكى',
    'Photo de démonstration · analyse en cours.': 'صورة تجريبية · جارٍ التحليل.',
    'Simulation · aléatoire': 'محاكاة · عشوائي',
    'Photo du contrôle simulé': 'صورة الفحص المحاكى',
    'Travailleur équipé': 'عامل بمعدات كاملة',
    'Personne sans EPI': 'شخص بدون معدات',
    'Analyse de la photo par le modèle IA local…': 'يحلل النموذج المحلي الصورة…',
    'Photo non conforme': 'الصورة غير مطابقة',
    'Équipement manquant détecté sur la photo': 'تم كشف نقص في المعدات في الصورة',
    'EPI de zone non reconnu : le contrôle sera refusé.': 'لم يتم التعرف على معدات المنطقة: سيُرفض الفحص.',
    'Photo conforme': 'الصورة مطابقة',
    'Casque et gilet reconnus par le modèle sur la photo.': 'تعرف النموذج على الخوذة والسترة في الصورة.',
    'Résultat tiré de la photo, sans analyse du modèle.': 'النتيجة من الصورة دون تحليل النموذج.',
    'Retour': 'رجوع',
    'Navigation borne': 'تنقل الشاشة',
    'Démo borne · Tablette de zone': 'عرض الشاشة · جهاز اللوحة',
    'Atelier embouteillage': 'ورشة التعبئة',
    'Quai d’expédition': 'رصيف الشحن',
    'Chambre froide': 'الغرفة الباردة',
    'Atelier maintenance': 'ورشة الصيانة',
    'Touchez l’écran ou utilisez le menu à gauche': 'المس الشاشة أو استخدم القائمة على الجانب',
    'Contrôle EPI': 'فحص معدات الحماية',
    'Caméra de zone · Détection IA en direct': 'كاميرا المنطقة · كشف مباشر بالذكاء الاصطناعي',
    'Photo, zone et gravité en 2 touches': 'صورة ومنطقة وخطورة بلمستين',
    'Aujourd’hui': 'اليوم',
    'Défi du jour : 1 risque signalé avant 14 h · +20 points': 'تحدي اليوم: أبلغ عن خطر قبل الساعة 14 · +20 نقطة',
    'Zone ·': 'المنطقة ·',
    'Étape 1 sur 3': 'الخطوة 1 من 3',
    'Qui êtes-vous ?': 'من أنت؟',
    'Touchez votre nom pour ouvrir immédiatement le scan caméra.': 'المس اسمك لبدء مسح الكاميرا فورًا.',
    'Contrôle IA automatique': 'فحص تلقائي بالذكاء الاصطناعي',
    'La caméra s’ouvre avec notre modèle IA local YOLO11n PPE pour détecter casque et gilet en temps réel.': 'تبدأ الكاميرا بنموذجنا المحلي YOLO11n PPE لكشف الخوذة والسترة في الوقت الحقيقي.',
    'Vos points sont ajoutés à votre score': 'تُضاف نقاطك إلى رصيدك',
    'Le responsable HSE voit les écarts': 'يرى مسؤول السلامة المخالفات',
    'Vos données restent sur la tablette': 'تبقى بياناتك على الجهاز',
    'Lancer le scan visiteur': 'بدء مسح الزائر',
    'Contrôle EPI en direct': 'فحص معدات الحماية المباشر',
    'Caméra + Modèle IA local ·': 'الكاميرا + النموذج المحلي ·',
    'Ouverture de la caméra…': 'جاري فتح الكاميرا…',
    'Valider le contrôle': 'تأكيد الفحص',
    'Réessayer caméra': 'إعادة محاولة الكاميرا',
    'Simuler le contrôle': 'محاكاة الفحص',
    'EPI requis': 'معدات الحماية المطلوبة',
    'Détection IA en attente': 'في انتظار كشف الذكاء الاصطناعي',
    'Placez-vous face à la caméra pour détecter votre casque et votre gilet.': 'قف أمام الكاميرا لكشف الخوذة والسترة.',
    'Caméra de zone · live': 'كاميرا المنطقة · مباشر',
    'Modèle IA : initialisation…': 'نموذج الذكاء الاصطناعي: جاري التهيئة…',
    'Étape 1 sur 2': 'الخطوة 1 من 2',
    'Quel risque ?': 'ما الخطر؟',
    'Gravité': 'الخطورة',
    'Envoyer le signalement': 'إرسال البلاغ',
    'Détection automatique': 'الكشف التلقائي',
    'Zone': 'المنطقة',
    'Heure': 'الوقت',
    'Déclaré par': 'أبلغ عنه',
    '+30 points': '+30 نقطة',
    'Chaque signalement est validé par le responsable HSE.': 'يعتمد مسؤول السلامة كل بلاغ.',
    'Une alerte part immédiatement. L’action est suivie dans le tableau de pilotage.': 'يُرسل تنبيه فورًا، وتُتابع الإجراءات في لوحة المتابعة.',
    'Sol glissant': 'أرضية زلقة',
    'Fuite, huile, eau': 'تسرب أو زيت أو ماء',
    'Électricité': 'الكهرباء',
    'Câble, prise, tableau': 'كبل أو مقبس أو لوحة',
    'Machine': 'الآلة',
    'Protection, arrêt': 'الحماية أو الإيقاف',
    'Produit chimique': 'مادة كيميائية',
    'Fuite, étiquette': 'تسرب أو ملصق',
    'EPI manquant': 'معدات حماية ناقصة',
    'Casque, gilet, gants': 'خوذة أو سترة أو قفازات',
    'Autre risque': 'خطر آخر',
    'À décrire au HSE': 'يُوصف لمسؤول السلامة',
    'Faible': 'منخفضة',
    'Moyen': 'متوسطة',
    'Élevé': 'مرتفعة',
    'À traiter': 'للمعالجة',
    'En cours': 'قيد التنفيذ',
    'Traité': 'تمت المعالجة',
    'Formé': 'مدرَّب',
    'Formation requise': 'التدريب مطلوب',
    'Aucun écart': 'لا مخالفة',
    'Visiteur': 'زائر',
    'Visiteur (scan rapide)': 'زائر (مسح سريع)',
    'Casque de protection': 'خوذة حماية',
    'Gilet réfléchissant': 'سترة عاكسة',
    'Chaussures de sécurité': 'حذاء أمان',
    'Lunettes de protection': 'نظارات حماية',
    'Gants anti-coupure': 'قفازات مقاومة للقطع',
    'contrôles EPI aujourd’hui ·': 'فحوصات معدات الحماية اليوم ·',
    'conformes': 'مطابقة',
    'signalement': 'بلاغ',
    'signalements': 'بلاغات',
    'en attente de traitement': 'في انتظار المعالجة',
    'Aucun signalement en attente': 'لا توجد بلاغات معلقة',
    'ouvrier': 'عامل',
    'ouvriers': 'عمال',
    'en attente de formation': 'في انتظار التدريب',
    'Aucune formation en attente': 'لا يوجد تدريب معلق',
    'Bon réflexe :': 'سلوك جيد:',
    'Zone fragile :': 'منطقة ضعيفة:',
    '% de conformité cette semaine': '٪ التزام هذا الأسبوع',
    'contrôles ·': 'فحص ·',
    '% conformes': '٪ مطابقة',
    'Auto-formation ·': 'التدريب الذاتي ·',
    'Étape 1 sur 2 · Vidéo et QCM': 'الخطوة 1 من 2 · فيديو واختبار',
    'Simulation': 'محاكاة',
    'Valider mes réponses': 'إرسال إجاباتي',
    'Apprenant': 'المتعلم',
    'Déclencheur': 'السبب',
    'Module': 'الوحدة',
    'QCM': 'الاختبار',
    '+50 points': '+50 نقطة',
    'Formation validée = 50 points. Le responsable HSE voit la progression par ouvrier.': 'التدريب الناجح = 50 نقطة، ويرى مسؤول السلامة تقدم كل عامل.',
    'La formation se déclenche après 3 non-conformités. Elle est personnelle et reste sur la tablette.': 'يبدأ التدريب بعد 3 مخالفات، وهو شخصي ويبقى على الجهاز.',
    'Aujourd’hui · Vue superviseur': 'اليوم · عرض المشرف',
    'Contrôles': 'الفحوصات',
    'Conformité': 'الالتزام',
    'Signalements ouverts': 'البلاغات المفتوحة',
    'Formations validées': 'التدريبات الناجحة',
    'Traiter': 'معالجة',
    'Rouvrir': 'إعادة الفتح',
    'Lancer': 'بدء',
    'Aucun écart ce mois': 'لا مخالفة هذا الشهر',
    '1 écart': 'مخالفة واحدة',
    '2 non-conformités sur ce thème. Programmez une sensibilisation en début de poste et dans l’auto-formation.': 'مخالفتان في هذا الموضوع. نظّم توعية في بداية الوردية وفي التدريب الذاتي.',
    'Fuite / sol glissant': 'تسرب / أرضية زلقة',
    'Palette mal rangée': 'منصة سيئة التخزين',
    'Câble dénudé': 'كبل مكشوف',
    'Chariot sans avertisseur': 'رافعة بدون منبه',
    'Signalements': 'البلاغات',
    'Conformité par zone': 'الالتزام حسب المنطقة',
    'Classement': 'الترتيب',
    'Formation et prévention': 'التدريب والوقاية',
    '3 écarts = formation flash': '3 مخالفات = تدريب سريع',
    'Un petit geste aujourd\'hui, une journée plus sûre demain.': 'تصرف صغير اليوم، ويوم أكثر أمانًا غدًا.',
    'Profil :': 'الملف:',
    'Espace collaborateur': 'مساحة العامل',
    'Espace responsable HSE': 'مساحة مسؤول السلامة',
    'Sensibilisation': 'التوعية',
    'À ne pas oublier': 'لا تنسَ',
    'Historique de mes conseils reçus': 'سجل النصائح المستلمة',
    'Administration HSE': 'إدارة السلامة',
    'Ajouter un conseil sécurité': 'إضافة نصيحة سلامة',
    'Bibliothèque IA : prête': 'مكتبة الذكاء الاصطناعي: جاهزة',
    'Titre accrocheur (court et clair)': 'عنوان جذاب (قصير وواضح)',
    'Catégorie de risque': 'فئة الخطر',
    'Conseil pratique et court (accessible à tous)': 'نصيحة عملية قصيرة (للكل)',
    'Zone associée': 'المنطقة المرتبطة',
    'Poste ciblé': 'الوظيفة المستهدفة',
    'Validé par le responsable HSE': 'معتمد من مسؤول السلامة',
    'Enregistrer le conseil': 'حفظ النصيحة',
    'Annuler la modification': 'إلغاء التعديل',
    'Bibliothèque de contenus': 'مكتبة المحتوى',
    'Tous les conseils (validation & affectation)': 'كل النصائح (الاعتماد والإسناد)',
    'Équipements de protection (EPI)': 'معدات الوقاية (PPE)',
    'Machines et équipements': 'الآلات والمعدات',
    'Manutention': 'المناولة',
    'Risques de chute': 'مخاطر السقوط',
    'Produits chimiques': 'المواد الكيميائية',
    'Hygiène et environnement': 'النظافة والبيئة',
    'Réglages': 'الإعدادات',
    'Fermer': 'إغلاق',
    'Calibration caméra': 'معايرة الكاميرا',
    'Détection du casque en direct · page séparée': 'كشف الخوذة المباشر · صفحة منفصلة',
    'Détection de position': 'اكتشاف الموقع',
    'Danger si une personne entre par la porte': 'خطر عندما يدخل شخص من الباب',
    'Mode démo': 'وضع العرض',
    'Zone de la tablette': 'منطقة الجهاز',
    'Résultat caméra (si mode simulé)': 'نتيجة الكاميرا (الوضع المحاكى)',
    'Conforme': 'مطابق',
    'Non conforme': 'غير مطابق',
    'Réinitialiser les données de démo': 'إعادة تعيين بيانات العرض',
    'Accès autorisé': 'تم السماح بالدخول',
    'Terminer': 'إنهاء',
    'Contrôle terminé ·': 'انتهى الفحص ·',
    'Contrôle terminé': 'انتهى الفحص',
    'Non-conformité enregistrée. Le responsable HSE est prévenu.': 'سُجلت مخالفة، وتم إبلاغ مسؤول السلامة.',
    'Je corrige': 'سأصحح',
    'Signaler': 'بلّغ',
    'Terminer sans points': 'إنهاء بدون نقاط',
    'Merci': 'شكرًا',
    'Signalement envoyé ·': 'تم إرسال البلاغ ·',
    'Signalement envoyé': 'تم إرسال البلاغ',
    'Le responsable HSE reçoit l’alerte. Le suivi est visible dans le pilotage.': 'يستلم مسؤول السلامة التنبيه، وتظهر المتابعة في لوحة المتابعة.',
    'de la semaine ·': 'هذا الأسبوع ·',
    'points': 'نقطة',
    'Choisissez d’abord un type de risque': 'اختر نوع الخطر أولًا',
    'Répondez à toutes les questions': 'أجب عن كل الأسئلة',
    'Réflexe validé · +15 points ajoutés': 'تم تأكيد السلوك · +15 نقطة',
    'Données de démo réinitialisées': 'تم إعادة تعيين بيانات العرض',
    'Conseil supprimé': 'تم حذف النصيحة',
    'Conseil modifié': 'تم تعديل النصيحة',
    'Nouveau conseil ajouté à la bibliothèque': 'أضيفت نصيحة جديدة إلى المكتبة',
    'Conseil validé pour diffusion': 'نصيحة معتمدة للنشر',
    'Conseil mis en pause': 'تم إيقاف النصيحة',
    'Zone :': 'المنطقة:',
    'Choisir le collaborateur': 'اختر العامل',
    'J’ai compris': 'فهمت',
    'Adapté à votre poste · contenu validé HSE': 'مناسب لوظيفتك · محتوى معتمد من السلامة',
    'Choisissez la bonne réaction pour gagner +10 points.': 'اختر التصرف الصحيح لتربح +10 نقاط.',
    'Validé HSE': 'معتمد من السلامة',
    'Compris': 'مفهوم',
    'Hier': 'أمس',
    'Avant-hier': 'قبل يومين',
    'Catégories de risques': 'فئات المخاطر',
    'Espace Réflexe Sécurité': 'مساحة ردّ فعل السلامة',
    'Mini-défi sécurité du jour': 'تحدي السلامة اليومي',
    'Toutes': 'الكل',
    'Ligne 2': 'الخط 2',
    'Expédition': 'الشحن',
    'Qualité': 'الجودة',
    'Quai': 'الرصيف',
    'Maintenance': 'الصيانة',
    'Casque attaché avant d’entrer': 'اربط الخوذة قبل الدخول',
    'Attachez la jugulaire de votre casque avant de franchir la porte de l’atelier. En cas de choc ou de mouvement brusque, le casque reste bien en place.': 'اربط حزام الخوذة قبل عبور باب الورشة. عند الصدمة أو الحركة المفاجئة تبقى الخوذة في مكانها.',
    'Sol mouillé : signalez et sécurisez': 'أرضية مبللة: أبلغ وأمّن',
    'Si vous voyez de l’eau ou de l’huile au sol près de la ligne d’embouteillage, posez un cône et prévenez la borne tout de suite. Un sol sec évite une chute grave.': 'إذا رأيت ماء أو زيتًا على الأرض قرب خط التعبئة، ضع مخروطًا وأبلغ الشاشة فورًا. الأرض الجافة تمنع السقوط الخطير.',
    'Arrêt complet avant toute intervention': 'توقف كامل قبل أي تدخل',
    'Ne passez jamais la main près d’un convoyeur ou d’une machine en marche. Coupez et consignez l’équipement avant de débloquer une bouteille.': 'لا تضع يدك أبدًا قرب ناقل أو آلة تعمل. أوقف المعدات وأقفلها قبل تحرير القارورة.',
    'Pliez les genoux, gardez le dos droit': 'اثنِ ركبتيك واحفظ ظهرك مستقيمًا',
    'Pour soulever un pack ou un carton, approchez la charge du corps et poussez avec les jambes. Ne tournez jamais le dos en portant une charge.': 'لرفع عبوة أو صندوق، قرّب الحمل من جسمك وادفع بساقيك. لا تلوِ ظهرك وأنت تحمل شيئًا.',
    'Lisez l’étiquette avant d’ouvrir': 'اقرأ الملصق قبل الفتح',
    'Vérifiez toujours le bidon et mettez gants et lunettes avant de manipuler un produit de nettoyage ou de désinfection. Ne transvasez jamais sans étiquette.': 'افحص العبوة دائمًا، وارتدِ القفازات والنظارات قبل استخدام منتج تنظيف أو تعقيم. لا تنقل السائل بدون ملصق.',
    'Zone propre, geste sûr': 'منطقة نظيفة، تصرف آمن',
    'Rangez les films plastiques, cartons et outils dès la fin de la tâche et jetez les déchets dans le bon bac. Un passage dégagé protège toute l’équipe.': 'رتّب الأغلفة والصناديق والأدوات بعد انتهاء العمل ورمِ النفايات في الحاوية الصحيحة. الممر الخالي يحمي الفريق كله.',
    'Gilet fermé pour être bien visible': 'سترة مغلقة لتكون مرئيًا',
    'Fermez votre gilet réfléchissant sur le quai et près des chariots élévateurs. Un gilet ouvert ou sale réduit votre visibilité de moitié.': 'أغلق سترتك العاكسة على الرصيف وقرب الرافعات. السترة المفتوحة أو المتسخة تنقص ظهورك إلى النصف.',
    'Trois points d’appui sur les marches': 'ثلاث نقاط ارتكاز على الدرج',
    'En montant ou descendant d’un quai ou d’une passerelle, gardez toujours une main sur la rampe. Ne marchez jamais en regardant un écran.': 'عند الصعود أو النزول من رصيف أو ممر، أبقِ يدك على الدرابزين. لا تمشِ وأنت تنظر إلى الشاشة.',
    'Que faire si tu remarques une fuite d’eau sur le sol ?': 'ماذا تفعل إذا رأيت تسرب ماء على الأرض؟',
    'Continuer le travail et attendre la fin du poste': 'أكمل العمل وانتظر نهاية الوردية',
    'Baliser la zone, éviter le passage et signaler immédiatement': 'حدّد المنطقة، امنع المرور وأبلغ فورًا',
    'Passer vite par-dessus sans prévenir personne': 'اعبر بسرعة دون إخبار أحد',
    'Un sol mouillé est la première cause de glissade. En balisant et en signalant tout de suite, tu protèges tous tes collègues.': 'الأرضية المبللة هي السبب الأول للانزلاق. بتحديدها والإبلاغ فورًا تحمي زملاءك.',
    'Une bouteille reste coincée sur le convoyeur en mouvement. Quel est le bon réflexe ?': 'قارورة عالقة في ناقل متحرك. ما التصرف الصحيح؟',
    'L’attraper rapidement à la main sans arrêter la ligne': 'أخذها بسرعة باليد دون إيقاف الخط',
    'Appuyer sur l’arrêt de sécurité avant d’intervenir': 'الضغط على زر الإيقاف قبل التدخل',
    'Utiliser un outil métallique pendant que ça tourne': 'استخدام أداة معدنية أثناء الدوران',
    'On n’intervient jamais sur une machine en mouvement. L’arrêt complet évite tout risque de pincement ou d’entraînement.': 'لا نتدخل أبدًا في آلة متحركة. التوقف الكامل يمنع خطر الانحشار أو السحب.',
    'Tu dois porter un carton lourd vers une palette. Comment protéger ton dos ?': 'عليك حمل صندوق ثقيل إلى منصة. كيف تحمي ظهرك؟',
    'Plier les genoux, garder le dos droit et la charge près du corps': 'اثنِ ركبتيك، احفظ ظهرك مستقيمًا وقرّب الحمل',
    'Garder les jambes tendues et se pencher en avant': 'إبقاء الساقين مستقيمتين والانحناء للأمام',
    'Tirer le carton d’une seule main en tournant le buste': 'سحب الصندوق بيد واحدة مع لفّ الجذع',
    'Ce sont les jambes qui doivent fournir l’effort, jamais la colonne vertébrale.': 'الساقان تبذلان الجهد، وليس العمود الفقري.',
    'Avant d’utiliser un produit de nettoyage concentré, que dois-tu vérifier ?': 'قبل استخدام منتج تنظيف مركز، ماذا تفحص؟',
    'Rien si l’odeur semble légère': 'لا شيء إن كانت الرائحة خفيفة',
    'L’étiquette de danger et les EPI demandés (gants, lunettes)': 'ملصق الخطر ومعدات الوقاية المطلوبة (قفازات، نظارات)',
    'Uniquement la date de fabrication': 'تاريخ الإنتاج فقط',
    'L’étiquette indique en 3 secondes si des gants ou des lunettes sont obligatoires contre les éclaboussures.': 'الملصق يوضح في 3 ثوانٍ إن كانت القفازات أو النظارات واجبة ضد الرذاذ.',
    'Le casque qui sauve': 'الخوذة التي تنقذ',
    'Simulation : un outil tombe de 3 m. Sans casque, le choc est direct. Avec casque, la force est répartie.': 'محاكاة: تسقط أداة من 3 أمتار. بدون خوذة تكون الصدمة مباشرة، ومع الخوذة تتوزع القوة.',
    'Le casque se met avant d’entrer en zone et la jugulaire se fixe avant de marcher. Un casque choqué se remplace.': 'تُلبس الخوذة قبل دخول المنطقة ويُربط الحزام قبل المشي. الخوذة التي تلقت صدمة تُستبدل.',
    'Un outil tombe de 3 mètres. Que fait le casque ?': 'تسقط أداة من 3 أمتار. ماذا تفعل الخوذة؟',
    'Il arrête l’objet': 'توقف الجسم الساقط',
    'Il répartit le choc sur la tête': 'توزع الصدمة على الرأس',
    'Il protège seulement du bruit': 'تحمي من الضجيج فقط',
    'Quand fixez-vous la jugulaire ?': 'متى تربط حزام الخوذة؟',
    'Jamais, c’est plus confortable': 'أبدًا، فهذا أكثر راحة',
    'Toujours, avant d’entrer en zone': 'دائمًا، قبل دخول المنطقة',
    'Seulement en hauteur': 'فقط عند العمل في الارتفاع',
    'Votre casque a reçu un choc fort. Vous…': 'تلقّت خوذتك صدمة قوية. أنت…',
    'Continuez avec le même casque': 'تكمل بنفس الخوذة',
    'Le montrez au HSE et le remplacez': 'تعرضها على مسؤول السلامة وتستبدلها',
    'Le rangez pour le prochain poste': 'تحفظها للوردية القادمة',
    'Voir et être vu': 'أن ترى وأن تُرى',
    'Simulation : un chariot recule. Le conducteur ne voit que les silhouettes claires et réfléchissantes.': 'محاكاة: تتراجع رافعة. السائق يرى فقط الأشكال الفاتحة العاكسة.',
    'Le gilet réfléchissant rend visible à 100 m. Un gilet déchiré ou sale ne renvoie plus la lumière.': 'السترة العاكسة تجعلك مرئيًا على 100 متر. السترة الممزقة أو المتسخة لا تعكس الضوء.',
    'Le gilet réfléchissant sert à…': 'السترة العاكسة تُستخدم لـ…',
    'Être vu par les conducteurs d’engins': 'أن يراك سائقو الآلات',
    'Tenir chaud': 'الدفء',
    'Protéger des produits chimiques': 'الحماية من المواد الكيميائية',
    'Un gilet déchiré…': 'السترة الممزقة…',
    'Reste conforme': 'تبقى مطابقة',
    'Se remplace tout de suite': 'تُستبدل فورًا',
    'Se porte sous la veste': 'تُلبس تحت المعطف',
    'Les pieds d’abord': 'القدمان أولًا',
    'Simulation : une palette glisse du chariot. La coque de sécurité bloque le choc sur les orteils.': 'محاكاة: تنزلق منصة من الرافعة. مقدمة الحذاء المعدنية تصد الصدمة عن الأصابع.',
    'La coque protège des chutes d’objets et la semelle anti-dérapante protège des sols mouillés.': 'المقدمة المعدنية تحمي من سقوط الأجسام والنعل المانع للانزلاق يحمي على الأرضيات المبللة.',
    'Les chaussures de sécurité protègent contre…': 'أحذية الأمان تحمي من…',
    'La chute d’objets et la glissade': 'سقوط الأجسام والانزلاق',
    'Le froid seulement': 'البرد فقط',
    'La poussière': 'الغبار',
    'La semelle est usée. Vous…': 'النعل مستهلك. أنت…',
    'Attendez la fin du mois': 'تنتظر نهاية الشهر',
    'Demandez un remplacement': 'تطلب استبدالًا',
    'Ajoutez une semelle fine': 'تضيف نعلًا رقيقًا',
    'Protéger les yeux': 'احمِ عينيك',
    'Simulation : une projection part de la ligne. Les lunettes arrêtent les éclats avant l’œil.': 'محاكاة: يتطاير جسم من الخط. النظارات توقف الشظايا قبل العين.',
    'Les projections vont vite et ne préviennent pas. Les lunettes de zone se portent par-dessus les lunettes de vue.': 'التطاير سريع ولا ينبّه. تُلبس نظارات المنطقة فوق نظارات النظر.',
    'Les lunettes de protection servent contre…': 'نظارات الحماية تستخدم ضد…',
    'Le soleil seulement': 'الشمس فقط',
    'Les projections et la poussière': 'التطاير والغبار',
    'Le bruit': 'الضجيج',
    'Vous portez des lunettes de vue. Vous…': 'أنت ترتدي نظارات نظر. أنت…',
    'Enlevez toute protection': 'تزيل كل حماية',
    'Portez une protection adaptée par-dessus ou sur mesure': 'تلبس حماية مناسبة فوقها أو نظارة طبية خاصة',
    'Ne portez rien': 'لا تلبس شيئًا',
    'La bonne paire': 'القفاز المناسب',
    'Simulation : une tôle coupe. Le gant anti-coupure arrête la lame, la main reste intacte.': 'محاكاة: تقطع صفيحة معدنية. القفاز المقاوم للقطع يوقف النصل وتبقى اليد سليمة.',
    'Le gant se choisit selon le risque : coupure, chaleur ou produit chimique. Un gant troué ne protège plus.': 'يُختار القفاز حسب الخطر: قطع أو حرارة أو مادة كيميائية. القفاز المثقوب لا يحمي.',
    'Avant de choisir des gants, il faut…': 'قبل اختيار القفازات، يجب…',
    'Connaître le risque (coupure, chimique)': 'معرفة الخطر (قطع، كيميائي)',
    'Prendre la plus grande taille': 'أخذ أكبر مقاس',
    'Prendre n’importe quelle paire': 'أخذ أي زوج',
    'Un gant troué…': 'القفاز المثقوب…',
    'Se garde pour les petites tâches': 'يُحفظ للمهام الصغيرة',
    'Se répare avec du ruban': 'يُصلح باللاصق',
    // rappel du jour
    'Rappel du jour': 'تذكير اليوم',
    'Lire': 'اقرأ',
    'Lu': 'تمت القراءة',
    'Cette semaine': 'هذا الأسبوع',
    'J’ai lu le rappel': 'قرأت التذكير',
    'Un rappel par jour, au début du poste. Aucun contrôle, aucune note.': 'تذكير واحد يوميًا في بداية الوردية. لا مراقبة ولا نقطة.',
    'Rappels du jour lus': 'تذكيرات اليوم المقروءة',
    'Pas encore de série': 'لا سلسلة بعد',
    'Réflexe EPI': 'ردّ فعل الوقاية',
    'Signaler': 'الإبلاغ',
    'Sol mouillé': 'أرضية مبللة',
    'Machine': 'آلة',
    'Bruit': 'الضجيج',
    'Chariot': 'الرافعة',
    'Chute d’objets': 'سقوط الأجسام',
    'Visibilité': 'الرؤية',
    'Froid': 'البرد',
    'Sol gelé': 'أرضية متجمدة',
    'Gants': 'القفازات',
    'Consignation': 'العزل',
    'Projections': 'التطاير',
    'Câble': 'الكابل',
    'Casque, gilet, chaussures : trois secondes de contrôle avant de franchir la porte de zone.': 'خوذة، سترة، حذاء: ثلاث ثوانٍ من التحقق قبل عبور باب المنطقة.',
    'Un EPI oublié se voit au contrôle. Un EPI mal fixé ne se voit pas : vérifiez la jugulaire et le scratch du gilet avant d’entrer.': 'معدات منسية تظهر في المراقبة. المعدات غير المثبتة جيدًا لا تظهر: تحقق من حزام الخوذة ولاصق السترة قبل الدخول.',
    'Un risque signalé vaut mieux qu’un accident évité par chance.': 'خطر مُبلَّغ عنه أفضل من حادث تجنّبناه بالحظ.',
    'Signaler n’est pas dénoncer. Le signalement ferme la boucle : la zone est corrigée et le responsable HSE suit l’action.': 'الإبلاغ ليس وشاية. البلاغ يُغلق الحلقة: تُصلَح المنطقة ويتابع مسؤول السلامة الإجراء.',
    'Une flaque près de la remplisseuse ne se voit pas sous les bacs. Signalez-la avant la prochaine équipe.': 'بُركة قرب آلة التعبئة لا تُرى تحت الصناديق. أبلغ عنها قبل الفريق القادم.',
    'La chute sur sol mouillé est la première cause d’accident dans l’atelier. Un signalement de 30 secondes évite des semaines d’arrêt.': 'السقوط على أرضية مبللة هو السبب الأول للحوادث في الورشة. بلاغ من 30 ثانية يتجنب أسابيع من التوقف.',
    'Un convoyeur à l’arrêt peut redémarrer à distance. Ne l’enjambez jamais, même pour deux secondes.': 'قد ينطلق السير المتوقف عن بعد. لا تتخطاه أبدًا، ولو لثانيتين.',
    'La ligne repart depuis la salle de commande, sans voir la zone. Le passage se fait par la porte prévue, jamais par-dessus le tapis.': 'يعود الخط للعمل من غرفة التحكم دون رؤية المنطقة. المرور يكون من الباب المخصص، لا فوق السير.',
    'Le bruit de la ligne fatigue sans faire mal. Mettez les bouchons avant d’entrer, pas après.': 'ضجيج الخط يُتعب دون ألم. ضع سدادات الأذن قبل الدخول، لا بعده.',
    'Une exposition forte et courte suffit à abîmer l’audition. Les protections auditives se mettent à la porte de la zone.': 'التعرض القوي القصير يكفي لإتلاف السمع. توضع واقيات السمع عند باب المنطقة.',
    'Regardez les yeux du conducteur de chariot. S’il ne vous regarde pas, il ne vous voit pas.': 'انظر في عيني سائق الرافعة. إن لم ينظر إليك فهو لا يراك.',
    'Le chariot s’arrête en quelques mètres seulement. Le contact visuel vaut mieux qu’un coup de klaxon.': 'تتوقف الرافعة في أمتار قليلة فقط. التواصل بالعين أفضل من نفير.',
    'Rien ne se pose au-dessus d’un passage : la palette qui a l’air stable est souvent celle qui tombe.': 'لا يوضع شيء فوق الممر: المنصة التي تبدو ثابتة هي غالبًا التي تسقط.',
    'Les charges se rangent au sol ou dans les racks, jamais contre un mur ou sur un transpalette en attente.': 'تُرصّ الأحمال على الأرض أو في الرفوف، لا مقابل جدار أو على رافعة نقالة في الانتظار.',
    'Un gilet sale ne renvoie plus la lumière. Échangez-le au magasin dès qu’il est taché.': 'السترة المتسخة لا تعكس الضوء. استبدلها من المخزن بمجرد أن تتسخ.',
    'Le gilet réfléchissant rend visible à 100 m. Une fois taché ou déchiré, il ne renvoie plus la lumière des phares.': 'السترة العاكسة تجعلك مرئيًا على 100 م. متى اتسخت أو تمزقت لم تعد تعكس أضواء المركبات.',
    'Pas plus de 20 minutes d’affilée en chambre négative. Sortez, réchauffez vos mains, puis revenez.': 'لا أكثر من 20 دقيقة متتالية في الغرفة السالبة. اخرج، دفئ يديك، ثم عد.',
    'Le corps perd de la chaleur plus vite qu’il n’en produit. Les mains engourdies lâchent les charges sans prévenir.': 'يفقد الجسم الحرارة أسرع مما ينتجها. الأيدي المخدرة تُسقط الأحمال دون إنذار.',
    'Au froid, les semelles durcissent et glissent. Pas courts, mains libres, appuis à plat.': 'في البرد تتصلب النعال وتنزلق. خطوات قصيرة، يدان حرتان، ثبات مسطح.',
    'La glissade est la première cause de chute en chambre froide. On marche en petits pas et on garde une main libre pour l’appui.': 'الانزلاق هو السبب الأول للسقوط في الغرفة الباردة. امشِ بخطوات صغيرة وأبقِ يدًا حرة للاستناد.',
    'Un gant humide colle au métal froid. Changez-le avant de toucher les chariots.': 'القفاز المبلل يلتصق بالمعدن البارد. غيّره قبل لمس العربات.',
    'L’humidité dans le gant accélère le froid et provoque des gelures. Une paire de rechange est disponible au sas.': 'الرطوبة داخل القفاز تسرّع البرودة وتسبب قضمة الصقيع. زوج بديل متاح في المدخل.',
    'Avant d’ouvrir une armoire : couper, consigner, vérifier l’absence de tension.': 'قبل فتح خزانة: اقطع، اعزل، تحقق من انعدام الجهد.',
    'Une machine peut être réalimentée par un autre poste. Le cadenas personnel est la seule preuve que personne ne la remettra sous tension.': 'قد تُغذّى الآلة من محطة أخرى. قفلك الشخصي هو الدليل الوحيد على أن لا أحد سيعيد تشغيلها.',
    'Les lunettes se portent avant de nettoyer, pas après la première projection.': 'تُلبس النظارات قبل التنظيف، لا بعد أول تطاير.',
    'Les éclats vont vite et ne préviennent pas. Les lunettes de zone se portent par-dessus les lunettes de vue.': 'الشظايا سريعة ولا تنبّه. تُلبس نظارات المنطقة فوق نظارات النظر.',
    'Un câble dénudé se signale même s’il fonctionne encore.': 'الكابل المكشوف يُبلَّغ عنه حتى إن كان يعمل.',
    'Un câble abîmé chauffe puis lâche. Le signalement est immédiat, la réparation attend le service maintenance.': 'الكابل التالف يسخن ثم يتعطل. البلاغ فوري والإصلاح ينتظر فريق الصيانة.',

    // لوحة المعلومات الرئيسية
    'Démo': 'تجريبي',
    'Historique démo': 'سجل تجريبي',
    'par rapport à hier': 'مقارنة بالأمس',
    'vs hier': 'مقارنة بالأمس',
    'pt vs hier': 'نقطة مقارنة بالأمس',
    'Donnée de démonstration (simulée)': 'بيانات تجريبية (محاكاة)',
    'Données de démonstration partielles': 'بيانات تجريبية جزئية',
    'Les évolutions « vs hier », l’historique du graphique et les contrôles de l’activité marqués « Démo » sont simulés.': 'التغيرات « مقارنة بالأمس » وسجل الرسم البياني وفحوص النشاط الموسومة « تجريبي » هي بيانات محاكاة.',
    'Cet indicateur n’est pas ventilé par zone': 'لا يُقسَّم هذا المؤشر حسب المنطقة',
    'Toutes zones': 'كل المناطق',
    'Toutes les zones': 'كل المناطق',
    'Chargement du tableau de bord': 'جارٍ تحميل لوحة المعلومات',
    'Tableau de bord sécurité': 'لوحة معلومات السلامة',
    'Toutes les zones industrielles': 'كل المناطق الصناعية',
    'Zone · {zone}': 'المنطقة · {zone}',
    'Filtrer par zone': 'تصفية حسب المنطقة',
    'Conformité EPI': 'مطابقة معدات الحماية',
    'Contrôles du jour': 'فحوص اليوم',
    'Contrôles du jour · toutes zones': 'فحوص اليوم · كل المناطق',
    'Conformité EPI {rate} pour cent, {ok} contrôles conformes sur {total}': 'مطابقة معدات الحماية {rate} بالمائة، {ok} فحص مطابق من أصل {total}',
    'Objectif {target} % atteint': 'تم بلوغ هدف {target} %',
    '{gap} pt sous l’objectif de {target} %': '{gap} نقطة دون هدف {target} %',
    '{ok} conformes sur {total} contrôles': '{ok} مطابق من أصل {total} فحص',
    'État des signalements': 'حالة الإبلاغات',
    'Aucun signalement': 'لا توجد إبلاغات',
    'Rien à traiter pour cette sélection.': 'لا يوجد ما يجب معالجته لهذا الاختيار.',
    '{total} signalements : {todo} à traiter, {doing} en cours, {done} traités': '{total} إبلاغات: {todo} للمعالجة، {doing} قيد التنفيذ، {done} تمت معالجتها',
    'au total': 'في المجموع',
    'Objectif cible : {target} %': 'الهدف: {target} %',
    'Conformité par zone : {list}': 'المطابقة حسب المنطقة: {list}',
    'Objectif {target} %': 'هدف {target} %',
    'Conforme (≥ {target} %)': 'مطابق (≥ {target} %)',
    'Sous l’objectif': 'دون الهدف',
    'Évolution de la conformité': 'تطور المطابقة',
    '{period} derniers jours': 'آخر {period} أيام',
    'sur la période': 'خلال الفترة',
    'Période du graphique': 'فترة الرسم البياني',
    '{n} j': '{n} يوم',
    'Évolution de la conformité sur {period} jours, de {from} % à {to} %': 'تطور المطابقة خلال {period} أيام، من {from} % إلى {to} %',
    'Écarts EPI par équipement': 'نواقص معدات الحماية حسب العتاد',
    '{total} écarts détectés au total · toutes zones': '{total} نواقص مكتشفة في المجموع · كل المناطق',
    '{total} écart détecté au total · toutes zones': '{total} نقص مكتشف في المجموع · كل المناطق',
    'Aucun écart EPI': 'لا يوجد نقص في معدات الحماية',
    'Aucun équipement manquant n’a été enregistré.': 'لم يُسجَّل أي عتاد مفقود.',
    'Écarts EPI : {list}': 'نواقص معدات الحماية: {list}',
    'Référence': 'المرجع',
    'Priorité': 'الأولوية',
    'Signalé': 'تم الإبلاغ',
    'Aujourd’hui · {at}': 'اليوم · {at}',
    'Aujourd’hui, {at}': 'اليوم، {at}',
    'Aujourd’hui': 'اليوم',
    'Statut': 'الحالة',
    'Signalé par': 'أبلغ عنه',
    'Collaborateur': 'عامل',
    'Traité à': 'عولج في',
    'Alerte HSE': 'تنبيه السلامة والصحة المهنية',
    'Ouvrir dans Pilotage HSE': 'فتح في لوحة قيادة السلامة',
    'Alertes et actions prioritaires': 'التنبيهات والإجراءات ذات الأولوية',
    '{n} alertes ouvertes · triées par priorité': '{n} تنبيهات مفتوحة · مرتبة حسب الأولوية',
    '{n} alerte ouverte · triées par priorité': '{n} تنبيه مفتوح · مرتبة حسب الأولوية',
    'Tout voir': 'عرض الكل',
    'Aucune alerte': 'لا توجد تنبيهات',
    'Aucun signalement pour cette sélection.': 'لا توجد إبلاغات لهذا الاختيار.',
    'Consulter {id} : {cat}': 'عرض {id}: {cat}',
    'Consulter': 'عرض',
    'Activité récente': 'النشاط الأخير',
    'Dernières actions sur le site': 'آخر الإجراءات في الموقع',
    'Aucune activité': 'لا يوجد نشاط',
    'Les actions apparaîtront ici dès qu’elles seront enregistrées.': 'ستظهر الإجراءات هنا فور تسجيلها.',
    'Ouvrir le scan caméra EPI': 'فتح مسح معدات الحماية بالكاميرا',
    'Ouvrir le pilotage HSE': 'فتح لوحة قيادة السلامة',
    'Ouvrir la formation flash': 'فتح التكوين السريع',
    'Conformes': 'مطابق',
    'Écarts': 'النواقص',
    'Traités': 'تمت المعالجة',
    'Formés': 'المكوَّنون',
    'Effectif': 'العدد الإجمالي',
    'Participation': 'المشاركة',
    'Conformité des zones': 'مطابقة المناطق',
    'Signalements ouverts': 'إبلاغات مفتوحة',
    'Formations validées': 'تكوينات مجتازة',
    'Sous le seuil': 'دون العتبة',
    'Objectif': 'الهدف',
    'Par statut de traitement · toutes zones': 'حسب حالة المعالجة · كل المناطق',
    'Par statut · {zone}': 'حسب الحالة · {zone}',
    'Navigation principale': 'التنقل الرئيسي',
    'Notifications, {n} signalement à traiter': 'الإشعارات، {n} إبلاغ للمعالجة',
    'Notifications': 'الإشعارات',
    'Alertes ouvertes': 'تنبيهات مفتوحة',
    'Aucune alerte ouverte. Tout est sous contrôle.': 'لا يوجد تنبيه مفتوح. كل شيء تحت السيطرة.',
    'Responsable HSE': 'مسؤول السلامة',
    'Pilotage sécurité': 'قيادة السلامة',
    'Profil': 'الملف الشخصي',
    'Changer de collaborateur': 'تغيير العامل',
    'Critique': 'حرج',
    'Contrôle EPI effectué': 'تم فحص معدات الحماية',
    'Nouveau risque signalé': 'تم الإبلاغ عن خطر جديد',
    'Action corrective créée': 'تم إنشاء إجراء تصحيحي',
    'Action corrective clôturée': 'تم إغلاق الإجراء التصحيحي',
    'Formation validée': 'تم اجتياز التكوين',
    'Zone déclarée conforme': 'تم إعلان مطابقة المنطقة',
    'Écart détecté': 'تم اكتشاف نقص',
    'Validée': 'مجتاز',
    'Système': 'النظام'
  };

  var LOCALES = { fr: 'fr-FR', en: 'en-GB', ar: 'ar-MA' };

  function norm(value) {
    return String(value)
      .replace(/[\u2019\u02BC\u0060]/g, "'")
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildMap(source) {
    var map = {};
    Object.keys(source).forEach(function (key) {
      map[norm(key)] = source[key];
    });
    return map;
  }

  var DICT = { en: buildMap(en), ar: buildMap(ar) };

  /* Phrases that carry a number or a module name. */
  var PATTERNS = {
    en: [
      [/^Zone : (.+)$/, function (m) {
        return 'Zone: ' + (DICT.en[norm(m[1])] || m[1]);
      }],
      [/^Signalement (S-\d+) rouvert$/, function (m) {
        return 'Report ' + m[1] + ' reopened';
      }],
      [/^Signalement (S-\d+) traité · boucle fermée$/, function (m) {
        return 'Report ' + m[1] + ' handled · loop closed';
      }],
      [/^Règle de la zone : (.+) obligatoires\.$/, function (m) {
        var list = m[1].split(', ').map(function (p) {
          var cap = p.charAt(0).toUpperCase() + p.slice(1);
          return DICT.en[norm(cap)] || DICT.en[norm(p)] || p;
        });
        return 'Zone rule: ' + list.join(', ') + ' required.';
      }],
      [/^Casque détecté \((\d+) %\) · validation auto dans (\d+) s$/, function (m) {
        return 'Helmet detected (' + m[1] + ' %) · auto validation in ' + m[2] + ' s';
      }],
      [/^Maintenez la position · validation dans (\d+) s ou cliquez sur Valider\.$/, function (m) {
        return 'Hold still · validation in ' + m[1] + ' s or press Validate.';
      }],
      [/^Mettez votre casque ou cliquez sur Valider \((\d+) s\)\.$/, function (m) {
        return 'Put your helmet on or press Validate (' + m[1] + ' s).';
      }],
      [/^(.+) \((\d+) %\)$/, function (m) {
        return (DICT.en[norm(m[1])] || m[1]) + ' (' + m[2] + ' %)';
      }],
      [/^(.+) · (\d+) %$/, function (m) {
        return (DICT.en[norm(m[1])] || m[1]) + ' · ' + m[2] + ' %';
      }],
      [/^(\d+) écarts? · module (.+)$/, function (m) {
        var name = DICT.en[norm(m[2])] || m[2];
        return m[1] + (m[1] === '1' ? ' gap' : ' gaps') + ' · module ' + name;
      }],
      [/^Formé à (\d{2}:\d{2}) · QCM (\d+\/\d+)$/, function (m) {
        return 'Trained at ' + m[1] + ' · Quiz ' + m[2];
      }],
      [/^Priorité du mois : (.+)$/, function (m) {
        return 'Focus of the month: ' + (DICT.en[norm(m[1])] || m[1]);
      }],
      [/^Le conseil du jour · (.+)$/, function (m) {
        return 'Tip of the day · ' + m[1];
      }],
      [/^(.+?) \((\d+)\)$/, function (m) {
        var lead = (m[1].match(/^[^\p{L}]+/u) || [''])[0];
        var label = m[1].slice(lead.length);
        return lead + (DICT.en[norm(label)] || label) + ' (' + m[2] + ')';
      }],
      [/^(\d+) conseils? validés$/, function (m) {
        return m[1] + (m[1] === '1' ? ' approved tip' : ' approved tips');
      }],
      [/^(\d+) reçus?$/, function (m) {
        return m[1] + ' received';
      }],
      [/^(\d+) non-conformités? ce mois$/, function (m) {
        return m[1] + (m[1] === '1' ? ' non-compliance' : ' non-compliances') + ' this month';
      }],
      [/^Zones : (.+)$/, function (m) {
        var parts = m[1].split(', ').map(function (part) {
          return DICT.en[norm(part)] || part;
        });
        return 'Zones: ' + parts.join(', ');
      }],
      [/^Rappel du jour · (.+)$/, function (m) {
        return 'Daily reminder · ' + (DICT.en[norm(m[1])] || m[1]);
      }],
      [/^Série : (\d+) jours?$/, function (m) {
        return 'Streak: ' + m[1] + ' day' + (m[1] === '1' ? '' : 's');
      }],
      [/^Lu aujourd'hui à (\d{2}:\d{2})$/, function (m) {
        return 'Read today at ' + m[1];
      }],
      [/^Rappel lu · série de (\d+) jours?$/, function (m) {
        return 'Reminder read · ' + m[1] + '-day streak';
      }]
    ],
    ar: [
      [/^Zone : (.+)$/, function (m) {
        return 'المنطقة: ' + (DICT.ar[norm(m[1])] || m[1]);
      }],
      [/^Signalement (S-\d+) rouvert$/, function (m) {
        return 'البلاغ ' + m[1] + ' أُعيد فتحه';
      }],
      [/^Signalement (S-\d+) traité · boucle fermée$/, function (m) {
        return 'البلاغ ' + m[1] + ' تمت معالجته · أُغلقت الحلقة';
      }],
      [/^Règle de la zone : (.+) obligatoires\.$/, function (m) {
        var list = m[1].split(', ').map(function (p) {
          var cap = p.charAt(0).toUpperCase() + p.slice(1);
          return DICT.ar[norm(cap)] || DICT.ar[norm(p)] || p;
        });
        return 'قاعدة المنطقة: ' + list.join('، ') + ' إلزامية.';
      }],
      [/^Casque détecté \((\d+) %\) · validation auto dans (\d+) s$/, function (m) {
        return 'تم كشف الخوذة (' + m[1] + ' %) · التحقق التلقائي بعد ' + m[2] + ' ث';
      }],
      [/^Maintenez la position · validation dans (\d+) s ou cliquez sur Valider\.$/, function (m) {
        return 'ابقَ في مكانك · التحقق بعد ' + m[1] + ' ث أو اضغط تحقق.';
      }],
      [/^Mettez votre casque ou cliquez sur Valider \((\d+) s\)\.$/, function (m) {
        return 'ضع الخوذة أو اضغط تحقق (' + m[1] + ' ث).';
      }],
      [/^(.+) \((\d+) %\)$/, function (m) {
        return (DICT.ar[norm(m[1])] || m[1]) + ' (' + m[2] + ' %) ';
      }],
      [/^(.+) · (\d+) %$/, function (m) {
        return (DICT.ar[norm(m[1])] || m[1]) + ' · ' + m[2] + ' %';
      }],
      [/^(\d+) écarts? · module (.+)$/, function (m) {
        var name = DICT.ar[norm(m[2])] || m[2];
        return m[1] + ' مخالفات · وحدة ' + name;
      }],
      [/^Formé à (\d{2}:\d{2}) · QCM (\d+\/\d+)$/, function (m) {
        return 'مدرَّب في ' + m[1] + ' · اختبار ' + m[2];
      }],
      [/^Priorité du mois : (.+)$/, function (m) {
        return 'أولوية الشهر: ' + (DICT.ar[norm(m[1])] || m[1]);
      }],
      [/^Le conseil du jour · (.+)$/, function (m) {
        return 'نصيحة اليوم · ' + m[1];
      }],
      [/^(.+?) \((\d+)\)$/, function (m) {
        var lead = (m[1].match(/^[^\p{L}]+/u) || [''])[0];
        var label = m[1].slice(lead.length);
        return lead + (DICT.ar[norm(label)] || label) + ' (' + m[2] + ')';
      }],
      [/^(\d+) conseils? validés$/, function (m) {
        return m[1] + ' نصائح معتمدة';
      }],
      [/^(\d+) reçus?$/, function (m) {
        return m[1] + ' مستلمة';
      }],
      [/^(\d+) non-conformités? ce mois$/, function (m) {
        return m[1] + ' مخالفات هذا الشهر';
      }],
      [/^Zones : (.+)$/, function (m) {
        var parts = m[1].split(', ').map(function (part) {
          return DICT.ar[norm(part)] || part;
        });
        return 'المناطق: ' + parts.join('، ');
      }],
      [/^Rappel du jour · (.+)$/, function (m) {
        return 'تذكير اليوم · ' + (DICT.ar[norm(m[1])] || m[1]);
      }],
      [/^Série : (\d+) jours?$/, function (m) {
        return 'السلسلة: ' + m[1] + ' يوم';
      }],
      [/^Lu aujourd'hui à (\d{2}:\d{2})$/, function (m) {
        return 'قُرئ اليوم في ' + m[1];
      }],
      [/^Rappel lu · série de (\d+) jours?$/, function (m) {
        return 'تمت قراءة التذكير · سلسلة ' + m[1] + ' يوم';
      }]
    ]
  };

  function translate(source) {
    var map = DICT[lang];
    if (!map) return null;
    var exact = map[norm(source)];
    if (exact) return exact;
    var rules = PATTERNS[lang] || [];
    for (var i = 0; i < rules.length; i++) {
      var match = norm(source).match(rules[i][0]);
      if (match) return rules[i][1](match);
    }
    /* "🪖 Équipements de protection (EPI)": keep the emoji, translate the rest. */
    var lead = (norm(source).match(/^[^\p{L}]+/u) || [''])[0];
    if (lead) {
      var rest = norm(source).slice(lead.length);
      var stripped = map[rest];
      if (stripped) return lead + stripped;
    }
    /* "EPI manquant — Casque de protection + Gilet réfléchissant":
       translate the label and each EPI name in the list. */
    if (source.indexOf(' — ') >= 0) {
      var changedDash = false;
      var dashParts = norm(source).split(' — ').map(function (part) {
        var found = map[norm(part)];
        if (found) { changedDash = true; return found; }
        if (part.indexOf(' + ') >= 0) {
          return part.split(' + ').map(function (one) {
            var hit = map[norm(one)];
            if (hit) { changedDash = true; return hit; }
            return one;
          }).join(' + ');
        }
        return part;
      });
      if (changedDash) return dashParts.join(' — ');
    }
    /* "S-013 · Quai d’expédition · 08:40": translate each part. */
    if (source.indexOf(' · ') >= 0) {
      var changed = false;
      var parts = norm(source).split(' · ').map(function (part) {
        var found = map[norm(part)];
        if (found) { changed = true; return found; }
        return part;
      });
      if (changed) return parts.join(' · ');
    }
    return null;
  }
  var FR_KEYS = {};
  Object.keys(DICT.en).forEach(function (key) { FR_KEYS[key] = true; });

  function stored() {
    try {
      var values = [localStorage.getItem(STORAGE), localStorage.getItem(APP_STORAGE)];
      for (var i = 0; i < values.length; i++) {
        if (LANGS.indexOf(values[i]) >= 0) return values[i];
      }
      return 'fr';
    } catch (error) {
      return 'fr';
    }
  }

  var lang = stored();
  var originals = new WeakMap();
  var textOriginals = new WeakMap();
  var translated = new WeakSet();
  var observer = null;
  var scheduled = false;

  function applyAttributes(root, map) {
    var nodes = root.querySelectorAll('[placeholder],[aria-label],[title],[alt]');
    Array.prototype.forEach.call(nodes, function (node) {
      ['placeholder', 'aria-label', 'title', 'alt'].forEach(function (attr) {
        if (!node.hasAttribute(attr)) return;
        var store = textOriginals.get(node) || {};
        if (!store[attr]) store[attr] = node.getAttribute(attr);
        textOriginals.set(node, store);
        var source = store[attr];
        if (!map) {
          if (node.getAttribute(attr) !== source && FR_KEYS[norm(source)]) node.setAttribute(attr, source);
          return;
        }
        var target = translate(source);
        if (target && node.getAttribute(attr) !== target) node.setAttribute(attr, target);
      });
    });
  }

  function applyText(root, map) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(function (node) {
      var parent = node.parentElement;
      if (parent && (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE')) return;
      var current = node.nodeValue;
      var source = originals.get(node);
      if (source === undefined || FR_KEYS[norm(current)]) source = current;
      originals.set(node, source);

      if (!map) {
        if (current !== source && (FR_KEYS[norm(source)] || translated.has(node))) {
          node.nodeValue = source;
          translated.delete(node);
        }
        return;
      }
      var target = translate(source);
      if (target) {
        var lead = (current.match(/^\s*/) || [''])[0];
        var trail = (current.match(/\s*$/) || [''])[0];
        var next = lead + target + trail;
        if (node.nodeValue !== next) node.nodeValue = next;
        translated.add(node);
      }
    });
  }

  function run() {
    /* body, not #app: the Réglages sheet and the toast sit outside #app. */
    var root = document.body;
    if (!root) return;
    var map = DICT[lang] || null;
    if (observer) observer.disconnect();
    try {
      applyText(root, map);
      applyAttributes(root, map);
    } finally {
      if (observer) observer.observe(root, { subtree: true, childList: true, characterData: true });
    }
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(function () {
      scheduled = false;
      run();
    });
  }

  function syncControls() {
    var buttons = document.querySelectorAll('[data-lang]');
    Array.prototype.forEach.call(buttons, function (button) {
      button.setAttribute('aria-pressed', button.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
  }

  function set(next) {
    if (LANGS.indexOf(next) < 0) return;
    lang = next;
    try {
      localStorage.setItem(STORAGE, next);
      localStorage.setItem(APP_STORAGE, next);
    } catch (error) {}
    setDirection(next);
    run();
    syncControls();
    document.dispatchEvent(new CustomEvent('amaniq:lang', { detail: next }));
  }

  function setDirection(next) {
    var dir = next === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', next);
    ['app', 'demo'].forEach(function (id) {
      var target = document.getElementById(id);
      if (!target) return;
      target.setAttribute('dir', dir);
      target.setAttribute('lang', next);
    });
  }

  function start() {
    if (!document.getElementById('app')) {
      window.setTimeout(start, 80);
      return;
    }
    var globalObserver = new MutationObserver(schedule);
    observer = globalObserver;
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
    setDirection(lang);
    run();
    syncControls();
  }

  window.SafeI18n = {
    get lang() { return lang; },
    set: set,
    t: function (text) {
      var map = DICT[lang];
      if (!map) return text;
      return translate(text) || text;
    },
    locale: function () { return LOCALES[lang] || 'fr-FR'; },
    apply: run,
    refresh: syncControls
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
}());
