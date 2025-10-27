import { db } from "./db";
import { categories, courses, testimonials, faqs } from "@shared/schema";

const COURSE_IMAGES = {
  "html-css-js": "/attached_assets/generated_images/HTML_CSS_JavaScript_course_64a73aec.png",
  "php-sql": "/attached_assets/generated_images/PHP_SQL_course_thumbnail_63a5a9c8.png",
  "react-native": "/attached_assets/generated_images/React_Native_mobile_course_ca8cb9fe.png",
  "react-laravel": "/attached_assets/generated_images/ReactJS_Laravel_API_course_553bbe76.png",
  "flutter": "/attached_assets/generated_images/Flutter_Dart_course_thumbnail_45bab678.png",
  "typescript": "/attached_assets/generated_images/TypeScript_programming_course_thumbnail_8fb835d3.png",
  "python": "/attached_assets/generated_images/Python_programming_course_thumbnail_d15beb94.png",
  "django": "/attached_assets/generated_images/Django_framework_course_thumbnail_11692d0d.png",
};

async function seed() {
  console.log("🌱 Starting seed...");

  // Create categories
  console.log("Creating categories...");
  const [programmingCategory] = await db
    .insert(categories)
    .values([
      {
        name: "Programmation",
        slug: "programmation",
        description: "Formations en développement web et mobile",
      },
      {
        name: "Design & UI/UX",
        slug: "design-ui-ux",
        description: "Formations en design graphique et expérience utilisateur",
      },
      {
        name: "Marketing Digital",
        slug: "marketing-digital",
        description: "Formations en marketing numérique",
      },
    ])
    .returning();

  console.log("✅ Categories created");

  // Create courses
  console.log("Creating courses...");
  await db.insert(courses).values([
    {
      title: "HTML5 / CSS3 / JavaScript / jQuery",
      slug: "html5-css3-javascript-jquery",
      description: `Maîtrisez les fondamentaux du développement web moderne avec cette formation complète.

Vous apprendrez :
• HTML5 : Structure sémantique, formulaires avancés, API HTML5
• CSS3 : Flexbox, Grid, animations, responsive design
• JavaScript : ES6+, manipulation DOM, événements, AJAX
• jQuery : Sélecteurs, effets, plugins, interaction utilisateur

Projets pratiques inclus pour mettre en application vos connaissances.`,
      shortDescription: "Maîtrisez les fondamentaux du développement web front-end",
      price: 610,
      categoryId: programmingCategory.id,
      imageUrl: COURSE_IMAGES["html-css-js"],
      duration: "24 heures de vidéo",
      level: "Débutant",
      prerequisites: "Aucun prérequis nécessaire",
      paymentLink: "https://t.me/RichardYung",
      driveLink: null,
      featured: true,
      active: true,
    },
    {
      title: "PHP & SQL",
      slug: "php-sql",
      description: `Développez des applications web dynamiques avec PHP et MySQL.

Au programme :
• PHP : Syntaxe, variables, fonctions, POO
• MySQL : Création de bases de données, requêtes SQL
• PDO : Connexion sécurisée à la base de données
• Gestion des sessions et cookies
• Création d'un système CRUD complet

Parfait pour créer des sites web dynamiques professionnels.`,
      shortDescription: "Développement backend avec PHP et bases de données",
      price: 610,
      categoryId: programmingCategory.id,
      imageUrl: COURSE_IMAGES["php-sql"],
      duration: "20 heures de vidéo",
      level: "Intermédiaire",
      prerequisites: "Connaissances de base en HTML/CSS",
      paymentLink: "https://t.me/RichardYung",
      driveLink: null,
      featured: true,
      active: true,
    },
    {
      title: "React Native",
      slug: "react-native",
      description: `Créez des applications mobiles natives pour iOS et Android avec React Native.

Contenu de la formation :
• Installation et configuration de l'environnement
• Composants React Native (View, Text, Image, ScrollView)
• Navigation entre écrans (React Navigation)
• Gestion d'état avec hooks
• API natives (caméra, GPS, notifications)
• Déploiement sur App Store et Google Play

Créez des applications mobiles performantes avec une seule base de code.`,
      shortDescription: "Applications mobiles iOS et Android avec React Native",
      price: 610,
      categoryId: programmingCategory.id,
      imageUrl: COURSE_IMAGES["react-native"],
      duration: "18 heures de vidéo",
      level: "Intermédiaire",
      prerequisites: "Connaissances en JavaScript et React",
      paymentLink: "https://t.me/RichardYung",
      driveLink: null,
      featured: true,
      active: true,
    },
    {
      title: "ReactJS + API Laravel",
      slug: "reactjs-api-laravel",
      description: `Construisez des applications web modernes full-stack avec React et Laravel.

Programme complet :
• React : Composants, hooks, Context API
• Laravel : Routes, controllers, modèles, API REST
• Authentification JWT
• CRUD avec React et Laravel
• Gestion d'état avancée
• Déploiement de l'application

Apprenez à créer des applications web professionnelles complètes.`,
      shortDescription: "Applications full-stack avec React et Laravel",
      price: 610,
      categoryId: programmingCategory.id,
      imageUrl: COURSE_IMAGES["react-laravel"],
      duration: "26 heures de vidéo",
      level: "Avancé",
      prerequisites: "JavaScript, React et PHP de base",
      paymentLink: "https://t.me/RichardYung",
      driveLink: null,
      featured: true,
      active: true,
    },
    {
      title: "Flutter & Dart",
      slug: "flutter-dart",
      description: `Développez des applications mobiles magnifiques avec Flutter et Dart.

Vous maîtriserez :
• Langage Dart : Syntaxe, POO, async/await
• Widgets Flutter : Material Design, Cupertino
• Layouts et animations
• Navigation et routing
• State management (Provider, Bloc)
• Intégration d'API REST
• Publication sur les stores

Framework Google pour créer de belles apps natives.`,
      shortDescription: "Créez de superbes applications avec Flutter",
      price: 610,
      categoryId: programmingCategory.id,
      imageUrl: COURSE_IMAGES["flutter"],
      duration: "22 heures de vidéo",
      level: "Intermédiaire",
      prerequisites: "Programmation de base recommandée",
      paymentLink: "https://t.me/RichardYung",
      driveLink: null,
      featured: true,
      active: true,
    },
    {
      title: "TypeScript",
      slug: "typescript",
      description: `Ajoutez la puissance du typage statique à vos projets JavaScript.

Formation complète :
• Types de base et types avancés
• Interfaces et types personnalisés
• Classes et héritage
• Génériques
• Décorateurs
• Configuration TypeScript
• Intégration avec React, Node.js
• Bonnes pratiques

Écrivez du code plus robuste et maintenable.`,
      shortDescription: "JavaScript typé pour des applications robustes",
      price: 610,
      categoryId: programmingCategory.id,
      imageUrl: COURSE_IMAGES["typescript"],
      duration: "14 heures de vidéo",
      level: "Intermédiaire",
      prerequisites: "Bonne maîtrise de JavaScript",
      paymentLink: "https://t.me/RichardYung",
      driveLink: null,
      featured: true,
      active: true,
    },
    {
      title: "Python",
      slug: "python",
      description: `Apprenez Python, le langage le plus polyvalent et demandé.

Au programme :
• Syntaxe Python et structures de données
• Programmation orientée objet
• Manipulation de fichiers
• Modules et packages
• Gestion d'erreurs
• Programmation fonctionnelle
• Bibliothèques populaires (requests, pandas)
• Projets pratiques

Langage parfait pour débutants et professionnels.`,
      shortDescription: "Le langage le plus polyvalent pour tout créer",
      price: 610,
      categoryId: programmingCategory.id,
      imageUrl: COURSE_IMAGES["python"],
      duration: "20 heures de vidéo",
      level: "Débutant",
      prerequisites: "Aucun prérequis",
      paymentLink: "https://t.me/RichardYung",
      driveLink: null,
      featured: true,
      active: true,
    },
    {
      title: "Django",
      slug: "django",
      description: `Créez des applications web puissantes avec le framework Django.

Contenu :
• Installation et configuration Django
• Modèles et ORM Django
• Vues et templates
• Formulaires et validation
• Authentification utilisateur
• Admin Django personnalisé
• API REST avec Django REST Framework
• Déploiement sur serveur

Framework Python professionnel pour le web.`,
      shortDescription: "Framework Python pour applications web robustes",
      price: 610,
      categoryId: programmingCategory.id,
      imageUrl: COURSE_IMAGES["django"],
      duration: "24 heures de vidéo",
      level: "Intermédiaire",
      prerequisites: "Connaissances en Python",
      paymentLink: "https://t.me/RichardYung",
      driveLink: null,
      featured: false,
      active: true,
    },
  ]);

  console.log("✅ Courses created");

  // Create testimonials
  console.log("Creating testimonials...");
  await db.insert(testimonials).values([
    {
      name: "Marie Dubois",
      role: "Développeuse Web",
      content: "Excellente formation HTML/CSS/JS ! Les explications sont claires et les projets pratiques m'ont vraiment aidée à progresser. Je recommande vivement.",
      rating: 5,
      avatarUrl: null,
      featured: true,
    },
    {
      name: "Thomas Martin",
      role: "Étudiant en informatique",
      content: "La formation Python est parfaite pour débuter. Le formateur explique très bien et à mon rythme. Accès à vie, c'est top !",
      rating: 5,
      avatarUrl: null,
      featured: true,
    },
    {
      name: "Sophie Laurent",
      role: "Reconversion professionnelle",
      content: "Grâce à la formation React Native, j'ai pu créer ma première application mobile. Prix imbattable pour la qualité du contenu !",
      rating: 5,
      avatarUrl: null,
      featured: true,
    },
    {
      name: "Pierre Bernard",
      role: "Développeur Full Stack",
      content: "La formation ReactJS + Laravel est complète et bien structurée. Parfait pour monter en compétences sur le full-stack moderne.",
      rating: 5,
      avatarUrl: null,
      featured: false,
    },
    {
      name: "Julie Petit",
      role: "Designer UI/UX",
      content: "J'ai suivi la formation TypeScript pour mieux comprendre le code. Très pédagogique, je recommande même pour les non-développeurs !",
      rating: 4,
      avatarUrl: null,
      featured: false,
    },
  ]);

  console.log("✅ Testimonials created");

  // Create FAQs
  console.log("Creating FAQs...");
  await db.insert(faqs).values([
    {
      question: "Comment vais-je recevoir ma formation ?",
      answer: "Après votre paiement, vous recevrez automatiquement un email contenant un lien Google Drive privé. Ce lien vous donnera un accès immédiat et illimité à toutes les vidéos de la formation.",
      order: 1,
      active: true,
    },
    {
      question: "Combien de temps dure l'accès ?",
      answer: "L'accès est à vie ! Une fois que vous avez acheté une formation, vous pouvez y accéder quand vous voulez, aussi souvent que vous voulez, sans limitation de durée.",
      order: 2,
      active: true,
    },
    {
      question: "Les vidéos sont-elles téléchargeables ?",
      answer: "Oui, toutes les vidéos sont hébergées sur Google Drive et peuvent être visionnées en streaming ou téléchargées pour un accès hors ligne.",
      order: 3,
      active: true,
    },
    {
      question: "Comment se fait le paiement ?",
      answer: "Le paiement se fait via un lien sécurisé. Après le paiement, vous recevez immédiatement le lien d'accès à la formation par email.",
      order: 4,
      active: true,
    },
    {
      question: "Puis-je avoir un accompagnement après l'achat ?",
      answer: "Oui ! Si vous avez des questions sur le contenu de la formation, vous pouvez me contacter via Telegram ou email. Je réponds rapidement à toutes les questions.",
      order: 5,
      active: true,
    },
  ]);

  console.log("✅ FAQs created");
  console.log("✨ Seed completed successfully!");
}

seed()
  .catch((error) => {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
