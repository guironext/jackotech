export default function Services() {
  const services = [
    {
      title: "Solutions Numériques & Technologiques",
      description:
        "Conception, développement, intégration et gestion de solutions numériques et technologiques sur mesure pour répondre à vos besoins spécifiques.",
      icon: "💻",
    },
    {
      title: "Digitalisation de Services",
      description:
        "Transformation digitale de vos services publics et privés pour améliorer l'efficacité, l'accessibilité et l'expérience utilisateur.",
      icon: "🌐",
    },
    {
      title: "Plateformes de Jeux & Divertissements",
      description:
        "Création, mise en œuvre et gestion de plateformes de jeux et de divertissements numériques en ligne et sur mobile.",
      icon: "🎮",
    },
    {
      title: "Services USSD, Web & Applications Mobiles",
      description:
        "Fourniture de services USSD, développement web et création d'applications mobiles natives et cross-platform.",
      icon: "📱",
    },
    {
      title: "Produits de Loterie & Jeux sous Licence",
      description:
        "Commercialisation et gestion technique de produits de loterie et de jeux sous licence, conformes aux réglementations en vigueur.",
      icon: "🎲",
    },
    {
      title: "Conseil en Stratégie Digitale",
      description:
        "Conseil en stratégie digitale, communication, marketing et monétisation de plateformes pour maximiser votre présence en ligne.",
      icon: "📊",
    },
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Nos Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Des solutions complètes pour tous vos besoins numériques et
            technologiques
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-800"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

