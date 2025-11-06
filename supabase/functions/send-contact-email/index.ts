import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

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
        const { name, email, subject, message } = await req.json();

        // Validation
        if (!name || !email || !message) {
            throw new Error('Nom, email et message requis');
        }

        // Validation email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            throw new Error('Email invalide');
        }

        // =============== RATE LIMITING CÔTÉ SERVEUR ===============
        
        // Récupérer l'IP du client
        const clientIP = req.headers.get('x-forwarded-for')?.split(',')[0].trim() 
            || req.headers.get('x-real-ip')
            || 'unknown';

        // Créer client Supabase avec service_role key (accès complet)
        const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
        const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
        const supabase = createClient(supabaseUrl, supabaseServiceKey);

        const now = new Date();
        const threeMinutesAgo = new Date(now.getTime() - 3 * 60 * 1000);
        const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);

        // Vérifier limite par IP (1 message toutes les 3 minutes)
        const { data: ipAttempts, error: ipError } = await supabase
            .from('contact_attempts')
            .select('*')
            .eq('ip_address', clientIP)
            .gte('last_attempt_at', threeMinutesAgo.toISOString())
            .order('last_attempt_at', { ascending: false })
            .limit(1);

        if (ipError) {
            console.error('Erreur vérification IP:', ipError);
        } else if (ipAttempts && ipAttempts.length > 0) {
            const lastAttempt = new Date(ipAttempts[0].last_attempt_at);
            const timeDiff = now.getTime() - lastAttempt.getTime();
            const minutesLeft = Math.ceil((180000 - timeDiff) / 60000);
            
            throw new Error(`Trop de tentatives. Veuillez patienter ${minutesLeft} minute(s) avant de renvoyer un message.`);
        }

        // Vérifier limite par email (3 messages par heure)
        const { data: emailAttempts, error: emailError } = await supabase
            .from('contact_attempts')
            .select('*')
            .eq('email', email)
            .gte('last_attempt_at', oneHourAgo.toISOString());

        if (emailError) {
            console.error('Erreur vérification email:', emailError);
        } else if (emailAttempts && emailAttempts.length >= 3) {
            throw new Error('Limite d\'envoi atteinte pour cet email. Veuillez réessayer dans 1 heure.');
        }

        // =============== FIN RATE LIMITING ===============

        const resendKey = Deno.env.get('RESEND_API_KEY');

        if (!resendKey) {
            throw new Error('Configuration email manquante');
        }

        // Déterminer le sujet de l'email
        const emailSubject = subject 
            ? `[Bionomia Contact] ${subject} - ${name}`
            : `[Bionomia Contact] Nouveau message de ${name}`;

        // Template HTML professionnel pour l'email
        const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nouveau message de contact</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background: linear-gradient(135deg, #6B46C1 0%, #D4AF37 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
        }
        .content {
            background: #ffffff;
            padding: 30px;
            border: 1px solid #e5e5e5;
            border-top: none;
        }
        .info-row {
            margin: 15px 0;
            padding: 12px;
            background: #f8f9fa;
            border-left: 4px solid #6B46C1;
            border-radius: 4px;
        }
        .info-label {
            font-weight: 600;
            color: #6B46C1;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 5px;
        }
        .info-value {
            color: #333;
            font-size: 16px;
        }
        .message-box {
            background: #ffffff;
            border: 1px solid #e5e5e5;
            padding: 20px;
            margin: 20px 0;
            border-radius: 8px;
            white-space: pre-wrap;
            line-height: 1.8;
        }
        .footer {
            background: #f8f9fa;
            padding: 20px;
            text-align: center;
            border-radius: 0 0 10px 10px;
            border: 1px solid #e5e5e5;
            border-top: none;
        }
        .footer p {
            margin: 5px 0;
            color: #666;
            font-size: 14px;
        }
        .reply-button {
            display: inline-block;
            background: #6B46C1;
            color: white;
            padding: 12px 30px;
            text-decoration: none;
            border-radius: 6px;
            margin: 15px 0;
            font-weight: 600;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Nouveau message de contact</h1>
        <p style="margin: 10px 0 0 0; opacity: 0.9;">Bionomia.fr</p>
    </div>
    
    <div class="content">
        <div class="info-row">
            <div class="info-label">Nom du client</div>
            <div class="info-value">${name}</div>
        </div>
        
        <div class="info-row">
            <div class="info-label">Email du client</div>
            <div class="info-value">
                <a href="mailto:${email}" style="color: #6B46C1; text-decoration: none;">${email}</a>
            </div>
        </div>
        
        ${subject ? `
        <div class="info-row">
            <div class="info-label">Sujet</div>
            <div class="info-value">${subject}</div>
        </div>
        ` : ''}
        
        <div style="margin: 25px 0;">
            <div class="info-label" style="margin-bottom: 10px;">Message</div>
            <div class="message-box">${message}</div>
        </div>
        
        <div style="text-align: center; margin-top: 30px;">
            <a href="mailto:${email}?subject=Re: ${encodeURIComponent(subject || 'Votre message sur Bionomia')}" class="reply-button">
                Répondre au client
            </a>
        </div>
    </div>
    
    <div class="footer">
        <p><strong>Bionomia</strong> - Beauté Naturelle</p>
        <p>Message reçu via le formulaire de contact du site web</p>
        <p style="font-size: 12px; color: #999; margin-top: 10px;">
            Date: ${new Date().toLocaleString('fr-FR', { 
                dateStyle: 'full', 
                timeStyle: 'short',
                timeZone: 'Europe/Paris'
            })}
        </p>
    </div>
</body>
</html>
        `;

        // Version texte pour les clients qui ne supportent pas HTML
        const textContent = `
NOUVEAU MESSAGE DE CONTACT - BIONOMIA
==========================================

Nom du client: ${name}
Email du client: ${email}
${subject ? `Sujet: ${subject}` : ''}

MESSAGE:
${message}

==========================================
Message reçu via le formulaire de contact du site Bionomia.fr
Date: ${new Date().toLocaleString('fr-FR', { 
    dateStyle: 'full', 
    timeStyle: 'short',
    timeZone: 'Europe/Paris'
})}

Pour répondre au client, envoyez un email à: ${email}
        `;

        // Envoyer l'email via Resend
        const resendResponse = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${resendKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from: 'Bionomia Contact <no-reply@bionomia.fr>',
                to: ['contact@bionomia.fr'],
                subject: emailSubject,
                html: htmlContent,
                text: textContent,
                reply_to: email,
                tags: [
                    { name: 'category', value: 'contact-form' },
                    { name: 'subject', value: subject || 'general' }
                ]
            })
        });

        if (!resendResponse.ok) {
            const errorText = await resendResponse.text();
            console.error('Erreur Resend:', errorText);
            
            // Vérifier si c'est une erreur de domaine non vérifié
            if (errorText.includes('domain') || errorText.includes('verify')) {
                throw new Error('Domaine email non verifie. Veuillez configurer Resend avec bionomia.fr');
            }
            
            throw new Error('Erreur envoi email');
        }

        const resendData = await resendResponse.json();

        // Enregistrer la tentative dans la base
        const { error: insertError } = await supabase
            .from('contact_attempts')
            .insert({
                ip_address: clientIP,
                email: email,
                last_attempt_at: now.toISOString(),
                attempt_count: 1
            });

        if (insertError) {
            console.error('Erreur enregistrement tentative:', insertError);
            // Ne pas bloquer l'envoi si l'enregistrement échoue
        }

        return new Response(JSON.stringify({
            data: {
                success: true,
                message: 'Message envoye avec succes',
                emailId: resendData.id
            }
        }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Erreur envoi contact:', error);

        return new Response(JSON.stringify({
            error: {
                code: 'SEND_ERROR',
                message: error.message || 'Erreur lors de l\'envoi'
            }
        }), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});
