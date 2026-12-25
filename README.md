# SeneTeranga — Portfolio Angular

Portfolio professionnel bilingue (français / anglais), reconstruit avec Angular standalone et une interface responsive.

## Prérequis

- Node.js 22.22.3+ ou 24.15.0+ (compatibilité Angular 22)
- npm

## Installation et lancement

```bash
npm install
npm start
```

Puis ouvrir l’adresse locale indiquée par Angular CLI (par défaut `http://localhost:4200`).

## Production

```bash
npm run build
```

Le résultat est généré dans `dist/seneteranga-portfolio/browser/`.

## Déploiement sur GitHub Pages

1. Créer un dépôt GitHub public, par exemple `seneteranga-portfolio`.
2. Envoyer le contenu de ce dossier à la branche `main`.
3. Dans **Settings → Pages**, choisir **GitHub Actions** comme source de déploiement.
4. Le workflow `.github/workflows/deploy.yml` construit et publie automatiquement le site à chaque push sur `main`.
5. Pour un dépôt nommé `username.github.io`, adapter le `--base-href` du workflow à `/`.

## Personnalisation

- Contenus français et anglais : `src/app/portfolio.data.ts`.
- Structure et rendu : `src/app/app.component.html` et `src/app/app.component.ts`.
- Styles : `src/styles.css`.
- Logo : ajouter `logo.png` dans `src/assets/` si tu disposes du fichier. Un monogramme STE sert de solution de repli.
- Coordonnées et liens GitHub : vérifier les deux liens dans `app.component.html` avant publication.

## Confidentialité des projets

Un portfolio public n’exige pas de publier le code des projets clients. Les projets confidentiels sont présentés sans lien vers leurs dépôts privés. Ne jamais ajouter de jeton, mot de passe, fichier `.env`, données client ou code propriétaire dans ce dépôt public. Ajouter uniquement des captures ou démonstrations autorisées par le client.

Les descriptions des projets collectifs, académiques, personnels et clients restent différenciées. Vérifier les informations et obtenir les autorisations nécessaires avant publication.
