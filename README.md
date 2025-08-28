// Portfolio Ilyes — Vite + React + Tailwind

Site de portfolio (Vite + React + Tailwind) avec thème dark/light, cartes, et CV PDF servi depuis `public/`.

## Lancer en local
- npm install
- npm run dev
- Ouvrir l’URL affichée (ex: http://localhost:5173)

Build de prod:
- npm run build (génère `dist/`)
- npm run preview (aperçu local du build)

## CV (PDF)
- Déposer le fichier dans `public/`
- Le projet pointe sur: `public/CV Ilyes FATHI.pdf`
- Pour un nom sans espaces, renommer en `public/cv.pdf` et ajuster `src/Portfolio.jsx` → `const RESUME_URL = "/cv.pdf"`

## Déploiement conseillé: Vercel (gratuit)
Pré‑requis: compte GitHub + Vercel.

1) Vérifier le build local
- npm install
- npm run build (doit réussir)

2) Initialiser Git et push sur GitHub
- git init
- git add .
- git commit -m "init portfolio"
- git branch -M main
- git remote add origin https://github.com/<user>/<repo>.git
- git push -u origin main

3) Importer sur Vercel
- Aller sur https://vercel.com → Add New Project → Import Git Repository
- Sélectionner le repo GitHub
- Vercel détecte Vite automatiquement
  - Install Command: `npm install`
  - Build Command: `npm run build`
  - Output Directory: `dist`
- Cliquer Deploy

4) Vérifier en production
- Ouvrir l’URL `https://….vercel.app`
- Tester “Voir CV” / “Télécharger” → le PDF est servi depuis `/CV%20Ilyes%20FATHI.pdf`

Mises à jour:
- Chaque `git push` sur `main` déclenche un redeploy
- Les branches créent des Previews automatiques (URLs temporaires)

## Notes
- Node 18+ requis (voir `package.json > engines`)
- Tailwind: `darkMode: 'class'`, variantes `dark:` générées via `content` dans `tailwind.config.js`

