export default function About() {
  return (
    <section
      id="apropos"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-black"
    >
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            À Propos de JackoTech
          </h2>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            <strong>JackoTech</strong> est une société spécialisée dans la
            conception, le développement, l'intégration et la gestion de
            solutions numériques et technologiques innovantes.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            Nous opérons tant au <strong>Burkina Faso</strong> qu'à
            l'étranger, offrant une gamme complète de services pour répondre
            aux besoins croissants de digitalisation des entreprises et des
            institutions publiques.
          </p>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md mb-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Notre Mission
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Accompagner nos clients dans leur transformation digitale en
              proposant des solutions technologiques de pointe, des plateformes
              de divertissement innovantes et des services de conseil stratégique
              pour maximiser leur présence et leur impact numérique.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Notre Vision
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Être le partenaire de référence en matière de solutions
              numériques et technologiques en Afrique de l'Ouest, en
              contribuant activement à la digitalisation des services et au
              développement de l'écosystème numérique régional.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

