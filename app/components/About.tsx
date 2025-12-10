"use client";

import Image from "next/image";
import { useState, useEffect, startTransition } from "react";

export default function About() {
  const [currentLang, setCurrentLang] = useState<"fr" | "en">("fr");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    // Load language preference from localStorage after mount to avoid hydration mismatch
    const savedLang = localStorage.getItem("language") as "fr" | "en" | null;
    if (savedLang && (savedLang === "fr" || savedLang === "en")) {
      startTransition(() => {
        setCurrentLang(savedLang);
      });
    }

    // Listen for language changes from Header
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
      fr: "À Propos de Digital Jakotech",
      en: "About Digital Jakotech"
    },
    subtitle: {
      fr: "Innovation Numérique au Service de Votre Réussite",
      en: "Digital Innovation at the Service of Your Success"
    },
    description: {
      fr: "Digital Jakotech est une société spécialisée dans la conception, le développement et la gestion de solutions numériques innovantes. Nous accompagnons les entreprises et les institutions dans leur transformation digitale au Burkina Faso et à l'étranger.",
      en: "Digital Jakotech is a company specialized in the design, development and management of innovative digital solutions. We support businesses and institutions in their digital transformation in Burkina Faso and abroad."
    },
    activitiesTitle: {
      fr: "Ce Que Nous Faisons",
      en: "What We Do"
    },
    ctaContact: {
      fr: "Démarrer un Projet",
      en: "Start a Project"
    },
    ctaServices: {
      fr: "Voir nos Services",
      en: "View our Services"
    }
  };

  const activities = [
    {
      id: 1,
      title: {
        fr: "Solutions Numériques et Technologiques",
        en: "Digital and Technological Solutions"
      },
      description: {
        fr: "Nous concevons et développons des solutions numériques et technologiques sur mesure adaptées à votre secteur d'activité. Notre équipe d'experts maîtrise les dernières technologies pour créer des systèmes robustes, scalables et performants. Nous assurons l'intégration complète de vos solutions avec vos systèmes existants, garantissant une transition fluide et sans interruption. Notre accompagnement s'étend de la phase de conception jusqu'à la maintenance et l'évolution continue de vos plateformes. Nous proposons également des solutions cloud, de cybersécurité et d'optimisation pour maximiser la performance de vos infrastructures numériques.",
        en: "We design and develop customized digital and technological solutions tailored to your industry. Our team of experts masters the latest technologies to create robust, scalable and high-performance systems. We ensure complete integration of your solutions with existing systems, guaranteeing a smooth and uninterrupted transition. Our support extends from the design phase to maintenance and continuous evolution of your platforms. We also offer cloud solutions, cybersecurity and optimization to maximize the performance of your digital infrastructure."
      },
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
      icon: "💻",
      gradient: "from-blue-500 via-cyan-500 to-teal-500",
      accent: "blue"
    },
    {
      id: 2,
      title: {
        fr: "Digitalisation de Services",
        en: "Service Digitalization"
      },
      description: {
        fr: "Nous accompagnons les organisations publiques et privées dans leur transformation digitale complète. Notre expertise couvre la modernisation des processus administratifs, la création de portails citoyens et de plateformes de services en ligne. Nous développons des solutions qui réduisent les délais de traitement, améliorent la traçabilité et facilitent l'accès aux services 24/7. Nos solutions de digitalisation incluent la gestion documentaire électronique, les signatures numériques, les paiements en ligne et les systèmes de notification automatisés. Nous garantissons la conformité réglementaire et la sécurité des données sensibles tout en améliorant significativement l'expérience utilisateur.",
        en: "We support public and private organizations in their complete digital transformation. Our expertise covers the modernization of administrative processes, creation of citizen portals and online service platforms. We develop solutions that reduce processing times, improve traceability and facilitate 24/7 access to services. Our digitalization solutions include electronic document management, digital signatures, online payments and automated notification systems. We guarantee regulatory compliance and security of sensitive data while significantly improving user experience."
      },
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      icon: "🔄",
      gradient: "from-purple-500 via-pink-500 to-rose-500",
      accent: "purple"
    },
    {
      id: 3,
      title: {
        fr: "Plateformes de Jeux et Divertissements",
        en: "Gaming and Entertainment Platforms"
      },
      description: {
        fr: "Nous créons des plateformes de jeux et de divertissements numériques innovantes, disponibles sur web et mobile, offrant une expérience utilisateur immersive et engageante. Nos solutions incluent des jeux multijoueurs en temps réel, des systèmes de récompenses et de progression, ainsi que des mécaniques de gamification avancées. Nous développons des architectures robustes capables de gérer des milliers d'utilisateurs simultanés avec une latence minimale. Notre expertise couvre également l'intégration de systèmes de paiement sécurisés, la gestion de communautés de joueurs et l'analyse comportementale. Nous assurons la maintenance continue, les mises à jour régulières et l'ajout de nouvelles fonctionnalités pour maintenir l'engagement des utilisateurs.",
        en: "We create innovative digital gaming and entertainment platforms, available on web and mobile, offering an immersive and engaging user experience. Our solutions include real-time multiplayer games, reward and progression systems, as well as advanced gamification mechanics. We develop robust architectures capable of handling thousands of simultaneous users with minimal latency. Our expertise also covers the integration of secure payment systems, player community management and behavioral analytics. We ensure continuous maintenance, regular updates and addition of new features to maintain user engagement."
      },
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop",
      icon: "🎮",
      gradient: "from-orange-500 via-red-500 to-pink-500",
      accent: "orange"
    },
    {
      id: 4,
      title: {
        fr: "Services USSD, Web et Applications Mobiles",
        en: "USSD, Web and Mobile Application Services"
      },
      description: {
        fr: "Nous développons des services USSD accessibles depuis n'importe quel téléphone mobile, même sans connexion internet, permettant à vos clients d'accéder à vos services via des codes courts simples. Nos applications web sont conçues pour être responsives, rapides et optimisées pour tous les navigateurs et appareils. Nous créons également des applications mobiles natives (iOS et Android) et cross-platform offrant des performances optimales et une expérience utilisateur fluide. Nos solutions incluent l'intégration avec les systèmes de paiement mobile, les notifications push, la géolocalisation et l'analyse d'usage. Nous garantissons la sécurité des transactions, la protection des données personnelles et la conformité aux standards internationaux de développement mobile.",
        en: "We develop USSD services accessible from any mobile phone, even without internet connection, allowing your customers to access your services via simple short codes. Our web applications are designed to be responsive, fast and optimized for all browsers and devices. We also create native (iOS and Android) and cross-platform mobile applications offering optimal performance and smooth user experience. Our solutions include integration with mobile payment systems, push notifications, geolocation and usage analytics. We guarantee transaction security, personal data protection and compliance with international mobile development standards."
      },
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
      icon: "📱",
      gradient: "from-green-500 via-emerald-500 to-teal-500",
      accent: "green"
    },
    {
      id: 5,
      title: {
        fr: "Produits de Loterie et Jeux sous Licence",
        en: "Licensed Lottery and Gaming Products"
      },
      description: {
        fr: "Nous commercialisons et gérons techniquement des produits de loterie et de jeux sous licence, en respectant strictement les réglementations en vigueur. Notre infrastructure sécurisée garantit l'intégrité des tirages, la traçabilité complète des transactions et la protection contre toute fraude. Nous développons des systèmes de gestion de tickets, de validation en temps réel et de distribution des gains automatisés. Notre plateforme supporte différents types de jeux : loteries instantanées, jeux à gratter, paris sportifs et jeux de casino en ligne. Nous assurons la disponibilité 24/7 de nos services, la gestion des paiements sécurisés et le support client multilingue. Notre expertise technique couvre également l'intégration avec les réseaux de distribution, les systèmes de point de vente et les partenaires financiers.",
        en: "We market and technically manage licensed lottery and gaming products, strictly complying with current regulations. Our secure infrastructure guarantees the integrity of draws, complete transaction traceability and protection against fraud. We develop ticket management systems, real-time validation and automated prize distribution. Our platform supports different types of games: instant lotteries, scratch games, sports betting and online casino games. We ensure 24/7 service availability, secure payment management and multilingual customer support. Our technical expertise also covers integration with distribution networks, point-of-sale systems and financial partners."
      },
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop",
      icon: "🎲",
      gradient: "from-yellow-500 via-amber-500 to-orange-500",
      accent: "yellow"
    },
    {
      id: 6,
      title: {
        fr: "Conseil en Stratégie Digitale",
        en: "Digital Strategy Consulting"
      },
      description: {
        fr: "Nous offrons des services de conseil stratégique pour optimiser votre présence numérique et maximiser vos revenus. Notre équipe analyse votre marché, vos concurrents et votre positionnement pour élaborer une stratégie digitale sur mesure. Nous accompagnons la mise en place de campagnes marketing digitales efficaces, incluant le référencement SEO/SEM, les réseaux sociaux, l'email marketing et la publicité en ligne. Nous développons des stratégies de monétisation adaptées à votre modèle d'affaires : abonnements, publicité, commissions, marketplace ou freemium. Nous fournissons également des analyses de performance, des rapports détaillés et des recommandations d'optimisation continue. Notre objectif est de transformer votre présence digitale en véritable moteur de croissance et de rentabilité.",
        en: "We offer strategic consulting services to optimize your digital presence and maximize your revenue. Our team analyzes your market, competitors and positioning to develop a customized digital strategy. We support the implementation of effective digital marketing campaigns, including SEO/SEM optimization, social media, email marketing and online advertising. We develop monetization strategies adapted to your business model: subscriptions, advertising, commissions, marketplace or freemium. We also provide performance analytics, detailed reports and continuous optimization recommendations. Our goal is to transform your digital presence into a true engine of growth and profitability."
      },
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
      icon: "📊",
      gradient: "from-indigo-500 via-blue-500 to-cyan-500",
      accent: "indigo"
    },
    {
      id: 7,
      title: {
        fr: "Opérations Commerciales et Financières",
        en: "Commercial and Financial Operations"
      },
      description: {
        fr: "Nous gérons toutes les opérations commerciales et financières nécessaires au développement de nos activités et de celles de nos partenaires. Notre expertise couvre la gestion de projets complexes, les négociations contractuelles, la structuration financière et la recherche de financements. Nous accompagnons les entreprises dans leurs opérations industrielles, la gestion de leurs actifs mobiliers et immobiliers, ainsi que dans leurs investissements stratégiques. Nous proposons également des services de conseil en gestion d'entreprise, en optimisation fiscale et en conformité réglementaire. Notre réseau de partenaires nous permet d'offrir des solutions complètes pour faciliter les transactions commerciales, les acquisitions et les développements d'activités. Nous agissons comme un véritable partenaire stratégique pour accompagner la croissance et le développement durable de nos clients.",
        en: "We manage all commercial and financial operations necessary for the development of our activities and those of our partners. Our expertise covers complex project management, contract negotiations, financial structuring and fundraising. We support companies in their industrial operations, management of their movable and real estate assets, as well as in their strategic investments. We also offer business management consulting services, tax optimization and regulatory compliance. Our partner network allows us to offer complete solutions to facilitate commercial transactions, acquisitions and business development. We act as a true strategic partner to support the sustainable growth and development of our clients."
      },
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop",
      icon: "💼",
      gradient: "from-slate-500 via-gray-500 to-zinc-500",
      accent: "slate"
    }
  ];

  return (
    <section
      id="apropos"
      className="relative min-h-screen py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-black dark:bg-gray-950 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Mesh Gradient Background */}
        <div className="absolute inset-0 bg-linear-to-br from-blue-950/30 via-purple-950/20 to-pink-950/30"></div>
        
        {/* Animated Orbs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-500/5 rounded-full blur-[150px] animate-spin-slow"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-size-[50px_50px]"></div>
        
        {/* Noise Texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjkiIG51bU9jdGF2ZXM9IjQiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjYSkiIG9wYWNpdHk9Ii4wNSIvPjwvc3ZnPg==')]"></div>
      </div>

      <div className="container mx-auto relative z-10 max-w-7xl">
        {/* Hero Header Section */}
        <div className="text-center mb-24 sm:mb-32">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 mb-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full">
            <div className="relative">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
            </div>
            <span className="text-sm font-medium text-gray-300 tracking-wider uppercase">
              {translations.title[currentLang]}
            </span>
          </div>

          {/* Main Title */}
          <h2 className="text-5xl sm:text-6xl lg:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
            <span className="block bg-linear-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              {translations.subtitle[currentLang].split(' ').slice(0, -3).join(' ')}
            </span>
            <span className="block mt-2 bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              {translations.subtitle[currentLang].split(' ').slice(-3).join(' ')}
            </span>
          </h2>

          {/* Description */}
          <div className="max-w-3xl mx-auto">
            <p className="text-xl sm:text-2xl text-gray-400 leading-relaxed mb-12">
              {translations.description[currentLang]}
            </p>

            {/* Stats Bar */}
            <div className="flex flex-wrap justify-center gap-8 sm:gap-12 pt-8 border-t border-white/10">
              <div className="text-center">
                <div className="text-5xl font-black bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  7+
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">
                  {currentLang === "fr" ? "Expertises" : "Expertise Areas"}
                </div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  100%
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">
                  {currentLang === "fr" ? "Sur Mesure" : "Custom"}
                </div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black bg-linear-to-r from-pink-400 to-red-400 bg-clip-text text-transparent mb-2">
                  ∞
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">
                  {currentLang === "fr" ? "Innovation" : "Innovation"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Activities Section */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
            <h3 className="text-3xl sm:text-4xl font-bold text-white whitespace-nowrap">
              {translations.activitiesTitle[currentLang]}
            </h3>
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
          </div>

          {/* Activities Grid - Alternating Layout */}
          <div className="space-y-8 lg:space-y-12">
            {activities.map((activity, index) => {
              const isEven = index % 2 === 0;
              const isHovered = hoveredCard === activity.id;
              
              return (
                <div
                  key={activity.id}
                  className={`group relative flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-6 lg:gap-8 items-center`}
                  onMouseEnter={() => setHoveredCard(activity.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Image Section */}
                  <div className={`relative w-full lg:w-1/2 h-[300px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden ${isHovered ? 'scale-[1.02]' : 'scale-100'} transition-all duration-500`}>
                    <Image
                      src={activity.image}
                      alt={activity.title[currentLang]}
                      fill
                      className={`object-cover transition-all duration-700 ${isHovered ? 'scale-110 brightness-110' : 'scale-100 brightness-90'}`}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-linear-to-r ${activity.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                    
                    {/* Corner Accent */}
                    <div className={`absolute top-0 ${isEven ? 'left-0' : 'right-0'} w-32 h-32 bg-linear-to-br ${activity.gradient} opacity-20 blur-3xl`}></div>
                    
                    {/* Icon Badge */}
                    <div className={`absolute ${isEven ? 'top-6 left-6' : 'top-6 right-6'} w-20 h-20 bg-black/50 backdrop-blur-xl rounded-2xl flex items-center justify-center text-4xl border border-white/10 transform transition-all duration-500 ${isHovered ? 'scale-110 rotate-12' : 'scale-100 rotate-0'}`}>
                      {activity.icon}
                    </div>

                    {/* Number Badge */}
                    <div className={`absolute ${isEven ? 'bottom-6 right-6' : 'bottom-6 left-6'} w-16 h-16 bg-black/70 backdrop-blur-xl rounded-xl flex items-center justify-center text-2xl font-black text-white border border-white/20`}>
                      {activity.id}
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className={`w-full lg:w-1/2 space-y-6 ${isEven ? 'lg:pr-8' : 'lg:pl-8'}`}>
                    <div className="space-y-5">
                      <div className={`inline-block px-4 py-1.5 bg-linear-to-r ${activity.gradient} rounded-full text-white text-xs font-bold uppercase tracking-wider`}>
                        {currentLang === "fr" ? "Domaine" : "Domain"} {activity.id}
                      </div>
                      
                      <h4 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                        {activity.title[currentLang]}
                      </h4>
                      
                      <p className="text-base sm:text-lg text-gray-400 leading-relaxed tracking-wide">
                        {activity.description[currentLang]}
                      </p>
                    </div>
                  </div>

                  {/* Connecting Line (Desktop Only) */}
                  {index < activities.length - 1 && (
                    <div className="hidden lg:block absolute left-1/2 top-full w-px h-12 bg-linear-to-b from-white/20 to-transparent -translate-x-1/2"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        
      </div>
      
    </section>
  );
}
