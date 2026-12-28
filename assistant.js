/* Assistant « Melvin » : avatar fixe en bas à droite + bulles d'informations complémentaires (outils, méthodes, parcours). */
(function () {
  'use strict';
  var EN = window.__L === 'en';
  var page = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');

  var KIND = {
    tool:   { fr: 'Outils',        en: 'Tools',         d: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>' },
    method: { fr: 'Méthode',       en: 'Method',        d: '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="12" r="2.2"/><circle cx="6" cy="18" r="2.2"/><path d="M8 6.8l8 4.4M8 17.2l8-4.4"/>' },
    skill:  { fr: 'Compétence',    en: 'Skill',         d: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>' },
    path:   { fr: 'Mon parcours',  en: 'My background', d: '<rect x="3" y="7" width="18" height="12" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18"/>' },
    result: { fr: 'Résultat',      en: 'Result',        d: '<path d="M4 18l5-5 3.5 3.5L20 8.5"/><path d="M15 8h5v5"/>' },
    test:   { fr: 'À tester',       en: 'Try it',        d: '<path d="M6 3l12 7.5-5.2 1.6L16 19l-2.4 1.2-3.2-6.9L6 17z"/>' },
    format: { fr: 'Format',        en: 'Format',        d: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>' }
  };

  /* Contenu : ton naturel, avis d'expert, alternatives possibles. Entrées [type, fr, en, lien, libellé fr, libellé en].
     intro = bulles d'accueil ; sec = bulle liée à l'étape (h2#id) que le visiteur est en train de lire. */
  var P = {
    process:  ['method', 'Voilà le fil rouge du projet : chaque étape nourrit la suivante, du brief jusqu’au produit. Corriger après le prototype coûte cher, d’où l’intérêt d’itérer tôt et souvent.', 'Here is the project’s common thread: each step feeds the next, from the brief to the product. Fixing things after the prototype is expensive, hence the value of iterating early and often.'],
    gestion:  ['method', 'Sur un projet de cette ampleur, la roadmap sert surtout à garder tout le monde aligné. Selon la taille de l’équipe, un simple Gantt, Notion ou Jira font très bien le travail.', 'On a project this size, the roadmap is mostly there to keep everyone aligned. Depending on team size, a simple Gantt chart, Notion or Jira all do the job well.'],
    recherche:['method', 'On commence par comprendre le terrain avant de dessiner quoi que ce soit. Entretiens et observation sont la base ; selon le contexte, un questionnaire ou un journal de bord peuvent les compléter.', 'We start by understanding the field before drawing anything. Interviews and observation are the foundation; depending on context, a questionnaire or a diary study can complement them.'],
    insights: ['method', 'Les insights, c’est transformer des verbatims en problèmes à résoudre. Un mur de post-it fait très bien l’affaire, et Miro ou FigJam prennent le relais à distance.', 'Insights are about turning quotes into problems to solve. A wall of sticky notes works perfectly well, and Miro or FigJam take over when working remotely.'],
    usage:    ['method', 'Les cas d’usage servent à décider ce qui compte vraiment avant de dessiner. Une matrice impact / effort aide à trancher quand tout semble prioritaire.', 'Use cases help decide what really matters before drawing. An impact / effort matrix helps when everything seems like a priority.'],
    archi:    ['method', 'L’architecture de l’information, c’est la structure invisible du produit. Un tri de cartes (card sorting) puis un arbre de navigation permettent de la valider avant les maquettes.', 'Information architecture is the product’s invisible structure. Card sorting followed by a navigation tree lets you validate it before the mock-ups.'],
    low:      ['tool', 'Un wireframe basse fidélité sert à discuter de structure, pas de style. Du papier ou Balsamiq suffisent ; Figma est tout aussi bien quand l’équipe est à distance.', 'A low-fidelity wireframe is for discussing structure, not style. Paper or Balsamiq are enough; Figma works just as well when the team is remote.'],
    med:      ['method', 'En moyenne fidélité, on fige la hiérarchie et les parcours. C’est le bon moment pour de premiers tests avec de vrais utilisateurs, avant d’investir dans le visuel.', 'At medium fidelity, hierarchy and journeys get fixed. It is the right time for first tests with real users, before investing in the visuals.'],
    high:     ['tool', 'La haute fidélité sert à valider le rendu et à préparer le passage aux développeurs. Un design system et des composants réutilisables évitent les écarts à l’implémentation.', 'High fidelity is for validating the look and preparing the handoff to developers. A design system and reusable components avoid gaps at implementation.'],
    journey:  ['method', 'Un parcours utilisateur met en lumière les points de friction et les émotions à chaque étape. C’est souvent là que les vraies priorités apparaissent.', 'A user journey shows friction points and emotions at every step. That is often where the real priorities emerge.'],
    brief:    ['method', 'Le brief pose le cadre : usages, contraintes de fabrication, budget. Plus il est précis, moins on perd de temps en aval.', 'The brief sets the frame: uses, manufacturing constraints, budget. The more precise it is, the less time is lost downstream.'],
    sketch:   ['method', 'Le croquis reste l’outil d’exploration le plus rapide : on en génère beaucoup, on trie ensuite. Une tablette graphique ou un simple stylo font la même chose.', 'Sketching is still the fastest way to explore: you generate plenty, then sort. A graphics tablet or a plain pen does the same thing.'],
    solution: ['method', 'Définir la solution, c’est passer de l’exploration à la décision : on retient une direction et on assemble les concepts en un ensemble cohérent.', 'Defining the solution means moving from exploration to decision: you pick a direction and assemble the concepts into a coherent whole.'],
    cad:      ['tool', 'La modélisation 3D valide les volumes et les assemblages avant toute fabrication. Fusion 360, SolidWorks ou Onshape font le travail ; Rhino devient intéressant quand les surfaces sont plus libres.', '3D modelling validates volumes and assemblies before anything is made. Fusion 360, SolidWorks or Onshape do the job; Rhino becomes interesting when surfaces are more freeform.'],
    print3d:  ['tool', 'L’impression 3D permet d’itérer en quelques heures. Le FFF est idéal pour valider forme et ergonomie ; pour une finition plus fine, la résine (SLA) est une bonne alternative.', '3D printing lets you iterate in hours. FFF is ideal for validating shape and ergonomics; for a finer finish, resin (SLA) is a good alternative.'],
    mockup:   ['method', 'Une maquette de principe en carton ou en impression 3D valide les proportions à l’échelle 1 pour un coût quasi nul, avant de s’engager sur les matériaux définitifs.', 'A proof-of-concept mock-up in cardboard or 3D print validates proportions at full scale for almost no cost, before committing to final materials.'],
    final:    ['result', 'Le produit final est le fruit de plusieurs itérations : ce sont souvent de petits réglages qui font la différence d’ergonomie ou de fabrication.', 'The final product is the fruit of several iterations: it is often small adjustments that make the difference in ergonomics or manufacturing.']
  };
  function X(k, fr, en) { return [k, fr, en]; }
  var T = {
    'airfree': {
      intro: [
        X('tool', 'Fusion 360 réunit modélisation et préparation à l’impression 3D dans un seul outil. SolidWorks ou Onshape auraient aussi convenu : l’enjeu était surtout de valider les formes en impression 3D avant de passer à l’injection plastique.', 'Fusion 360 brings modelling and 3D-print preparation together in one tool. SolidWorks or Onshape would have worked too: the real goal was to validate shapes with 3D printing before moving on to plastic injection.'),
        X('method', 'Le projet suit un chemin classique en design produit : brief, croquis, sketch de définition, modélisation, prototypage, puis produit final.', 'The project follows a classic product design path: brief, sketches, definition sketch, modelling, prototyping, then final product.'),
      ],
      sec: { 't-gestion': 'process', 't-brief': 'brief', 't-croquis': 'sketch', 't-sketch': X('method', 'Le sketch de définition affine les pistes retenues avec le client : proportions, volumes, lumière et ombres. C’est lui qui rend la forme lisible avant de passer en 3D.', 'The definition sketch refines the directions chosen with the client: proportions, volumes, light and shadow. It makes the shape readable before moving to 3D.'), 't-3d': 'cad',
        't-print': X('tool', 'Une dizaine de prototypes imprimés en 3D, avec des proportions volontairement exagérées pour tester plusieurs hypothèses d’ergonomie. Imprimer coûte peu, se tromper en injection coûte cher.', 'About ten 3D-printed prototypes, with deliberately exaggerated proportions to test several ergonomic hypotheses. Printing is cheap, getting it wrong in injection moulding is not.'), 't-final': 'final' }
    },
    'assist-xr': {
      intro: [
        X('result', 'Ce projet a permis de presque doubler la productivité des opérateurs d’assistance (×2), avec une équipe de 7 personnes sur 10 mois.', 'This project almost doubled the productivity of assistance operators (×2), with a team of 7 over 10 months.'),
        X('tool', 'Figma pour les maquettes web, Qt Design Studio pour les écrans embarqués. Selon l’équipe, ProtoPie ou Axure RP auraient aussi pu servir pour des interactions plus fines.', 'Figma for the web mock-ups, Qt Design Studio for the embedded screens. Depending on the team, ProtoPie or Axure RP could also have been used for finer interactions.'),
        X('skill', 'J’ai aussi animé des ateliers de génération de cas d’usage sur l’E-call : jumeau numérique (digital twin) et impairment.', 'I also ran use-case generation workshops on E-call: digital twin and impairment.', 'ideation.html', 'Voir les ateliers d’idéation', 'See the ideation workshops')
      ],
      sec: { 't-viewer': X('test', 'À vous de jouer : simulez un appel d’urgence (eCall ou bCall), décrochez, puis ouvrez le plugin et lancez la saisie automatique pour voir comment il fait gagner du temps à l’opérateur.', 'Your turn: simulate an emergency call (eCall or bCall), pick up, then open the plugin and start the automatic data entry to see how it saves the operator time.'),
        't-gestion': 'gestion',
        't-recherche': X('method', 'Ici, le terrain d’abord : repérer les points de friction des centres d’appels du SAMU, des pompiers et des assurances. Entretiens, shadowing et tests utilisateurs sont la meilleure façon de comprendre leur vrai contexte.', 'Field first here: spotting the pain points of call centres at the emergency medical service, fire brigades and insurers. Interviews, shadowing and user tests are the best way to understand their real context.'),
        't-insights': 'insights', 't-usage': 'usage', 't-archi': 'archi', 't-low': X('tool', 'Le plugin est fait de modules flexibles et redimensionnables, pour s’adapter au poste de travail des opérateurs. Figma suffit à prototyper ce type de composants adaptatifs.', 'The plugin is made of flexible, resizable modules to fit operators’ workstations. Figma is enough to prototype this kind of adaptive component.'), 't-med': 'med',
        't-ds': X('test', 'Le design system réunit les composants réutilisables du portail et du plugin. Parcourez les onglets (typographie, boutons, cartes d’appel, tuiles…) pour découvrir une partie de ce que j’ai conçu.', 'The design system gathers the portal’s and plugin’s reusable components. Browse the tabs (typography, buttons, call cards, tiles…) to discover some of what I designed.'),
        't-high': X('method', 'Un style glassmorphism garde le formulaire visible en arrière-plan : le plugin s’intègre aux outils existants sans les masquer. Attention seulement au contraste du texte sur fond translucide.', 'A glassmorphism style keeps the form visible in the background: the plugin blends into existing tools without hiding them. Just watch text contrast over translucent backgrounds.') }
    },
    'brainstorming': {
      intro: [
        X('method', 'Live Prototyping avec des développeurs front-end et back-end : zonings et prototypes basse fidélité qui intègrent les contraintes techniques dès le départ, pas après coup.', 'Live Prototyping with front-end and back-end developers: zonings and low-fidelity prototypes that include technical constraints from the start, not afterwards.'),
        X('path', 'Cette approche a servi à concevoir la plateforme web Intracom d’EPITA.', 'This approach was used to design EPITA’s Intracom web platform.', 'intracom.html', 'Voir le projet Intracom', 'See the Intracom project'),
        X('tool', 'Un brainstorming informel se prépare : objectif clair, bons participants, temps court. À distance, Miro, Mural ou FigJam remplacent le tableau blanc.', 'An informal brainstorm is prepared: clear goal, the right participants, short time. Remotely, Miro, Mural or FigJam replace the whiteboard.')
      ],
      sec: {
        'w1': X('method', 'Aligner une équipe fraîchement constituée en quelques minutes passe par un cadre très simple : objectifs, principes directeurs, priorités. Un tableau blanc suffit.', 'Aligning a freshly formed team in minutes takes a very simple frame: goals, guiding principles, priorities. A whiteboard is enough.'),
        'w2': X('method', 'Le Live Prototyping met design et développement dans la même conversation : les contraintes apparaissent dès le zoning. Figma ou Axure RP permettent de prototyper en direct.', 'Live Prototyping puts design and development in the same conversation: constraints show up at the zoning stage. Figma or Axure RP let you prototype live.'),
        'w3': X('method', 'Explorer les possibles avec des tech leads et des managers croise vision, faisabilité et valeur. On ouvre large, puis on resserre sur quelques pistes.', 'Exploring possibilities with tech leads and managers crosses vision, feasibility and value. You open wide, then narrow down to a few directions.'),
        'w4': X('method', 'Simplifier des données complexes, c’est choisir ce qu’on montre et ce qu’on cache. Un schéma épuré ou un tableau de bord sobre aident à y arriver.', 'Simplifying complex data means choosing what to show and what to hide. A clean diagram or a restrained dashboard helps get there.'),
        'w5': X('method', 'Un brainstorming réussi se prépare : objectif clair, durée courte, bons participants. Une question cadrée vaut mieux qu’un sujet ouvert.', 'A good brainstorm is prepared: clear goal, short duration, the right participants. A framed question beats an open topic.'),
        'w6': X('method', 'Pour un brevet, les croquis et schémas comptent autant que le texte : ils expliquent le principe de fonctionnement de l’invention.', 'For a patent, sketches and diagrams matter as much as the text: they explain how the invention works.') }
    },
    'colib': {
      intro: [
        X('method', 'Colib, c’est un écosystème en trois services, produire, acheter, consommer, avec une étiqueteuse, un plugin e-commerce et un pèse-légume connecté.', 'Colib is an ecosystem of three services (produce, buy, consume) with a labeller, an e-commerce plugin and a connected vegetable scale.'),
        X('tool', 'Fusion 360 pour les objets, pensés pour l’injection plastique. Pour le plugin, Figma suffit à simuler un parcours d’achat ; pour tester les objets avant l’électronique, des maquettes en carton auraient aussi pu servir.', 'Fusion 360 for the objects, designed for plastic injection. For the plugin, Figma is enough to simulate a purchase journey; to test the objects before electronics, cardboard mock-ups could also have been used.'),
        X('result', 'Un projet de 12 mois mené en solo : rendre visible l’impact écologique de la logistique des produits frais, du producteur à la cuisine.', 'A 12-month solo project: making the environmental impact of fresh-food logistics visible, from producer to kitchen.')
      ],
      sec: { 't-gestion': 'process',
        't-scope': X('method', 'Le périmètre d’ambition pose le vrai problème avant de dessiner : ici, le manque de visibilité sur l’impact environnemental des achats. Une cartographie des acteurs aide à cadrer ce genre de sujet.', 'The ambition scope frames the real problem before drawing: here, the lack of visibility on the environmental impact of purchases. A stakeholder map helps frame this kind of topic.'),
        't-recherche': 'recherche', 't-def': 'solution',
        't-prod': X('tool', 'L’étiqueteuse est le point de départ de la traçabilité : elle identifie chaque cagette par un code-barres. Pour tester l’usage avant d’investir dans l’électronique, une maquette en carton ou imprimée en 3D suffirait.', 'The labeller is the starting point of traceability: it identifies each crate with a barcode. To test usage before investing in electronics, a cardboard or 3D-printed mock-up would be enough.'),
        't-buy': X('tool', 'Une pastille colorée à côté du produit : l’information passe en un coup d’œil sans alourdir l’achat. Figma suffit pour prototyper ce type de parcours.', 'A coloured badge next to the product: the information comes across at a glance without making buying heavier. Figma is enough to prototype this kind of journey.'),
        't-eat': X('method', 'La balance restitue l’impact par la lumière et le son. Pour tester ces retours avant de développer, on peut les simuler à la main (technique du « magicien d’Oz »).', 'The scale conveys the impact through light and sound. To test this feedback before developing, you can fake it by hand (the “Wizard of Oz” technique).') }
    },
    'cours': {
      intro: [
        X('skill', 'Je n’enseigne pas deux fois le même cours : chaque programme est adapté aux équipes et aux apprenants, entre UX/UI, méthodes de conception et culture produit.', 'I never teach the same course twice: each programme is adapted to the teams and learners, across UX/UI, design methods and product culture.'),
        X('path', 'Chez Segula Technologies, j’ai notamment animé des formations au design thinking.', 'At Segula Technologies, I notably ran design thinking training sessions.', 'apropos.html', 'Voir mon parcours', 'See my background'),
        X('format', 'De une demi-journée à 2 jours, pour 8 à 20 personnes : assez petit pour pratiquer, pas seulement écouter. À distance, Miro ou FigJam permettent de garder des exercices collaboratifs.', 'From half a day to 2 days, for 8 to 20 people: small enough to practise, not just listen. Remotely, Miro or FigJam keep the exercises collaborative.')
      ], sec: {}
    },
    'elek': {
      intro: [
        X('tool', 'Solidworks et AutoCAD pour les plans techniques. Fusion 360 aurait aussi convenu pour un petit atelier, et Rhino pour des formes plus libres.', 'Solidworks and AutoCAD for the technical drawings. Fusion 360 would have worked too for a small workshop, and Rhino for more freeform shapes.'),
        X('method', 'Du sketch aux plans techniques : modélisation 3D, maquette de principe, choix des matériaux (tissu, métal, bois) puis produits finaux, avec 15 collaborateurs.', 'From sketch to technical drawings: 3D modelling, proof-of-concept mock-up, material choices (fabric, metal, wood) then final products, with 15 collaborators.'),
        X('path', 'Chez ELEK Company (Hô Chi Minh-Ville, 2018), j’ai conçu plus de 50 modèles de luminaire en CAO et suivi la production dans les ateliers bois et métal.', 'At ELEK Company (Ho Chi Minh City, 2018), I designed more than 50 lamp models in CAD and supervised production in the wood and metal workshops.', 'apropos.html', 'Voir mon parcours', 'See my background')
      ],
      sec: { 't-viewer': X('test', 'Explorez les lampes que j’ai conçues : changez le bois, le métal et le tissu de l’abat-jour, puis allumez-les pour les voir sous différents éclairages.', 'Explore the lamps I designed: change the wood, the metal and the lampshade fabric, then switch them on to see them under different lighting.'),
        't-gestion': 'process', 't-croquis': 'sketch', 't-3d': 'cad', 't-maq': 'mockup',
        't-mat': X('method', 'Une charte de matériaux associe bois, métal et textile selon l’usage, l’environnement et même la température de couleur de la lumière. Un échantillon en main aide plus qu’un rendu à l’écran.', 'A materials charter pairs wood, metal and fabric according to use, environment and even the colour temperature of the light. A physical sample helps more than an on-screen render.'),
        't-plan': X('method', 'Les plans techniques servent aussi à chiffrer : ce qu’on fabrique en interne, ce qu’on sous-traite, et le coût de production de chaque produit.', 'Technical drawings are also used for costing: what is made in-house, what is subcontracted, and the production cost of each product.'),
        't-final': 'final' }
    },
    'montage-pc': {
      intro: [
        X('method', 'Une expérience en réalité virtuelle qui apprend à monter un PC : parcours utilisateur, univers, narration en trois actes, puis wireframes jusqu’aux screenshots de l’immersion.', 'A virtual reality experience that teaches how to build a PC: user journey, universe, three-act narrative, then wireframes through to immersion screenshots.'),
        X('tool', 'Pour l’immersion on passe par un casque VR, avec Photoshop et Illustrator pour les visuels. Côté moteur 3D, l’équipe travaillait avec Unity ; Unreal Engine aurait été l’alternative classique, et Figma reste utile pour les wireframes d’interface.', 'For immersion we use a VR headset, with Photoshop and Illustrator for the visuals. On the 3D engine side, the team worked with Unity; Unreal Engine would have been the classic alternative, and Figma stays useful for interface wireframes.'),
        X('method', 'L’équipe réunissait un chef de projet, une modélisatrice 3D, un développeur Unity et moi en UX/UI, avec des sessions de brainstorming à chaque étape pour aligner choix narratifs, techniques et ergonomiques.', 'The team brought together a project manager, a 3D modeller, a Unity developer and me as UX/UI designer, with brainstorming sessions at every step to align narrative, technical and ergonomic choices.')
      ],
      sec: { 't-viewer': X('test', 'À vous de jouer : c’est le cœur de l’expérience VR. Sur la tablette, lancez l’impression 3D des périphériques à monter depuis l’inventaire, puis tapez le code pour stopper le virus. Testez-le, chaque écran réagit comme dans le casque.', 'Your turn: this is the heart of the VR experience. On the tablet, launch the 3D printing of the peripherals to assemble from the inventory, then enter the code to stop the virus. Try it out: each screen reacts as it does in the headset.'), 't-gestion': 'gestion',
        't-recherche': X('method', 'Deux personas ont émergé : Stéphany, lycéenne qui veut découvrir l’informatique en s’amusant, et Mansa, étudiant en reconversion qui veut acquérir des bases techniques rapidement. Deux besoins différents, donc une expérience qui doit s’adapter.', 'Two personas emerged: Stéphany, a high-schooler who wants to discover computing playfully, and Mansa, a career-changing student who wants to pick up technical basics quickly. Two different needs, so the experience has to adapt.'),
        't-parcours': 'journey',
        't-univers': X('method', 'L’univers est un futur hyperconnecté, en 2050 : l’histoire fait partie de l’immersion. En VR, la cohérence visuelle compte autant que l’ergonomie.', 'The universe is a hyperconnected future, in 2050: the story is part of the immersion. In VR, visual consistency matters as much as ergonomics.'),
        't-narration': X('method', 'Une structure en trois actes donne un fil à l’expérience : ici, retrouver la clé qui stoppe un virus en remontant l’ordinateur d’un hacker. Même un tutoriel gagne à être raconté.', 'A three-act structure gives the experience a thread: here, finding the key that stops a virus by rebuilding a hacker’s old computer. Even a tutorial gains from being told as a story.'),
        't-low': X('method', 'La tablette de la scène est un menu à trois niveaux : inventaire, catégories, périphériques. En VR, un wireframe 2D ne dit rien de la manière de viser ou de saisir : dès que possible, on prototype directement en 3D.', 'The in-scene tablet is a three-level menu: inventory, categories, devices. In VR, a 2D wireframe says nothing about how to aim or grab: as soon as possible, you prototype directly in 3D.'),
        't-med': 'med',
        't-high': X('method', 'Une planche tendance d’interfaces futuristes a guidé l’esthétique, avec des effets « glow ». En VR, la lisibilité prime : le contraste et la taille du texte comptent plus que l’effet.', 'A trend board of futuristic interfaces guided the look, with “glow” effects. In VR, legibility comes first: contrast and text size matter more than the effect.'),
        't-vr': X('method', 'Ces screenshots montrent le rendu, mais le confort en VR (lisibilité, distances, mouvements) ne se juge pas sur écran : il faut passer le casque.', 'These screenshots show the render, but VR comfort (legibility, distances, movement) can’t be judged on a screen: you have to put the headset on.') }
    },
    'ateliers-strategiques': {
      intro: [
        X('skill', 'J’ai conçu et orchestré ces ateliers de A à Z : groupes de travail, programme, animation et logistique. La préparation compte autant que l’animation.', 'I designed and ran these workshops end to end: working groups, programme, facilitation and logistics. Preparation matters as much as facilitation.'),
        X('method', 'Pour des projets longs répartis sur plusieurs sites et pays, j’ai piloté des supports vidéo afin de réaligner les parties prenantes autour de la vision.', 'For long projects spread over several sites and countries, I led video materials to realign stakeholders around the vision.'),
        X('format', 'De une demi-journée à 2 jours, de 8 à 50 personnes. À cette échelle, Miro ou Mural deviennent presque indispensables à distance pour garder les sous-groupes productifs.', 'From half a day to 2 days, 8 to 50 people. At that scale, Miro or Mural become almost essential remotely to keep sub-groups productive.')
      ],
      sec: {
        'w1': X('method', 'Partager une vision de groupe, c’est surtout la rendre appropriable : des petits groupes, des activités concrètes, et un temps pour reformuler avec ses propres mots.', 'Sharing a group vision is mostly about making it ownable: small groups, concrete activities, and time to rephrase in your own words.'),
        'w2': X('method', 'Une vidéo courte réaligne mieux qu’un long document quand les équipes sont éparpillées : elle se partage, se rejoue et porte le ton du projet.', 'A short video realigns better than a long document when teams are scattered: it can be shared, replayed and carries the tone of the project.'),
        'w3': X('method', 'Une proposition de valeur se construit en co-création : on part des besoins, on liste les bénéfices, on formule. Le Value Proposition Canvas est un cadre classique pour structurer l’exercice.', 'A value proposition is built through co-creation: start from needs, list benefits, then phrase it. The Value Proposition Canvas is a classic frame to structure the exercise.') }
    },
    'serenite': {
      intro: [
        X('result', 'Ce projet a permis de pratiquement doubler la conversion des clients (×2), sur une application mobile conçue en 3 mois avec 13 collaborateurs.', 'This project almost doubled customer conversion (×2) on a mobile app designed in 3 months with 13 collaborators.'),
        X('tool', 'Tout est dans Figma. Sketch ou ProtoPie auraient aussi pu convenir ; Figma l’emporte surtout quand beaucoup de monde travaille en même temps sur le même fichier.', 'Everything lives in Figma. Sketch or ProtoPie could also have worked; Figma wins mostly when many people work at the same time on the same file.'),
        X('method', 'Recherche utilisateur, cas d’usage, architecture de l’information, puis wireframes en basse et haute fidélité : le chemin le plus court vers un produit utilisable.', 'User research, use cases, information architecture, then low- and high-fidelity wireframes: the shortest path to a usable product.')
      ], sec: { 't-proto': X('test', 'À vous de tester : cliquez sur les boutons dans le téléphone pour parcourir l’application comme un vrai utilisateur. Sur ordinateur, les menus sous le téléphone permettent aussi de simuler les états et les notifications de l’assistant.', 'Your turn to test it: click the buttons inside the phone to browse the app like a real user. On desktop, the menus under the phone also let you simulate the assistant’s states and notifications.'), 't-gestion': 'gestion', 't-recherche': 'recherche', 't-usage': 'usage', 't-archi': 'archi', 't-low': 'low', 't-high': 'high' }
    },
    'chateau-fort': {
      intro: [
        X('method', 'Une gamme de coffres-forts modulaires et évolutifs, née d’une immersion chez Fichet-Bauche : visites d’usine, entretiens avec ingénieurs et opérateurs, enquêtes utilisateurs. Trois concepts proposés, un seul retenu.', 'A range of modular, evolving safes born from an immersion at Fichet-Bauche: factory visits, interviews with engineers and operators, user surveys. Three concepts proposed, only one chosen.'),
        X('tool', 'Fusion 360 pour modéliser, et une fabrication en tôlerie acier pliée-soudée. SolidWorks propose aussi des outils dédiés à la tôlerie, mais Fusion 360 la couvre très bien.', 'Fusion 360 for modelling, and manufacturing in folded-welded sheet steel. SolidWorks also has dedicated sheet-metal tools, but Fusion 360 covers it very well.'),
        X('skill', 'La personnalisation joue sur le capitonnage intérieur (cuir, velours, daim) et la pièce de terminaison en bois, aluminium, cuivre ou marbre.', 'Customisation plays on the interior padding (leather, velvet, suede) and the finishing piece in wood, aluminium, copper or marble.')
      ],
      sec: { 't-gestion': 'process', 't-recherche': 'recherche',
        't-insights': X('method', 'Proposer plusieurs concepts avant de choisir permet de comparer des approches très différentes. Un storyboard par concept peut rendre l’idée lisible en quelques secondes.', 'Proposing several concepts before choosing lets you compare very different approaches. One storyboard per concept can make the idea readable in seconds.'),
        't-sketch': 'solution', 't-3d': 'cad',
        't-lock': X('method', 'Biométrique, clé ou combinaison : chaque système d’ouverture répond à un niveau de sécurité et d’usage différent. Le bon choix dépend de qui ouvre, à quelle fréquence et dans quel contexte.', 'Biometric, key or combination: each opening system answers a different level of security and use. The right choice depends on who opens it, how often and in what context.'),
        't-compo': X('method', 'Une architecture modulaire commune permet d’empiler les coffres et de les faire évoluer avec les besoins : seule la hauteur change d’un modèle à l’autre.', 'A shared modular architecture lets the safes stack and evolve with needs: only the height changes from one model to the next.'),
        't-perso': X('method', 'La personnalisation laisse l’utilisateur s’approprier un produit standard, sans multiplier les références industrielles : les finitions changent, la structure reste la même.', 'Customisation lets users make a standard product their own, without multiplying industrial references: finishes change, the structure stays the same.') }
    },
    'talks': {
      intro: [
        X('skill', 'Un talk réussi tient en une idée claire et une histoire. Ces interventions partagent méthodes, retours d’expérience et bonnes pratiques pour renforcer la culture produit.', 'A good talk comes down to one clear idea and a story. These sessions share methods, lessons learned and good practices to strengthen product culture.'),
        X('format', 'De 15 minutes à 1 heure, pour 10 à 50 personnes, en présentiel ou à distance. Plus le format est court, plus il faut resserrer le message sur une seule idée.', 'From 15 minutes to 1 hour, for 10 to 50 people, on site or remote. The shorter the format, the more the message must be narrowed to a single idea.')
      ], sec: {}
    },
    'communaute': {
      intro: [
        X('skill', 'Une communauté de pratique vit de l’échange : je l’anime pour favoriser le partage de connaissances, l’entraide et la montée en compétences des utilisateurs.', 'A community of practice lives on exchange: I run it to encourage knowledge sharing, mutual help and skills growth among users.'),
        X('format', 'Des rendez-vous courts, d’une demi-heure à 1 heure, pour 10 à 50 personnes en présentiel. La régularité compte plus que la durée.', 'Short meetings, from half an hour to 1 hour, for 10 to 50 people on site. Regularity matters more than duration.')
      ], sec: {}
    },
    'design-fiction': {
      intro: [
        X('skill', 'La design fiction permet de rendre tangibles des futurs possibles : on expose des objets et des scénarios pour provoquer la discussion sur l’innovation et les nouveaux usages.', 'Design fiction makes possible futures tangible: objects and scenarios are exhibited to spark discussion about innovation and new uses.'),
        X('format', 'Une exposition dure de 2 à 5 jours et accueille de 25 à 100 personnes, en présentiel ou à distance.', 'An exhibition lasts 2 to 5 days and welcomes 25 to 100 people, on site or remote.'),
        X('path', 'Digital twin, agentic AI et technologies immersives font partie de mes centres d’intérêt.', 'Digital twin, agentic AI and immersive technologies are among my interests.', 'apropos.html', 'Voir mes centres d’intérêt', 'See my interests')
      ], sec: {}
    },
    'flowell': {
      intro: [
        X('result', 'Ce projet a permis de pratiquement tripler la conversion des clients (×3), avec une application de réalité augmentée sur tablette conçue en 3 mois.', 'This project almost tripled customer conversion (×3) with an augmented reality tablet app designed in 3 months.'),
        X('tool', 'Adobe Xd pour les maquettes et Unity pour la réalité augmentée. Figma aurait aussi pu servir pour les écrans, et ARKit ou ARCore sont les options natives côté AR.', 'Adobe Xd for the mock-ups and Unity for augmented reality. Figma could also have been used for the screens, and ARKit or ARCore are the native AR options.'),
        X('method', 'Le persona, Damien, 52 ans, est un commercial senior peu à l’aise avec les nouvelles technologies : d’où un parcours très guidé qui réduit la charge cognitive.', 'The persona, Damien, 52, is a senior salesperson not at ease with new technologies: hence a very guided journey that reduces cognitive load.')
      ],
      sec: { 't-ds': X('test', 'Le design system réunit les composants réutilisables de l’app AR. Parcourez les onglets (typographie, boutons, cartes et messages, réglages sur la scène…) pour découvrir une partie de ce que j’ai conçu.', 'The design system gathers the AR app’s reusable components. Browse the tabs (typography, buttons, cards and messages, scene settings…) to discover some of what I designed.'),
        't-viewer': X('test', 'Mettez-vous à la place d’un commercial face à son client : placez un marquage sur la route, puis configurez-le en direct, dimensions, couleurs, éclairage, animations. Le client voit le résultat se transformer sous ses yeux, et c’est ce qui rend l’offre convaincante.', 'Put yourself in a salesperson’s shoes in front of a client: place a road marking, then configure it live: dimensions, colours, lighting, animations. The client sees the result change before their eyes, which is what makes the offer convincing.'), 't-gestion': 'gestion', 't-recherche': 'recherche', 't-parcours': 'journey', 't-archi': 'archi',
        't-med': X('method', 'Les wireframes moyenne fidélité servent de référence commune entre design et développement Unity. En réalité augmentée, il faut aussi tester en conditions réelles : lumière, mouvement et échelle changent tout.', 'Medium-fidelity wireframes serve as a shared reference between design and Unity development. In augmented reality you also need to test in real conditions: light, movement and scale change everything.'),
        't-high': 'high' }
    },
    'ideation': {
      intro: [
        X('method', 'Un atelier d’idéation sert à faire émerger des idées puis à les trier : on diverge d’abord, on converge ensuite. Sans cette discipline, on obtient de longues listes sans décision.', 'An ideation workshop brings ideas out and then sorts them: diverge first, converge after. Without that discipline you end up with long lists and no decision.'),
        X('skill', 'Pour Assist XR, j’ai animé des ateliers de cas d’usage autour de l’E-call : jumeau numérique et impairment.', 'For Assist XR, I ran use-case workshops around E-call: digital twin and impairment.', 'assist-xr.html', 'Voir le projet Assist XR', 'See the Assist XR project'),
        X('format', 'De 1 à 2 heures, pour 4 à 12 personnes : un groupe assez petit pour que chacun s’exprime.', '1 to 2 hours, for 4 to 12 people: small enough for everyone to speak up.')
      ],
      sec: {
        'w1': X('method', 'Les personas s’appuient ici sur des entretiens utilisateurs et sur des données marketing : le qualitatif donne le « pourquoi », le quantitatif aide à vérifier leur poids.', 'The personas here rely on user interviews and marketing data: qualitative gives the “why”, quantitative helps check how much they weigh.'),
        'w2': X('method', 'Réunir des profils d’experts complémentaires fait émerger des idées qu’une équipe homogène n’aurait pas eues. Le « Crazy 8 » est un bon échauffement pour produire vite.', 'Bringing together complementary experts brings out ideas a homogeneous team wouldn’t have. “Crazy 8s” is a good warm-up for producing quickly.'),
        'w3': X('method', 'La co-conception transforme une technologie et des cas d’usage en solution à forte valeur pour l’utilisateur. Un prototype rapide, même en papier, rend le débat concret.', 'Co-design turns a technology and its use cases into a high-value solution for users. A quick prototype, even on paper, makes the debate concrete.'),
        'w4': 'journey' }
    },
    'intracom': {
      intro: [
        X('result', 'Ce projet a presque doublé l’engagement des utilisateurs (×2), sur une plateforme desktop conçue en 12 mois avec 7 collaborateurs.', 'This project almost doubled user engagement (×2), on a desktop platform designed over 12 months with 7 collaborators.'),
        X('tool', 'Le prototypage s’est fait sous Axure RP, très puissant pour les interactions et la logique conditionnelle. Figma ou ProtoPie auraient été des alternatives, selon l’équipe.', 'Prototyping was done in Axure RP, very powerful for interactions and conditional logic. Figma or ProtoPie would have been alternatives, depending on the team.'),
        X('method', 'Le Live Prototyping avec les développeurs front-end et back-end a servi à concevoir cette plateforme web d’EPITA.', 'Live Prototyping with front-end and back-end developers was used to design this EPITA web platform.', 'brainstorming.html', 'Voir les brainstormings', 'See the brainstormings')
      ],
      sec: { 't-ds': X('test', 'Le design system réunit les composants réutilisables de la plateforme. Parcourez les onglets (boutons, champs, tags de statut, alertes…) pour découvrir une partie de ce que j’ai conçu.', 'The design system gathers the platform’s reusable components. Browse the tabs (buttons, fields, status tags, alerts…) to discover some of what I designed.'),
        't-viewer': X('test', 'À vous de tester : choisissez d’abord un profil, étudiant ou administration, sur la page de connexion, puis naviguez de page en page grâce au menu. Basculez enfin entre les formats ordinateur et mobile pour voir comment l’interface s’adapte.', 'Your turn to test it: first pick a profile, student or administration, on the login page, then browse from page to page using the menu. Finally, switch between desktop and mobile formats to see how the interface adapts.'),
        't-gestion': 'gestion',
        't-proto': X('method', 'On part de la structure des données pour chaque parcours avant de dessiner les écrans. Modéliser les données d’abord évite de refaire les interfaces ensuite.', 'You start from the data structure of each journey before drawing screens. Modelling data first avoids redoing interfaces later.') }
    },
    'serious-game': {
      intro: [
        X('skill', 'Un serious game rend les méthodes de design plus accessibles : on apprend en jouant, en enquêtant, en se trompant sans risque.', 'A serious game makes design methods more accessible: you learn by playing, investigating and making mistakes without risk.'),
        X('format', 'De 2 à 3 heures, pour 4 à 12 personnes, en présentiel comme à distance. Un prototype en papier permet de tester les règles avant toute mise en forme ; à distance, Miro ou FigJam remplacent le plateau.', '2 to 3 hours, for 4 to 12 people, on site or remote. A paper prototype lets you test the rules before any polish; remotely, Miro or FigJam replace the board.'),
        X('skill', 'Un serious game aide à apprendre les approches centrées utilisateur par la pratique : on mène l’enquête, on formule des hypothèses et on confronte ses idées à des cas concrets, plutôt que de subir un cours.', 'A serious game helps people learn user-centred approaches by doing: you investigate, form hypotheses and test ideas against concrete cases, instead of sitting through a lecture.')
      ], sec: {}
    },
    'organizers': {
      intro: [
        X('tool', 'Impression 3D FFF avec Fusion 360. Pour des finitions plus fines, la résine (SLA) ou le frittage (SLS) sont des alternatives, au prix d’un coût plus élevé.', 'FFF 3D printing with Fusion 360. For finer finishes, resin (SLA) or sintering (SLS) are alternatives, at a higher cost.'),
        X('method', 'Une gamme de modules (Keys, Devices, Docs, Pens) posés sur un socle commun : un système plutôt qu’un objet.', 'A range of modules (Keys, Devices, Docs, Pens) sitting on a common base: a system rather than a single object.'),
        X('result', 'Des tests de slicing ont comparé temps d’impression et poids de chaque module, pour orienter les ajustements de conception.', 'Slicing tests compared print time and weight for each module, to guide design adjustments.')
      ],
      sec: { 't-gestion': 'process', 't-brief': 'brief', 't-sol': 'solution', 't-croquis': 'sketch', 't-3d': 'cad', 't-maq': 'mockup',
        't-mood': X('method', 'Le moodboard fixe l’univers visuel avant de choisir couleurs et matières : ici, des objets premium en deux tons.', 'The moodboard sets the visual universe before choosing colours and materials: here, premium two-tone objects.'),
        't-col': X('method', 'Une base neutre (Off-White, Light Sand, Soft Peach, Warm Grey) avec des touches plus expressives comme Terracotta ou Red Signal. Tester sur des pièces imprimées vaut mieux qu’un nuancier à l’écran : la matière change le rendu.', 'A neutral base (Off-White, Light Sand, Soft Peach, Warm Grey) with more expressive touches such as Terracotta or Red Signal. Testing on printed parts beats an on-screen swatch: the material changes the look.'),
        't-tex': X('method', 'Des textures testées sur le module Keys : les stries fines et micro-grooves donnent le meilleur compromis entre qualité d’impression et confort. L’impression 3D permet d’explorer des textures qu’on ne ferait pas en injection.', 'Textures tested on the Keys module: fine ridges and micro-grooves give the best compromise between print quality and comfort. 3D printing lets you explore textures you wouldn’t do in injection moulding.'),
        't-proto': 'print3d',
        't-gamme': X('result', 'Chaque module suit un système d’unités simple (Keys 1, Devices 2, Docs 4, Pens 5) : c’est ce qui rend la gamme lisible et facile à empiler.', 'Each module follows a simple unit system (Keys 1, Devices 2, Docs 4, Pens 5): that is what keeps the range readable and easy to stack.') }
    },
    'tests': {
      intro: [
        X('method', 'Trois objectifs de test : valider le fonctionnement (gameplay, narration, serious games), les fonctionnalités et l’ergonomie.', 'Three test goals: validate how things work (gameplay, narrative, serious games), features and ergonomics.'),
        X('tool', 'En présentiel, rien ne remplace l’observation directe. À distance, des outils comme Maze ou Lookback permettent d’enregistrer écran et réactions.', 'On site, nothing beats direct observation. Remotely, tools like Maze or Lookback let you record the screen and reactions.'),
        X('path', 'Études ethnographiques et tests utilisateurs : une pratique que j’ai menée chez Segula Technologies.', 'Ethnographic studies and user tests: something I carried out at Segula Technologies.', 'apropos.html', 'Voir mon parcours', 'See my background')
      ],
      sec: {
        'w1': X('method', 'Tester un gameplay ou un dispositif narratif, c’est observer où les gens hésitent. Quelques participants suffisent souvent à repérer l’essentiel des problèmes.', 'Testing a gameplay or narrative device is about watching where people hesitate. A few participants are often enough to spot most of the problems.'),
        'w2': X('method', 'Valider des fonctionnalités consiste à vérifier que le parcours est compris. On donne une tâche, on se tait, et on note les points de friction.', 'Validating features means checking that the journey is understood. Give a task, stay quiet, and note the friction points.'),
        'w3': X('method', 'Pour l’ergonomie, une maquette de principe ou un échantillon valent mieux que n’importe quel rendu : on observe la prise en main, pas l’opinion.', 'For ergonomics, a proof-of-concept mock-up or a sample is worth more than any render: you observe handling, not opinion.') }
    }
  };
  var PV = {
    'gestion': [['method', 'Un bon cadrage de projet tient en trois choses : des jalons clairs, des décisions tracées et un point régulier avec l’équipe. Linear, Notion ou un simple tableau Kanban suffisent souvent.', 'Good project framing comes down to three things: clear milestones, traced decisions and a regular check-in with the team. Linear, Notion or a simple Kanban board are often enough.'], ['method', 'Une feuille de route sert à anticiper les points de blocage. Il faut toujours regarder quelles livraisons dépendent des autres, car c’est là que les retards se cachent.', 'A roadmap is for anticipating blockers. It pays to always check which deliverables depend on others, because that is where delays hide.']],
    'recherche': [['method', 'Avant de dessiner, mieux vaut observer ce que les gens font vraiment plutôt que ce qu’ils disent faire. Des observations en situation valent souvent mieux qu’un long questionnaire.', 'Before drawing, it is better to observe what people actually do rather than what they say they do. Observations in context are often worth more than a long questionnaire.'], ['method', 'La recherche utilisateur gagne à être légère et fréquente. Cinq entretiens bien menés révèlent déjà l’essentiel des frictions ; Dovetail ou un simple tableur aident à les ranger.', 'User research works best when light and frequent. Five well-run interviews already reveal most of the friction; Dovetail or a simple spreadsheet help to organise it.']],
    'insights': [['method', 'Un insight utile se formule en une phrase : un besoin, un obstacle, une raison. FigJam ou un mur de post-it permettent de regrouper les verbatims par thèmes.', 'A useful insight fits in one sentence: a need, an obstacle, a reason. FigJam or a sticky-note wall help group quotes by theme.'], ['method', 'Relire les insights avec l’équipe avant de concevoir est un bon réflexe : s’ils ne la surprennent pas, c’est qu’ils ne sont pas encore assez précis.', 'Rereading the insights with the team before designing is a good habit: if they don’t surprise anyone, they are not precise enough yet.']],
    'usage': [['method', 'Un cas d’usage solide décrit une situation, pas une fonctionnalité. On peut partir d’un « quand… je veux… pour… » : c’est la logique des Jobs To Be Done.', 'A solid use case describes a situation, not a feature. You can start from a “when… I want… so that…”: that is the Jobs To Be Done logic.'], ['method', 'Prioriser, c’est accepter de laisser des cas d’usage de côté. Une méthode comme MoSCoW rend ces choix visibles et défendables.', 'Prioritising means accepting to leave some use cases aside. A method like MoSCoW makes these choices visible and defensible.']],
    'archi': [['method', 'Avant les écrans, on valide la structure : un tri de cartes, puis un test d’arborescence (type Optimal Workshop) montrent si les gens retrouvent bien ce qu’ils cherchent.', 'Before screens, you validate the structure: a card sort, then a tree test (Optimal Workshop style) show whether people actually find what they look for.'], ['method', 'Un user flow sert à repérer les écrans inutiles. Si une étape n’apporte rien à l’utilisateur ni au produit, on la supprime.', 'A user flow helps spot useless screens. If a step brings nothing to the user or the product, it goes.']],
    'low': [['tool', 'La basse fidélité reste volontairement moche : si on discute de couleurs, on a manqué l’objectif. Un wireframe en niveaux de gris suffit à valider la structure.', 'Low fidelity stays deliberately plain: if people discuss colours, the goal was missed. A grey-scale wireframe is enough to validate structure.'], ['tool', 'Un kit de wireframes dans Figma accélère beaucoup cette phase. Aujourd’hui, les outils d’IA comme Figma Make ou Uizard permettent aussi de générer un premier jet, à retravailler ensuite.', 'A wireframe kit in Figma speeds this phase up a lot. Today, AI tools like Figma Make or Uizard can also generate a first draft, to be reworked afterwards.']],
    'med': [['method', 'La moyenne fidélité est le bon moment pour tester les parcours : un prototype cliquable dans Figma suffit, et quelques utilisateurs révèlent vite les écrans qui bloquent.', 'Medium fidelity is the right moment to test journeys: a clickable Figma prototype is enough, and a few users quickly reveal the screens that block them.'], ['method', 'À ce stade, on pense déjà accessibilité : contrastes, tailles de zones tactiles, ordre de navigation. WCAG 2.2 ou le RGAA servent de grille de contrôle.', 'At this stage you already think about accessibility: contrast, touch target sizes, navigation order. WCAG 2.2 or the RGAA serve as a checklist.']],
    'high': [['tool', 'La haute fidélité s’appuie sur un design system : variables Figma, composants réutilisables, design tokens. C’est ce que les équipes produit attendent pour livrer vite et rester cohérentes.', 'High fidelity relies on a design system: Figma variables, reusable components, design tokens. It is what product teams expect to ship fast and stay consistent.'], ['tool', 'Pour la livraison, le Dev Mode de Figma et un Storybook côté développeurs évitent les écarts entre maquette et code.', 'For handoff, Figma’s Dev Mode and a developer-side Storybook avoid gaps between mock-up and code.'], ['tool', 'Pour une version testable, le vibe coding (Cursor, Lovable, v0, Claude Code) permet de transformer une maquette en prototype fonctionnel en quelques heures. À valider avec les développeurs avant toute mise en production.', 'For a testable version, vibe coding (Cursor, Lovable, v0, Claude Code) can turn a mock-up into a working prototype in a few hours. To be validated with developers before any production use.'], ['tool', 'Pour publier un prototype très abouti sans développement, Framer permet de passer de la maquette à un site interactif en ligne, avec animations et CMS.', 'To publish a polished prototype without development, Framer turns a mock-up into a live interactive site, with animations and CMS.']],
    'journey': [['method', 'Un parcours utilisateur n’est utile que s’il débouche sur des actions : chaque point de friction doit avoir une idée de réponse en face.', 'A user journey is only useful if it leads to actions: every friction point should have an idea of a response next to it.'], ['method', 'On représente aussi les émotions le long du parcours : c’est souvent le creux de la courbe qui indique la vraie priorité.', 'You also map emotions along the journey: it is often the dip in the curve that points to the real priority.']],
    'process': [['method', 'Chaque étape de ce projet réduit une incertitude : on teste tôt ce qui est risqué, on affine ensuite ce qui est sûr.', 'Each step of this project reduces an uncertainty: risky things are tested early, safe things are refined later.']],
    'sketch': [['method', 'Au croquis, on cherche la quantité avant la qualité : une trentaine de pistes rapides permettent de sortir des solutions évidentes.', 'When sketching, you go for quantity before quality: thirty quick directions help get past the obvious solutions.']],
    'cad': [['tool', 'On modélise en paramétrique pour pouvoir changer une cote sans tout refaire. Onshape ou Fusion 360 sont très pratiques pour travailler en équipe sur le même modèle.', 'You model parametrically to change a dimension without redoing everything. Onshape or Fusion 360 are very handy to work as a team on the same model.']],
    'mockup': [['method', 'Une maquette à l’échelle 1 fait apparaître en dix minutes des problèmes que l’écran cache : encombrement, prise en main, équilibre.', 'A full-scale mock-up reveals in ten minutes problems that the screen hides: bulk, handling, balance.']]
  };
  function resolve(v) {
    if (typeof v !== 'string') return v;
    var arr = [P[v]].concat(PV[v] || []);
    if (arr.length < 2) return arr[0];
    var h = 0; for (var c = 0; c < v.length; c++) h += v.charCodeAt(c);
    var ph = 0; for (var d = 0; d < page.length; d++) ph += page.charCodeAt(d) * (d + 3);
    return arr[(ph + h) % arr.length];
  }
  var cfg = T[page]; if (!cfg) return;
  var EXTRA = {
    'serenite': ['tool', 'Sur une application mobile comme celle-ci, je partirais aujourd’hui d’un design system dans Figma : variables, composants, design tokens. Storybook fait ensuite le lien avec le code.', 'On a mobile app like this one, I would today start from a design system in Figma: variables, components, design tokens. Storybook then bridges to the code.'],
    'assist-xr': ['method', 'Pour un outil métier dense utilisé sous pression, l’accessibilité compte double : contrastes, lisibilité, cibles larges. WCAG 2.2 donne un cadre clair, et un design system garde l’ensemble cohérent.', 'For a dense professional tool used under pressure, accessibility counts double: contrast, legibility, large targets. WCAG 2.2 gives a clear frame, and a design system keeps everything consistent.'],
    'flowell': ['tool', 'Pour valider vite une interface, le vibe coding (Cursor, Lovable, v0) permet de produire un prototype interactif à partir d’une description. En AR, Adobe Aero ou Reality Composer servent aussi à tester une scène sans développer.', 'To validate an interface quickly, vibe coding (Cursor, Lovable, v0) can produce an interactive prototype from a description. In AR, Adobe Aero or Reality Composer also let you test a scene without developing.'],
    'intracom': ['tool', 'Pour une plateforme web riche en interactions, Axure reste très solide. Aujourd’hui, Framer ou Figma Make permettent aussi de publier vite un prototype très abouti, avec un vrai rendu navigateur.', 'For an interaction-rich web platform, Axure remains very solid. Today, Framer or Figma Make also let you publish a polished prototype quickly, with real browser rendering.'],
    'montage-pc': ['method', 'Même dans un univers futuriste, l’interface de la tablette gagne à reposer sur un mini design system : couleurs, effets « glow », composants. Cela facilite le travail du développeur Unity.', 'Even in a futuristic universe, the tablet interface gains from a mini design system: colours, “glow” effects, components. It makes the Unity developer’s work easier.']
  };
  if (EXTRA[page]) cfg.intro = cfg.intro.concat([EXTRA[page]]);
  var tips = cfg.intro;
  var secTips = {}, secDone = {};
  Object.keys(cfg.sec || {}).forEach(function (id) { secTips[id] = resolve(cfg.sec[id]); });


  var CSS = [
    '.ma{position:fixed;right:clamp(12px,2vw,28px);bottom:clamp(12px,2vw,28px);z-index:60;display:flex;flex-direction:column;align-items:flex-end;gap:12px;pointer-events:none;font-family:inherit}',
    '.ma>*{pointer-events:auto}',
    '.ma-btn{position:relative;width:62px;height:62px;padding:0;border:3px solid #fff;border-radius:50%;cursor:pointer;background:#c4b5fd;box-shadow:0 0 0 3px #4f46e5,0 10px 28px rgba(40,40,100,.28);transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}',
    '.ma-btn:hover{transform:translateY(-3px) scale(1.04);box-shadow:0 0 0 3px #4f46e5,0 14px 32px rgba(79,70,229,.35)}',
    '.ma-btn:focus-visible{outline:3px solid #4f46e5;outline-offset:3px}',
    '.ma-btn img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover}',
    '.ma-dot{position:absolute;top:-2px;right:-2px;width:16px;height:16px;border-radius:50%;background:#4f46e5;border:2px solid #fff;box-shadow:0 0 0 0 rgba(79,70,229,.5);animation:ma-ping 2.4s ease-out infinite}',
    '.ma.seen .ma-dot{display:none}',
    '.ma.seen.nudge .ma-dot{display:block}',
    '@keyframes ma-ping{0%{box-shadow:0 0 0 0 rgba(79,70,229,.5)}70%,100%{box-shadow:0 0 0 12px rgba(79,70,229,0)}}',
    '.ma-bubble{position:relative;width:min(350px,calc(100vw - 28px));padding:16px 18px 14px;border-radius:22px;border-bottom-right-radius:8px;background:rgba(255,255,255,.86);-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);border:1px solid rgba(255,255,255,.95);box-shadow:0 18px 44px rgba(40,40,100,.22),inset 0 1px 0 #fff;color:#2d2e44;transform-origin:100% 100%;opacity:0;transform:translateY(10px) scale(.92);visibility:hidden;transition:opacity .3s,transform .4s cubic-bezier(.2,.8,.2,1),visibility 0s .4s}',
    '.ma.open .ma-bubble{opacity:1;transform:none;visibility:visible;transition-delay:0s}',
    '.ma-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}',
    '.ma-kind{display:inline-flex;align-items:center;gap:6px;padding:4px 10px 4px 8px;border-radius:999px;font-size:12.5px;font-weight:600;letter-spacing:.2px;color:#2a2f8f;background:rgba(79,70,229,.12);border:1px solid rgba(79,70,229,.22)}',
    '.ma-kind svg{width:15px;height:15px;flex:none;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}',
    '.ma-x{width:32px;height:32px;margin:-6px -8px -6px 0;border:0;border-radius:50%;background:transparent;color:#5a5c75;font-size:20px;line-height:1;cursor:pointer;transition:background .25s}',
    '.ma-x:hover{background:rgba(20,20,40,.08)}',
    '.ma-x:focus-visible,.ma-next:focus-visible,.ma-link:focus-visible,.ma-prev:focus-visible{outline:2px solid #4f46e5;outline-offset:2px}',
    '.ma-text{margin:0;font-size:15.5px;line-height:1.5;min-height:3em}',
    '.ma-typing{display:inline-flex;gap:4px;align-items:center;height:1.5em}',
    '.ma-typing i{width:7px;height:7px;border-radius:50%;background:#8a8ca8;animation:ma-bounce 1s infinite ease-in-out}',
    '.ma-typing i:nth-child(2){animation-delay:.15s}.ma-typing i:nth-child(3){animation-delay:.3s}',
    '@keyframes ma-bounce{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-4px);opacity:1}}',
    '.ma-foot{display:flex;align-items:center;justify-content:flex-end;gap:10px;margin-top:12px;flex-wrap:wrap}',
    '.ma-dots{display:flex;gap:6px}',
    '.ma-dots i{width:7px;height:7px;border-radius:50%;background:rgba(60,60,100,.25);transition:background .3s,transform .3s}',
    '.ma-dots i.on{background:#4f46e5;transform:scale(1.25)}',
    '.ma-act{display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:6px;margin-left:auto}',
    '.ma-link,.ma-next,.ma-prev{font:inherit;font-size:14px;font-weight:600;padding:8px 14px;min-height:36px;border-radius:999px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;white-space:nowrap;transition:background .25s,border-color .25s,color .25s,transform .25s}',
    '.ma-next{color:#2a2f8f;background:rgba(79,70,229,.12);border:1px solid rgba(79,70,229,.3)}',
    '.ma-next:hover{background:rgba(79,70,229,.2);transform:translateY(-1px)}',
    '.ma-link{color:#2d2e44;background:#fff;border:1px solid rgba(20,20,40,.12);box-shadow:0 3px 10px rgba(40,40,100,.1)}',
    '.ma-link:hover{background:rgba(255,255,255,.7);transform:translateY(-1px)}',
    '.ma-prev{color:#5a5c75;background:transparent;border:1px solid transparent;padding:8px 10px}',
    '.ma-prev:hover{background:rgba(20,20,40,.06)}',
    '.ma-foot[hidden],.ma-prev[hidden],.ma-link[hidden]{display:none}',
    '@media (max-width:560px){.ma-btn{width:54px;height:54px}.ma-text{font-size:15px}}',
    '@media (prefers-reduced-motion:reduce){.ma-bubble,.ma-btn{transition:none}.ma-dot,.ma-typing i{animation:none}}',
    '@media print{.ma{display:none}}'
  ].join('\n');

  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function svg(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  var label = EN ? 'Extra info from Melvin about this page' : 'Informations complémentaires de Melvin sur cette page';
  var root = el('aside', 'ma'); root.setAttribute('aria-label', EN ? 'Assistant' : 'Assistant');
  var bubble = el('div', 'ma-bubble'); bubble.id = 'ma-bubble'; bubble.setAttribute('role', 'region'); bubble.setAttribute('aria-label', EN ? 'Additional information' : 'Informations complémentaires');
  var head = el('div', 'ma-head'), kind = el('span', 'ma-kind'), x = el('button', 'ma-x', '&times;');
  x.type = 'button'; x.setAttribute('aria-label', EN ? 'Close' : 'Fermer');
  head.appendChild(kind); head.appendChild(x);
  var text = el('p', 'ma-text'); text.setAttribute('aria-live', 'off');
  var foot = el('div', 'ma-foot'), link = el('a', 'ma-link');
  foot.hidden = true; foot.appendChild(link);
  bubble.appendChild(head); bubble.appendChild(text); bubble.appendChild(foot);

  var btn = el('button', 'ma-btn'); btn.type = 'button';
  btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'ma-bubble'); btn.setAttribute('aria-label', label);
  var im = new Image(); im.src = 'images/assistant/melvin.jpg?v=2'; im.alt = ''; im.width = 200; im.height = 200; im.decoding = 'async';
  btn.appendChild(im); btn.appendChild(el('span', 'ma-dot'));
  root.appendChild(bubble); root.appendChild(btn);

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var typing = 0, hideT = 0, rotT = 0, hovered = false, key = null, cur = null, heroIdx = 0;
  var done = {}, hasSecs = Object.keys(secTips).length > 0;
  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} }
  function readTime(t) { return 4200 + (EN ? t[2] : t[1]).length * 60; }

  /* la bulle reste masquée tant que la navigation Précédent / Suivant entre projets est à l’écran */
  var navVis = false, userOpen = false, navEl = document.querySelector('.band-nav');
  function render(t) {
    if (navVis && !userOpen) return;
    cur = t;
    var k = KIND[t[0]];
    kind.innerHTML = svg(k.d) + '<span>' + (EN ? k.en : k.fr) + '</span>';
    var body = EN ? t[2] : t[1];
    clearTimeout(typing);
    if (reduce) { text.textContent = body; }
    else { text.innerHTML = '<span class="ma-typing" aria-hidden="true"><i></i><i></i><i></i></span>'; typing = setTimeout(function () { text.textContent = body; }, 650); }
    if (t[3]) { foot.hidden = false; link.href = t[3]; link.textContent = (EN ? t[5] : t[4]); } else { foot.hidden = true; }
    root.classList.add('open', 'seen'); root.classList.remove('nudge'); btn.setAttribute('aria-expanded', 'true');
  }
  function hide() {
    userOpen = false;
    clearTimeout(hideT); clearTimeout(rotT); clearTimeout(typing);
    root.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
  }
  if (navEl && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { navVis = e.isIntersecting; if (!navVis) userOpen = false; else if (!userOpen) hide(); }); }, { threshold: 0 }).observe(navEl);
  }
  function later(fn, ms) {
    var t = setTimeout(function wait() { if (hovered || (root.contains(document.activeElement) && document.activeElement !== btn)) { t = setTimeout(wait, 1200); hideT = t; return; } fn(); }, ms);
    hideT = t;
  }
  function playHero() {
    var list = cfg.intro, n = 0;
    (function step() {
      render(list[n]);
      later(function () { n++; if (n < list.length) step(); else hide(); }, readTime(list[n]));
    })();
  }
  function activate(k) {
    hide();
    if (k === 'hero' || /^z/.test(k)) {
      var idx = k === 'hero' ? 0 : +k.slice(1);
      if (done[k]) return; done[k] = 1;
      if (store('ma-off-' + page) === '1') { root.classList.add('nudge'); return; }
      if (k === 'hero') playHero(); else { render(cfg.intro[idx]); later(hide, readTime(cfg.intro[idx])); }
      return;
    }
    var t = secTips[k];
    if (!t || done[k]) return; done[k] = 1;
    if (store('ma-off-' + page) === '1') { root.classList.add('nudge'); return; }
    render(t); later(hide, readTime(t));
  }
  var h2s = [];
  function collect() { h2s = Array.prototype.slice.call(document.querySelectorAll('h2[id]')); }
  function currentKey() {
    var line = window.innerHeight * 0.45, n = cfg.intro.length;
    if (!hasSecs) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? window.scrollY / max : 0;
      return 'z' + Math.min(n - 1, Math.floor(p * n));
    }
    var k = 'hero';
    for (var j = 0; j < h2s.length; j++) { if (h2s[j].getBoundingClientRect().top <= line) k = h2s[j].id; else break; }
    return k;
  }
  var ticking = false, dwell = 0;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var k = currentKey();
      if (k !== key) { key = k; hide(); clearTimeout(dwell); dwell = setTimeout(function () { activate(k); }, 700); }
    });
  }
  function replay() {
    store('ma-off-' + page, '0'); hide(); userOpen = navVis; /* choix explicite : on ouvre même près de la navigation */
    if (key === 'hero' || /^z/.test(key)) {
      var list = cfg.intro, idx = key === 'hero' ? heroIdx++ % list.length : +key.slice(1);
      render(list[idx]); later(hide, readTime(list[idx]));
    } else {
      /* section sans conseil dédié (ex. près de Précédent/Suivant) : on retombe sur un message d’introduction */
      var tip = secTips[key] || cfg.intro[heroIdx++ % cfg.intro.length];
      render(tip); later(hide, readTime(tip));
    }
  }
  btn.addEventListener('click', function () { if (root.classList.contains('open')) { hide(); store('ma-off-' + page, '1'); } else replay(); });
  x.addEventListener('click', function () { hide(); store('ma-off-' + page, '1'); btn.focus(); });
  bubble.addEventListener('mouseenter', function () { hovered = true; });
  bubble.addEventListener('mouseleave', function () { hovered = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('open')) { hide(); store('ma-off-' + page, '1'); btn.focus(); } });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  function start() {
    document.body.appendChild(root);
    collect();
    setTimeout(function () { key = currentKey(); activate(key); }, 1800);
  }
  if (im.decode) im.decode().then(start, start); else start();
})();
