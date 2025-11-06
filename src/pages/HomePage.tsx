import { Link } from 'react-router-dom';
import { Star, Check, Sparkles, Heart, Zap, Shield } from 'lucide-react';
import TrustBar from '../components/ui/TrustBar';
import VideoPlayer from '../components/VideoPlayer';

const HomePage = () => {
  const testimonials = [
    {
      name: 'Marie D.',
      age: 42,
      rating: 5,
      text: 'Après 4 semaines d\'utilisation, ma peau paraît plus ferme et plus lisse. Je suis satisfaite de ce produit !',  
      verified: true,
    },
    {
      name: 'Sophie L.',
      age: 38,
      rating: 5,
      text: 'Je constate une amélioration de l\'apparence de mes cheveux. Produit de qualité avec une formule propre.',
      verified: true,
    },
    {
      name: 'Isabelle M.',
      age: 45,
      rating: 5,
      text: 'Résultats incroyables sur ma peau ! Plus ferme, plus lisse. J\'ai même arrêté ma crème hors de prix à 140€. Bionomia fait le job.',
      verified: true,
    },
  ];

  const faqItems = [
    {
      question: 'C\'est quoi le collagène marin exactement ?',
      answer:
        'Le collagène marin est une protéine extraite de poissons sauvages (peau, écailles). Notre collagène Type I hydrolysé provient d\'eaux MSC certifiées. Les peptides <5000 Da garantissent une absorption cellulaire optimale, 1,5x supérieure aux collagènes bovins.',
    },
    {
      question: 'Combien de temps avant de voir les premiers résultats ?',
      answer:
        'Les premiers effets apparaissent généralement après 3-4 semaines : hydratation améliorée, éclat retrouvé. Les résultats optimaux (fermeté, réduction rides) se manifestent après 8-12 semaines de cure continue. La constance est clé.',
    },
    {
      question: 'Pourquoi ajouter Vitamine C et Acide Hyaluronique ?',
      answer:
        'La Vitamine C (100mg) stimule la synthèse naturelle de collagène et agit comme antioxydant puissant. L\'Acide Hyaluronique (100mg) retient 1000x son poids en eau, assurant hydratation profonde. Cette trilogie synergique multiplie les bénéfices beauté.',
    },
    {
      question: 'Le produit est-il vraiment sans additifs ?',
      answer:
        'Oui, absolument. ZÉRO stéarate de magnésium, ZÉRO dioxyde de titane, ZÉRO colorant, ZÉRO arôme artificiel. Seulement 3 actifs essentiels dans une capsule végétale HPMC. Certification GMP UK et ISO 22000.',
    },
    {
      question: 'Est-ce adapté aux végétariens/vegans ?',
      answer:
        'La capsule est 100% végétale (HPMC, pas de gélatine). Cependant, le collagène provient de poissons sauvages MSC. Convient aux pescetariens. Convient aux régimes halal et Cruelty-Free (aucun test animal).',
    },
    {
      question: 'Puis-je prendre Beauty Collagen si je suis enceinte ?',
      answer:
        'Par précaution, nous recommandons de consulter votre médecin avant toute supplémentation pendant la grossesse ou l\'allaitement, même si les ingrédients sont naturels et sûrs.',
    },
    {
      question: 'Pourquoi un flacon en verre ambré ?',
      answer:
        'Le verre ambré protège les actifs sensibles à la lumière (notamment la Vitamine C). Il est 100% recyclable et élimine les microplastiques. Élégance et conscience environnementale.',
    },
    {
      question: 'Quelle est votre politique de service ?',
      answer:
        'Notre engagement est votre satisfaction. Si vous n\'êtes pas pleinement satisfaite de votre expérience Bionomia, contactez notre service client qui vous accompagnera dans votre démarche.',
    },
  ];

  const timelineSteps = [
    {
      week: 'Semaine 1-2',
      title: 'FONDATIONS',
      color: 'text-neutral-500',
      description: 'Hydratation interne s\'améliore. Sensation de peau repulpée. Absorption des peptides commence.',
    },
    {
      week: 'Semaine 3-4',
      title: 'ÉCLAT',
      color: 'text-warning',
      description: 'Teint plus lumineux et unifié. Premiers signes de fermeté. Contribue au maintien de cheveux en bonne santé*.',
    },
    {
      week: 'Semaine 5-8',
      title: 'TRANSFORMATION',
      color: 'text-primary-500',
      description: 'Rides visiblement atténuées. Peau rebondie. Ongles renforcés. Confiance retrouvée.',
    },
    {
      week: 'Semaine 9-12',
      title: 'RAYONNEMENT',
      color: 'text-secondary-500',
      description: 'Résultats optimaux. Structure cutanée régénérée. Beauté intérieure révélée. Compliments garantis.',
    },
  ];

  return (
    <div className="min-h-screen">
      <TrustBar />

      {/* HERO SECTION - Vidéo Premium avec Audio au Hover */}
      <section className="relative h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden">
        {/* Vidéo Background */}
        <VideoPlayer
          src="/videos/new-hero-video.mp4"
          className="absolute inset-0 w-full h-full object-cover"
          enableHoverSound={true}
          overlayContent={
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/20" />
          }
        />

        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-2xl lg:max-w-3xl">
              {/* Badge Premium */}
              <div className="mb-4 md:mb-6">
                <span className="inline-block px-4 py-2 bg-primary-500/20 backdrop-blur-sm border border-primary-300/30 rounded-full text-white/90 text-xs md:text-sm font-medium">
                  ✨ Formula Innovante - 2487 Femmes Satisfaites
                </span>
              </div>
              
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 md:mb-8 leading-tight drop-shadow-xl">
                Révélez Votre <span className="text-yellow-200">Éclat Naturel</span>
                <br />
                <span className="text-white/95">Dès Demain</span>
              </h1>
              
              <p className="text-lg md:text-xl lg:text-2xl text-white/95 mb-8 md:mb-10 leading-relaxed drop-shadow-lg max-w-xl font-medium">
                <span className="text-yellow-100">La Trilogie Beauté Marine</span>
                <br />
                900mg Collagène + 100mg Vitamine C + 100mg Acide Hyaluronique
              </p>

              {/* Trust Indicators - Atténués */}
              <div className="flex flex-wrap items-center gap-4 mb-8 md:mb-10 text-white/90">
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-yellow-200" />
                  <span className="text-sm font-medium">GMP Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-yellow-200" />
                  <span className="text-sm font-medium">Convient Halal</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart size={16} className="text-yellow-200" />
                  <span className="text-sm font-medium">100% Naturel</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 max-w-md">
                <Link to="/produit/beauty-collagen-60s" className="btn-primary text-center text-base md:text-lg px-8 py-4 font-semibold">
                  Découvrir Beauty Collagen
                </Link>
                <Link to="/analyse-ia" className="btn-secondary text-center flex items-center justify-center gap-2 text-base md:text-lg px-8 py-4">
                  <Sparkles size={20} />
                  Analyse Gratuite
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY BIONOMIA VIDEO SECTION - Vidéo Interactive avec Audio au Hover */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-neutral-100 to-neutral-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-neutral-900 mb-4">
              Pourquoi 2487 Femmes Ont Choisi Bionomia
            </h2>
            <p className="text-neutral-600 text-sm md:text-base max-w-2xl mx-auto">
              Découvrez la science derrière notre trilogie beauté marine et pourquoi elle transforme durablement votre peau.
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <VideoPlayer
              src="/videos/631E24E3-2DB6-41A7-B9FD-47C899EB7A69-video.mp4"
              poster="/images/a998adee-7efd-452c-8f9c-3ebff884b86a.jpeg"
              className="rounded-lg shadow-2xl"
              enableHoverSound={true}
            />
            <p className="text-center text-neutral-500 text-xs mt-4 italic">
              Survolez la vidéo pour activer le son - Explication scientifique par nos fondatrices
            </p>
          </div>
        </div>
      </section>

      {/* STORYTELLING FONDATRICES */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Bloc 1: Histoire */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mb-16">
            <div>
              <h2 className="text-lg md:text-xl lg:text-2xl font-heading font-semibold text-neutral-900 mb-4 md:mb-6">
                La Naissance d'une Quête :
                <br />
                <span className="text-neutral-800">Deux Voyageuses, Une Vision</span>
              </h2>
              <div className="prose prose-sm md:prose-lg">
                <p className="text-neutral-700 leading-relaxed mb-3 text-sm md:text-base">
                  Florence et Assia ont voyagé des rivages atlantiques aux îles d'Asie, collectant inspirations ancestrales et rituels beauté authentiques.
                </p>
                <p className="text-neutral-700 leading-relaxed mb-3 text-sm md:text-base">
                  Elles ont rencontré des femmes magnifiques qui prenaient soin de leur peau DE L'INTÉRIEUR, avec des ingrédients purs, simples, intentionnels.
                </p>
                <p className="text-neutral-900 font-medium leading-relaxed mb-3 text-sm md:text-base">
                  Elles se sont posé LA question simple : "Pourquoi personne n'a créé le collagène qu'on rêve de prendre ?"
                </p>
                <p className="text-neutral-800 font-semibold mt-4 text-sm md:text-base">
                  BIONOMIA est né de cette frustration transformée en action.
                </p>
              </div>
            </div>
            <div>
              <img
                src="/images/8b40936d-a81b-45f5-b3e2-c7806ba4b3ae.jpeg"
                alt="Florence & Assia - Fondatrices Bionomia"
                className="rounded-lg shadow-card w-full"
              />
            </div>
          </div>

          {/* Bloc 2: Différenciation */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
            <div className="order-2 md:order-1">
              <img
                src="/images/IMG_4297.jpeg"
                alt="Beauty Collagen - Trilogie Beauté"
                className="rounded-lg shadow-card w-full"
              />
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-lg md:text-xl lg:text-2xl font-heading font-semibold text-neutral-900 mb-6">
                Ce que Bionomia change VRAIMENT :
              </h3>
              <div className="space-y-3">
                {[
                  '900mg collagène vs 450mg moyenne marché',
                  'Peptides hydrolysés <5000 Da (absorption optimale)',
                  'Trilogie synergique (Collagène + Vit C + Acide Hyal)',
                  'Capsule 100% végétale HPMC (pas gélatine)',
                  'ZÉRO additif caché (stéarate, dioxyde titane)',
                  'Flacon verre ambré (zéro microplastiques)',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Check className="text-success mt-1 flex-shrink-0" size={16} />
                    <span className="text-neutral-700 text-sm md:text-base">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUIT PHARE */}
      <section className="py-12 md:py-16 lg:py-20 bg-neutral-100">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mx-auto card-premium text-center">
            <img
              src="/images/IMG_4295.jpeg"
              alt="Beauty Collagen 60s"
              className="w-full max-w-sm mx-auto mb-6 md:mb-8 rounded-md"
            />

            <h3 className="text-xl md:text-2xl font-heading font-semibold text-neutral-900 mb-4">
              Beauty Collagen 60s : 30 Jours de Rituel Pur
            </h3>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 bg-success-50 text-success-600 rounded-full border border-success-200">
                <Shield size={16} />
                <span className="text-xs md:text-sm font-semibold">GMP ISO 9</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-neutral-50 text-neutral-600 rounded-full border border-neutral-200">
                <Heart size={16} />
                <span className="text-xs md:text-sm font-semibold">Capsule Végétale</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-neutral-50 text-neutral-700 rounded-full border border-neutral-200">
                <Check size={16} />
                <span className="text-xs md:text-sm font-semibold">MSC Sustainable</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-neutral-50 text-neutral-600 rounded-full border border-neutral-200">
                <Sparkles size={16} />
                <span className="text-xs md:text-sm font-semibold">Convient Halal</span>
              </div>
            </div>

            <div className="mb-6 md:mb-8">
              <div className="flex items-center justify-center gap-4 mb-2">
                <span className="text-lg md:text-xl text-neutral-500 line-through">29,90€</span>
                <span className="text-3xl md:text-4xl font-heading font-bold text-neutral-700">24,90€</span>
              </div>
              <span className="inline-block px-3 py-1 bg-neutral-600 text-white text-xs md:text-sm font-medium rounded-full">
                -17% (Économisez 5€)
              </span>
              <p className="text-xs md:text-sm text-neutral-600 mt-2">0,83€/jour = Le prix d'un café pour votre beauté</p>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
              {[
                {
                  icon: Sparkles,
                  title: '900mg Collagène Marin',
                  subtitle: 'Type I hydrolysé',
                  description: 'Contribue au maintien de l\'élasticité de la peau*',
                },
                {
                  icon: Zap,
                  title: '100mg Vitamine C',
                  subtitle: 'Formule pure',
                  description: 'Stimule la synthèse collagène + antioxydant',
                },
                {
                  icon: Heart,
                  title: '100mg Acide Hyaluronique',
                  subtitle: 'Pouvoir hydratant',
                  description: 'Hydratation profonde x1000 son poids en eau',
                },
                {
                  icon: Shield,
                  title: 'Capsule Végétale',
                  subtitle: 'HPMC premium',
                  description: 'Pureté absolue, sans gélatine',
                },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 bg-neutral-50 rounded-lg border border-neutral-200">
                  <div className="p-2 bg-neutral-100 rounded-lg">
                    <item.icon className="text-neutral-600" size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-neutral-900 text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-neutral-600 font-medium mb-2">{item.subtitle}</p>
                    <p className="text-neutral-600 text-xs leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Price & CTA */}
            <div className="bg-gradient-to-r from-neutral-100 to-neutral-50 p-6 rounded-lg border border-neutral-200 mb-6">
              <div className="text-center mb-4">
                <div className="flex items-center justify-center gap-4 mb-3">
                  <span className="text-lg md:text-xl text-neutral-500 line-through font-medium">29,90€</span>
                  <span className="text-4xl md:text-5xl font-heading font-bold text-neutral-700">24,90€</span>
                </div>
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="inline-block px-3 py-1 bg-neutral-600 text-white text-sm font-bold rounded-full">
                    -17% ÉCONOMIE
                  </span>
                </div>
                <p className="text-sm text-neutral-600 font-medium">
                  0,83€/jour = Le prix d'un café pour votre beauté
                </p>
              </div>
              
              <a
                href="https://www.amazon.fr/dp/B0FM4F1B4R"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full block text-center text-lg py-4 mb-4 font-bold"
              >
                🛒 Ajouter au Panier - Livraison Gratuite
              </a>
              
              {/* Trust Indicators */}
              <div className="flex items-center justify-center gap-6 text-xs text-neutral-600">
                <div className="flex items-center gap-1">
                  <Check size={14} className="text-success-500" />
                  <span>Paiement Sécurisé</span>
                </div>
                <div className="flex items-center gap-1">
                  <Check size={14} className="text-success-500" />
                  <span>Livraison 24-48h</span>
                </div>
                <div className="flex items-center gap-1">
                  <Check size={14} className="text-success-500" />
                  <span>Satisfait ou Échange</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-neutral-500 mt-4 italic">
              *Les compléments alimentaires ne se substituent pas à une alimentation variée et équilibrée. Les résultats peuvent varier d'une personne à l'autre.
            </p>
          </div>
        </div>
      </section>

      {/* TIMELINE - Progression des Résultats */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-neutral-100 to-neutral-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-neutral-900 mb-4">
              Votre Transformation en 12 Semaines
            </h2>
            <p className="text-neutral-600 text-sm md:text-base max-w-2xl mx-auto">
              Une progression scientifiquement prouvée pour révéler votre éclat naturel
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-neutral-300 via-neutral-200 to-neutral-300 transform -translate-y-1/2 hidden md:block"></div>
              
              <div className="grid md:grid-cols-4 gap-6 md:gap-8">
                {timelineSteps.map((step, idx) => (
                  <div key={idx} className="relative">
                    {/* Timeline Dot */}
                    <div className="hidden md:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-4 border-neutral-500 rounded-full z-10"></div>
                    
                    <div className="card-premium text-center relative">
                      <div className={`text-xs md:text-sm font-semibold ${step.color} mb-2`}>
                        {step.week}
                      </div>
                      <h3 className="text-sm md:text-base font-heading font-bold text-neutral-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-xs md:text-sm text-neutral-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRILOGIE BEAUTÉ - Améliorée */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-neutral-900 mb-4">
              La Trilogie Beauté Marine
            </h2>
            <p className="text-neutral-600 text-sm md:text-base max-w-2xl mx-auto">
              Trois actifs parfaitement dosés pour une synergie beauté optimale
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                icon: Sparkles,
                title: 'Structure & Fermeté',
                subtitle: '900mg Collagène Marin',
                description: 'Protéine structurelle qui compose 75% de la peau. Peptides Type I hydrolysés <5000 Da pour une absorption maximale.',
                benefit: 'Contribue au maintien de l\'élasticité de la peau*',
                color: 'from-neutral-600 to-neutral-700',
              },
              {
                icon: Zap,
                title: 'Luminosité & Protection',
                subtitle: '100mg Vitamine C',
                description: 'Cofacteur enzymatique indispensable à la synthèse naturelle de collagène. Antioxydant puissant.',
                benefit: 'Stimule la synthèse collagène et protège des radicaux libres',
                color: 'from-neutral-500 to-neutral-600',
              },
              {
                icon: Heart,
                title: 'Hydratation Profonde',
                subtitle: '100mg Acide Hyaluronique',
                description: 'Molécule capable de retenir 1000x son poids en eau pour une hydratation intensive.',
                benefit: 'Hydratation profonde et durable des tissus',
                color: 'from-neutral-500 to-neutral-600',
              },
            ].map((item, idx) => (
              <div key={idx} className="card-premium text-center group hover:shadow-2xl transition-all duration-300">
                <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="text-white" size={32} />
                </div>
                <h3 className="text-lg md:text-xl font-heading font-bold text-neutral-900 mb-2">{item.title}</h3>
                <p className="text-neutral-600 font-semibold mb-4 text-sm md:text-base">{item.subtitle}</p>
                <p className="text-neutral-600 leading-relaxed mb-4 text-sm">{item.description}</p>
                <div className="bg-neutral-50 p-3 rounded-lg border border-neutral-200">
                  <p className="text-neutral-700 text-xs font-medium italic">{item.benefit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES - Section Améliorée */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-neutral-50 to-primary-50">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Header avec Stats */}
          <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-neutral-900 mb-4">
              Elles Ont Révélé Leur Éclat
            </h2>
            
            {/* Global Rating */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="#D4AF37" stroke="#D4AF37" />
                ))}
              </div>
              <span className="text-2xl font-bold text-neutral-900">4,9/5</span>
            </div>
            <p className="text-neutral-600 text-sm md:text-base">Basé sur 2 087 avis vérifiés</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-lg border border-neutral-200 hover:shadow-xl transition-all duration-300 group">
                {/* Header avec Rating et Vérification */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#D4AF37" stroke="#D4AF37" />
                    ))}
                  </div>
                  {testimonial.verified && (
                    <span className="bg-success-100 text-success-600 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                      <Check size={12} />
                      Achat Vérifié
                    </span>
                  )}
                </div>
                
                {/* Témoignage */}
                <p className="text-neutral-700 mb-4 leading-relaxed text-sm group-hover:text-neutral-800 transition-colors">
                  "{testimonial.text}"
                </p>
                
                {/* Profil Client */}
                <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                  <div>
                    <p className="font-semibold text-neutral-900 text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-neutral-500 text-xs">
                      {testimonial.age} ans
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-neutral-500 to-neutral-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {testimonial.name.charAt(0)}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* CTA Témoignages */}
          <div className="text-center mt-12 md:mt-16">
            <p className="text-neutral-600 mb-4 text-sm md:text-base">
              Rejoignez plus de 2487 femmes qui ont transformé leur beauté avec Bionomia
            </p>
            <Link to="/analyse-ia" className="btn-secondary inline-flex items-center gap-2">
              <Sparkles size={18} />
              Commencez Votre Analyse Gratuite
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ - Section Améliorée */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-neutral-50 to-primary-50">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-neutral-900 mb-4">
              Questions Fréquentes
            </h2>
            <p className="text-neutral-600 text-sm md:text-base max-w-2xl mx-auto">
              Tout ce que vous devez savoir sur Beauty Collagen et nos formules pures
            </p>
          </div>
          
          <div className="space-y-4 md:space-y-6">
            {faqItems.map((item, idx) => (
              <details key={idx} className="group bg-white rounded-lg overflow-hidden shadow-sm border border-neutral-200 hover:shadow-md transition-all duration-300">
                <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-neutral-50 transition-colors">
                  <span className="font-semibold text-neutral-900 text-sm md:text-base pr-4">{item.question}</span>
                  <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                    <span className="text-primary-500 text-lg group-open:rotate-45 transition-transform duration-200 font-bold">+</span>
                  </div>
                </summary>
                <div className="px-6 pb-6">
                  <div className="border-t border-neutral-100 pt-4">
                    <p className="text-neutral-700 leading-relaxed text-sm md:text-base">{item.answer}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
          
          {/* Contact Support */}
          <div className="text-center mt-12 md:mt-16 p-6 bg-white rounded-lg shadow-sm border border-neutral-200">
            <h3 className="font-semibold text-neutral-900 mb-2 text-sm md:text-base">
              Une autre question ?
            </h3>
            <p className="text-neutral-600 text-xs md:text-sm mb-4">
              Notre équipe d'experts est là pour vous accompagner
            </p>
            <Link 
              to="/contact"
              className="btn-secondary text-sm inline-flex items-center gap-2"
            >
              <Heart size={16} />
              Contactez-nous
            </Link>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-16 md:py-20 lg:py-24 bg-gradient-violet-gold text-white">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-bold mb-4 md:mb-6">
            Rejoignez 2487 Femmes Qui Ont Révélé Leur Éclat
          </h2>
          <p className="text-sm md:text-base lg:text-lg mb-6 md:mb-8 max-w-2xl mx-auto opacity-95">
            Commencez votre transformation beauté aujourd'hui. Formule pure, résultats prouvés, service client dédié.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <a
              href="https://www.amazon.fr/dp/B0FM4F1B4R"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 md:px-8 py-3 md:py-4 bg-white text-primary-500 font-medium rounded-sm hover:bg-neutral-50 transition-colors text-sm md:text-base"
            >
              Commander Maintenant
            </a>
            <Link
              to="/analyse-ia"
              className="px-6 md:px-8 py-3 md:py-4 border-2 border-white text-white font-medium rounded-sm hover:bg-white/10 transition-colors text-sm md:text-base"
            >
              Analyse Beauté Gratuite
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;