"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, startTransition } from "react";

const UssdMobile = () => {
  const [currentLang, setCurrentLang] = useState<"fr" | "en">("fr");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as "fr" | "en" | null;
    if (savedLang && (savedLang === "fr" || savedLang === "en")) {
      startTransition(() => {
        setCurrentLang(savedLang);
      });
    }

    const handleStorageChange = () => {
      const lang = localStorage.getItem("language") as "fr" | "en" | null;
      if (lang && (lang === "fr" || lang === "en")) {
        setCurrentLang(lang);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("languageChange", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("languageChange", handleStorageChange);
    };
  }, []);

  const translations = {
    title: {
      fr: "USSD & Mobile",
      en: "USSD & Mobile"
    },
    subtitle: {
      fr: "Solutions Mobiles Innovantes",
      en: "Innovative Mobile Solutions"
    },
    description: {
      fr: "Nous développons des services USSD accessibles depuis n'importe quel téléphone mobile, même sans connexion internet, ainsi que des applications web et mobiles performantes. Connectez-vous avec vos clients via leurs appareils mobiles avec nos solutions sur mesure.",
      en: "We develop USSD services accessible from any mobile phone, even without internet connection, as well as high-performance web and mobile applications. Connect with your customers through their mobile devices with our customized solutions."
    },
    benefitsTitle: {
      fr: "Avantages de nos Solutions Mobiles",
      en: "Benefits of Our Mobile Solutions"
    },
    servicesTitle: {
      fr: "Nos Services USSD & Mobile",
      en: "Our USSD & Mobile Services"
    },
    featuresTitle: {
      fr: "Fonctionnalités Clés",
      en: "Key Features"
    },
    useCasesTitle: {
      fr: "Cas d'Usage",
      en: "Use Cases"
    },
    processTitle: {
      fr: "Notre Processus de Développement",
      en: "Our Development Process"
    },
    ctaTitle: {
      fr: "Prêt à Développer Votre Solution Mobile?",
      en: "Ready to Develop Your Mobile Solution?"
    },
    ctaDescription: {
      fr: "Contactez-nous pour discuter de votre projet de service USSD ou d'application mobile",
      en: "Contact us to discuss your USSD service or mobile application project"
    },
    ctaButton: {
      fr: "Démarrer un Projet",
      en: "Start a Project"
    }
  };

  const benefits = [
    {
      id: 1,
      title: {
        fr: "Accessibilité Universelle",
        en: "Universal Accessibility"
      },
      description: {
        fr: "Services USSD accessibles depuis n'importe quel téléphone, même les plus basiques, sans nécessiter de smartphone ou d'internet",
        en: "USSD services accessible from any phone, even the most basic ones, without requiring a smartphone or internet"
      },
      icon: "📱",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      id: 2,
      title: {
        fr: "Interface Intuitive",
        en: "Intuitive Interface"
      },
      description: {
        fr: "Applications mobiles et web avec des interfaces utilisateur modernes, fluides et faciles à utiliser pour tous",
        en: "Mobile and web applications with modern, smooth and easy-to-use user interfaces for everyone"
      },
      icon: "✨",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      id: 3,
      title: {
        fr: "Performance Optimale",
        en: "Optimal Performance"
      },
      description: {
        fr: "Applications optimisées pour une vitesse de chargement rapide et une utilisation fluide même sur des connexions lentes",
        en: "Applications optimized for fast loading speed and smooth use even on slow connections"
      },
      icon: "⚡",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      id: 4,
      title: {
        fr: "Sécurité Renforcée",
        en: "Enhanced Security"
      },
      description: {
        fr: "Protection des données personnelles et des transactions avec chiffrement de bout en bout et authentification sécurisée",
        en: "Protection of personal data and transactions with end-to-end encryption and secure authentication"
      },
      icon: "🔒",
      gradient: "from-indigo-500 to-blue-500"
    },
    {
      id: 5,
      title: {
        fr: "Multi-Plateforme",
        en: "Multi-Platform"
      },
      description: {
        fr: "Solutions disponibles sur iOS, Android, Web et USSD pour toucher tous vos utilisateurs quel que soit leur appareil",
        en: "Solutions available on iOS, Android, Web and USSD to reach all your users regardless of their device"
      },
      icon: "🌐",
      gradient: "from-orange-500 to-red-500"
    },
    {
      id: 6,
      title: {
        fr: "Intégration Paiements",
        en: "Payment Integration"
      },
      description: {
        fr: "Intégration native avec les systèmes de paiement mobile (Mobile Money, cartes bancaires) pour des transactions sécurisées",
        en: "Native integration with mobile payment systems (Mobile Money, bank cards) for secure transactions"
      },
      icon: "💳",
      gradient: "from-yellow-500 to-amber-500"
    }
  ];

  const services = [
    {
      id: 1,
      title: {
        fr: "Services USSD",
        en: "USSD Services"
      },
      description: {
        fr: "Développement de services USSD accessibles via des codes courts simples (*XXX#). Parfaits pour les utilisateurs sans smartphone ou connexion internet. Idéal pour les services bancaires, la vérification de solde, les transferts d'argent, les consultations de données et bien plus encore.",
        en: "Development of USSD services accessible via simple short codes (*XXX#). Perfect for users without smartphones or internet connection. Ideal for banking services, balance checking, money transfers, data consultations and much more."
      },
      features: {
        fr: [
          "Codes courts simples et mémorables (*XXX#)",
          "Fonctionne sur tous les téléphones mobiles",
          "Aucune connexion internet requise",
          "Interface texte intuitive et guidée",
          "Intégration avec systèmes de paiement mobile",
          "Support multilingue"
        ],
        en: [
          "Simple and memorable short codes (*XXX#)",
          "Works on all mobile phones",
          "No internet connection required",
          "Intuitive and guided text interface",
          "Integration with mobile payment systems",
          "Multilingual support"
        ]
      },
      image: "/ussd.jpg",
      gradient: "from-green-500 via-emerald-500 to-teal-500",
      icon: "📞"
    },
    {
      id: 2,
      title: {
        fr: "Applications Mobiles Natives",
        en: "Native Mobile Applications"
      },
      description: {
        fr: "Développement d'applications mobiles natives pour iOS et Android offrant des performances optimales et une expérience utilisateur exceptionnelle. Applications sur mesure avec design moderne, animations fluides et fonctionnalités avancées.",
        en: "Development of native mobile applications for iOS and Android offering optimal performance and exceptional user experience. Custom applications with modern design, smooth animations and advanced features."
      },
      features: {
        fr: [
          "Applications iOS et Android natives",
          "Performance optimale et réactivité",
          "Design moderne et intuitif",
          "Notifications push personnalisées",
          "Géolocalisation et cartes intégrées",
          "Mode hors ligne disponible"
        ],
        en: [
          "Native iOS and Android applications",
          "Optimal performance and responsiveness",
          "Modern and intuitive design",
          "Customized push notifications",
          "Integrated geolocation and maps",
          "Offline mode available"
        ]
      },
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
      gradient: "from-blue-500 via-cyan-500 to-teal-500",
      icon: "📱"
    },
    {
      id: 3,
      title: {
        fr: "Applications Web Responsives",
        en: "Responsive Web Applications"
      },
      description: {
        fr: "Création d'applications web modernes et responsives qui s'adaptent parfaitement à tous les écrans (desktop, tablette, mobile). Développées avec les dernières technologies pour garantir rapidité, sécurité et accessibilité.",
        en: "Creation of modern and responsive web applications that perfectly adapt to all screens (desktop, tablet, mobile). Developed with the latest technologies to ensure speed, security and accessibility."
      },
      features: {
        fr: [
          "Design responsive pour tous les écrans",
          "Chargement rapide et optimisation SEO",
          "Compatibilité tous navigateurs",
          "Progressive Web App (PWA) disponible",
          "Interface utilisateur moderne",
          "Accessibilité WCAG conforme"
        ],
        en: [
          "Responsive design for all screens",
          "Fast loading and SEO optimization",
          "All browser compatibility",
          "Progressive Web App (PWA) available",
          "Modern user interface",
          "WCAG compliant accessibility"
        ]
      },
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
      gradient: "from-purple-500 via-pink-500 to-rose-500",
      icon: "💻"
    },
    {
      id: 4,
      title: {
        fr: "Applications Cross-Platform",
        en: "Cross-Platform Applications"
      },
      description: {
        fr: "Développement d'applications cross-platform utilisant React Native ou Flutter pour un déploiement simultané sur iOS et Android avec un seul code source. Solution économique et efficace pour atteindre rapidement tous les utilisateurs.",
        en: "Development of cross-platform applications using React Native or Flutter for simultaneous deployment on iOS and Android with a single codebase. Economical and efficient solution to quickly reach all users."
      },
      features: {
        fr: [
          "Un seul code pour iOS et Android",
          "Développement rapide et économique",
          "Performance native optimisée",
          "Mises à jour simultanées",
          "Réutilisation du code",
          "Support continu et maintenance"
        ],
        en: [
          "Single codebase for iOS and Android",
          "Fast and economical development",
          "Optimized native performance",
          "Simultaneous updates",
          "Code reusability",
          "Continuous support and maintenance"
        ]
      },
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop",
      gradient: "from-orange-500 via-red-500 to-pink-500",
      icon: "🔄"
    },
    {
      id: 5,
      title: {
        fr: "Intégration Paiements Mobiles",
        en: "Mobile Payment Integration"
      },
      description: {
        fr: "Intégration complète des systèmes de paiement mobile (Mobile Money, Orange Money, MTN Mobile Money, etc.) et des solutions de paiement en ligne dans vos applications. Transactions sécurisées et traçables avec gestion des remboursements.",
        en: "Complete integration of mobile payment systems (Mobile Money, Orange Money, MTN Mobile Money, etc.) and online payment solutions in your applications. Secure and traceable transactions with refund management."
      },
      features: {
        fr: [
          "Intégration Mobile Money complète",
          "Support cartes bancaires",
          "Transactions sécurisées et cryptées",
          "Gestion des remboursements",
          "Rapports financiers détaillés",
          "Conformité PCI-DSS"
        ],
        en: [
          "Complete Mobile Money integration",
          "Bank card support",
          "Secure and encrypted transactions",
          "Refund management",
          "Detailed financial reports",
          "PCI-DSS compliance"
        ]
      },
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop",
      gradient: "from-yellow-500 via-amber-500 to-orange-500",
      icon: "💰"
    },
    {
      id: 6,
      title: {
        fr: "Notifications Push et SMS",
        en: "Push and SMS Notifications"
      },
      description: {
        fr: "Systèmes de notification avancés pour garder vos utilisateurs informés en temps réel. Notifications push pour les applications mobiles, SMS pour les services USSD, et notifications email pour une communication complète.",
        en: "Advanced notification systems to keep your users informed in real-time. Push notifications for mobile applications, SMS for USSD services, and email notifications for complete communication."
      },
      features: {
        fr: [
          "Notifications push personnalisées",
          "Notifications SMS en temps réel",
          "Notifications email automatiques",
          "Personnalisation des messages",
          "Planification et automatisation",
          "Suivi des envois et statistiques"
        ],
        en: [
          "Customized push notifications",
          "Real-time SMS notifications",
          "Automatic email notifications",
          "Message personalization",
          "Scheduling and automation",
          "Delivery tracking and statistics"
        ]
      },
      image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=800&h=600&fit=crop",
      gradient: "from-indigo-500 via-blue-500 to-cyan-500",
      icon: "📢"
    }
  ];

  const useCases = [
    {
      id: 1,
      title: {
        fr: "Services Bancaires Mobiles",
        en: "Mobile Banking Services"
      },
      description: {
        fr: "Vérification de solde, transferts d'argent, historique des transactions, paiement de factures via USSD ou application mobile",
        en: "Balance checking, money transfers, transaction history, bill payments via USSD or mobile application"
      },
      icon: "🏦",
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      id: 2,
      title: {
        fr: "E-Commerce et Marketplace",
        en: "E-Commerce and Marketplace"
      },
      description: {
        fr: "Applications de vente en ligne avec catalogue produits, panier, paiements sécurisés et suivi de commandes",
        en: "Online sales applications with product catalog, shopping cart, secure payments and order tracking"
      },
      icon: "🛒",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      title: {
        fr: "Services de Transport",
        en: "Transport Services"
      },
      description: {
        fr: "Réservation de taxis, suivi en temps réel, paiement mobile et notifications pour les services de transport",
        en: "Taxi booking, real-time tracking, mobile payment and notifications for transport services"
      },
      icon: "🚕",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      id: 4,
      title: {
        fr: "Santé et Télémédecine",
        en: "Health and Telemedicine"
      },
      description: {
        fr: "Prise de rendez-vous médicaux, consultations en ligne, rappels de médicaments et suivi de santé",
        en: "Medical appointment booking, online consultations, medication reminders and health tracking"
      },
      icon: "🏥",
      gradient: "from-red-500 to-rose-500"
    },
    {
      id: 5,
      title: {
        fr: "Éducation en Ligne",
        en: "Online Education"
      },
      description: {
        fr: "Plateformes d'apprentissage mobile avec cours, quiz, suivi de progression et certifications",
        en: "Mobile learning platforms with courses, quizzes, progress tracking and certifications"
      },
      icon: "📚",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      id: 6,
      title: {
        fr: "Services Gouvernementaux",
        en: "Government Services"
      },
      description: {
        fr: "Accès aux services administratifs, paiement de taxes, demande de documents via USSD ou application mobile",
        en: "Access to administrative services, tax payments, document requests via USSD or mobile application"
      },
      icon: "🏛️",
      gradient: "from-indigo-500 to-blue-500"
    }
  ];

  const processSteps = [
    {
      id: 1,
      title: {
        fr: "Analyse des Besoins",
        en: "Needs Analysis"
      },
      description: {
        fr: "Étude approfondie de vos besoins, analyse de votre audience cible et définition des fonctionnalités requises pour votre solution mobile ou USSD.",
        en: "In-depth study of your needs, analysis of your target audience and definition of required features for your mobile or USSD solution."
      },
      icon: "🔍"
    },
    {
      id: 2,
      title: {
        fr: "Conception et Prototypage",
        en: "Design and Prototyping"
      },
      description: {
        fr: "Création de maquettes et prototypes interactifs pour valider l'expérience utilisateur avant le développement complet.",
        en: "Creation of mockups and interactive prototypes to validate user experience before full development."
      },
      icon: "🎨"
    },
    {
      id: 3,
      title: {
        fr: "Développement",
        en: "Development"
      },
      description: {
        fr: "Développement de votre solution avec les meilleures pratiques, code propre et architecture scalable pour garantir performance et maintenabilité.",
        en: "Development of your solution with best practices, clean code and scalable architecture to ensure performance and maintainability."
      },
      icon: "💻"
    },
    {
      id: 4,
      title: {
        fr: "Tests et Qualité",
        en: "Testing and Quality"
      },
      description: {
        fr: "Tests approfondis sur différents appareils et systèmes d'exploitation pour garantir une expérience optimale pour tous les utilisateurs.",
        en: "Thorough testing on different devices and operating systems to ensure optimal experience for all users."
      },
      icon: "✅"
    },
    {
      id: 5,
      title: {
        fr: "Déploiement et Publication",
        en: "Deployment and Publication"
      },
      description: {
        fr: "Publication sur les stores (App Store, Google Play) pour les applications mobiles, configuration des serveurs USSD et mise en production.",
        en: "Publication on stores (App Store, Google Play) for mobile applications, USSD server configuration and production launch."
      },
      icon: "🚀"
    },
    {
      id: 6,
      title: {
        fr: "Support et Maintenance",
        en: "Support and Maintenance"
      },
      description: {
        fr: "Support technique continu, mises à jour régulières, correction de bugs et ajout de nouvelles fonctionnalités selon vos besoins.",
        en: "Continuous technical support, regular updates, bug fixes and addition of new features according to your needs."
      },
      icon: "🔄"
    }
  ];

  return (
    <section
      id="ussd-mobile"
      className="relative min-h-screen py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-black dark:bg-gray-950 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-green-950/30 via-blue-950/20 to-purple-950/30"></div>
        
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/5 rounded-full blur-[150px] animate-spin-slow"></div>
        
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-size-[50px_50px]"></div>
        
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjkiIG51bU9jdGF2ZXM9IjQiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjYSkiIG9wYWNpdHk9Ii4wNSIvPjwvc3ZnPg==')]"></div>
      </div>

      <div className="container mx-auto relative z-10 max-w-7xl">
        {/* Hero Header Section */}
        <div className="text-center mb-24 sm:mb-32">
          <div className="inline-flex items-center gap-3 px-6 py-3 mb-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full">
            <div className="relative">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
            </div>
            <span className="text-sm font-medium text-gray-300 tracking-wider uppercase">
              {translations.title[currentLang]}
            </span>
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
            <span className="block bg-linear-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              {translations.subtitle[currentLang].split(' ').slice(0, -1).join(' ')}
            </span>
            <span className="block mt-2 bg-linear-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              {translations.subtitle[currentLang].split(' ').slice(-1).join(' ')}
            </span>
          </h2>

          <div className="max-w-3xl mx-auto">
            <p className="text-xl sm:text-2xl text-gray-400 leading-relaxed mb-12">
              {translations.description[currentLang]}
            </p>
          </div>
        </div>

        {/* Main Image Showcase */}
        <div className="mb-24 grid md:grid-cols-2 gap-6">
          <div className="relative h-[400px] rounded-2xl overflow-hidden group">
            <Image
              src="/ussd.jpg"
              alt="USSD Services"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent flex items-end p-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {currentLang === "fr" ? "Services USSD" : "USSD Services"}
                </h3>
                <p className="text-gray-300">
                  {currentLang === "fr" ? "Accessibles sans internet" : "Accessible without internet"}
                </p>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden group">
            <Image
              src="/ussd1.jpg"
              alt="Mobile Applications"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent flex items-end p-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {currentLang === "fr" ? "Applications Mobiles" : "Mobile Applications"}
                </h3>
                <p className="text-gray-300">
                  {currentLang === "fr" ? "iOS, Android & Web" : "iOS, Android & Web"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
            <h3 className="text-3xl sm:text-4xl font-bold text-white whitespace-nowrap">
              {translations.benefitsTitle[currentLang]}
            </h3>
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit) => (
              <div
                key={benefit.id}
                className="group relative p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300 hover:scale-105"
              >
                <div className={`w-16 h-16 rounded-xl bg-linear-to-r ${benefit.gradient} flex items-center justify-center text-3xl mb-4 transform group-hover:rotate-12 transition-transform duration-300`}>
                  {benefit.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-2">
                  {benefit.title[currentLang]}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {benefit.description[currentLang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
            <h3 className="text-3xl sm:text-4xl font-bold text-white whitespace-nowrap">
              {translations.servicesTitle[currentLang]}
            </h3>
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
          </div>

          <div className="space-y-12">
            {services.map((service, index) => {
              const isEven = index % 2 === 0;
              const isHovered = hoveredCard === service.id;
              
              return (
                <div
                  key={service.id}
                  className={`group relative flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}
                  onMouseEnter={() => setHoveredCard(service.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className={`relative w-full lg:w-1/2 h-[400px] rounded-2xl overflow-hidden ${isHovered ? 'scale-[1.02]' : 'scale-100'} transition-all duration-500`}>
                    <Image
                      src={service.image}
                      alt={service.title[currentLang]}
                      fill
                      className={`object-cover transition-all duration-700 ${isHovered ? 'scale-110 brightness-110' : 'scale-100 brightness-90'}`}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className={`absolute inset-0 bg-linear-to-r ${service.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                    <div className={`absolute ${isEven ? 'top-6 left-6' : 'top-6 right-6'} w-20 h-20 bg-black/50 backdrop-blur-xl rounded-2xl flex items-center justify-center text-4xl border border-white/10 transform transition-all duration-500 ${isHovered ? 'scale-110 rotate-12' : 'scale-100 rotate-0'}`}>
                      {service.icon}
                    </div>
                  </div>

                  <div className={`w-full lg:w-1/2 space-y-6 ${isEven ? 'lg:pr-8' : 'lg:pl-8'}`}>
                    <div className="space-y-4">
                      <div className={`inline-block px-4 py-1.5 bg-linear-to-r ${service.gradient} rounded-full text-white text-xs font-bold uppercase tracking-wider`}>
                        {currentLang === "fr" ? "Service" : "Service"} {service.id}
                      </div>
                      
                      <h4 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                        {service.title[currentLang]}
                      </h4>
                      
                      <p className="text-lg text-gray-400 leading-relaxed">
                        {service.description[currentLang]}
                      </p>

                      <ul className="space-y-2 mt-4">
                        {service.features[currentLang].map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-300">
                            <span className={`text-lg mt-1 bg-linear-to-r ${service.gradient} bg-clip-text text-transparent`}>✓</span>
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>


        {/* CTA Section */}
        <div className="text-center p-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl">
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {translations.ctaTitle[currentLang]}
          </h3>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            {translations.ctaDescription[currentLang]}
          </p>
          <Link
            href="#contact"
            className="inline-block px-8 py-4 bg-linear-to-r from-green-600 via-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-green-700 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            {translations.ctaButton[currentLang]}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default UssdMobile;
