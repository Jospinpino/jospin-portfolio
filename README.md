# Portfolio de Jospin Faleti

Portfolio personnel présentant mon profil, mes compétences, mon parcours et une sélection de projets en développement web, systèmes, réseaux et cybersécurité.

**Démo en ligne :** [jospinpino.github.io/jospin-portfolio](https://jospinpino.github.io/jospin-portfolio/)

## Aperçu

Ce site est une page statique conçue pour présenter mon parcours de manière claire, rapide et responsive. Il rassemble notamment :

- une présentation professionnelle ;
- mes domaines d'expertise ;
- mes compétences techniques ;
- mes expériences et mon parcours académique ;
- mes certifications ;
- une sélection de projets avec liens vers les démos ou le code source ;
- mes coordonnées professionnelles.

## Fonctionnalités

- Design sombre et responsive, adapté aux écrans mobiles, tablettes et ordinateurs ;
- navigation interne avec liens vers les différentes sections ;
- animations d'apparition au défilement avec `IntersectionObserver` ;
- diaporamas automatiques pour les aperçus de projets ;
- respect de la préférence `prefers-reduced-motion` ;
- lien d'accès rapide vers le contenu principal ;
- styles de focus visibles pour la navigation au clavier ;
- métadonnées SEO et Open Graph ;
- aucune dépendance JavaScript externe.

## Technologies

- HTML5 sémantique ;
- CSS3 avec variables, grille, flexbox et media queries ;
- JavaScript moderne (`ES6`) ;
- GitHub Pages pour l'hébergement.

## Structure du projet

```text
.
├── index.html       # Structure, contenu et métadonnées du portfolio
├── index.css        # Mise en page, composants et responsive
├── components.css   # Accessibilité et styles globaux complémentaires
├── index.js         # Animations, diaporamas et ordre des projets
└── screenshots/     # Captures utilisées dans les aperçus de projets
```

## Lancer le projet localement

Le portfolio ne nécessite aucune installation de dépendances ni étape de compilation.

### Avec Python

Depuis la racine du projet :

```bash
python -m http.server 8000
```

Puis ouvrir [http://localhost:8000](http://localhost:8000).

### Avec VS Code

Ouvrir `index.html` avec l'extension **Live Server**, ou utiliser un autre serveur local de votre choix.

## Déploiement

Le site est conçu pour être publié avec **GitHub Pages** à la racine du dépôt. Après avoir poussé les modifications sur la branche configurée pour Pages, le site est accessible à l'adresse indiquée dans la section Aperçu.

## Personnalisation

- Modifier les informations personnelles et les sections dans `index.html` ;
- ajuster les couleurs, les espacements et le responsive dans `index.css` ;
- modifier les animations ou le comportement des diaporamas dans `index.js` ;
- ajouter les nouvelles captures dans `screenshots/` puis les référencer dans `index.html`.

## Contact

- **E-mail :** [jospinfaleti1@gmail.com](mailto:jospinfaleti1@gmail.com)
- **LinkedIn :** [Jospin Faleti](https://www.linkedin.com/in/jospin-faleti-9a6a0124a)
- **GitHub :** [Jospinpino](https://github.com/Jospinpino)
- **WhatsApp :** [+229 0154263266](https://wa.me/2290154263266)
