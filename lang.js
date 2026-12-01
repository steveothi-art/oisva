/* OISVA-CENEB · Traduction FR / EN de tout le site
   ------------------------------------------------------------------
   Comment ça marche :
   - Le français reste écrit normalement dans chaque page HTML.
   - Ce script cherche chaque texte français de la page dans le
     dictionnaire ci-dessous (RAW) et le remplace par sa version anglaise.
   - Seuls les TEXTES changent : images, vidéos, liens et mise en page
     ne sont jamais touchés.
   - Le bouton 🌐 EN / FR est ajouté automatiquement dans l'en-tête.
   - Le choix de langue est mémorisé et suivi d'une page à l'autre.

   Pour ajouter ou corriger une traduction : ajoute une ligne
       "Texte français exact": "English text",
   dans RAW. Les accents, la ponctuation et les apostrophes sont tolérés ;
   les mots, eux, doivent être identiques (fautes de frappe comprises).
   En mode anglais, ouvre la console (F12) : les textes sans traduction
   y sont listés. */
(function () {
  "use strict";

  var STORAGE_KEY = "oisva-lang";
  var VERSION = "universel v4";

  /* ==========================================================
     DICTIONNAIRE  « français » : « anglais »
     ========================================================== */
  var RAW = {

    /* ---------- Titres, descriptions et balises de partage ---------- */
    "Accueil | OISVA-CENEB": "Home | OISVA-CENEB",
    "À propos | OISVA-CENEB": "About | OISVA-CENEB",
    "Événements | OISVA-CENEB": "Events | OISVA-CENEB",
    "Galerie | OISVA-CENEB": "Gallery | OISVA-CENEB",
    "Découvrez OISVA-CENEB, ses actions d’éducation nutritionnelle, de dépistage, de solidarité et de santé partagée en Côte d’Ivoire.": "Discover OISVA-CENEB and its actions in nutrition education, screening, solidarity and shared health in Côte d’Ivoire.",
    "Découvrez le contexte, la vision, la mission et les engagements d’OISVA-CENEB.": "Discover the background, vision, mission and commitments of OISVA-CENEB.",
    "Contactez OISVA-CENEB à Bouaké pour une demande d’information, un don, du bénévolat ou une adhésion.": "Contact OISVA-CENEB in Bouaké for an information request, a donation, volunteering or membership.",
    "Retrouvez les campagnes, journées de sensibilisation et activités annoncées par OISVA-CENEB.": "Find the campaigns, awareness days and activities announced by OISVA-CENEB.",
    "Découvrez en images les actions, campagnes et événements d’OISVA-CENEB.": "Discover OISVA-CENEB’s actions, campaigns and events in pictures.",

    /* ---------- En-tête, menu, accessibilité (toutes les pages) ---------- */
    "Accueil": "Home",
    "À propos": "About",
    "Galerie": "Gallery",
    "Événements": "Events",
    "Nous aider": "Support us",
    "OISVA-CENEB, accueil": "OISVA-CENEB, home",
    "Ouvrir le menu": "Open menu",
    "Fermer le menu": "Close menu",
    "Navigation principale": "Main navigation",
    "Fil d’Ariane": "Breadcrumb",
    "Sur cette page": "On this page",
    "Logo de l’OISVA": "OISVA logo",
    "Logo OISVA": "OISVA logo",
    "logoisva": "OISVA logo",
    "Organisation Internationale": "International Organization",
    "Organisation Internationnal": "International Organization",
    "pour la Sauvegarde des Valeurs Africaines": "for the Safeguarding of African Values",
    "Organisation Internationale pour la Sauvegarde des Valeurs Africaines": "International Organization for the Safeguarding of African Values",
    "Organisation Internationnal pour la Sauvegarde des Valeurs Africaines": "International Organization for the Safeguarding of African Values",

    /* ---------- Pied de page (toutes les pages) ---------- */
    "Informer, prévenir et agir ensemble pour une meilleure santé au sein des communautés.": "Informing, preventing and acting together for better health within communities.",
    "« Nul n’a le droit d’être en bonne santé tout seul »": "“No one has the right to be healthy alone”",
    "« Nul ne doit être en bonne santé tous seul »": "“No one should be healthy alone”",
    "Explorer": "Explore",
    "Notre organisation": "Our organization",
    "Nos services": "Our services",
    "Nous contacter": "Contact us",
    "Écrire à l’équipe": "Write to the team",
    "Agir avec nous": "Act with us",
    "Un peu de temps, une compétence ou un don peut contribuer à faire avancer une action.": "A little time, a skill or a donation can help move an action forward.",
    "Proposer mon aide": "Offer my help",
    "OISVA-CENEB. Tous droits réservés.": "OISVA-CENEB. All rights reserved.",
    "OISVA Tous droits réservés.": "OISVA. All rights reserved.",
    "Site vitrine · Côte d’Ivoire": "Showcase website · Côte d’Ivoire",
    "Centre D'education nutritionnelle de  Bouaké": "Nutrition Education Centre of Bouaké",
    "Demander des informations": "Request information",

    /* ==========================================================
       PAGE D'ACCUEIL
       ========================================================== */
    "Image de sensibilisation à la nutrition": "Nutrition awareness image",
    "OISVA-CENEB | ACTUALITÉ": "OISVA-CENEB | NEWS",
    "Journée mondiale du diabète : sensibilisons, prévenons et agissons ensemble pour une meilleure santé.": "World Diabetes Day: let’s raise awareness, prevent and act together for better health.",
    "Quatre (4) règles : moins de sel, moins de sucre, moins d’huile et faisons-nous dépister.": "Four (4) rules: less salt, less sugar, less oil, and let’s get tested.",
    "Quatre (4) regles : Moins de sel, Moins de sucre, moins d'huile et faisons nous depistez": "Four (4) rules: less salt, less sugar, less oil, and let’s get tested.",
    "Santé partagée · Solidarité · Prévention": "Shared health · Solidarity · Prevention",
    "La santé se construit": "Health is built",
    "ensemble.": "together.",
    "OISVA-CENEB mène des actions d’information, de prévention et de solidarité pour accompagner les communautés vers de meilleures habitudes de santé.": "OISVA-CENEB carries out information, prevention and solidarity actions to help communities adopt better health habits.",
    "Découvrir nos actions": "Discover our actions",
    "Participer / aider": "Get involved / help",
    "Dépistage": "Screening",
    "Agir ensemble": "Acting together",
    "Au plus près des communautés": "Close to communities",
    "Informer": "Inform",
    "Prévenir": "Prevent",
    "Agir": "Act",
    "Qui sommes-nous ?": "Who are we?",
    "Une communauté mieux informée est une communauté plus forte.": "A better-informed community is a stronger community.",
    "OISVA et le CENEB développent des actions autour de l’éducation nutritionnelle, du dépistage du diabète et de l’hypertension, de la solidarité envers les enfants et de la santé partagée.": "OISVA and CENEB develop actions around nutrition education, diabetes and hypertension screening, solidarity with children and shared health.",
    "En savoir plus sur notre mission": "Learn more about our mission",
    "Nos domaines d’action": "Our areas of action",
    "La prévention au cœur de nos engagements": "Prevention at the heart of our commitments",
    "Tous nos services": "All our services",
    "Éducation nutritionnelle": "Nutrition education",
    "Partager des repères simples pour mieux comprendre l’alimentation et adopter de bonnes habitudes au quotidien.": "Sharing simple guidelines to better understand food and adopt good everyday habits.",
    "Découvrir": "Discover",
    "Dépistage et prévention": "Screening and prevention",
    "Sensibiliser au dépistage du diabète et de l’hypertension et encourager le dialogue avec les professionnels de santé.": "Raising awareness of diabetes and hypertension screening and encouraging dialogue with health professionals.",
    "Solidarité et santé partagée": "Solidarity and shared health",
    "Créer des liens de solidarité et soutenir les actions en faveur des enfants et des communautés.": "Building bonds of solidarity and supporting actions for children and communities.",
    "Illustration d'une assiette équilibrée": "Illustration of a balanced plate",
    "Mieux comprendre pour mieux agir": "Understand better to act better",
    "La santé au quotidien": "Everyday health",
    "Des informations accessibles, des gestes qui comptent.": "Accessible information, gestures that matter.",
    "La prévention commence par une information compréhensible et des échanges de proximité. Retrouvez des contenus de sensibilisation autour de la nutrition, du diabète et de l’hypertension.": "Prevention starts with clear information and local exchanges. Find awareness content on nutrition, diabetes and hypertension.",
    "Consulter les ressources": "Browse the resources",
    "Vous pouvez contribuer": "You can contribute",
    "Vous souhaitez devenir bénévole, adhérer ou soutenir une action ? Échangeons avec notre équipe.": "Would you like to volunteer, join or support an action? Let’s talk with our team.",
    "Je souhaite aider": "I want to help",
    "Rester informé": "Stay informed",
    "Nos prochains rendez-vous": "Our upcoming events",
    "Voir les événements": "See events",
    "Repère annuel de sensibilisation": "Annual awareness day",
    "Journée mondiale du diabète": "World Diabetes Day",
    "Un moment pour renforcer l’information sur le diabète, sa prévention et l’importance du dépistage. Les éventuelles activités locales d’OISVA-CENEB sont à confirmer.": "A time to strengthen information about diabetes, its prevention and the importance of screening. Any local OISVA-CENEB activities are to be confirmed.",
    "En savoir plus sur les événements": "Learn more about events",

    /* ---------- Section « Actualités » de l'accueil ---------- */
    "Actualités": "News",
    "Nos dernières actualités": "Our latest news",
    "À la une": "Featured",
    "Lire la suite": "Read more",
    "Chaque 14 novembre, OISVA-CENEB se mobilise à Bouaké pour parler du diabète, de sa prévention et de l’importance du dépistage.": "Every 14 November, OISVA-CENEB mobilizes in Bouaké to talk about diabetes, its prevention and the importance of screening.",
    "Rentrée scolaire": "School Start",
    "À la rentrée, OISVA fait un don aux écoles en bordure de route pour assurer la sécurité des élèves, nos futurs cadres de demain.": "At the start of the school year, OISVA donates to roadside schools to ensure the safety of pupils, our future leaders of tomorrow.",
    "Don aux écoles en bordure de route": "Donation to roadside schools",
    "Journée nationale de la paix": "National Peace Day",
    "Paix": "Peace",
    "Une conférence organisée à Bouaké lors de la Journée nationale de la paix en Côte d’Ivoire.": "A conference held in Bouaké during National Peace Day in Côte d’Ivoire.",
    "Conférence de la paix à Bouaké": "Peace conference in Bouaké",
    "24 DÉC.": "24 DEC.",
    "Activités et cadeaux partagés lors de la fête de Noël, ici à Koumassi Campement en 2012.": "Activities and gifts shared during the Christmas party, here in Koumassi Campement in 2012.",

    /* ==========================================================
       PAGE À PROPOS
       ========================================================== */
    "L’équipe OISVA, c’est toi, c’est moi, c’est nous !": "The OISVA team is you, it’s me, it’s us!",
    "Les bénévoles de l’OISVA en action : ça commence avec moi, ça commence avec toi, et ensemble nous changeons le monde.": "OISVA volunteers in action: it starts with me, it starts with you, and together we change the world.",
    "À propos de": "About",
    "nous": "us",
    "Contexte et justification de l’existence de l’OISVA": "Background and rationale for OISVA’s existence",
    "La vision et la mission de l’OISVA": "OISVA’s vision and mission",
    "La méthodologie de l’OISVA": "OISVA’s methodology",
    "Notre équipe": "Our team",
    "Notre histoire": "Our story",

    "Il serait difficile de retracer l’histoire de l’ONG OISVA sans faire référence à la JOC (Jeunesse Ouvrière Chrétienne). Dans les années 70, Codjo, un jeune étudiant et militant ouvrier, s’est engagé à améliorer activement les conditions de travail en tant qu’ouvrier et membre du comité national de la JOC.":
      "It would be difficult to trace the history of the NGO OISVA without referring to the JOC (Young Christian Workers). In the 1970s, Codjo, a young student and labour activist, committed himself to actively improving working conditions as a worker and member of the JOC national committee.",
    "Quelques années plus tard, après être devenu « patron », il a été élu au Kiwanis International Club. Cependant, entre la JOC et le Kiwanis, il y a un monde – un monde d’opulence ! Bientôt, le jeune militant a ressenti un vide. De plus, il a été touché par l’histoire d’une jeune fille de 13 ans qui travaillait comme femme de chambre et qui était tombée enceinte du gardien de la maison. L’histoire de cette fille ne fait malheureusement pas exception. Dans la plupart des cas, leurs familles, qui se sentent déshonorées et peu disposées à accepter des charges supplémentaires, rejettent ces jeunes mères.":
      "A few years later, after becoming a “boss”, he was elected to the Kiwanis International Club. However, between the JOC and the Kiwanis, there is a world of difference – a world of opulence! Soon, the young activist felt a void. He was also moved by the story of a 13-year-old girl who worked as a housemaid and had become pregnant by the house’s guard. Sadly, this girl’s story is not an exception. In most cases, their families, feeling dishonoured and unwilling to take on extra burdens, reject these young mothers.",
    "Cette expérience a rappelé à Codjo la devise de la JOC : « Voir, juger, agir » ! Ce principe, que l’OISVA a lui aussi adapté, est une force interne qui sensibilise et conduit à l’action et à la dénonciation. Codjo a demandé à quelques amis du Kiwanis de l’aider à créer une ONG qui ferait la promotion des valeurs traditionnelles africaines et qui lutterait contre la pauvreté chez les femmes, et surtout chez les mères célibataires.":
      "This experience reminded Codjo of the JOC’s motto: “See, judge, act”! This principle, which OISVA has also adopted, is an inner force that raises awareness and leads to action and to speaking out. Codjo asked a few friends from the Kiwanis to help him create an NGO that would promote traditional African values and fight poverty among women, especially single mothers.",
    "L’idée n’était pas seulement d’apporter une simple aide matérielle à ces jeunes mères, mais aussi de couvrir un éventail plus large de leurs besoins. La mission était donc de les soutenir dans l’amélioration de leurs compétences et dans le renforcement de leur engagement pour faire face aux défis de la vie. En apportant un soutien au-delà de l’aide matérielle, l’objectif est de permettre à ces jeunes filles de comprendre leurs problèmes, de changer leur mentalité ainsi que de développer les attitudes et les compétences qui leur permettent de trouver des solutions à leurs défis. Elles contribuent ainsi à leurs propres solutions, dans un esprit de solidarité active.":
      "The idea was not only to provide simple material help to these young mothers, but also to cover a wider range of their needs. The mission was therefore to support them in improving their skills and strengthening their commitment to face life’s challenges. By providing support beyond material aid, the goal is to enable these young women to understand their problems, change their mindset and develop the attitudes and skills that allow them to find solutions to their challenges. They thus contribute to their own solutions, in a spirit of active solidarity.",
    "C’est dans cet esprit de solidarité active que l’OISVA est née en août 1995 à Bouaké, en Côte d’Ivoire. L’OISVA est une organisation à but non lucratif qui se finance par les cotisations de ses membres et par des dons.":
      "It is in this spirit of active solidarity that OISVA was born in August 1995 in Bouaké, Côte d’Ivoire. OISVA is a non-profit organization funded by its members’ contributions and by donations.",
    "En 2012, l’OISVA Suisse a été créée en Suisse. Cette branche de l’OISVA se concentre sur les projets et la collecte de dons en faveur de l’éducation pour tous.":
      "In 2012, OISVA Switzerland was created in Switzerland. This branch of OISVA focuses on projects and fundraising in support of education for all.",
    "Depuis 2021, l’OISVA a des représentants au Bénin, au Ghana, en France et au Canada, rattachés soit au comité OISVA Côte d’Ivoire, soit au comité OISVA Suisse.":
      "Since 2021, OISVA has representatives in Benin, Ghana, France and Canada, attached either to the OISVA Côte d’Ivoire committee or to the OISVA Switzerland committee.",

    /* --- Contexte --- */
    "Nos sociétés traditionnelles africaines, caractérisées par une organisation basée sur les valeurs communautaires, ont subi et continuent de subir de profondes mutations depuis la colonisation, les indépendances et, aujourd’hui encore, à l’heure de la mondialisation. Le système colonial, fondé sur une économie de type capitaliste dont héritent les pays nouvellement indépendants, s’est superposé au système de production traditionnel et a entraîné une rupture profonde avec les valeurs ancestrales. Cette rupture se manifeste dans la distorsion ville-campagne, qui traduit la différence entre les économies urbaines et rurales ainsi que les modes de pensée qui les sous-tendent : la ville, avec ses techniques de production modernisées, est de plus en plus caractérisée par un mode de pensée copiant, à tort ou à raison, la pensée occidentale. L’économie monétaire, l’industrialisation et l’urbanisation font naître de nouvelles valeurs.":
      "Our traditional African societies, characterized by an organization based on community values, have undergone and continue to undergo profound changes since colonization, independence and, still today, in the age of globalization. The colonial system, based on a capitalist-type economy inherited by the newly independent countries, was superimposed on the traditional production system and led to a deep break with ancestral values. This break shows in the town–country distortion, which reflects the difference between urban and rural economies as well as the ways of thinking that underlie them: the city, with its modernized production techniques, is increasingly characterized by a way of thinking that copies, rightly or wrongly, Western thought. The money economy, industrialization and urbanization give rise to new values.",
    "Au surplus, la mondialisation économique libérale et l’uniformisation du modèle de société imposé par la civilisation occidentale exacerbent chaque jour davantage l’éloignement des valeurs qui caractérisaient jadis les sociétés africaines.":
      "Moreover, liberal economic globalization and the standardization of the societal model imposed by Western civilization increasingly widen, day after day, the distance from the values that once characterized African societies.",
    "Il existe de fait un contraste entre la volonté d’aider l’Afrique et le peu de place accordée aux valeurs traditionnelles africaines dans les débats sur le devenir du continent. Les diversités culturelles, souvent revendiquées par les organismes internationaux ou par tout autre organisme d’aide au développement, ne sont que très rarement mises en pratique dans la recherche de solutions aux problèmes économiques et de justice sociale. Or « de même qu’un organe qui ne sert plus s’atrophie, les valeurs qui ne servent plus s’étiolent et disparaissent » (Mamadou Gueye).":
      "There is in fact a contrast between the desire to help Africa and the little room given to traditional African values in debates on the continent’s future. Cultural diversity, often claimed by international bodies or any other development aid organization, is only very rarely put into practice in the search for solutions to economic and social justice problems. Yet “just as an organ that is no longer used atrophies, values that are no longer used wither and disappear” (Mamadou Gueye).",
    "Dans cette optique, l’OISVA, en tant qu’organisation non gouvernementale, entend promouvoir la sauvegarde des valeurs africaines dans la recherche de solutions aux problèmes de développement, à partir de méthodes fondées sur les valeurs culturelles africaines positives.":
      "With this in mind, OISVA, as a non-governmental organization, intends to promote the safeguarding of African values in the search for solutions to development problems, using methods based on positive African cultural values.",
    "Les valeurs qui fondent la méthodologie de l’OISVA sont substantiellement :": "The values underpinning OISVA’s methodology are essentially:",
    "le sens de la solidarité et du collectif ;": "a sense of solidarity and of the collective;",
    "le sens de la palabre et du respect de l’autre ;": "a sense of the palaver (open discussion) and respect for others;",
    "le sens du respect de la vie humaine par rapport aux valeurs matérielles ;": "respect for human life over material values;",
    "le sens de l’hospitalité et de l’accueil ;": "a sense of hospitality and welcome;",
    "le sens de la tolérance ;": "a sense of tolerance;",
    "le respect des aînés.": "respect for elders.",

    /* --- Vision / mission --- */
    "La vision de l’OISVA est de promouvoir une approche Africaine de": "OISVA’s vision is to promote an African approach to",
    "résolution de problèmes sociaux et d’assurer à long terme une": "solving social problems and to ensure, in the long term, an",
    "transmission intergénérationnelle des valeurs Africaines.": "intergenerational transmission of African values.",
    "La vocation de l’OISVA est de promouvoir et de renforcer les": "OISVA’s calling is to promote and strengthen positive",
    "valeurs culturelles positives africaines, dans un esprit de": "African cultural values, in a spirit of",
    "tolérance, de dialogue et de concertation, afin de s’en servir": "tolerance, dialogue and consultation, in order to use them",
    "comme fondement, dans la restauration du bien être et de la": "as a foundation in restoring the well-being and the",
    "dignité de tout être humain et dans la construction d’une société juste et démocratique.": "dignity of every human being and in building a just and democratic society.",
    "Les programmes mis en œuvre par l’OISVA ont pour finalité de répondre aux besoins des populations les plus vulnérables.": "The programs carried out by OISVA aim to meet the needs of the most vulnerable populations.",
    "Ses interventions visent à couvrir les multiples aspects des crises": "Its interventions aim to cover the many aspects of humanitarian",
    "humanitaires et de développement à travers une approche à la": "and development crises through an approach that is",
    "fois globale et locale, c'est-à-dire pluridisciplinaire et adaptée à chaque contexte.": "both global and local, that is, multidisciplinary and adapted to each context.",
    "L’OISVA se fixe comme objectifs de:": "OISVA sets itself the following objectives:",
    "promouvoir l’émergence d’une culture de la paix et de contribuer à la prévention et à la résolution des conflits  en se fondant sur les méthodes traditionnelles africaines;": "to promote the emergence of a culture of peace and contribute to conflict prevention and resolution based on traditional African methods;",
    "contribuer à la réduction de la pauvreté à partir de méthodes fondées sur les processus de solidarité communautaires traditionnels. ;": "to contribute to poverty reduction using methods based on traditional community solidarity processes;",
    "riser la participation des jeunes dans la promotion et la transmission des valeurs éthiques africaines;": "to promote young people’s participation in promoting and transmitting African ethical values;",
    "favoriser la participation des jeunes dans la promotion et la transmission des valeurs éthiques africaines;": "to promote young people’s participation in promoting and transmitting African ethical values;",
    "encourager la prise en compte du genre, dans tous les secteurs d’activité de la vie communautaire.": "to encourage gender to be taken into account in all areas of community life.",

    /* --- Méthodologie --- */
    "L’OISVA utilise une méthodologie particulière, axée sur les communautés bénéficiaires, à partir d’actions adaptées et conformes aux valeurs africaines.":
      "OISVA uses a particular methodology, focused on beneficiary communities, based on actions adapted to and consistent with African values.",
    "L’OISVA emprunte sa méthodologie au cardinal Joseph Cardijn (1882-1967), fondateur de la Jeunesse Ouvrière Chrétienne : « Voir, juger, agir ». La méthodologie « Voir, juger, agir » de l’OISVA met au cœur de son action les besoins des communautés, leurs compétences et leur engagement à faire face aux difficultés qui les concernent. Les communautés bénéficiaires sont considérées comme des partenaires intervenant à toutes les étapes de l’action, à savoir l’analyse des besoins, la détermination des objectifs à atteindre, la détermination et la mise en œuvre des actions, le contrôle et l’évaluation. Le but ultime de la méthodologie de l’OISVA est de permettre aux communautés bénéficiaires de ses actions de mieux comprendre leurs problèmes, de changer de mentalité et de développer les attitudes et les aptitudes contribuant à leurs solutions, dans une optique de solidarité active.":
      "OISVA borrows its methodology from Cardinal Joseph Cardijn (1882-1967), founder of the Young Christian Workers: “See, judge, act”. OISVA’s “See, judge, act” methodology puts at the heart of its action the needs of communities, their skills and their commitment to face the difficulties that concern them. Beneficiary communities are considered partners involved at every stage of the action, namely needs analysis, setting the objectives to be reached, determining and implementing actions, monitoring and evaluation. The ultimate goal of OISVA’s methodology is to enable the communities benefiting from its actions to better understand their problems, change their mindset and develop the attitudes and skills that contribute to their solutions, with a view to active solidarity.",
    "Typologie des actions de l’OISVA": "Types of OISVA actions",
    "L’OISVA considère que toute action, aussi petite soit-elle, a un impact sur l’amélioration de la qualité de vie des communautés. C’est pourquoi, en se fondant sur les valeurs culturelles africaines, sa méthodologie varie entre actions de type individuel, projets communautaires et programmes d’action.":
      "OISVA considers that every action, however small, has an impact on improving communities’ quality of life. That is why, based on African cultural values, its methodology ranges between individual-type actions, community projects and action programs.",
    "Les actions de type individuel :": "Individual-type actions:",
    "ce sont des actions directes et ponctuelles, qui peuvent être individuelles ou s’adresser à un groupe particulier d’individus. Elles sont déterminées au cas par cas en fonction de la gravité des problèmes sociaux auxquels sont confrontés certains individus. Ces actions sont des réponses d’urgence, immédiates et nécessaires, qui ne doivent pas souffrir des délais liés au montage d’un projet communautaire ou d’un programme d’action.":
      "these are direct, one-off actions, which may be individual or aimed at a particular group of individuals. They are determined case by case according to the seriousness of the social problems faced by certain individuals. These actions are emergency, immediate and necessary responses, which must not suffer from the delays involved in setting up a community project or an action program.",
    "Les projets communautaires :": "Community projects:",
    "ces projets répondent à des objectifs communautaires spécifiques dans une période limitée. Ils intègrent les populations bénéficiaires comme intervenants à part entière, aussi bien au niveau de l’identification des besoins et de la planification des actions que lors des phases d’exécution et d’évaluation. La méthodologie de l’OISVA priorise clairement l’appropriation de ces projets par les communautés et encourage simultanément le changement de mentalité à travers des actions de mobilisation sociale.":
      "these projects meet specific community objectives within a limited period. They involve beneficiary populations as full participants, both in identifying needs and planning actions and during the implementation and evaluation phases. OISVA’s methodology clearly prioritizes community ownership of these projects and at the same time encourages a change of mindset through social mobilization actions.",
    "Les programmes d’action :": "Action programs:",
    "ils regroupent des projets communautaires intimement liés entre eux, dont la réalisation mène à l’atteinte d’objectifs globaux. Ils incluent donc plusieurs projets dont les objectifs spécifiques sont liés à la réalisation d’objectifs communs supérieurs.":
      "they bring together closely linked community projects whose completion leads to the achievement of overall objectives. They therefore include several projects whose specific objectives are tied to achieving higher common objectives.",
    "Les valeurs africaines dans la méthodologie de l’OISVA": "African values in OISVA’s methodology",
    "L’Afrique est le continent qui reçoit un grand nombre de programmes d’aide au développement provenant d’organisations internationales, d’ONG internationales, de pays occidentaux et d’institutions internationales. Ces programmes et ces actions sont cependant mis en œuvre indépendamment de la prise en compte des diversités culturelles et des valeurs qui caractérisent les différentes régions de l’Afrique.":
      "Africa is the continent that receives a large number of development aid programs from international organizations, international NGOs, Western countries and international institutions. These programs and actions are, however, implemented without taking into account the cultural diversity and values that characterize the different regions of Africa.",
    "Dans sa recherche de solutions adaptées aux problèmes des communautés avec lesquelles elle travaille, l’OISVA souhaite trouver des recettes fondées sur le contexte africain. C’est pourquoi les actions, les projets et les programmes menés par l’OISVA sont résolument centrés sur les valeurs africaines positives.":
      "In its search for solutions adapted to the problems of the communities it works with, OISVA wishes to find approaches grounded in the African context. That is why the actions, projects and programs led by OISVA are resolutely centered on positive African values.",
    "Dans ses rapports avec les communautés bénéficiaires, l’OISVA privilégie :": "In its relations with beneficiary communities, OISVA favors:",
    "le sens de la fraternité ;": "a sense of fraternity;",
    "le sens du dialogue ;": "a sense of dialogue;",
    "le sens de la sagesse ;": "a sense of wisdom;",
    "le sens du respect des aînés.": "a sense of respect for elders.",

    /* --- Équipe --- */
    "Les membres de OISVA et OISVA_Suisse": "The members of OISVA and OISVA_Switzerland",
    "Des femmes et des hommes engagés au service des communautés pour le bien être de tous .": "Women and men committed to serving communities for everyone’s well-being.",
    "Membres de l’OISVA": "OISVA members",
    "Membre précédent": "Previous member",
    "Membre suivant": "Next member",
    "Président et fondateur de OISVA": "President and founder of OISVA",
    "Au fils de nos actions et de ses 26 années d'existance l'OISVA me permet de voir atravers chaque enfant, malade jeune fille mère que nous aidons, mes enfants. Nous voulons le meilleurs pour nos enfants. Nous voulons que dans quelque année la bonne higiène de vie et le droit à l'éducation basique ne soient plus une question mais une évidence et une realité pour tous.":
      "Through our actions and its 26 years of existence, OISVA lets me see, in every child, sick person and young mother we help, my own children. We want the best for our children. We want, in a few years, healthy living and the right to basic education to no longer be a question but an obvious fact and a reality for everyone.",
    "Presidente OISVA_Suisse et team leader": "President of OISVA_Switzerland and team leader",
    "Vice président OISVA_Suisse et Directeur retraité d’une école de formation professionnelle agricole, forestière et paysagère": "Vice-president of OISVA_Switzerland and retired director of a vocational training school for agriculture, forestry and landscaping",
    "Convaincu que l’éducation pour tous réduit la pauvreté et les inégalités sociales.": "Convinced that education for all reduces poverty and social inequalities.",
    "Chargée de communication  OISVA_Suisse  et en entreprise.": "Communications officer for OISVA_Switzerland and in a company.",
    "On peut impacter son environnement de mille et une façons. Mais je suis  convaincue que la meilleure c'est par l'éducation. Aucune action n'étant insignifiante, OISVA me permet d'apporter ma modeste  contribution à la réduction des inégalités en milieu éducatif":
      "We can impact our environment in a thousand and one ways. But I am convinced that the best way is through education. As no action is insignificant, OISVA allows me to make my modest contribution to reducing inequalities in education.",
    "Secrétaire OISVA_Suisse et employé de commerce, comptable": "Secretary of OISVA_Switzerland, commercial employee and accountant",
    "Une goutte d'eau a permis aux Egyptiens de mettre en place l'unité de mesure qui est le centimètre. Les actions d'OISVA sont sûrement comme une goutte d'eau face à cette souffrance dans le monde, cependant ces actions changent la vie de ces personnes qui reçoivent l'aide. Ne regardons pas qu'à la souffrance, mais soyons tous ensemble cette goutte d'eau qui impacte le monde. Soutenons les actions OISVA par notre engagement et nos dons..":
      "A drop of water allowed the Egyptians to set up the unit of measurement that is the centimetre. OISVA’s actions are surely like a drop of water in the face of the world’s suffering; yet these actions change the lives of the people who receive help. Let us not look only at suffering, but let us all together be that drop of water that impacts the world. Let us support OISVA’s actions through our commitment and our donations.",
    "Secretaire OISVA et etudiant licencié en informatique de développement d'applications": "Secretary of OISVA and student with a bachelor’s degree in computer science (application development)",
    "Jai toujours rêvé de  pourvoir faire des action pour garantir  la paix la solidarité et de soutenir  les plus démunis. Les action de  OISVA me permet de faire de ce rêve une réalité. Et pour cela j'en suis heureux.":
      "I have always dreamed of being able to take action to guarantee peace and solidarity and to support the most deprived. OISVA’s actions allow me to make this dream a reality. And for that I am happy.",
    "Responsable des operations OISVA_Suisse, Juriste specialiste du droit des enfants et Directeur des Operations dans une organisation internationale": "Operations manager of OISVA_Switzerland, lawyer specializing in children’s rights and Director of Operations in an international organization",
    "Fort d’une expérience substantielle dans le développement et dans l’humanitaire, je consacre du temps bénévole à OISVA pour répondre plus concrètement à des problématiques de l’Education dans nos pays en quête de progrès. Je crois en l’enfance qui se mue en jeunesse et en la jeunesse qui prend ses responsabilités citoyennes pour agir en tant que vecteur de développement de leur communauté et de transformation de leur territoire. Avec OISVA, travailler pour faciliter l’accès à une éducation de qualité,  permet d’investir dans ce capital humain, véritable condition de développement.":
      "With substantial experience in development and humanitarian work, I devote volunteer time to OISVA to respond more concretely to education issues in our countries striving for progress. I believe in childhood that turns into youth, and in youth that takes up its civic responsibilities to act as a driver of development for their community and transformation of their territory. With OISVA, working to facilitate access to quality education makes it possible to invest in this human capital, a true condition for development.",
    "Trésorière OISVA et Secrétaire de Direction": "Treasurer of OISVA and executive secretary",
    "Agent social dans mon service nous travaillons pour les familles démunies et leur apportons beaucoup de soutien. Nous réglons très souvent les conflits entre parents des enfants de 0 à 7 ans. Nous nous occupons surtout des enfants de la rue. Les actions de OISVA sont une continuté de mon travail de tous les jours.":
      "A social worker in my department, we work for disadvantaged families and give them a great deal of support. We very often settle conflicts between parents of children aged 0 to 7. We mainly look after street children. OISVA’s actions are a continuation of my daily work.",
    "Responsable logistique & transport OISVA_Suisse et  retraitée d’un office de tourisme et d’un bureau de réinsertions sociales": "Logistics & transport manager of OISVA_Switzerland and retired from a tourist office and a social reintegration office",
    "Convaincue que l’éducation pour tous est un droit fondamental.": "Convinced that education for all is a fundamental right.",
    "Responsable communication OISVA et patronne d'un institut de beauté": "Communications manager of OISVA and owner of a beauty salon",
    "Être au service des autres est pour moi une contribution au bien-être de l'humanité. Avec OISVA, nous sommes au service des autres dans la fraternité et la paix.":
      "Serving others is, for me, a contribution to the well-being of humanity. With OISVA, we serve others in fraternity and peace.",
    "Trésorière OISVA_Suisse et Senior Manager dans l'industrie pharmaceutique": "Treasurer of OISVA_Switzerland and Senior Manager in the pharmaceutical industry",
    "Dans mon travail, ma vie privée ou avec OISVA ma mission est d'améliorer la vie des gens. Avec OISVA, nous passons du rêve à l'action pour rendre l'impossible possible à travers l'éducation pour tous. Voir l'impact positif dans la vie des gens, comment nous changeons leurs mondes / le monde, me rend heureuse et me fait me lever le matin.":
      "In my work, my private life or with OISVA, my mission is to improve people’s lives. With OISVA, we move from dream to action to make the impossible possible through education for all. Seeing the positive impact on people’s lives, how we change their worlds / the world, makes me happy and gets me out of bed in the morning.",

    /* ==========================================================
       PAGE CONTACT
       ========================================================== */
    "Échangeons": "Let’s talk",
    "Nous": "Contact",
    "contacter": "us",
    "Une question, une proposition ou une envie d’agir ? L’équipe OISVA-CENEB vous répondra.": "A question, a proposal or a desire to act? The OISVA-CENEB team will reply.",
    "Nos coordonnées": "Our contact details",
    "Restons en contact.": "Let’s stay in touch.",
    "Pour toute demande concernant nos activités, les possibilités de soutien ou les partenariats, utilisez le formulaire ou contactez-nous directement.": "For any request about our activities, ways to support us or partnerships, use the form or contact us directly.",
    "Téléphone": "Phone",
    "E-mail": "Email",
    "Localisation": "Location",
    "Écrire sur WhatsApp": "Write on WhatsApp",
    "Réseaux sociaux": "Social media",
    "Comment pouvons-nous vous aider ?": "How can we help you?",
    "Les champs marqués d’un * sont obligatoires.": "Fields marked with * are required.",
    "Nom complet *": "Full name *",
    "Votre nom et prénom": "Your first and last name",
    "Téléphone *": "Phone *",
    "Ex. : 07 00 00 00 00": "E.g.: 07 00 00 00 00",
    "Adresse e-mail *": "Email address *",
    "vous@exemple.com": "you@example.com",
    "Votre demande *": "Your request *",
    "Choisir une option": "Choose an option",
    "Faire un don / soutenir une action": "Make a donation / support an action",
    "Devenir bénévole": "Become a volunteer",
    "Demander une adhésion": "Request membership",
    "Demander une information": "Request information",
    "Proposer un partenariat": "Propose a partnership",
    "Votre message *": "Your message *",
    "Présentez brièvement votre demande...": "Briefly describe your request...",
    "Ne pas remplir ce champ": "Do not fill in this field",
    "J’accepte que mes informations soient utilisées pour répondre à ma demande. *": "I agree that my information may be used to respond to my request. *",
    "Envoyer ma demande": "Send my request",
    "Veuillez corriger les champs signalés avant d’envoyer.": "Please correct the highlighted fields before sending.",
    "Envoi en cours…": "Sending…",
    "Vos informations sont destinées à OISVA-CENEB pour le traitement de votre demande. Ne transmettez pas d’informations médicales sensibles dans ce formulaire.": "Your information is intended for OISVA-CENEB to process your request. Do not send sensitive medical information through this form.",
    "Nous trouver": "Find us",
    "Carte : Centre d’Éducation Nutritionnelle et de Bien-être de Bouaké": "Map: Nutrition Education and Well-being Centre of Bouaké",

    /* ==========================================================
       PAGE ÉVÉNEMENTS
       ========================================================== */
    "Nos événements": "Our events",
    "Agenda & mobilisation": "Agenda & mobilization",
    "Nos": "Our",
    "événements": "events",
    "Les temps forts de sensibilisation, de prévention et de solidarité.": "Highlights of awareness, prevention and solidarity.",
    "À noter :": "Please note:",
    "les rendez-vous locaux, lieux et horaires seront publiés après confirmation officielle par l’équipe OISVA-CENEB. Les journées mondiales mentionnées sont des repères de sensibilisation.": "local events, venues and times will be published after official confirmation by the OISVA-CENEB team. The world days mentioned are awareness milestones.",
    "Éducation": "Education",
    "Arbre de Noël": "Christmas Tree",
    "NOVEMBRE": "NOVEMBER",
    "Novembre": "November",
    "Octorbre": "October",
    "DÉCEMBRE": "DECEMBER",
    "Journée mondiale": "World day",
    "Une occasion de parler du diabète, de la prévention, du dépistage et de l’accompagnement des personnes concernées.": "An opportunity to talk about diabetes, prevention, screening and support for those affected.",
    "📅 14 novembre · chaque année  ·  📍 Bouaké, ceneb": "📅 November 14 · every year · 📍 Bouaké, ceneb",
    "Photos de la journée mondiale du diabète": "Photos of World Diabetes Day",
    "depsitage du diabete": "Diabetes screening",
    "Description de la photo": "Photo description",
    "Infos sur la photo": "Photo info",
    "Photo précédente": "Previous photo",
    "Photo suivante": "Next photo",
    "depsitage de diabete": "Diabetes screening",
    "Prise à l’occasion de : la journée mondiale du diabete": "Taken on the occasion of: World Diabetes Day",
    "📄 Voir le PDF": "📄 View the PDF",
    "Rentrée Scoliare": "School Start",
    "Présentation de l’action : objectifs, public concerné, déroulement.": "Presentation of the action: objectives, target audience, course of events.",
    "📅 debut de la Rentrée Scoliare  ·  📍 Bouaké": "📅 Start of the school year · 📍 Bouaké",
    "Photos de l’action éducation": "Photos of the education action",
    "Don au ecoles en bordu de route": "Donation to roadside schools",
    "Prise à l’occasion de : la renrée scolaire. L'OISVA fait un don aux école en bordu de route pour assurer la securité des élèves, nos futur cadre de demain": "Taken on the occasion of: the start of the school year. OISVA makes a donation to roadside schools to ensure the safety of pupils, our future leaders of tomorrow",
    "Solial": "Social",
    "Journée Nationale de la Paix": "National Peace Day",
    "Conférence organisé lors de la journée Nationale de la paix en côte d'ivoire à Bouaké,": "Conference held during National Peace Day in Côte d’Ivoire, in Bouaké,",
    "📅 15 novembre 2012  ·  📍 Bouaké": "📅 15 November 2012 · 📍 Bouaké",
    "Conférence de la paix": "Peace conference",
    "Prise à l’occasion de : la Journée Nationale de la Paix": "Taken on the occasion of: National Peace Day",
    "Journée Nationale de la paix": "National Peace Day",
    "Solidarité": "Solidarity",
    "Présentation de l’arbre de Noël : bénéficiaires, activités, cadeaux, partenaires.": "Presentation of the Christmas tree: beneficiaries, activities, gifts, partners.",
    "📅 Date: 24 Décembre  ·": "📅 Date: 24 December",
    "Photos de l’arbre de Noël": "Photos of the Christmas tree",
    "Abre de noel": "Christmas tree",
    "Prise à l’occasion de : la fête de noel en koumassi campement en 2012": "Taken on the occasion of: the Christmas party in Koumassi Campement in 2012",
    "Fête de Noël à Koumassi Campement en 2012": "Christmas party in Koumassi Campement in 2012",
    "Prise à l’occasion de la fête de Noël à Koumassi Campement, en 2012": "Taken on the occasion of the Christmas party in Koumassi Campement, in 2012",

    /* ==========================================================
       PAGE GALERIE
       ========================================================== */
    "Nos actions en images": "Our actions in pictures",
    "La": "The",
    "galerie": "gallery",
    "Des images pour raconter les rencontres, les initiatives et les moments de solidarité.": "Pictures to tell the story of meetings, initiatives and moments of solidarity.",
    "Souvenirs & terrain": "Memories & fieldwork",
    "Des actions qui rapprochent.": "Actions that bring people together.",
    "Les visuels actuellement affichés sont des illustrations temporaires. Ils seront remplacés par les photos et vidéos officielles fournies et autorisées par l’organisation.": "The visuals currently displayed are temporary illustrations. They will be replaced by the official photos and videos provided and authorized by the organization.",
    "Filtrer la galerie": "Filter the gallery",
    "Tout voir": "See all",
    "Communauté": "Community",
    "Prévention et dépistage": "Prevention and screening",
    "Dépistage du diabète": "Diabetes screening",
    "Solidarité envers les enfants": "Solidarity with children",
    "Campagne de dépistage en vidéo": "Screening campaign video",
    "Votre navigateur ne peut pas lire cette vidéo.": "Your browser cannot play this video.",
    "Aucun visuel dans cette catégorie pour le moment.": "No visuals in this category for now.",
    "Agrandissement de l'image": "Enlarged image view",
    "Fermer": "Close",
    "Image précédente": "Previous image",
    "Image suivante": "Next image"
  };

  /* Messages construits par le JavaScript (numéros variables) */
  var PATTERNS = [
    [/^Aller au membre (\d+)$/, function (m) { return "Go to member " + m[1]; }],
    [/^Voir l[’']image (\d+)$/, function (m) { return "View image " + m[1]; }],
    [/^Voir la vidéo (\d+)$/, function (m) { return "View video " + m[1]; }],
    [/^(.+) \((\d+) sur (\d+)\)$/, function (m) {
      var base = lookup(m[1]);
      return (base !== null ? base : m[1]) + " (" + m[2] + " of " + m[3] + ")";
    }]
  ];

  /* ==========================================================
     Moteur de traduction
     ========================================================== */

  /* Clé de recherche : sans accents, sans ponctuation, espaces réduits */
  function norm(s) {
    return String(s || "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^A-Za-z0-9*]+/g, " ")
      .trim();
  }

  var DICT = {};
  Object.keys(RAW).forEach(function (fr) {
    var key = norm(fr);
    if (key) DICT[key] = RAW[fr];
  });

  function lookup(text) {
    var key = norm(text);
    return key && Object.prototype.hasOwnProperty.call(DICT, key) ? DICT[key] : null;
  }

  function translate(text) {
    var t = String(text || "").trim();
    if (!t) return null;
    var found = lookup(t);
    if (found !== null) return found;
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = t.match(PATTERNS[i][0]);
      if (m) return PATTERNS[i][1](m);
    }
    return null;
  }

  var current = "fr";
  var textLog = [];   /* textes modifiés : { node, fr } */
  var attrLog = [];   /* attributs modifiés : { el, attr, fr } */
  var missing = [];

  var SKIP_TAGS = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE|PRE)$/;
  var ATTRS = ["alt", "title", "aria-label", "placeholder", "data-title"];
  var ATTR_SELECTOR = "[alt],[title],[aria-label],[placeholder],[data-title],meta[content]";

  function excluded(el) {
    return !!(el && el.closest && el.closest("[data-lang-switch],[data-no-i18n]"));
  }

  function translateTextNode(node) {
    var parent = node.parentNode;
    if (!parent || parent.nodeType !== 1) return;
    if (SKIP_TAGS.test(parent.nodeName) || excluded(parent)) return;

    var fr = node.nodeValue;
    var en = translate(fr);
    if (en === null) {
      if (/[A-Za-zÀ-ÿ]{3,}/.test(fr)) missing.push(fr.replace(/\s+/g, " ").trim());
      return;
    }
    var lead = fr.match(/^\s*/)[0];
    var trail = fr.match(/\s*$/)[0];
    textLog.push({ node: node, fr: fr });
    node.nodeValue = lead + en + trail;
  }

  function translateAttrs(el) {
    if (el.nodeType !== 1 || excluded(el)) return;

    ATTRS.forEach(function (attr) {
      if (!el.hasAttribute(attr)) return;
      var fr = el.getAttribute(attr);
      var en = translate(fr);
      if (en !== null && en !== fr) {
        attrLog.push({ el: el, attr: attr, fr: fr });
        el.setAttribute(attr, en);
      }
    });

    /* Descriptions et balises de partage : <meta content="..."> */
    if (el.nodeName === "META" && el.hasAttribute("content")) {
      var name = el.getAttribute("name") || "";
      var prop = el.getAttribute("property") || "";
      if (name === "description" || prop.indexOf("og:") === 0) {
        var frC = el.getAttribute("content");
        var enC = translate(frC);
        if (enC !== null && enC !== frC) {
          attrLog.push({ el: el, attr: "content", fr: frC });
          el.setAttribute("content", enC);
        }
      }
    }
  }

  function translateTree(root) {
    if (root.nodeType === 3) { translateTextNode(root); return; }
    if (root.nodeType !== 1) return;

    translateAttrs(root);
    root.querySelectorAll(ATTR_SELECTOR).forEach(translateAttrs);

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);
  }

  function restoreAll() {
    textLog.forEach(function (t) { t.node.nodeValue = t.fr; });
    attrLog.forEach(function (a) { a.el.setAttribute(a.attr, a.fr); });
    textLog = [];
    attrLog = [];
  }

  /* ----- Textes ajoutés après coup par le JavaScript (formulaire, galerie…) ----- */
  var observer = null;

  function watch() {
    if (current !== "en" || !observer) return;
    observer.observe(document.body, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ["aria-label", "alt", "title"]
    });
  }

  function startObserver() {
    if (!window.MutationObserver || !document.body) return;
    if (!observer) {
      observer = new MutationObserver(function (records) {
        observer.disconnect();
        records.forEach(function (r) {
          if (r.type === "characterData") translateTextNode(r.target);
          else if (r.type === "attributes") translateAttrs(r.target);
          else r.addedNodes.forEach(translateTree);
        });
        watch();
      });
    }
    watch();
  }

  function stopObserver() { if (observer) observer.disconnect(); }

  /* ==========================================================
     Bouton de langue et application
     ========================================================== */
  function readLang() {
    try { return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "fr"; } catch (e) { return "fr"; }
  }
  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* stockage indisponible */ }
  }

  function ensureButton() {
    var btn = document.querySelector("[data-lang-switch]");
    if (btn) return btn;
    var host = document.querySelector(".header-inner");
    if (!host) return null;
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lang-switch";
    btn.setAttribute("data-lang-switch", "");
    btn.innerHTML = '<span aria-hidden="true">🌐</span> <span class="lang-label">EN</span>';
    host.appendChild(btn);
    return btn;
  }

  function updateButton() {
    var btn = document.querySelector("[data-lang-switch]");
    if (!btn) return;
    var label = btn.querySelector(".lang-label");
    if (label) label.textContent = current === "en" ? "FR" : "EN";
    var text = current === "en" ? "Passer le site en français" : "Switch the site to English";
    btn.setAttribute("aria-label", text);
    btn.setAttribute("title", text);
  }

  function apply(lang) {
    stopObserver();
    restoreAll();
    current = lang;
    document.documentElement.lang = lang;

    if (lang === "en") {
      missing = [];
      translateTree(document.documentElement);
      startObserver();

      var unique = missing.filter(function (v, i, a) { return a.indexOf(v) === i; });
      if (unique.length && window.console && console.info) {
        console.info("[OISVA] " + unique.length + " texte(s) sans traduction anglaise (les noms propres sont normaux) :", unique);
      }
    }
    updateButton();
  }

  function init() {
    if (window.console && console.info) console.info("[OISVA] lang.js " + VERSION + " chargé");

    var btn = ensureButton();
    if (btn) {
      btn.addEventListener("click", function () {
        var next = current === "fr" ? "en" : "fr";
        saveLang(next);
        try { apply(next); } catch (err) { console.error("[OISVA] erreur de traduction :", err); }
      });
    }
    try { apply(readLang()); } catch (err) { console.error("[OISVA] erreur de traduction :", err); }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();