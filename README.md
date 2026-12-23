# Le portfolio de Lio Perez

Site en ligne : https://lio-p2005.github.io

Ce guide explique comment modifier le site sans savoir coder. Tout se fait sur github.com, dans ce dépôt.

## La règle de base

1. Ouvre le fichier à modifier.
2. Clique sur le **crayon** en haut à droite.
3. Change le texte **entre les guillemets**, sans toucher au mot placé avant les deux-points.
4. Clique sur **Commit changes**, puis confirme.

Le site se met à jour tout seul en une à deux minutes. Si tu ne vois pas le changement, recharge la page.

Pour revenir en arrière, ouvre le fichier et clique sur **History** : toutes les anciennes versions y sont.

## Où se trouve quoi

| Je veux changer… | J'ouvre… |
|---|---|
| Accroche, intro, e-mail, téléphone, LinkedIn, disponibilité, photo, CV | `_data/profil.yml` |
| Texte « À propos » et centres d'intérêt | `_data/a_propos.yml` |
| Parcours | `_data/parcours.yml` |
| Compétences | `_data/competences.yml` |
| Langues | `_data/langues.yml` |
| Certifications | `_data/certifications.yml` |
| Filtres de la page Projets | `_data/filtres.yml` |
| Un projet | `_projets/nom-du-projet.md` |
| Les images d'un projet | `assets/projets/nom-du-projet/` |

## Mettre ma photo

1. Ouvre le dossier `assets`, puis **Add file** et **Upload files**. Dépose ta photo, idéalement verticale et de moins de 500 Ko.
2. Dans `_data/profil.yml`, écris son nom exact : `photo: "lio-perez.jpg"`.

## Ajouter ou mettre à jour mon CV

1. Dépose le PDF dans `assets/cv` avec **Add file** et **Upload files**.
2. Dans `_data/profil.yml`, écris son nom exact : `cv: "CV-Lio-Perez.pdf"`.

Le bouton « Demander mon CV » devient alors « Télécharger mon CV ». Pour une mise à jour, dépose un nouveau PDF portant le même nom.

## Ajouter mon LinkedIn

Dans `_data/profil.yml`, colle l'adresse complète : `linkedin: "https://www.linkedin.com/in/ton-profil"`.

## Ajouter une image à un projet

1. Dépose l'image dans `assets/projets/nom-du-projet/`. Choisis un nom simple, sans accent ni espace, par exemple `07-affiche.jpg`.
2. Dans `_projets/nom-du-projet.md`, ajoute ces lignes sous `galerie:` en gardant les mêmes espaces au début :

```
  - image: 07-affiche.jpg
    legende: "Affiche finale"
    largeur: moitie
```

`largeur` peut valoir `pleine`, `moitie` ou `tiers`. Pour **remplacer** une image, dépose un fichier portant exactement le même nom.

Un encadré « Visuel à venir » disparaît quand tu supprimes sa ligne sous `a_venir:`. Si tu supprimes la dernière, supprime aussi `a_venir:`.

## Ajouter un projet

1. Ouvre `_modele-projet.md` et copie tout son contenu.
2. Dans le dossier `_projets`, clique sur **Add file**, puis **Create new file**.
3. Nomme-le par exemple `mon-projet.md`, sans accent ni espace. Ce nom devient l'adresse de la page.
4. Colle le modèle, remplis-le et enregistre.

Le projet apparaît tout seul dans la page Projets et dans les bons filtres. Le numéro `ordre` choisit sa place. La ligne `selection` l'affiche sur l'accueil : la mise en page est prévue pour six projets, donc retire-la d'un autre.

Pour supprimer un projet, ouvre son fichier et choisis **Delete file** dans le menu **…**.

## Ajouter une vidéo

1. Mets la vidéo sur YouTube, en mode « non répertorié » si tu veux.
2. Copie son identifiant : ce sont les caractères après `watch?v=` dans l'adresse.
3. Dans le fichier du projet, au-dessus de `galerie:` ou de `a_venir:`, ajoute :

```
video: "https://www.youtube-nocookie.com/embed/IDENTIFIANT"
```

## Ajouter une certification

Dans `_data/certifications.yml`, copie un bloc complet et change son texte. Pour montrer un logo ou un justificatif, dépose le fichier dans `assets/certifications` et écris son nom sur la bonne ligne.

## Si le site ne se met plus à jour

Une croix rouge apparaît à côté du dernier changement sur la page d'accueil du dépôt. C'est presque toujours un guillemet oublié ou un espace en trop au début d'une ligne. Compare avec les lignes voisines, ou reprends la version précédente dans **History**.

## Ce qu'il reste à compléter

- [ ] Ta photo
- [ ] L'adresse de ton profil LinkedIn
- [ ] Ton CV en PDF
- [ ] L'Alsace en mouvement : les trois animations, ton rôle et le résultat
- [ ] Le guide de la rentrée : les visuels du livret
- [ ] Réveiller les réseaux de MMI : les visuels et ta part précise dans le groupe
- [ ] L'Îlot : les vidéos et le logo animé, une fois validés par l'association
- [ ] Dix questions sur un métier : la vidéo, avec l'accord de la personne interviewée
- [ ] La mallette de My Haut, Le grand frère, Culturos : ta part précise dans l'équipe
- [ ] Le grand frère : le résultat du concours
- [ ] Les logos et justificatifs de tes certifications

## Pour une personne qui développe

Site Jekyll, construit directement par GitHub Pages depuis la branche `main`. Pour le lancer en local : `gem install jekyll:3.10.0 webrick jekyll-sitemap kramdown-parser-gfm`, puis `jekyll serve`.
