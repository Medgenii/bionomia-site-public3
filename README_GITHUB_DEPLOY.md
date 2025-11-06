# 🚀 Guide Complet - Upload GitHub pour Redéploiement

## 📋 Fichiers Inclus dans ce Package

### 🔧 Fichiers de Configuration (À Mettre à Jour)
- ✅ `package.json` - Corrigé (dépendances dans le bon dossier)
- ✅ `vercel.json` - Corrigé (npm au lieu de pnpm)
- ✅ `vite.config.ts` - Configuration Vite
- ✅ `tailwind.config.js` - Configuration TailwindCSS
- ✅ `postcss.config.js` - Configuration PostCSS
- ✅ `tsconfig.json` - Configuration TypeScript
- ✅ `tsconfig.app.json` - Configuration TypeScript app
- ✅ `tsconfig.node.json` - Configuration TypeScript Node
- ✅ `components.json` - Configuration shadcn/ui
- ✅ `eslint.config.js` - Configuration ESLint

### 📁 Structure des Dossiers à Copier
- 📂 `src/` - Tout le code source
- 📂 `public/` - Assets publics (images, vidéos)
- 📂 `supabase/` - Fonctions Edge
- 📄 `index.html` - Point d'entrée
- 📄 `README.md` - Documentation

## 🎯 Instructions d'Upload GitHub

### Méthode 1 : Upload Multiple sur GitHub Web

#### Étape 1 : Préparer le Repository
1. Allez sur : https://github.com/Medgenii/bionomia-site-public
2. Cliquez sur "Add file" → "Upload files"

#### Étape 2 : Upload les Fichiers de Configuration
**Dans l'ordre :**

1. **package.json**
   - Cliquez "Upload files"
   - Glissez le fichier `package.json` corrigé
   - Commit : "Fix: Configuration package.json corrigée"
   - Cliquez "Commit changes"

2. **vercel.json**
   - Même procédure
   - Commit : "Fix: Configuration vercel.json npm"
   - Cliquez "Commit changes"

3. **Autres fichiers de config**
   - Uploadez : `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`
   - Commit : "Fix: Configuration build tools"

#### Étape 3 : Upload les Dossiers
1. **Src**
   - Créez un dossier `src`
   - Uploadez tous les fichiers du dossier `/src`

2. **Public**
   - Créez un dossier `public`
   - Uploadez tous les fichiers du dossier `/public`

3. **Supabase**
   - Créez un dossier `supabase`
   - Uploadez tous les fichiers du dossier `/supabase`

#### Étape 4 : Upload les Fichiers Restants
- `index.html`
- `README.md`
- Tous les autres fichiers `.json`, `.js`, `.ts`

### Méthode 2 : Script d'Upload Automatique

Si vous avez accès au repository en local :

```bash
# Cloner le repository
git clone https://github.com/Medgenii/bionomia-site-public.git
cd bionomia-site-public

# Copier tous les fichiers corrigés
cp /chemin/vers/github-deploy/* .

# Commit et push
git add .
git commit -m "Fix: Configuration complète corrigée pour déploiement Vercel"
git push origin main
```

## ⚙️ Configuration Vercel Post-Upload

### Variables d'Environnement
1. Allez sur Vercel Dashboard
2. Project Settings → Environment Variables
3. Ajoutez :

```env
VITE_SUPABASE_URL=https://abeylsffqtrghdnbiwwp.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiZXlsc2ZmcXRyZ2hkbmJpd3dwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxODQyNTksImV4cCI6MjA3Nzc2MDI1OX0.36UbC3qyH7QszbC-n-_ezhxoux82SrbuZZITIJjO-no
VITE_GOOGLE_MAPS_API_KEY=AIzaSyCO0kKndUNlmQi3B5mxy4dblg_8WYcuKuk
```

### Build Settings Vercel
- **Build Command** : `npm run build`
- **Output Directory** : `dist`
- **Install Command** : `npm install`
- **Framework** : Vite

## ✅ Checklist Post-Upload

### GitHub Repository
- [ ] Tous les fichiers uploadés
- [ ] Structure de dossiers correcte
- [ ] Fichiers de configuration mis à jour
- [ ] Commit message descriptif

### Vercel
- [ ] Build automatique triggeré
- [ ] Variables d'environnement configurées
- [ ] Déploiement successful (✅)
- [ ] Site accessible sur bionomia.bio

## 🚨 Dépannage

### Build Failed
1. Vérifier les logs de build sur Vercel
2. S'assurer que `package.json` a les bonnes dépendances
3. Confirmer que `vercel.json` utilise `npm`

### 404 Error
1. Vérifier `vercel.json` rewrites
2. Vider le cache navigateur
3. Attendre 2-3 minutes après déploiement

### Variables Non Recognized
1. Vérifier préfixe `VITE_`
2. Redéployer après ajout des variables
3. Confirmer dans Project Settings

## 🎉 Résultat Attendu

Après upload et configuration :
- ✅ Build réussi sans erreur
- ✅ Site fonctionnel sur bionomia.bio
- ✅ Plus d'erreur 404
- ✅ Supabase configuré correctement

---
*Guide créé le 2025-11-06 18:29:11*
