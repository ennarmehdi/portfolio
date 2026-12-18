# Portfolio BTS SIO SISR · Mehdi Ennar
Site statique, sans dépendance externe (librairies et polices dans `vendor/`).
## Mise en ligne
1. Dépose ce dossier dans un dépôt GitHub (branche `main`).
2. Settings › Pages › Source : **GitHub Actions**. Le workflow `.github/workflows/pages.yml` publie à chaque push.
## À personnaliser
- `data.js` : réalisations, statuts des étapes Proxmox, outils du stage, actualités de veille.
- `app2.js` : `FORMSPREE_ID` pour recevoir les messages du formulaire (sinon l'e-mail s'ouvre).
