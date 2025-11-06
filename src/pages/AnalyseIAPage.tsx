import { useState } from 'react';
import { Upload, Loader, Check, X, Sparkles, Share2, Instagram, AlertCircle, RotateCcw, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

interface AnalysisResults {
  type_peau: string;
  niveau_hydratation: number;
  signes_age: number;
  eclat: number;
  texture: number;
  recommendations: string[];
  routine_quotidienne: {
    matin: string[];
    soir: string[];
  };
  produits_bionomia: Array<{
    nom: string;
    benefice: string;
    priorite: string;
    prix: string;
    url: string;
  }>;
  score_global: number;
}

const AnalyseIAPage = () => {
  const [step, setStep] = useState<'email' | 'upload' | 'analyzing' | 'results'>('email');
  const [email, setEmail] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [results, setResults] = useState<AnalysisResults | null>(null);
  const [error, setError] = useState<string>('');
  const [errorType, setErrorType] = useState<'system' | 'photo' | 'network' | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [canRetry, setCanRetry] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setError('');
      setStep('upload');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setError('');
      setErrorType(null);

      // Vérifier le format
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        setError('Format non supporté. Utilisez JPG, PNG ou WebP.');
        setErrorType('photo');
        return;
      }

      // Vérifier la taille (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('La photo ne doit pas dépasser 5MB');
        setErrorType('photo');
        return;
      }

      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreviewUrl(result);
        
        // Validation basique de la qualité de l'image
        validateImageQuality(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateImageQuality = (imageData: string) => {
    // Simuler une validation de qualité (dans une vraie app, on analyserait l'image)
    const img = new Image();
    img.onload = () => {
      if (img.width < 800 || img.height < 600) {
        setError('Votre éclat mérite d\'être vu sous sa meilleure lumière. Essayez avec un selfie plus lumineux, visage bien centré.');
        setErrorType('photo');
        setSelectedFile(null);
        setPreviewUrl(null);
        return;
      }
    };
    img.onerror = () => {
      setError('Format d\'image invalide. Veuillez utiliser un fichier image valide.');
      setErrorType('photo');
    };
    img.src = imageData;
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError('Veuillez sélectionner une photo avant d\'analyser');
      return;
    }

    setIsUploading(true);
    setError('');
    setStep('analyzing');

    try {
      // Convertir l'image en base64
      const reader = new FileReader();
      reader.readAsDataURL(selectedFile);
      
      const base64 = await new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error('Erreur lecture fichier'));
      });

      // Appeler l'Edge Function Supabase
      const { data, error: functionError } = await supabase.functions.invoke('ai-skin-analysis', {
        body: {
          email: email,
          photo_base64: base64,
          newsletter_consent: true
        }
      });

      if (functionError) {
        throw new Error(functionError.message || 'Erreur lors de l\'analyse');
      }

      // Vérifier si la réponse contient une erreur
      if (data?.error) {
        // Analyser le type d'erreur pour afficher le bon message
        const errorMessage = data.error.message || data.error.code;
        
        // Vérifier si c'est une erreur de limite quotidienne
        if (errorMessage.includes('quotidienne') || errorMessage.includes('DAILY_LIMIT')) {
          setError('Vous avez utilise vos 2 analyses quotidiennes ! Revenez demain pour une nouvelle analyse gratuite.');
          setErrorType('system');
          setStep('upload');
          setIsUploading(false);
          setCanRetry(false);
          return;
        } else if (errorMessage.includes('system') || errorMessage.includes('overload') || errorMessage.includes('timeout')) {
          setError('Petit souci technique... Notre equipe beaute est sur le coup ! Reessayez dans quelques instants.');
          setErrorType('system');
          setStep('upload');
          setIsUploading(false);
          
          // Activer le bouton réessayer après 10 secondes
          setTimeout(() => setCanRetry(true), 10000);
          setCanRetry(false);
          return;
        } else {
          throw new Error(errorMessage);
        }
      }

      // Extraire les résultats (supportant data.data ou data direct)
      const analysisResults = data?.data?.results || data?.results;
      
      if (!analysisResults) {
        setError('Petit souci technique... Notre equipe beaute est sur le coup ! Reessayez dans quelques instants.');
        setErrorType('network');
        setStep('upload');
        setIsUploading(false);
        return;
      }

      setResults(analysisResults);
      
      // Attendre un peu pour l'effet visuel
      setTimeout(() => {
        setStep('results');
        setIsUploading(false);
        setCanRetry(false);
      }, 2000);

    } catch (err: any) {
      console.error('Erreur analyse:', err);
      const errorMessage = err.message || 'Une erreur est survenue';
      
      setError('Petit souci technique... Notre equipe beaute est sur le coup ! Reessayez dans quelques instants.');
      setErrorType('system');
      
      // Activer le bouton réessayer après 10 secondes
      setTimeout(() => setCanRetry(true), 10000);
      setCanRetry(false);
      
      setStep('upload');
      setIsUploading(false);
    }
  };

  const handleRetry = () => {
    if (errorType === 'system' && canRetry) {
      setError('');
      setErrorType(null);
      setCanRetry(false);
      handleAnalyze();
    }
  };

  const handleRetakePhoto = () => {
    setError('');
    setErrorType(null);
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6 lg:px-12">
        {/* HERO */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles size={16} />
            Technologie IA Avancée
          </div>
          <h1 className="text-h1 font-heading font-bold text-neutral-900 mb-6">
            Analyse Beauté IA Gratuite 60s
          </h1>
          <p className="text-body-lg text-neutral-600">
            Découvrez votre profil peau personnalisé et recevez des recommandations sur-mesure.
            <br />
            <span className="text-sm text-neutral-500">
              Confidentiel · RGPD Compliant · Sans engagement
            </span>
          </p>
        </div>

        {/* Message d'erreur personnalisé */}
        {error && (
          <div className="max-w-lg mx-auto mb-6">
            <div className={`border rounded-md p-4 flex items-start gap-3 ${
              errorType === 'photo' 
                ? 'bg-amber-50 border-amber-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <AlertCircle className={`flex-shrink-0 mt-0.5 ${
                errorType === 'photo' ? 'text-amber-500' : 'text-red-500'
              }`} size={20} />
              <div className="flex-1">
                <p className={`text-sm font-medium ${
                  errorType === 'photo' ? 'text-amber-800' : 'text-red-800'
                }`}>
                  {error}
                </p>
                
                {errorType === 'photo' && (
                  <p className="text-xs text-amber-700 mt-1">
                    Utilisez un selfie net, bien éclairé, visage dégagé, sans filtre.
                  </p>
                )}
                
                <div className="mt-3 flex gap-2">
                  {errorType === 'system' && canRetry && (
                    <button
                      onClick={handleRetry}
                      className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-md hover:bg-red-200 transition-colors flex items-center gap-1"
                    >
                      <RotateCcw size={14} />
                      Réessayer
                    </button>
                  )}
                  
                  {errorType === 'photo' && (
                    <button
                      onClick={handleRetakePhoto}
                      className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-md hover:bg-amber-200 transition-colors flex items-center gap-1"
                    >
                      <Camera size={14} />
                      Reprendre une photo
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: EMAIL */}
        {step === 'email' && (
          <div className="max-w-lg mx-auto">
            <div className="card-premium">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="text-primary-500" size={32} />
                </div>
                <h2 className="text-2xl font-heading font-semibold text-neutral-900 mb-2">
                  Recevez votre analyse personnalisee par email
                </h2>
                <p className="text-neutral-600">
                  Entrez votre email pour recevoir vos resultats detailles
                </p>
              </div>

              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Adresse email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.fr"
                    className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:outline-none focus:border-primary-500 transition-colors"
                    required
                  />
                </div>

                <button type="submit" className="btn-primary w-full">
                  Continuer
                </button>

                <p className="text-xs text-neutral-500 text-center">
                  En continuant, vous acceptez de recevoir vos résultats et nos conseils beauté.
                  <br />
                  Pas de spam, désinscription en 1 clic.
                </p>
              </form>
            </div>
          </div>
        )}

        {/* STEP 2: UPLOAD */}
        {step === 'upload' && (
          <div className="max-w-lg mx-auto">
            <div className="card-premium">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-secondary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Upload className="text-secondary-500" size={32} />
                </div>
                <h2 className="text-2xl font-heading font-semibold text-neutral-900 mb-2">
                  Téléchargez votre photo
                </h2>
                <p className="text-neutral-600">
                  Pour de meilleurs résultats : lumière naturelle, visage face caméra, sans maquillage
                </p>
              </div>

              <div className="mb-6">
                <label className="block w-full">
                  <div className="border-2 border-dashed border-neutral-300 rounded-lg p-8 text-center cursor-pointer hover:border-primary-500 transition-colors">
                    {previewUrl ? (
                      <div className="space-y-4">
                        <img src={previewUrl} alt="Preview" className="max-h-64 mx-auto rounded-md" />
                        <p className="text-sm text-neutral-600">
                          {selectedFile?.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedFile(null);
                            setPreviewUrl(null);
                          }}
                          className="text-xs text-neutral-500 hover:text-neutral-700 underline"
                        >
                          Changer de photo
                        </button>
                      </div>
                    ) : (
                      <div>
                        <Upload className="mx-auto mb-4 text-neutral-400" size={48} />
                        <p className="text-neutral-700 font-medium mb-1">
                          Cliquez pour sélectionner une photo
                        </p>
                        <p className="text-sm text-neutral-500">
                          JPG, PNG, max 5MB
                        </p>
                      </div>
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={!selectedFile || isUploading || (errorType === 'system' && !canRetry)}
                className={`btn-primary w-full ${
                  (errorType === 'system' && !canRetry) ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isUploading ? 'Upload en cours...' : 
                 (errorType === 'system' && !canRetry) ? 'Réessayer dans quelques secondes...' :
                 'Analyser ma peau'
                }
              </button>
              
              {errorType === 'system' && !canRetry && (
                <p className="text-xs text-neutral-500 text-center mt-2">
                  Système temporairement indisponible
                </p>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: ANALYZING */}
        {step === 'analyzing' && (
          <div className="max-w-lg mx-auto">
            <div className="card-premium text-center">
              <Loader className="animate-spin mx-auto mb-4 text-primary-500" size={64} />
              <h2 className="text-2xl font-heading font-semibold text-neutral-900 mb-2">
                Votre peau merite notre attention... Analyse en cours
              </h2>
              <p className="text-neutral-600 mb-6">
                Patience, nos experts analysent votre beaute naturelle...
              </p>
              <div className="space-y-2 text-left max-w-xs mx-auto">
                {['Upload de la photo', 'Detection des zones', 'Analyse texture cutanee', 'Calcul scores beaute'].map((text, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Loader className="animate-spin text-primary-500" size={16} />
                    <span className="text-sm text-neutral-600">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: RESULTS */}
        {step === 'results' && results && (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Global Score */}
            <div className="card-premium text-center">
              <h2 className="text-2xl font-heading font-semibold text-neutral-900 mb-6">
                Votre Score Beauté Global
              </h2>
              <div className="relative w-48 h-48 mx-auto mb-6">
                <svg className="transform -rotate-90 w-48 h-48">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#E8E6E0"
                    strokeWidth="12"
                    fill="transparent"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#6B46C1"
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray={`${results.score_global * 5.53} 553`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div>
                    <div className="text-5xl font-heading font-bold text-primary-500">
                      {results.score_global}
                    </div>
                    <div className="text-sm text-neutral-600">/ 100</div>
                  </div>
                </div>
              </div>
              <p className="text-neutral-700 mb-4">
                Type de peau: <span className="font-semibold text-primary-600">{results.type_peau}</span>
              </p>
              <p className="text-neutral-600 text-sm">
                Votre peau présente un bon potentiel. Quelques améliorations ciblées peuvent révéler votre plein éclat.
              </p>
            </div>

            {/* Detailed Scores */}
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { key: 'Hydratation', value: results.niveau_hydratation },
                { key: 'Signes d\'âge', value: results.signes_age },
                { key: 'Éclat', value: results.eclat },
                { key: 'Texture', value: results.texture }
              ].map((item, idx) => (
                <div key={idx} className="bg-neutral-100 rounded-md p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-heading font-semibold text-neutral-900">
                      {item.key}
                    </span>
                    <span className="text-2xl font-bold text-primary-500">{item.value}/100</span>
                  </div>
                  <div className="w-full bg-neutral-200 rounded-full h-2">
                    <div
                      className="bg-primary-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Routine Quotidienne */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card-premium">
                <h3 className="text-xl font-heading font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                  ☀️ Routine Matin
                </h3>
                <ul className="space-y-2">
                  {results.routine_quotidienne.matin.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-neutral-700">
                      <Check className="text-success flex-shrink-0 mt-1" size={16} />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-premium">
                <h3 className="text-xl font-heading font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                  🌙 Routine Soir
                </h3>
                <ul className="space-y-2">
                  {results.routine_quotidienne.soir.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-neutral-700">
                      <Check className="text-success flex-shrink-0 mt-1" size={16} />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Recommendations & Product */}
            <div className="card-premium">
              <h3 className="text-xl font-heading font-semibold text-neutral-900 mb-4">
                Recommandations Personnalisées
              </h3>
              <div className="space-y-3 mb-6">
                {results.recommendations.map((rec, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary-500 text-white flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                      {idx + 1}
                    </div>
                    <span className="text-neutral-700">{rec}</span>
                  </div>
                ))}
              </div>
              
              {results.produits_bionomia && results.produits_bionomia.length > 0 && (
                <div className="border-t border-neutral-200 pt-6">
                  <h4 className="text-lg font-heading font-semibold text-neutral-900 mb-4">
                    Produit Recommandé pour Vous
                  </h4>
                  {results.produits_bionomia.map((produit, idx) => (
                    <div key={idx} className="bg-neutral-50 rounded-md p-4 mb-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h5 className="font-semibold text-neutral-900 mb-2">{produit.nom}</h5>
                          <p className="text-sm text-neutral-600 mb-2">{produit.benefice}</p>
                          <p className="text-lg font-bold text-primary-500">{produit.prix}</p>
                        </div>
                        <span className="px-3 py-1 bg-secondary-500 text-white text-xs font-medium rounded-full whitespace-nowrap">
                          {produit.priorite}
                        </span>
                      </div>
                      <a
                        href={produit.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary w-full text-center mt-4 inline-block"
                      >
                        Commander Maintenant -15% (code: ANALYSE15)
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Disclaimer Médical */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-semibold text-amber-800 mb-2">
                    DISCLAIMER IMPORTANT
                  </h4>
                  <p className="text-amber-700 text-sm leading-relaxed">
                    Cette analyse est purement esthétique et informative. Elle ne constitue en aucun cas un diagnostic médical. En cas de doute ou de problème dermatologique, veuillez consulter un professionnel de santé qualifié. Aucun traitement, prescription ou suivi médical ne sera fourni par ce service.
                  </p>
                </div>
              </div>
            </div>

            {/* Social Share */}
            <div className="text-center py-8">
              <h3 className="text-lg font-heading font-semibold text-neutral-900 mb-4">
                Partagez votre score
              </h3>
              <div className="flex justify-center gap-4">
                <button className="px-6 py-3 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors flex items-center gap-2">
                  <Instagram size={20} />
                  Instagram Story
                </button>
                <button className="px-6 py-3 border border-neutral-300 text-neutral-700 rounded-md hover:bg-neutral-100 transition-colors flex items-center gap-2">
                  <Share2 size={20} />
                  Partager
                </button>
              </div>
            </div>

            {/* Nouvelle analyse */}
            <div className="text-center">
              <button
                onClick={() => {
                  setStep('email');
                  setEmail('');
                  setSelectedFile(null);
                  setPreviewUrl(null);
                  setResults(null);
                  setError('');
                  setErrorType(null);
                  setCanRetry(false);
                }}
                className="text-primary-500 hover:text-primary-600 font-medium underline"
              >
                Faire une nouvelle analyse
              </button>
            </div>
          </div>
        )}

        {/* How It Works */}
        {(step === 'email' || step === 'upload') && (
          <div className="mt-16 max-w-4xl mx-auto">
            <h3 className="text-2xl font-heading font-semibold text-center text-neutral-900 mb-12">
              Comment Ça Marche ?
            </h3>
            
            {/* Vidéo Secret Beauté */}
            <div className="mb-12 card-premium">
              <div className="relative rounded-lg overflow-hidden bg-neutral-900 aspect-video mb-4">
                <video
                  controls
                  playsInline
                  className="w-full h-full"
                >
                  <source src="/videos/631E24E3-2DB6-41A7-B9FD-47C899EB7A69-video.mp4" type="video/mp4" />
                  Votre navigateur ne supporte pas la lecture vidéo.
                </video>
              </div>
              <p className="text-center text-neutral-600 text-sm">
                Découvrez le secret d'une beauté éclatante avec le collagène marin
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: '1',
                  title: 'Upload 2s',
                  description: 'Téléchargez une photo de votre visage en lumière naturelle',
                },
                {
                  step: '2',
                  title: 'IA Analyse 10s',
                  description: 'Notre technologie scanne votre peau en profondeur',
                },
                {
                  step: '3',
                  title: 'Conseils Instant',
                  description: 'Recevez votre profil beauté et recommandations personnalisées',
                },
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-16 h-16 bg-primary-100 text-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-heading font-bold">
                    {item.step}
                  </div>
                  <h4 className="text-lg font-heading font-semibold text-neutral-900 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-neutral-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalyseIAPage;
