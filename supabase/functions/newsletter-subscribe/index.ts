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
        const { email } = await req.json();

        if (!email || !email.includes('@')) {
            throw new Error('Email invalide');
        }

        // Récupérer les variables d'environnement
        const supabaseUrl = Deno.env.get('SUPABASE_URL');
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
        const resendKey = Deno.env.get('RESEND_API_KEY');

        if (!supabaseUrl || !serviceRoleKey) {
            throw new Error('Configuration Supabase manquante');
        }

        // Insérer l'email dans la base de données
        const insertResponse = await fetch(
            `${supabaseUrl}/rest/v1/newsletter_subscribers`,
            {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json',
                    'Prefer': 'return=representation,resolution=ignore-duplicates'
                },
                body: JSON.stringify({
                    email: email,
                    source: 'newsletter',
                    is_active: true
                })
            }
        );

        if (!insertResponse.ok) {
            const errorText = await insertResponse.text();
            
            // Si l'email existe déjà, retourner un message de succès quand même
            if (errorText.includes('duplicate') || errorText.includes('unique')) {
                return new Response(JSON.stringify({
                    data: {
                        success: true,
                        message: 'Vous êtes déjà inscrit à notre newsletter'
                    }
                }), {
                    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
                });
            }
            
            throw new Error(`Erreur base de données: ${errorText}`);
        }

        // Envoyer l'email de bienvenue (si Resend configuré)
        if (resendKey) {
            const welcomeEmailHtml = generateWelcomeEmailHtml(email);
            
            const emailResponse = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${resendKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    from: 'Bionomia <noreply@bionomia.bio>',
                    to: email,
                    subject: 'Bienvenue dans la Communaute Bionomia',
                    html: welcomeEmailHtml
                })
            });

            if (!emailResponse.ok) {
                console.error('Erreur envoi email:', await emailResponse.text());
            }
        } else {
            console.warn('RESEND_API_KEY non configurée - email non envoyé');
        }

        return new Response(JSON.stringify({
            data: {
                success: true,
                message: 'Merci ! Vous recevrez bientôt nos conseils beauté exclusifs'
            }
        }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Erreur newsletter:', error);

        const errorResponse = {
            error: {
                code: 'NEWSLETTER_ERROR',
                message: error.message || 'Erreur lors de l\'inscription'
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});

function generateWelcomeEmailHtml(userEmail: string): string {
    return `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bienvenue chez Bionomia</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5;">
        <tr>
            <td align="center" style="padding: 40px 20px;">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden;">
                    <!-- Header -->
                    <tr>
                        <td style="background: linear-gradient(135deg, #8B5CF6 0%, #D946EF 100%); padding: 50px 30px; text-align: center;">
                            <h1 style="color: #ffffff; margin: 0; font-size: 32px; font-weight: bold;">Bienvenue dans la Communauté Bionomia</h1>
                            <p style="color: #ffffff; margin: 15px 0 0 0; font-size: 16px; opacity: 0.9;">Là où l'Océan rencontre la Beauté</p>
                        </td>
                    </tr>
                    
                    <!-- Message de bienvenue -->
                    <tr>
                        <td style="padding: 40px 30px;">
                            <h2 style="color: #333; font-size: 24px; margin: 0 0 20px 0;">Nous sommes ravis de vous accueillir</h2>
                            <p style="color: #666; line-height: 1.8; margin: 0 0 20px 0; font-size: 16px;">
                                Merci de nous faire confiance pour votre beauté naturelle. En rejoignant notre communauté, vous accédez à :
                            </p>
                            <ul style="color: #666; line-height: 1.8; padding-left: 20px; margin: 0 0 30px 0;">
                                <li style="margin-bottom: 10px;">Des conseils beauté exclusifs et personnalisés</li>
                                <li style="margin-bottom: 10px;">Les dernières découvertes en collagène marin</li>
                                <li style="margin-bottom: 10px;">Des offres spéciales réservées aux abonnés</li>
                                <li style="margin-bottom: 10px;">Des astuces pour une peau éclatante au naturel</li>
                            </ul>
                        </td>
                    </tr>
                    
                    <!-- Code Promo -->
                    <tr>
                        <td style="padding: 0 30px 40px 30px;">
                            <div style="background: linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%); padding: 30px; border-radius: 8px; text-align: center; border: 2px dashed #F59E0B;">
                                <h3 style="color: #92400E; margin: 0 0 15px 0; font-size: 20px;">Cadeau de Bienvenue</h3>
                                <p style="color: #78350F; margin: 0 0 20px 0; font-size: 16px;">Profitez de <strong>15% de réduction</strong> sur votre première commande</p>
                                <div style="background: #ffffff; padding: 15px; border-radius: 6px; display: inline-block; margin-bottom: 15px;">
                                    <p style="margin: 0; color: #92400E; font-size: 14px; font-weight: normal;">Code promo :</p>
                                    <p style="margin: 5px 0 0 0; color: #8B5CF6; font-size: 28px; font-weight: bold; letter-spacing: 2px;">BIENVENUE15</p>
                                </div>
                                <p style="color: #78350F; margin: 0; font-size: 12px;">Valable sur tous nos produits, sans minimum d'achat</p>
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Trilogie Beauté Marine -->
                    <tr>
                        <td style="padding: 0 30px 40px 30px;">
                            <h3 style="color: #333; font-size: 22px; margin: 0 0 25px 0; text-align: center;">Notre Trilogie Beauté Marine</h3>
                            <div style="background: #f9f9f9; padding: 25px; border-radius: 8px;">
                                <div style="margin-bottom: 20px;">
                                    <h4 style="color: #8B5CF6; margin: 0 0 10px 0; font-size: 18px;">Beauty Collagen Marine</h4>
                                    <p style="color: #666; margin: 0; line-height: 1.6; font-size: 14px;">Collagène marin hydrolysé premium pour une peau ferme et éclatante. Résultats visibles en 4 semaines.</p>
                                </div>
                                <div style="margin-bottom: 20px;">
                                    <h4 style="color: #8B5CF6; margin: 0 0 10px 0; font-size: 18px;">Sérum Marin Intense</h4>
                                    <p style="color: #666; margin: 0; line-height: 1.6; font-size: 14px;">Hydratation profonde grâce aux actifs marins concentrés. Pénétration immédiate pour une action ciblée.</p>
                                </div>
                                <div>
                                    <h4 style="color: #8B5CF6; margin: 0 0 10px 0; font-size: 18px;">Crème Régénérante Océane</h4>
                                    <p style="color: #666; margin: 0; line-height: 1.6; font-size: 14px;">Formule exclusive aux minéraux marins pour régénérer et protéger votre peau jour et nuit.</p>
                                </div>
                            </div>
                        </td>
                    </tr>
                    
                    <!-- CTA -->
                    <tr>
                        <td style="padding: 0 30px 40px 30px; text-align: center;">
                            <a href="https://www.amazon.fr/dp/B0DJHK6KJ3" style="display: inline-block; background: linear-gradient(135deg, #8B5CF6 0%, #D946EF 100%); color: white; padding: 16px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">Découvrir nos Produits</a>
                        </td>
                    </tr>
                    
                    <!-- Analyse IA -->
                    <tr>
                        <td style="padding: 0 30px 40px 30px;">
                            <div style="background: #F3F4F6; padding: 25px; border-radius: 8px; text-align: center;">
                                <h4 style="color: #333; margin: 0 0 15px 0; font-size: 18px;">Vous n'avez pas encore fait votre analyse ?</h4>
                                <p style="color: #666; margin: 0 0 20px 0; line-height: 1.6;">Découvrez votre profil peau en 60 secondes avec notre IA beauté gratuite</p>
                                <a href="https://bionomia.bio/analyse-ia" style="display: inline-block; background: white; color: #8B5CF6; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; border: 2px solid #8B5CF6;">Faire mon analyse gratuite</a>
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="padding: 30px; text-align: center; background-color: #f9f9f9; border-top: 1px solid #e5e5e5;">
                            <p style="color: #666; font-size: 14px; margin: 0 0 15px 0;">
                                <a href="https://www.instagram.com/bionomia.bio" style="color: #8B5CF6; text-decoration: none; margin: 0 10px;">Instagram</a> |
                                <a href="https://www.facebook.com/bionomia.bio" style="color: #8B5CF6; text-decoration: none; margin: 0 10px;">Facebook</a> |
                                <a href="mailto:contact@bionomia.bio" style="color: #8B5CF6; text-decoration: none; margin: 0 10px;">Contact</a>
                            </p>
                            <p style="color: #999; font-size: 12px; margin: 0;">© 2025 Bionomia. Tous droits réservés.</p>
                            <p style="color: #999; font-size: 11px; margin: 10px 0 0 0;">
                                <a href="#" style="color: #999; text-decoration: underline;">Se désabonner</a>
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;
}
