"use client";

import Image from "next/image";
import { useState, useEffect, startTransition } from "react";

const Digitalisation = () => {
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
      fr: "Digitalisation de Services",
      en: "Service Digitalization"
    },
    subtitle: {
      fr: "Transformation Numérique Complète",
      en: "Complete Digital Transformation"
    },
    description: {
      fr: "Nous accompagnons les organisations publiques et privées dans leur transformation digitale complète. Notre expertise couvre la modernisation des processus administratifs, la création de portails citoyens et de plateformes de services en ligne.",
      en: "We support public and private organizations in their complete digital transformation. Our expertise covers the modernization of administrative processes, creation of citizen portals and online service platforms."
    },
    benefitsTitle: {
      fr: "Avantages de la Digitalisation",
      en: "Benefits of Digitalization"
    },
    servicesTitle: {
      fr: "Nos Services de Digitalisation",
      en: "Our Digitalization Services"
    },
    processTitle: {
      fr: "Notre Processus",
      en: "Our Process"
    },
    ctaTitle: {
      fr: "Prêt à Digitaliser Votre Organisation?",
      en: "Ready to Digitalize Your Organization?"
    },
    ctaDescription: {
      fr: "Contactez-nous pour discuter de votre projet de transformation digitale",
      en: "Contact us to discuss your digital transformation project"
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
        fr: "Réduction des Délais",
        en: "Reduced Processing Times"
      },
      description: {
        fr: "Automatisation des processus permettant de réduire les délais de traitement de 70% en moyenne",
        en: "Process automation reducing processing times by an average of 70%"
      },
      icon: "⚡",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: {
        fr: "Accessibilité 24/7",
        en: "24/7 Accessibility"
      },
      description: {
        fr: "Accès aux services à tout moment, depuis n'importe où, sans contraintes horaires",
        en: "Access to services anytime, anywhere, without time constraints"
      },
      icon: "🌐",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      title: {
        fr: "Traçabilité Complète",
        en: "Complete Traceability"
      },
      description: {
        fr: "Suivi en temps réel de toutes les opérations et transactions avec historique détaillé",
        en: "Real-time tracking of all operations and transactions with detailed history"
      },
      icon: "📊",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      id: 4,
      title: {
        fr: "Réduction des Coûts",
        en: "Cost Reduction"
      },
      description: {
        fr: "Diminution significative des coûts opérationnels et administratifs jusqu'à 50%",
        en: "Significant reduction in operational and administrative costs up to 50%"
      },
      icon: "💰",
      gradient: "from-orange-500 to-red-500"
    },
    {
      id: 5,
      title: {
        fr: "Sécurité Renforcée",
        en: "Enhanced Security"
      },
      description: {
        fr: "Protection avancée des données sensibles avec chiffrement et authentification multi-facteurs",
        en: "Advanced protection of sensitive data with encryption and multi-factor authentication"
      },
      icon: "🔒",
      gradient: "from-indigo-500 to-blue-500"
    },
    {
      id: 6,
      title: {
        fr: "Expérience Utilisateur Améliorée",
        en: "Improved User Experience"
      },
      description: {
        fr: "Interfaces intuitives et modernes facilitant l'utilisation pour tous les utilisateurs",
        en: "Intuitive and modern interfaces facilitating use for all users"
      },
      icon: "✨",
      gradient: "from-pink-500 to-rose-500"
    }
  ];

  const services = [
    {
      id: 1,
      title: {
        fr: "Gestion Documentaire Électronique",
        en: "Electronic Document Management"
      },
      description: {
        fr: "Système complet de gestion, archivage et recherche de documents numériques. Centralisation de tous vos documents avec indexation intelligente, versioning automatique et accès sécurisé par rôles. Réduction de 80% du temps de recherche documentaire.",
        en: "Complete system for managing, archiving and searching digital documents. Centralization of all your documents with intelligent indexing, automatic versioning and secure role-based access. 80% reduction in document search time."
      },
      features: {
        fr: [
          "Archivage automatique et sécurisé",
          "Recherche avancée par mots-clés",
          "Gestion des versions et historique",
          "Accès contrôlé par permissions"
        ],
        en: [
          "Automatic and secure archiving",
          "Advanced keyword search",
          "Version management and history",
          "Permission-controlled access"
        ]
      },
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
      gradient: "from-blue-500 via-cyan-500 to-teal-500",
      icon: "📄"
    },
    {
      id: 2,
      title: {
        fr: "Portails Citoyens et Services en Ligne",
        en: "Citizen Portals and Online Services"
      },
      description: {
        fr: "Plateformes web modernes permettant aux citoyens d'accéder à tous les services administratifs en ligne. Inscription simplifiée, suivi des dossiers en temps réel, notifications automatiques et paiements sécurisés intégrés.",
        en: "Modern web platforms allowing citizens to access all administrative services online. Simplified registration, real-time file tracking, automatic notifications and integrated secure payments."
      },
      features: {
        fr: [
          "Inscription et authentification simplifiées",
          "Suivi des dossiers en temps réel",
          "Notifications par email et SMS",
          "Paiements en ligne sécurisés"
        ],
        en: [
          "Simplified registration and authentication",
          "Real-time file tracking",
          "Email and SMS notifications",
          "Secure online payments"
        ]
      },
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      gradient: "from-purple-500 via-pink-500 to-rose-500",
      icon: "🌍"
    },
    {
      id: 3,
      title: {
        fr: "Signatures Numériques et Authentification",
        en: "Digital Signatures and Authentication"
      },
      description: {
        fr: "Solutions de signature électronique certifiées et conformes aux standards internationaux. Authentification multi-facteurs, certificats numériques et validation légale des documents signés.",
        en: "Certified electronic signature solutions compliant with international standards. Multi-factor authentication, digital certificates and legal validation of signed documents."
      },
      features: {
        fr: [
          "Signatures électroniques certifiées",
          "Authentification multi-facteurs",
          "Certificats numériques",
          "Validation légale garantie"
        ],
        en: [
          "Certified electronic signatures",
          "Multi-factor authentication",
          "Digital certificates",
          "Guaranteed legal validation"
        ]
      },
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      gradient: "from-green-500 via-emerald-500 to-teal-500",
      icon: "✍️"
    },
    {
      id: 4,
      title: {
        fr: "Automatisation des Processus Métier",
        en: "Business Process Automation"
      },
      description: {
        fr: "Automatisation complète de vos workflows administratifs et opérationnels. Réduction des erreurs humaines, accélération des traitements et optimisation de la productivité de vos équipes.",
        en: "Complete automation of your administrative and operational workflows. Reduction of human errors, acceleration of processing and optimization of your teams' productivity."
      },
      features: {
        fr: [
          "Workflows automatisés personnalisés",
          "Intégration avec systèmes existants",
          "Rapports et analytics en temps réel",
          "Réduction des erreurs de 90%"
        ],
        en: [
          "Custom automated workflows",
          "Integration with existing systems",
          "Real-time reports and analytics",
          "90% error reduction"
        ]
      },
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop",
      gradient: "from-orange-500 via-red-500 to-pink-500",
      icon: "⚙️"
    },
    {
      id: 5,
      title: {
        fr: "Systèmes de Paiement en Ligne",
        en: "Online Payment Systems"
      },
      description: {
        fr: "Intégration de solutions de paiement sécurisées supportant cartes bancaires, mobile money, virements et autres méthodes de paiement locales. Conformité PCI-DSS et protection maximale des transactions.",
        en: "Integration of secure payment solutions supporting bank cards, mobile money, transfers and other local payment methods. PCI-DSS compliance and maximum transaction protection."
      },
      features: {
        fr: [
          "Multiples méthodes de paiement",
          "Sécurité PCI-DSS certifiée",
          "Gestion des remboursements",
          "Rapports financiers détaillés"
        ],
        en: [
          "Multiple payment methods",
          "PCI-DSS certified security",
          "Refund management",
          "Detailed financial reports"
        ]
      },
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop",
      gradient: "from-yellow-500 via-amber-500 to-orange-500",
      icon: "💳"
    },
    {
      id: 6,
      title: {
        fr: "Notifications et Communication Automatisées",
        en: "Automated Notifications and Communication"
      },
      description: {
        fr: "Systèmes de notification multi-canaux (SMS, Email, Push) pour informer automatiquement les utilisateurs des mises à jour, validations et événements importants. Personnalisation des messages et planification automatique.",
        en: "Multi-channel notification systems (SMS, Email, Push) to automatically inform users of updates, validations and important events. Message personalization and automatic scheduling."
      },
      features: {
        fr: [
          "Notifications SMS, Email et Push",
          "Messages personnalisables",
          "Planification automatique",
          "Suivi des envois et statistiques"
        ],
        en: [
          "SMS, Email and Push notifications",
          "Customizable messages",
          "Automatic scheduling",
          "Delivery tracking and statistics"
        ]
      },
      image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=800&h=600&fit=crop",
      gradient: "from-indigo-500 via-blue-500 to-cyan-500",
      icon: "📢"
    }
  ];

  const processSteps = [
    {
      id: 1,
      title: {
        fr: "Analyse et Audit",
        en: "Analysis and Audit"
      },
      description: {
        fr: "Évaluation complète de vos processus actuels, identification des opportunités d'amélioration et définition des objectifs de digitalisation.",
        en: "Complete evaluation of your current processes, identification of improvement opportunities and definition of digitalization objectives."
      },
      icon: "🔍"
    },
    {
      id: 2,
      title: {
        fr: "Conception et Planification",
        en: "Design and Planning"
      },
      description: {
        fr: "Conception de l'architecture technique, planification détaillée du projet et définition des spécifications fonctionnelles.",
        en: "Technical architecture design, detailed project planning and functional specifications definition."
      },
      icon: "📐"
    },
    {
      id: 3,
      title: {
        fr: "Développement et Intégration",
        en: "Development and Integration"
      },
      description: {
        fr: "Développement des solutions sur mesure, intégration avec vos systèmes existants et tests approfondis.",
        en: "Development of customized solutions, integration with your existing systems and thorough testing."
      },
      icon: "💻"
    },
    {
      id: 4,
      title: {
        fr: "Formation et Déploiement",
        en: "Training and Deployment"
      },
      description: {
        fr: "Formation complète de vos équipes, déploiement progressif et accompagnement lors de la mise en production.",
        en: "Complete training of your teams, progressive deployment and support during production launch."
      },
      icon: "🚀"
    },
    {
      id: 5,
      title: {
        fr: "Support et Évolution",
        en: "Support and Evolution"
      },
      description: {
        fr: "Support technique continu, maintenance préventive et évolution continue des solutions selon vos besoins.",
        en: "Continuous technical support, preventive maintenance and continuous evolution of solutions according to your needs."
      },
      icon: "🔄"
    }
  ];

  return (
    <section
      id="digitalisation"
      className="relative min-h-screen py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-black dark:bg-gray-950 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-blue-950/30 via-purple-950/20 to-pink-950/30"></div>
        
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-500/5 rounded-full blur-[150px] animate-spin-slow"></div>
        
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
              {translations.subtitle[currentLang].split(' ').slice(0, -2).join(' ')}
            </span>
            <span className="block mt-2 bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              {translations.subtitle[currentLang].split(' ').slice(-2).join(' ')}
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
              src="/digital1.jpg"
              alt="Digitalisation"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent flex items-end p-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {currentLang === "fr" ? "Transformation Digitale" : "Digital Transformation"}
                </h3>
                <p className="text-gray-300">
                  {currentLang === "fr" ? "Modernisez vos processus" : "Modernize your processes"}
                </p>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden group">
            <Image
              src="/digital2.webp"
              alt="Services en ligne"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent flex items-end p-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {currentLang === "fr" ? "Services en Ligne" : "Online Services"}
                </h3>
                <p className="text-gray-300">
                  {currentLang === "fr" ? "Accès 24/7 à vos services" : "24/7 access to your services"}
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

        {/* Process Section */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
            <h3 className="text-3xl sm:text-4xl font-bold text-white whitespace-nowrap">
              {translations.processTitle[currentLang]}
            </h3>
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-linear-to-b from-blue-500/50 via-purple-500/50 to-pink-500/50 -translate-x-1/2"></div>
            
            <div className="space-y-12">
              {processSteps.map((step, index) => (
                <div
                  key={step.id}
                  className={`relative flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  <div className="lg:w-1/2 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-2xl font-black text-white border-4 border-black z-10">
                        {step.id}
                      </div>
                      <h4 className="text-2xl font-bold text-white">
                        {step.title[currentLang]}
                      </h4>
                    </div>
                    <p className="text-gray-400 leading-relaxed pl-20">
                      {step.description[currentLang]}
                    </p>
                  </div>
                  
                  <div className="lg:w-1/2 flex justify-center">
                    <div className="w-24 h-24 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-4xl">
                      {step.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            {translations.ctaButton[currentLang]}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Digitalisation;