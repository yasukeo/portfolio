# Yasser Etebbai — Portfolio

Un portfolio en français à la croisée de l’intelligence artificielle, de la data et des produits web.

**Site :** [portfolio-pi-gules-33.vercel.app](https://portfolio-pi-gules-33.vercel.app)

## Démarrer

Node.js 20.9 ou plus récent et npm sont nécessaires.

```bash
npm ci
npm run dev
```

Ouvrir [localhost:3000](http://localhost:3000).

```bash
npm run typecheck
npm run build
npm start
# Dans un autre terminal, avec le serveur de production actif :
npm run check:site
```

`check:site` vérifie les pages, les fiches projets, les liens internes, les fichiers statiques, le CV, les métadonnées sociales et la réponse 404 via HTTP. Pour utiliser un autre serveur : `npm run check:site -- https://votre-domaine.fr`.

## Expérience

- Direction visuelle porcelaine et bleu cobalt, typographie Manrope / DM Sans, cartes et navigation arrondies.
- Sphère de points interactive en Canvas 2D, sans dépendance 3D, avec deux palettes et un bouton pause.
- Animations d’apparition et interactions Motion, avec respect de `prefers-reduced-motion`.
- Modes clair et sombre persistants, navigation mobile et liens d’évitement au clavier.
- Six projets en accueil, douze projets dans l’archive filtrable et une fiche statique pour chacun.
- Parcours au ministère de l’Économie et des Finances et chez Atos, formation, langues, outils et huit certifications.
- Contact direct par email, copie de l’adresse avec retour d’état et CV téléchargeable.
- Images WebP, métadonnées par projet, image Open Graph générée, icônes, sitemap et données structurées Person.

Les liens de contact ouvrent le logiciel de messagerie du visiteur. Aucun message n’est stocké ni envoyé par un serveur du portfolio. Aucune clé API et aucune variable d’environnement ne sont nécessaires.

## Contenu et structure

```text
src/
  app/                 Pages, styles, métadonnées et routes projets
  components/          Navigation, sections, canvas et cartes projets
  data/content.ts      Identité, projets, outils et certifications
public/
  portrait.webp        Portrait optimisé
  CV-Yasser-Etebbai.pdf
  projects/            Photos des projets Onishi et Fit Space
scripts/
  check-site.mjs       Vérification HTTP du site compilé
```

Le contenu repose sur le profil GitHub public de Yasser, le portfolio précédent et son CV. Les visuels des projets sont des compositions de présentation ; l’aperçu Équerre est un concept d’interface et les schémas IA sont des illustrations. Les photographies Onishi et Fit Space proviennent des dépôts correspondants. Les résultats académiques sont présentés dans leur contexte expérimental.

Pour modifier le contenu, éditer `src/data/content.ts`. Pour remplacer le CV, conserver le nom `public/CV-Yasser-Etebbai.pdf`. Lors d’un changement de domaine, mettre à jour `site.url` dans le fichier de contenu ; les URL canoniques et le sitemap en dépendent.

## Déploiement

Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, next-themes et Lucide. Toutes les pages du portfolio sont pré-générées au build.

Le dépôt peut être importé sur Vercel avec le preset Next.js, la commande `npm run build` et les paramètres de sortie par défaut. Sur un projet Vercel déjà connecté à `main`, un push déclenche le déploiement selon sa configuration Git.

L’ancienne interface et ses composants sont remplacés. Les anciennes routes `/projects/elwarcha` et `/projects/ateliermath` restent disponibles avec le nouveau design. Les versions précédentes restent récupérables dans l’historique Git.

Projet personnel — tous droits réservés.
