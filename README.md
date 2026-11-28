# Cartes de révision piano

Cartes à imprimer au format carte à collectionner (63 × 88 mm, 9 par feuille A4)
pour apprendre à lire les notes sur la portée et à les trouver sur le clavier.

Chaque carte est coupée en deux : la **question en haut**, la **réponse en bas**
(sur fond gris). On cache le bas avec la main, on répond dans sa tête, on vérifie.

## Utilisation

Ouvrir `index.html` dans un navigateur (double-clic, aucune installation ni serveur).

- **Exercices** : choisir les types de cartes à afficher.
- **Clés** : clé de sol et/ou clé de fa.
- **Dièses et bémols** : ajoute les notes altérées (désactivé par défaut).
- **Mélanger / Trier** : change l'ordre des cartes.
- **Imprimer** : lance l'impression.

Les choix sont mémorisés dans le navigateur.

### Réglages d'impression

- Papier **A4**, orientation portrait.
- Échelle **100 %** (« taille réelle »), et non « ajuster à la page », sinon les cartes ne feront plus 63 × 88 mm.
- Cocher **« graphiques d'arrière-plan »** pour garder le fond gris des réponses.
- Découper le long des traits gris.

## Les exercices

| Code | Exercice           | Question                               | Réponse                                          |
|------|--------------------|----------------------------------------|--------------------------------------------------|
| A    | Portée → nom       | une note sur la portée                 | son nom + sa position (« 2e ligne »)             |
| B    | Clavier → nom      | une touche colorée sur un clavier      | son nom + un repère (« entre les 2 touches noires ») |
| C    | Portée → clavier   | une note sur la portée                 | la touche sur le clavier (le point gris = do central) |
| D    | Nom → portée       | un nom de note et une clé              | où elle se place sur la portée                   |
| E    | Note avant / après | un nom de note (« Sol »)               | la note d'avant et d'après (« Fa », « La ») + la gamme autour |

Notes utilisées :

- exercices C et D : uniquement sur les 5 lignes de la portée, de Mi à Fa en clé de sol et de Sol à La en clé de fa ;
- exercice A : quelques notes en plus hors de la portée :
  - clé de sol : Do (do central, ligne supplémentaire) et Ré (sous la portée), Sol (au-dessus de la portée) ;
  - clé de fa : Si (au-dessus de la portée) et Do (do central, ligne supplémentaire).

| Sélection                     | Cartes | Pages A4 |
|-------------------------------|-------:|---------:|
| Tout, notes naturelles        |     76 |        9 |
| Tout, avec dièses et bémols   |    165 |       19 |

Le numéro en bas à droite de chaque carte (A01, B07…) permet de les ranger.

## Jeu d'entraînement (téléphone)

Le dossier `jeu/` contient une petite appli d'entraînement façon Duolingo, à
installer sur le téléphone (application web installable, utilisable hors connexion).

- **Cours** : des leçons à faire défiler (Suivant / Précédent, ou en glissant le doigt),
  avec la portée, le clavier et le son de chaque note :
  1. *La portée* : lignes, interlignes, notes, aigu / grave, lignes supplémentaires, clés, do central ;
  2. *La clé de sol* : le repère Sol, puis chaque note du do central au Sol aigu, les lignes,
     les interlignes, un récapitulatif et un bouton « S'entraîner » (exercice A en clé de sol) ;
  3. *La clé de fa* : même principe à partir du repère Fa.
  Une leçon terminée est cochée ✓ sur l'accueil.
- **Entraînement libre** (« Clavier et portée ») : sans question ni score. On touche une touche
  du clavier et la note apparaît sur la portée (les deux écritures pour une touche noire) ;
  on touche la portée et la touche s'allume. Boutons ♭ / naturel / ♯ pour altérer la note.
- On coche les exercices, les clés, les **notes** à travailler (Do … Si), les options,
  puis « Commencer ».
- Seule la question est affichée ; on répond en touchant :
  - A (portée → nom), B (clavier → nom), H (son → nom) : le nom de la note
    (et dièse / bémol si l'option est activée). Les noms sont **mélangés** à chaque question ;
  - C (portée → clavier), F (nom → clavier) : la touche sur le clavier
    (pour F, n'importe quelle touche du bon nom) ;
  - D (nom → portée), G (clavier → portée) : la ligne ou l'interligne sur la portée ;
  - E (avant / après) : la note d'avant puis celle d'après.
- H se joue à l'oreille : un Do de référence (le do central), puis la note mystère,
  dans l'octave au-dessus. Il joue le son même si l'option « Son » est coupée.
- « Vérifier » corrige en vert / rouge, joue la note et explique la réponse.
- Une question ratée revient en fin de séance. Les questions souvent ratées
  sortent plus souvent les fois suivantes.
- Points (XP), série de bonnes réponses, jours d'entraînement d'affilée,
  liste « À revoir » en fin de séance. Tout est enregistré sur le téléphone.

**En ligne : https://lorinprojects.github.io/piano/jeu/** (les cartes à imprimer : https://lorinprojects.github.io/piano/)

Pour l'installer sur le téléphone, ouvrir cette adresse puis :

- Android (Chrome) : menu ⋮ → « Installer l'application » ou « Ajouter à l'écran d'accueil » ;
- iPhone (Safari) : bouton Partager → « Sur l'écran d'accueil ».

Une fois installé, le jeu fonctionne sans connexion. Le site est publié par GitHub Pages
à chaque `git push` sur la branche `main`.

Sur ordinateur, ouvrir `jeu/index.html` suffit pour jouer.

Version sans hébergement (Android uniquement) : `python3 outils/fichier-unique.py` crée
`dist/piano-jeu.html`, tout le jeu dans un seul fichier, à copier sur le téléphone et à
ouvrir avec Chrome. Pas d'icône d'appli, et la progression peut ne pas être sauvegardée.

Après une modification du jeu, changer `CACHE` dans `jeu/sw.js` (ex. `piano-jeu-v2`)
force les téléphones à tout recharger ; sinon la nouvelle version arrive au lancement suivant.

## Organisation du code

- `index.html`: la page.
- `css/cartes.css`: mise en page écran et impression.
- `js/glyphes.js`: tracés des symboles musicaux (clés, notes, altérations).
- `js/musique.js`: noms des notes, clés, positions sur la portée.
- `js/dessin.js`: génération des images SVG (portée, clavier).
- `js/cartes.js`: définition des cartes de chaque exercice.
- `js/app.js`: filtres, mélange, découpage en pages.
- `jeu/index.html`, `jeu/jeu.css`: écrans du jeu.
- `jeu/exercices.js`: questions possibles, tirage, vérification des réponses (sans affichage).
- `jeu/jeu.js`: interactions, sons, progression.
- `jeu/lecons.js`: contenu et affichage des cours.
- `jeu/libre.js`: entraînement libre (clavier ↔ portée).
- `jeu/sw.js`, `jeu/manifest.webmanifest`, `jeu/icones/`: installation sur téléphone et mode hors connexion.
- `outils/fichier-unique.py`: construit la version « un seul fichier » du jeu (`dist/`).

Le jeu réutilise `js/glyphes.js`, `js/musique.js` et `js/dessin.js` : les dessins
sont les mêmes que sur les cartes.

## Crédits

Symboles musicaux extraits de la police [Bravura](https://github.com/steinbergmedia/bravura)
© Steinberg Media Technologies GmbH, sous licence SIL Open Font License 1.1
(voir `licences/Bravura-OFL.txt`).
