"use client";

import Image from "next/image";
import { useState, useEffect, startTransition } from "react";

const JeuxLoterie = () => {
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
      fr: "Jeux & Loterie",
      en: "Games & Lottery"
    },
    subtitle: {
      fr: "Solutions de Jeux et Loterie Innovantes",
      en: "Innovative Gaming and Lottery Solutions"
    },
    description: {
      fr: "Nous commercialisons et gérons techniquement des produits de loterie et de jeux sous licence, en respectant strictement les réglementations en vigueur. Notre infrastructure sécurisée garantit l'intégrité des tirages, la traçabilité complète des transactions et la protection contre toute fraude.",
      en: "We market and technically manage licensed lottery and gaming products, strictly complying with current regulations. Our secure infrastructure guarantees the integrity of draws, complete transaction traceability and protection against fraud."
    },
    productsTitle: {
      fr: "Nos Produits de Jeux",
      en: "Our Gaming Products"
    },
    featuresTitle: {
      fr: "Fonctionnalités Clés",
      en: "Key Features"
    },
    technologyTitle: {
      fr: "Technologie & Sécurité",
      en: "Technology & Security"
    },
    distributionTitle: {
      fr: "Réseau de Distribution",
      en: "Distribution Network"
    },
    statsTitle: {
      fr: "Nos Performances",
      en: "Our Performance"
    },
    ctaTitle: {
      fr: "Rejoignez Notre Réseau",
      en: "Join Our Network"
    },
    ctaDescription: {
      fr: "Devenez partenaire distributeur ou intégrez nos solutions de jeux",
      en: "Become a distribution partner or integrate our gaming solutions"
    },
    ctaButton: {
      fr: "Nous Contacter",
      en: "Contact Us"
    }
  };

  const gameProducts = [
    {
      id: 1,
      title: {
        fr: "Loterie Instantanée",
        en: "Instant Lottery"
      },
      description: {
        fr: "Jeux à gratter et tickets instantanés avec validation en temps réel. Système de distribution automatisé avec génération sécurisée de tickets uniques. Support de multiples formats et designs attractifs pour maximiser l'engagement des joueurs.",
        en: "Scratch games and instant tickets with real-time validation. Automated distribution system with secure generation of unique tickets. Support for multiple formats and attractive designs to maximize player engagement."
      },
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop",
      icon: "🎫",
      gradient: "from-yellow-500 via-amber-500 to-orange-500",
      features: {
        fr: ["Validation instantanée", "Génération sécurisée", "Multi-formats", "Designs attractifs"],
        en: ["Instant validation", "Secure generation", "Multi-formats", "Attractive designs"]
      }
    },
    {
      id: 2,
      title: {
        fr: "Loterie Traditionnelle",
        en: "Traditional Lottery"
      },
      description: {
        fr: "Tirages hebdomadaires et mensuels avec système de numérotation sécurisé. Plateforme complète de gestion des tirages en direct avec diffusion en streaming. Système de vérification automatique des gains et distribution des prix automatisée.",
        en: "Weekly and monthly draws with secure numbering system. Complete live draw management platform with streaming broadcast. Automatic prize verification system and automated prize distribution."
      },
      image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=800&h=600&fit=crop",
      icon: "🎲",
      gradient: "from-blue-500 via-indigo-500 to-purple-500",
      features: {
        fr: ["Tirages en direct", "Numérotation sécurisée", "Vérification automatique", "Distribution automatisée"],
        en: ["Live draws", "Secure numbering", "Automatic verification", "Automated distribution"]
      }
    },
    {
      id: 3,
      title: {
        fr: "Paris Sportifs",
        en: "Sports Betting"
      },
      description: {
        fr: "Plateforme complète de paris sportifs avec cotes en temps réel et multiples sports supportés. Système de gestion des mises avec limites configurables. Intégration avec les données sportives en direct pour des résultats instantanés et précis.",
        en: "Complete sports betting platform with real-time odds and multiple supported sports. Betting management system with configurable limits. Integration with live sports data for instant and accurate results."
      },
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop",
      icon: "⚽",
      gradient: "from-green-500 via-emerald-500 to-teal-500",
      features: {
        fr: ["Cotes en temps réel", "Multi-sports", "Gestion des mises", "Résultats instantanés"],
        en: ["Real-time odds", "Multi-sports", "Bet management", "Instant results"]
      }
    },
    {
      id: 4,
      title: {
        fr: "Jeux de Casino en Ligne",
        en: "Online Casino Games"
      },
      description: {
        fr: "Collection complète de jeux de casino : machines à sous, blackjack, roulette, poker et bien plus. Interface utilisateur immersive avec graphismes haute qualité. Système de jackpot progressif et tournois réguliers pour maintenir l'engagement.",
        en: "Complete collection of casino games: slots, blackjack, roulette, poker and more. Immersive user interface with high-quality graphics. Progressive jackpot system and regular tournaments to maintain engagement."
      },
      image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=800&h=600&fit=crop",
      icon: "🎰",
      gradient: "from-pink-500 via-rose-500 to-red-500",
      features: {
        fr: ["Collection complète", "Graphismes HD", "Jackpot progressif", "Tournois réguliers"],
        en: ["Complete collection", "HD graphics", "Progressive jackpot", "Regular tournaments"]
      }
    },
    {
      id: 5,
      title: {
        fr: "Jeux de Loterie Mobile",
        en: "Mobile Lottery Games"
      },
      description: {
        fr: "Applications mobiles natives pour iOS et Android permettant de jouer depuis n'importe où. Notifications push pour les tirages et résultats. Système de paiement mobile intégré avec support de multiples méthodes de paiement locales et internationales.",
        en: "Native mobile applications for iOS and Android allowing play from anywhere. Push notifications for draws and results. Integrated mobile payment system with support for multiple local and international payment methods."
      },
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
      icon: "📱",
      gradient: "from-cyan-500 via-blue-500 to-indigo-500",
      features: {
        fr: ["Apps natives", "Notifications push", "Paiement mobile", "Multi-plateformes"],
        en: ["Native apps", "Push notifications", "Mobile payment", "Multi-platform"]
      }
    }
  ];

  const keyFeatures = [
    {
      id: 1,
      title: {
        fr: "Sécurité Maximale",
        en: "Maximum Security"
      },
      description: {
        fr: "Chiffrement de niveau bancaire, authentification multi-facteurs et audits de sécurité réguliers pour protéger toutes les transactions et données sensibles.",
        en: "Bank-level encryption, multi-factor authentication and regular security audits to protect all transactions and sensitive data."
      },
      icon: "🔒",
      gradient: "from-red-500 to-pink-500"
    },
    {
      id: 2,
      title: {
        fr: "Conformité Réglementaire",
        en: "Regulatory Compliance"
      },
      description: {
        fr: "Respect strict de toutes les réglementations locales et internationales en matière de jeux d'argent. Certification et licences à jour pour garantir la légalité de nos opérations.",
        en: "Strict compliance with all local and international gambling regulations. Up-to-date certifications and licenses to guarantee the legality of our operations."
      },
      icon: "✅",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      id: 3,
      title: {
        fr: "Disponibilité 24/7",
        en: "24/7 Availability"
      },
      description: {
        fr: "Infrastructure haute disponibilité avec redondance complète garantissant un uptime de 99.9%. Support technique disponible en permanence pour résoudre rapidement tout problème.",
        en: "High availability infrastructure with complete redundancy guaranteeing 99.9% uptime. Technical support available permanently to quickly resolve any issues."
      },
      icon: "⏰",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      id: 4,
      title: {
        fr: "Traçabilité Complète",
        en: "Complete Traceability"
      },
      description: {
        fr: "Système d'audit complet enregistrant chaque transaction, tirage et paiement. Rapports détaillés et analytics en temps réel pour une transparence totale.",
        en: "Complete audit system recording every transaction, draw and payment. Detailed reports and real-time analytics for total transparency."
      },
      icon: "📊",
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      id: 5,
      title: {
        fr: "Gestion Automatisée",
        en: "Automated Management"
      },
      description: {
        fr: "Automatisation complète des processus de tirage, validation et distribution des gains. Réduction des erreurs humaines et augmentation de l'efficacité opérationnelle.",
        en: "Complete automation of draw, validation and prize distribution processes. Reduction of human errors and increase in operational efficiency."
      },
      icon: "🤖",
      gradient: "from-orange-500 to-yellow-500"
    },
    {
      id: 6,
      title: {
        fr: "Support Multilingue",
        en: "Multilingual Support"
      },
      description: {
        fr: "Interface et support client disponibles en plusieurs langues pour servir une clientèle internationale. Documentation complète traduite dans les principales langues.",
        en: "Interface and customer support available in multiple languages to serve an international clientele. Complete documentation translated into major languages."
      },
      icon: "🌍",
      gradient: "from-teal-500 to-green-500"
    }
  ];

  const technologyFeatures = [
    {
      id: 1,
      title: {
        fr: "Architecture Cloud Scalable",
        en: "Scalable Cloud Architecture"
      },
      description: {
        fr: "Infrastructure cloud moderne capable de gérer des millions de transactions simultanées avec une latence minimale. Auto-scaling automatique selon la charge.",
        en: "Modern cloud infrastructure capable of handling millions of simultaneous transactions with minimal latency. Automatic auto-scaling based on load."
      },
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop"
    },
    {
      id: 2,
      title: {
        fr: "Blockchain pour Transparence",
        en: "Blockchain for Transparency"
      },
      description: {
        fr: "Utilisation de la technologie blockchain pour garantir l'intégrité et la transparence des tirages. Chaque transaction est enregistrée de manière immuable et vérifiable.",
        en: "Use of blockchain technology to guarantee the integrity and transparency of draws. Each transaction is recorded in an immutable and verifiable manner."
      },
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop"
    },
    {
      id: 3,
      title: {
        fr: "Intelligence Artificielle",
        en: "Artificial Intelligence"
      },
      description: {
        fr: "Algorithmes d'IA pour la détection de fraudes en temps réel, l'analyse comportementale des joueurs et l'optimisation des cotes pour les paris sportifs.",
        en: "AI algorithms for real-time fraud detection, player behavioral analysis and odds optimization for sports betting."
      },
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop"
    },
    {
      id: 4,
      title: {
        fr: "API RESTful Complète",
        en: "Complete RESTful API"
      },
      description: {
        fr: "API complète et documentée permettant l'intégration facile avec les systèmes existants. Support de webhooks pour les notifications en temps réel.",
        en: "Complete and documented API allowing easy integration with existing systems. Webhook support for real-time notifications."
      },
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop"
    }
  ];

  const distributionChannels = [
    {
      id: 1,
      title: {
        fr: "Points de Vente Physiques",
        en: "Physical Points of Sale"
      },
      description: {
        fr: "Réseau étendu de points de vente équipés de terminaux sécurisés pour la vente de tickets et la validation des gains. Formation complète du personnel et support technique dédié.",
        en: "Extensive network of points of sale equipped with secure terminals for ticket sales and prize validation. Complete staff training and dedicated technical support."
      },
      icon: "🏪",
      count: {
        fr: "500+ Points de vente",
        en: "500+ Points of sale"
      }
    },
    {
      id: 2,
      title: {
        fr: "Plateforme Web",
        en: "Web Platform"
      },
      description: {
        fr: "Site web responsive et optimisé permettant l'achat de tickets et la participation aux jeux depuis n'importe quel navigateur. Interface intuitive et sécurisée.",
        en: "Responsive and optimized website allowing ticket purchase and game participation from any browser. Intuitive and secure interface."
      },
      icon: "💻",
      count: {
        fr: "100% Accessible",
        en: "100% Accessible"
      }
    },
    {
      id: 3,
      title: {
        fr: "Applications Mobiles",
        en: "Mobile Applications"
      },
      description: {
        fr: "Applications natives iOS et Android avec toutes les fonctionnalités disponibles. Téléchargement gratuit depuis les stores officiels avec processus d'inscription simplifié.",
        en: "Native iOS and Android applications with all available features. Free download from official stores with simplified registration process."
      },
      icon: "📱",
      count: {
        fr: "iOS & Android",
        en: "iOS & Android"
      }
    },
    {
      id: 4,
      title: {
        fr: "Services USSD",
        en: "USSD Services"
      },
      description: {
        fr: "Accès via codes USSD pour les utilisateurs sans smartphone ou connexion internet. Service disponible sur tous les opérateurs mobiles locaux.",
        en: "Access via USSD codes for users without smartphones or internet connection. Service available on all local mobile operators."
      },
      icon: "📞",
      count: {
        fr: "Tous opérateurs",
        en: "All operators"
      }
    }
  ];

  const stats = [
    {
      value: "1M+",
      label: {
        fr: "Joueurs Actifs",
        en: "Active Players"
      },
      gradient: "from-blue-400 to-cyan-400"
    },
    {
      value: "99.9%",
      label: {
        fr: "Disponibilité",
        en: "Uptime"
      },
      gradient: "from-green-400 to-emerald-400"
    },
    {
      value: "24/7",
      label: {
        fr: "Support Client",
        en: "Customer Support"
      },
      gradient: "from-purple-400 to-pink-400"
    },
    {
      value: "500+",
      label: {
        fr: "Points de Vente",
        en: "Points of Sale"
      },
      gradient: "from-orange-400 to-red-400"
    }
  ];

  return (
    <section
      id="jeux-loterie"
      className="relative min-h-screen py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-black dark:bg-gray-950 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-yellow-950/30 via-orange-950/20 to-red-950/30"></div>
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-500/5 rounded-full blur-[150px] animate-spin-slow"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-size-[50px_50px]"></div>
      </div>

      <div className="container mx-auto relative z-10 max-w-7xl">
        {/* Hero Section */}
        <div className="text-center mb-24 sm:mb-32">
          <div className="inline-flex items-center gap-3 px-6 py-3 mb-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full">
            <div className="relative">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-500"></span>
            </div>
            <span className="text-sm font-medium text-gray-300 tracking-wider uppercase">
              {translations.title[currentLang]}
            </span>
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
            <span className="block bg-linear-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              {translations.subtitle[currentLang].split(' ').slice(0, -2).join(' ')}
            </span>
            <span className="block mt-2 bg-linear-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              {translations.subtitle[currentLang].split(' ').slice(-2).join(' ')}
            </span>
          </h2>

          <div className="max-w-3xl mx-auto">
            <p className="text-xl sm:text-2xl text-gray-400 leading-relaxed mb-12">
              {translations.description[currentLang]}
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105"
            >
              <div className={`text-4xl sm:text-5xl font-black bg-linear-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">
                {stat.label[currentLang]}
              </div>
            </div>
          ))}
        </div>

        {/* Game Products Section */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
            <h3 className="text-3xl sm:text-4xl font-bold text-white whitespace-nowrap">
              {translations.productsTitle[currentLang]}
            </h3>
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gameProducts.map((product) => {
              const isHovered = hoveredCard === product.id;
              return (
                <div
                  key={product.id}
                  className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-500 hover:scale-[1.02]"
                  onMouseEnter={() => setHoveredCard(product.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.title[currentLang]}
                      fill
                      className={`object-cover transition-all duration-700 ${isHovered ? 'scale-110 brightness-110' : 'scale-100 brightness-90'}`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className={`absolute inset-0 bg-linear-to-r ${product.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                    <div className={`absolute top-4 left-4 w-16 h-16 bg-black/50 backdrop-blur-xl rounded-xl flex items-center justify-center text-3xl border border-white/10`}>
                      {product.icon}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h4 className="text-2xl font-bold text-white mb-3">
                      {product.title[currentLang]}
                    </h4>
                    <p className="text-gray-400 mb-4 leading-relaxed">
                      {product.description[currentLang]}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.features[currentLang].map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300 border border-white/10"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

       

        

        {/* Distribution Network Section */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
            <h3 className="text-3xl sm:text-4xl font-bold text-white whitespace-nowrap">
              {translations.distributionTitle[currentLang]}
            </h3>
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {distributionChannels.map((channel) => (
              <div
                key={channel.id}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105 group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {channel.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-2">
                  {channel.title[currentLang]}
                </h4>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {channel.description[currentLang]}
                </p>
                <div className="text-yellow-400 font-semibold text-sm">
                  {channel.count[currentLang]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12">
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {translations.ctaTitle[currentLang]}
          </h3>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            {translations.ctaDescription[currentLang]}
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-linear-to-r from-yellow-600 via-orange-600 to-red-600 text-white rounded-xl font-bold text-lg hover:from-yellow-700 hover:via-orange-700 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-yellow-500/50 hover:scale-110 active:scale-95"
          >
            {translations.ctaButton[currentLang]}
          </a>
        </div>
      </div>
    </section>
  );
};

export default JeuxLoterie;