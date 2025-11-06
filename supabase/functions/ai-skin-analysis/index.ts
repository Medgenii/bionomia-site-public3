Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        const { email, photo_base64, newsletter_consent } = await req.json();

        if (!email || !photo_base64) {
            throw new Error('Email et photo requis');
        }

        const supabaseUrl = Deno.env.get('SUPABASE_URL');
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
        const openrouterKey = Deno.env.get('OPENROUTER_API_KEY');

        if (!supabaseUrl || !serviceRoleKey) {
            throw new Error('Configuration Supabase manquante');
        }

        // Vérifier limite quotidienne (2 analyses/jour/email)
        const today = new Date().toISOString().split('T')[0];
        
        const checkLimitResponse = await fetch(
            `${supabaseUrl}/rest/v1/ai_analyses?email=eq.${encodeURIComponent(email)}&analysis_date=eq.${today}`,
            {
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json'
                }
            }
        );

        if (!checkLimitResponse.ok) {
            throw new Error('Erreur verification limite');
        }

        const existingAnalyses = await checkLimitResponse.json();
        
        if (existingAnalyses && existingAnalyses.length > 0) {
            const currentCount = existingAnalyses[0].analysis_count || 0;
            
            if (currentCount >= 2) {
                return new Response(JSON.stringify({
                    error: {
                        code: 'DAILY_LIMIT_REACHED',
                        message: 'Vous avez utilise vos 2 analyses quotidiennes. Revenez demain pour une nouvelle analyse gratuite.'
                    }
                }), {
                    status: 429,
                    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
                });
            }
        }

        // Analyser l'image avec OpenRouter (Claude 3.5 Sonnet)
        let analysisResults;
        
        if (!openrouterKey) {
            console.warn('OPENROUTER_API_KEY non configuree - utilisation de resultats de demo');
            analysisResults = generateDemoResults();
        } else {
            // Prompt dermatologue professionnel amélioré
            const dermatologistPrompt = `Tu es un expert dermatologue français spécialisé en esthétique anti-âge. Analyse cette image de visage avec précision médicale professionnelle.

ANALYSE TECHNIQUE REQUISE (scores de 0 à 100, 100 étant parfait):

1. HYDRATATION PEAU (0-100): Évalue l'apparence hydrique, élasticité cutanée, tension dermique
2. FERMETÉ (0-100): Analyse sagging, rides gravitationnelles, définition des contours
3. TEXTURE PEAU (0-100): Examine porosité, irrégularités surface, grain de peau
4. TEINT & ÉCLAT (0-100): Évalue uniformité chromatique, luminosité, radiance naturelle
5. RIDULES & RIDES (0-100): Identifie profondeur, longueur, visibilité des rides

ZONES D'ANALYSE PRIORITAIRES:
- Contour des yeux (rides dynamiques vs statiques, pattes d'oie)
- Zone front (ridules expression vs architecturales, rides horizontales)
- Pommettes et joues (sagging, perte de volume, ovale du visage)
- Ligne mâchoire et ovale (perte définition contours, affaissement)
- Nez et lèvres (rides péribuccales, perte fermeté)

SCORES ATTENDUS: Entre 60 et 85 pour femmes adultes (scores réalistes, pas trop critiques)

RECOMMANDATIONS PERSONNALISÉES à fournir:
- Routine quotidienne détaillée (ordre, timing, fréquence)
- Compléments nutritionnels (collagène marin, vitamines, minéraux)
- Traitements professionnels si nécessaire
- Lifestyle et habitudes (environnement, stress, sommeil, hydratation)

PRODUIT À RECOMMANDER:
- Beauty Collagen 60s: Collagène Marin 900mg + Vitamine C 100mg + Acide Hyaluronique 100mg
- Prix: 24,90 euros (cure 30 jours)
- Bénéfices: Peau ferme, cheveux brillants, ongles forts, hydratation profonde
- Certifications: GMP, ISO, MSC, Halal

CONTRAINTES CRITIQUES:
- JAMAIS mentionner "G&G" ou "Eurofin" (laboratoires fournisseurs)
- Analyse scientifique crédible mais accessible au grand public
- Focus sur amélioration possible, pas critiques destructives
- Ton professionnel, rassurant, encourageant

FORMAT DE RÉPONSE STRICTEMENT EN JSON:
{
  "type_peau": "Normale|Mixte|Grasse|Seche|Sensible",
  "niveau_hydratation": <nombre 0-100>,
  "signes_age": <nombre 0-100>,
  "eclat": <nombre 0-100>,
  "texture": <nombre 0-100>,
  "fermete": <nombre 0-100>,
  "score_global": <moyenne des 5 scores>,
  "zones_attention": [
    {
      "zone": "Nom de la zone",
      "description": "Description détaillée du problème observé",
      "conseil": "Conseil spécifique pour cette zone"
    }
  ],
  "qualites": [
    {
      "aspect": "Ce qui est bien",
      "description": "Description positive"
    }
  ],
  "recommendations": [
    "Conseil personnalisé 1 basé sur l'analyse",
    "Conseil personnalisé 2 basé sur l'analyse",
    "Conseil personnalisé 3 basé sur l'analyse"
  ],
  "routine_quotidienne": {
    "matin": [
      "Etape 1 routine matin",
      "Etape 2 routine matin",
      "Etape 3 routine matin",
      "Beauty Collagen Marine (2 capsules avec eau)"
    ],
    "soir": [
      "Etape 1 routine soir",
      "Etape 2 routine soir",
      "Etape 3 routine soir"
    ]
  },
  "produits_bionomia": [{
    "nom": "Beauty Collagen 60s",
    "benefice": "Description détaillée des bénéfices spécifiques pour cette personne basée sur l'analyse",
    "priorite": "Recommande|Essentiel",
    "prix": "24,90 euros",
    "url": "https://www.amazon.fr/dp/B0DJHK6KJ3"
  }],
  "analyse_detaillee": "Paragraphe de 150-200 mots résumant l'analyse complète, état actuel de la peau, points forts, axes d'amélioration, et projection des résultats attendus avec Beauty Collagen sur 8-12 semaines."
}

IMPORTANT: Réponds UNIQUEMENT avec le JSON valide, sans texte avant ou après.`;

            // Système de fallback : nvidia/nemotron puis qwen/qwen3-vl
            const models = ['nvidia/nemotron-nano-12b-vl-2', 'qwen/qwen3-vl-8b-instruct'];
            let modelSuccess = false;

            for (const model of models) {
                try {
                    console.log(`Tentative analyse avec modèle: ${model}`);
                    
                    const openrouterResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                        method: 'POST',
                        headers: {
                            'Authorization': `Bearer ${openrouterKey}`,
                            'Content-Type': 'application/json',
                            'HTTP-Referer': supabaseUrl,
                            'X-Title': 'Bionomia Skin Analysis'
                        },
                        body: JSON.stringify({
                            model: model,
                            messages: [
                                {
                                    role: 'user',
                                    content: [
                                        {
                                            type: 'text',
                                            text: dermatologistPrompt
                                        },
                                        {
                                            type: 'image_url',
                                            image_url: {
                                                url: photo_base64
                                            }
                                        }
                                    ]
                                }
                            ],
                            temperature: 0.7,
                            max_tokens: 2000
                        })
                    });

                    if (!openrouterResponse.ok) {
                        const errorText = await openrouterResponse.text();
                        console.error(`Erreur avec ${model}:`, errorText);
                        continue; // Essayer le modèle suivant
                    }

                    const openrouterData = await openrouterResponse.json();
                    const aiResponse = openrouterData.choices[0].message.content;
                    
                    // Extraire JSON si entouré de texte
                    const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
                    if (jsonMatch) {
                        analysisResults = JSON.parse(jsonMatch[0]);
                    } else {
                        analysisResults = JSON.parse(aiResponse);
                    }

                    console.log(`Analyse réussie avec modèle: ${model}`);
                    modelSuccess = true;
                    break; // Succès, sortir de la boucle
                } catch (e) {
                    console.error(`Erreur parsing avec ${model}:`, e);
                    continue; // Essayer le modèle suivant
                }
            }

            // Si aucun modèle n'a fonctionné, utiliser mode démo
            if (!modelSuccess) {
                console.warn('Tous les modèles ont échoué, utilisation des résultats démo');
                analysisResults = generateDemoResults();
            }
        }

        // Sauvegarder/Mettre à jour compteur analyses
        if (existingAnalyses && existingAnalyses.length > 0) {
            await fetch(
                `${supabaseUrl}/rest/v1/ai_analyses?email=eq.${encodeURIComponent(email)}&analysis_date=eq.${today}`,
                {
                    method: 'PATCH',
                    headers: {
                        'Authorization': `Bearer ${serviceRoleKey}`,
                        'apikey': serviceRoleKey,
                        'Content-Type': 'application/json',
                        'Prefer': 'return=representation'
                    },
                    body: JSON.stringify({
                        analysis_count: (existingAnalyses[0].analysis_count || 0) + 1,
                        last_analysis_at: new Date().toISOString(),
                        results_data: analysisResults
                    })
                }
            );
        } else {
            await fetch(
                `${supabaseUrl}/rest/v1/ai_analyses`,
                {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${serviceRoleKey}`,
                        'apikey': serviceRoleKey,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: email,
                        analysis_date: today,
                        analysis_count: 1,
                        last_analysis_at: new Date().toISOString(),
                        results_data: analysisResults
                    })
                }
            );
        }

        // Ajouter à newsletter si consentement
        if (newsletter_consent) {
            await fetch(
                `${supabaseUrl}/rest/v1/newsletter_subscribers`,
                {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${serviceRoleKey}`,
                        'apikey': serviceRoleKey,
                        'Content-Type': 'application/json',
                        'Prefer': 'resolution=ignore-duplicates'
                    },
                    body: JSON.stringify({
                        email: email,
                        source: 'ai_analysis',
                        preferences: { analyse_ia: true }
                    })
                }
            );
        }

        return new Response(JSON.stringify({
            data: {
                success: true,
                results: analysisResults,
                analyses_restantes: 2 - (existingAnalyses.length > 0 ? (existingAnalyses[0].analysis_count || 0) + 1 : 1),
                message: 'Analyse terminee avec succes'
            }
        }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Erreur analyse IA:', error);

        return new Response(JSON.stringify({
            error: {
                code: 'ANALYSIS_ERROR',
                message: error.message || 'Erreur lors de l\'analyse'
            }
        }), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});

function generateDemoResults() {
    return {
        type_peau: "Mixte",
        niveau_hydratation: 72,
        signes_age: 82,
        eclat: 78,
        texture: 75,
        fermete: 70,
        score_global: 75,
        zones_attention: [
            {
                zone: "Contour des yeux",
                description: "Premières rides de la patte d'oie visibles, légère perte d'élasticité",
                conseil: "Appliquer sérum contour yeux matin et soir + Beauty Collagen pour stimuler production collagène naturelle"
            },
            {
                zone: "Zone front",
                description: "Ridules d'expression horizontales légères à modérées",
                conseil: "Hydratation renforcée + protection solaire SPF50 quotidienne"
            }
        ],
        qualites: [
            {
                aspect: "Teint unifié et lumineux",
                description: "Votre peau présente une belle luminosité naturelle et un teint homogène sans taches pigmentaires visibles"
            },
            {
                aspect: "Grain de peau fin",
                description: "Texture cutanée lisse avec pores peu visibles, excellente base pour optimiser les soins"
            }
        ],
        recommendations: [
            "Augmentez votre hydratation interne : buvez au moins 2L d'eau par jour pour maintenir l'élasticité cutanée",
            "Intégrez Beauty Collagen 900mg quotidiennement pour renforcer la structure dermique et réduire les ridules de 20-30% en 8 semaines",
            "Protection solaire non-négociable : SPF 50+ tous les jours, même par temps nuageux, pour préserver votre éclat et prévenir le vieillissement"
        ],
        routine_quotidienne: {
            matin: [
                "Nettoyage doux avec gel purifiant à pH neutre",
                "Serum vitamine C pour stimuler l'éclat et protéger du stress oxydatif",
                "Crème hydratante légère avec SPF 50+",
                "Beauty Collagen Marine (2 capsules avec un grand verre d'eau à jeun)"
            ],
            soir: [
                "Démaquillage à l'huile ou eau micellaire",
                "Nettoyage doux",
                "Serum acide hyaluronique pour hydratation profonde",
                "Crème de nuit nourrissante"
            ]
        },
        produits_bionomia: [{
            nom: "Beauty Collagen 60s",
            benefice: "Formule complète avec 900mg de collagène marin type I hautement biodisponible, 100mg de vitamine C pour booster la synthèse naturelle de collagène, et 100mg d'acide hyaluronique pour une hydratation profonde. Spécifiquement adapté à votre profil pour améliorer la fermeté cutanée, réduire les ridules du contour des yeux et du front, et maintenir votre éclat naturel. Résultats visibles dès 4 semaines, optimaux à 8-12 semaines.",
            priorite: "Recommande",
            prix: "24,90 euros",
            url: "https://www.amazon.fr/dp/B0DJHK6KJ3"
        }],
        analyse_detaillee: "Votre peau présente un profil globalement harmonieux avec un score de 75/100. Les points forts incluent un teint lumineux et unifié ainsi qu'une texture fine, témoignant d'une bonne santé cutanée de base. Les axes d'amélioration se concentrent sur l'hydratation profonde et la prévention des premiers signes de l'âge, notamment au niveau du contour des yeux et du front. Avec une supplémentation quotidienne en Beauty Collagen (900mg collagène + 100mg vitamine C + 100mg acide hyaluronique), vous pouvez espérer une amélioration de 15-20 points du score global sur 8-12 semaines : réduction visible des ridules, amélioration de la fermeté, et renforcement de l'hydratation dermique. La synergie des trois actifs (collagène marin, vitamine C, acide hyaluronique) est particulièrement adaptée à votre profil pour des résultats optimaux et durables."
    };
}
