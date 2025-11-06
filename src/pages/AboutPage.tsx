import { Heart, Globe, Award, Leaf } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="relative h-[400px] md:h-[500px] flex items-center overflow-hidden mb-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/images/8b40936d-a81b-45f5-b3e2-c7806ba4b3ae.jpeg)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/40" />
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-h1 font-heading font-bold text-white mb-4">
              Notre Histoire
            </h1>
            <p className="text-body-lg text-neutral-100">
              Là où l'Océan Rencontre la Beauté
            </p>
            <p className="text-neutral-200 mt-4">
              Une quête de pureté et d'efficacité au service de votre beauté naturelle
            </p>
          </div>
        </div>
      </section>

      {/* Storytelling Long-form */}
      <section className="container mx-auto px-6 lg:px-12 mb-20">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">
          <div className="prose prose-lg">
            <h2 className="text-h3 font-heading font-semibold text-neutral-900 mb-6">
              Florence & Assia : Deux Voyageuses, Une Vision
            </h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Notre histoire commence lors d'un voyage en Asie du Sud-Est, où Florence et Assia ont découvert
              les rituels beauté ancestraux des femmes locales. Ces femmes prenaient soin de leur peau DE
              L'INTÉRIEUR, avec des ingrédients purs et simples, loin des formules complexes occidentales.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              De retour en France, le choc fut brutal. Le marché du collagène était saturé de produits avec
              des listes d'ingrédients incompréhensibles, des additifs inutiles, des flacons en plastique
              sans âme, et des promesses marketing vides.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              "Pourquoi personne n'a créé le collagène qu'on rêve de prendre ?" se sont-elles demandées.
              Un produit qui marie pureté marine, exigence scientifique, élégance intemporelle et
              conscience environnementale.
            </p>
            <p className="text-primary-600 font-semibold text-lg">
              BIONOMIA est né de cette frustration transformée en action. Une marque qui refuse les
              compromis et célèbre l'essentiel.
            </p>
          </div>

          <div>
            <img
              src="/images/8b40936d-a81b-45f5-b3e2-c7806ba4b3ae.jpeg"
              alt="Florence & Assia"
              className="rounded-lg shadow-card w-full mb-6"
            />
            <blockquote className="border-l-4 border-primary-500 pl-6 italic text-neutral-700">
              "Nous voulions créer le produit que nous aurions aimé trouver : pur, efficace, beau, éthique.
              Sans compromis. BIONOMIA, c'est notre engagement envers vous et la planète."
              <footer className="mt-4 font-medium text-neutral-900">— Florence & Assia, Fondatrices</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Section Vidéo Sérénité */}
      <section className="container mx-auto px-6 lg:px-12 mb-20">
        <div className="max-w-4xl mx-auto card-premium text-center">
          <h2 className="text-h3 font-heading font-semibold text-neutral-900 mb-4">
            La Philosophie Bionomia
          </h2>
          <p className="text-neutral-600 mb-6 text-lg">
            Une routine beauté naturelle qui inspire sérénité et confiance
          </p>
          <div className="relative rounded-lg overflow-hidden bg-neutral-900 aspect-video">
            <video
              controls
              playsInline
              className="w-full h-full"
              poster="/images/8b40936d-a81b-45f5-b3e2-c7806ba4b3ae.jpeg"
            >
              <source src="/videos/A61A8136-272B-46E4-8A57-71205F235B3F-video.mp4" type="video/mp4" />
              Votre navigateur ne supporte pas la lecture vidéo.
            </video>
          </div>
          <p className="text-sm text-neutral-500 mt-4">
            Découvrez notre approche holistique de la beauté : simplicité, pureté et bien-être
          </p>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-16 bg-neutral-100">
        <div className="container mx-auto px-6 lg:px-12">
          <h2 className="text-h2 font-heading font-semibold text-center text-neutral-900 mb-12">
            Nos Valeurs
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Award,
                title: 'Qualité Sans Compromis',
                description:
                  'Chaque ingrédient est sélectionné pour son efficacité prouvée. Collagène marin Type I peptides <5000 Da, certifications GMP et ISO 22000. La qualité avant tout.',
              },
              {
                icon: Heart,
                title: 'Transparence Totale',
                description:
                  'Zéro additif caché, zéro greenwashing. Ce qui est sur l\'étiquette est dans le flacon. Nous partageons nos certifications et sources avec fierté.',
              },
              {
                icon: Leaf,
                title: 'Engagement Durable',
                description:
                  'Collagène MSC certifié (pêche durable), flacon verre ambré 100% recyclable, énergie 100% renouvelable. Beauté et conscience environnementale.',
              },
            ].map((value, idx) => (
              <div key={idx} className="card-premium text-center">
                <value.icon className="mx-auto mb-4 text-primary-500" size={48} />
                <h3 className="text-xl font-heading font-semibold text-neutral-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-12">
          <h2 className="text-h2 font-heading font-semibold text-center text-neutral-900 mb-12">
            Nos Certifications
          </h2>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              {
                name: 'GMP UK',
                full: 'Good Manufacturing Practice',
                description: 'Fabrication pharmaceutique contrôlée. Traçabilité totale de la production.',
              },
              {
                name: 'ISO 22000',
                full: 'Sécurité des Denrées Alimentaires',
                description: 'Norme internationale de sécurité alimentaire. Processus rigoureux.',
              },
              {
                name: 'MSC',
                full: 'Marine Stewardship Council',
                description: 'Pêche durable certifiée. Protection des océans et écosystèmes marins.',
              },
              {
                name: 'Halal',
                full: 'Certification Halal',
                description: 'Conforme aux principes islamiques. Produit pur et éthique.',
              },
            ].map((cert, idx) => (
              <div key={idx} className="bg-neutral-100 rounded-lg p-6 text-center hover:shadow-card transition-all">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-primary-500" size={32} />
                </div>
                <h3 className="text-lg font-heading font-semibold text-neutral-900 mb-2">
                  {cert.name}
                </h3>
                <p className="text-xs text-primary-600 font-medium mb-2">{cert.full}</p>
                <p className="text-sm text-neutral-600 leading-relaxed">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-violet-gold text-white">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-h2 font-heading font-bold mb-4">
            Rejoignez la Communauté Bionomia
          </h2>
          <p className="text-body-lg mb-8 max-w-2xl mx-auto opacity-95">
            2487 femmes ont déjà choisi la beauté naturelle et consciente.
          </p>
          <a
            href="https://www.amazon.fr/dp/B0FM4F1B4R"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-white text-primary-500 font-medium rounded-sm hover:bg-neutral-50 transition-colors"
          >
            Découvrir Beauty Collagen
          </a>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
