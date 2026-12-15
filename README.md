# Portfolio

Portfolio statique, responsive, avec thème clair/sombre. Aucun outil de build : HTML, CSS et un peu de JavaScript.

## Personnaliser

- `js/data.js` : compétences, projets et parcours (le plus simple à modifier).
- `index.html` : textes de présentation, nom, liens GitHub/LinkedIn, e-mail.
- `js/main.js` : variable `CONTACT_EMAIL` pour le questionnaire de contact.
- `css/style.css` : couleurs dans les variables `:root` et `[data-theme]` en haut du fichier.
- Captures de projets : placez-les dans `img/` et renseignez `image: "img/nom.jpg"` dans `data.js`.

## Tester en local

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Déployer sur GitHub Pages

1. Pousser le contenu de ce dossier à la racine du dépôt (branche `main`).
2. Sur GitHub : **Settings → Pages → Build and deployment**.
3. Source : **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
4. Le site est publié en une à deux minutes sur `https://<utilisateur>.github.io/<depot>/`.
