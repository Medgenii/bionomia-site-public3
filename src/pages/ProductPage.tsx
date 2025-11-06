import { useState } from 'react';
import { Star, Check, ChevronDown, ShoppingCart, Heart, Share2, Shield, Truck, RotateCcw } from 'lucide-react';

const ProductPage = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const images = [
    '/images/IMG_4295.jpeg',
    '/images/IMG_4296.jpeg',
    '/images/IMG_4297.jpeg',
  ];

  const accordionItems = [
    {
      title: 'Bénéfices & Résultats',
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold">Timeline indicative des effets :</h4>
          <ul className="space-y-2">
            <li><strong>Semaine 1-2 :</strong> Hydratation améliorée</li>
            <li><strong>Semaine 3-4 :</strong> Amélioration de l'éclat, maintien de cheveux en bonne santé</li>
            <li><strong>Semaine 5-8 :</strong> Contribue au maintien de l'élasticité de la peau</li>
            <li><strong>Semaine 9-12 :</strong> Effets optimaux observés avec usage régulier</li>
          </ul>
          <p className="text-xs text-neutral-500 italic mt-4">
            *Les compléments alimentaires ne se substituent pas à une alimentation variée et équilibrée. Les résultats peuvent varier d'une personne à l'autre.
          </p>
        </div>
      ),
    },
    {
      title: 'Composition Détaillée',
      content: (
        <div>
          <table className="w-full text-sm">
            <tbody>
              <tr className="border-b">
                <td className="py-2 font-medium">Collagène Marin Type I</td>
                <td className="py-2 text-right">900mg</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 font-medium">Vitamine C (Acide Ascorbique)</td>
                <td className="py-2 text-right">100mg</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 font-medium">Acide Hyaluronique</td>
                <td className="py-2 text-right">100mg</td>
              </tr>
              <tr>
                <td className="py-2 font-medium">Capsule Végétale HPMC</td>
                <td className="py-2 text-right">-</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-4 text-sm text-neutral-600">
            <strong>Poids moléculaire :</strong> Peptides &lt;5000 Da pour absorption optimale
            <br />
            <strong>Origine :</strong> Poissons sauvages eaux MSC
          </p>
        </div>
      ),
    },
    {
      title: 'Mode d\'Emploi',
      content: (
        <div className="space-y-3">
          <p><strong>Posologie :</strong> 2 capsules par jour</p>
          <p><strong>Moment :</strong> Matin à jeun avec un grand verre d'eau (absorption optimale)</p>
          <p><strong>Durée cure :</strong> 30 jours minimum, 90 jours recommandé</p>
          <p><strong>Conservation :</strong> Au sec, à l'abri de la lumière et de la chaleur</p>
        </div>
      ),
    },
    {
      title: 'Certifications',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: 'GMP ISO', desc: 'Bonnes Pratiques Fabrication' },
            { name: 'ISO 22000', desc: 'Sécurité Alimentaire' },
            { name: 'MSC', desc: 'Pêche Durable Certifiée' },
            { name: 'Halal', desc: 'Convient aux régimes halal' },
          ].map((cert, idx) => (
            <div key={idx} className="text-center p-4 bg-neutral-100 rounded-md">
              <div className="font-semibold text-primary-500">{cert.name}</div>
              <div className="text-xs text-neutral-600">{cert.desc}</div>
            </div>
          ))}
        </div>
      ),
    },
  ];

  const reviews = [
    {
      name: 'Marie D.',
      rating: 5,
      date: '2025-10-15',
      verified: true,
      text: 'Produit exceptionnel ! Mes rides se sont vraiment atténuées après 6 semaines. Ma peau est plus ferme et rebondie. Je recommande vivement.',
    },
    {
      name: 'Sophie L.',
      rating: 5,
      date: '2025-10-08',
      verified: true,
      text: 'Formule propre et efficace. Mes cheveux poussent plus vite et sont plus brillants. Ongles renforcés aussi. Très satisfaite.',
    },
    {
      name: 'Isabelle M.',
      rating: 5,
      date: '2025-09-28',
      verified: true,
      text: 'J\'ai essayé plusieurs collagènes, celui-ci est le meilleur. Pas d\'additifs bizarres, juste les essentiels. Résultats visibles.',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Breadcrumb */}
        <nav className="text-sm text-neutral-600 mb-8">
          <a href="/" className="hover:text-primary-500">Accueil</a> / 
          <span className="ml-1">Beauty Collagen 60s</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden bg-neutral-100">
              <img
                src={images[selectedImage]}
                alt="Beauty Collagen 60s"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square rounded-md overflow-hidden border-2 transition-all ${
                    selectedImage === idx ? 'border-primary-500' : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info Sidebar */}
          <div className="lg:sticky lg:top-24 h-fit">
            <h1 className="text-h2 font-heading font-bold text-neutral-900 mb-4">
              Beauty Collagen 60s
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="#D4AF37" stroke="#D4AF37" />
                ))}
              </div>
              <span className="text-neutral-600">4,8/5 (2487 avis)</span>
            </div>

            <div className="flex items-baseline gap-4 mb-6">
              <span className="text-4xl font-heading font-bold text-primary-500">24,90€</span>
              <span className="text-2xl text-neutral-500 line-through">29,90€</span>
              <span className="px-3 py-1 bg-secondary-500 text-white text-sm font-medium rounded-full">
                -17%
              </span>
            </div>

            <p className="text-neutral-700 mb-6 leading-relaxed">
              La Trilogie Beauté Marine : 900mg Collagène Marin Type I + 100mg Vitamine C + 100mg Acide Hyaluronique.
              Formule pure, sans additifs, pour une peau ferme et éclatante en 30 jours.
            </p>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-sm">
                <Check className="text-success" size={20} />
                <span>60 capsules végétales (cure 30 jours)</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Check className="text-success" size={20} />
                <span>Certifié GMP ISO · MSC · Convient Halal</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Check className="text-success" size={20} />
                <span>Fabrication UK · Flacon verre ambré</span>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <label className="text-sm font-medium text-neutral-700">Quantité :</label>
              <div className="flex items-center border border-neutral-300 rounded-md">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-neutral-100 transition-colors"
                >
                  -
                </button>
                <span className="px-6 py-2 border-x border-neutral-300">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-neutral-100 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <a
                href="https://www.amazon.fr/dp/B0FM4F1B4R"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full text-center flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} />
                Ajouter au Panier
              </a>
              <button className="btn-secondary w-full flex items-center justify-center gap-2">
                <Heart size={20} />
                Ajouter aux Favoris
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 bg-neutral-100 rounded-md">
                <Truck className="mx-auto mb-1 text-primary-500" size={20} />
                <span>Livraison 24-48h</span>
              </div>
              <div className="p-3 bg-neutral-100 rounded-md">
                <Shield className="mx-auto mb-1 text-primary-500" size={20} />
                <span>Paiement Sécurisé</span>
              </div>
              <div className="p-3 bg-neutral-100 rounded-md">
                <RotateCcw className="mx-auto mb-1 text-primary-500" size={20} />
                <span>Satisfait ou Échange</span>
              </div>
            </div>
          </div>
        </div>

        {/* Accordions */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-h2 font-heading font-semibold text-neutral-900 mb-8">
            Détails du Produit
          </h2>
          <div className="space-y-4">
            {accordionItems.map((item, idx) => (
              <details key={idx} className="group bg-neutral-100 rounded-md overflow-hidden">
                <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-neutral-200 transition-colors">
                  <span className="font-medium text-neutral-900">{item.title}</span>
                  <ChevronDown className="text-primary-500 group-open:rotate-180 transition-transform" size={20} />
                </summary>
                <div className="px-6 pb-6 text-neutral-700">
                  {item.content}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Section Vidéo Rituel */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="card-premium text-center">
            <h2 className="text-h3 font-heading font-semibold text-neutral-900 mb-4">
              Le Rituel Bionomia.bio
            </h2>
            <p className="text-neutral-600 mb-6 text-lg">
              UN RITUEL SIMPLE. UN ÉCLAT DURABLE.
            </p>
            <div className="relative rounded-lg overflow-hidden bg-neutral-900 aspect-video">
              <video
                controls
                playsInline
                className="w-full h-full"
                poster="/images/IMG_4295.jpeg"
              >
                <source src="/videos/B4766007-6914-425E-A59D-2BB48587CE08-video.mp4" type="video/mp4" />
                Votre navigateur ne supporte pas la lecture vidéo.
              </video>
            </div>
            <p className="text-sm text-neutral-500 mt-4">
              Découvrez la simplicité d'une routine beauté qui transforme votre peau de l'intérieur
            </p>
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-h2 font-heading font-semibold text-neutral-900">
              Avis Clients
            </h2>
            <div className="text-sm text-neutral-600">
              <span className="font-semibold text-2xl text-neutral-900">4,8</span> / 5
              <span className="ml-2">(2487 avis)</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, idx) => (
              <div key={idx} className="card-premium">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#D4AF37" stroke="#D4AF37" />
                  ))}
                </div>
                <p className="text-neutral-700 mb-4 text-sm leading-relaxed">{review.text}</p>
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-neutral-900">{review.name}</p>
                    {review.verified && (
                      <p className="text-xs text-success flex items-center gap-1">
                        <Check size={12} />
                        Achat Vérifié
                      </p>
                    )}
                  </div>
                  <span className="text-xs text-neutral-500">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cross-Sell */}
        <div className="bg-neutral-100 rounded-lg p-8">
          <h3 className="text-2xl font-heading font-semibold text-neutral-900 mb-6 text-center">
            Souvent Achetés Ensemble
          </h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="text-center">
              <p className="font-medium text-neutral-900 mb-2">Beauty Collagen 60s</p>
              <p className="text-primary-500 font-semibold text-xl">24,90€</p>
            </div>
            <span className="text-2xl text-neutral-400">+</span>
            <div className="text-center">
              <p className="font-medium text-neutral-900 mb-2">Pack 3 Mois</p>
              <p className="text-primary-500 font-semibold text-xl">
                67,00€ 
                <span className="text-sm text-neutral-600 ml-2 line-through">74,70€</span>
              </p>
              <span className="text-xs text-secondary-600">-25% abonnement</span>
            </div>
          </div>
          <div className="text-center mt-6">
            <button className="btn-primary">
              Ajouter le Pack 3 Mois
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
