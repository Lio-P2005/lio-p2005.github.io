# Le portfolio de Lio Perez

Site en ligne : https://lio-p2005.github.io

Ce guide explique comment modifier le site sans savoir coder.

## Le plus simple : l'espace d'édition

**https://app.pagescms.org/github/Lio-P2005/lio-p2005.github.io**

Connecte-toi avec ton compte GitHub. Tu y trouves des formulaires :

| Je veux… | J'ouvre… |
|---|---|
| Modifier un projet, ses textes ou sa galerie | **Mes projets**, puis le projet |
| Ajouter un projet | **Mes projets**, puis **Ajouter un projet** |
| Changer mes coordonnées, ma photo ou le haut de l'accueil | **Coordonnées et photo** |
| Changer mon texte de présentation | **À propos** |
| Changer les titres des parties | **Titres des parties** |
| Modifier mon parcours, mes outils, mes langues ou mes certifications | La rubrique du même nom |

Pour enregistrer, clique sur **Save**. Le site se met à jour en une à deux minutes.

Trois conseils :

- Les images doivent faire moins de 5 Mo, en JPG, PNG ou WebP.
- N'efface pas une image de la bibliothèque si un projet l'utilise encore.
- L'accueil montre jusqu'à huit projets, numérotés de 1 à 8. Une image de couverture au format paysage 4:3 rend mieux.

La mise en page et les couleurs ne se changent pas ici : demande-les à Claude.

L'outil s'appelle Pages CMS. L'édition est gratuite et son code est public. Pour lui retirer l'accès, ouvre https://github.com/settings/installations.

---

# Sans l'espace d'édition, directement sur GitHub

## La règle de base

1. Ouvre le fichier à modifier.
2. Clique sur le **crayon** en haut à droite.
3. Change le texte, sans toucher au mot placé avant les deux-points.
4. Clique sur **Commit changes**, puis confirme.

Pour revenir en arrière, ouvre le fichier et clique sur **History** : toutes les anciennes versions y sont.

## Où se trouve quoi

| Je veux changer… | J'ouvre… |
|---|---|
| Accroche, intro, e-mail, téléphone, LinkedIn, disponibilité, photo | `_data/profil.yml` |
| Texte « À propos » et centres d'intérêt | `_data/a_propos.yml` |
| Parcours | `_data/parcours.yml` |
| Titres des parties | `_data/textes.yml` |
| Compétences | `_data/competences.yml` |
| Langues | `_data/langues.yml` |
| Certifications | `_data/certifications.yml` |
| Filtres de la page Projets | `_data/filtres.yml` |
| Un projet | `_projets/nom-du-projet.md` |
| Les images d'un projet | `assets/projets/nom-du-projet/` |

## Mettre ma photo

1. Ouvre le dossier `assets`, puis **Add file** et **Upload files**. Dépose ta photo, idéalement verticale et de moins de 500 Ko.
2. Dans `_data/profil.yml`, écris son nom exact : `photo: "lio-perez.jpg"`.

## Ajouter mon LinkedIn

Dans `_data/profil.yml`, colle l'adresse complète : `linkedin: "https://www.linkedin.com/in/ton-profil"`.

## Ajouter une image à un projet

1. Dépose l'image dans `assets/projets/nom-du-projet/`. Choisis un nom simple, sans accent ni espace, par exemple `07-affiche.jpg`.
2. Dans `_projets/nom-du-projet.md`, ajoute ces lignes sous `galerie:` en gardant les mêmes espaces au début :

```
  - image: /assets/projets/nom-du-projet/07-affiche.jpg
    legende: "Affiche finale"
```

Pour **remplacer** une image, dépose un fichier portant exactement le même nom.

Un encadré « Visuel à venir » disparaît quand tu supprimes sa ligne sous `a_venir:`. Si tu supprimes la dernière, supprime aussi `a_venir:`.

## Ajouter un projet

1. Ouvre `_modele-projet.md` et copie tout son contenu.
2. Dans le dossier `_projets`, clique sur **Add file**, puis **Create new file**.
3. Nomme-le par exemple `mon-projet.md`, sans accent ni espace. Ce nom devient l'adresse de la page.
4. Colle le modèle, remplis-le et enregistre.

Le projet apparaît tout seul dans la page Projets et dans les bons filtres. Le numéro `ordre` choisit sa place. La ligne `selection`, de 1 à 8, l'affiche sur l'accueil.

Pour supprimer un projet, ouvre son fichier et choisis **Delete file** dans le menu **…**.

## Ajouter une vidéo

1. Mets la vidéo sur YouTube, en mode « non répertorié » si tu veux.
2. Dans le fichier du projet, au-dessus de `galerie:` ou de `a_venir:`, colle son adresse :

```
video: "https://www.youtube.com/watch?v=IDENTIFIANT"
```

## Ajouter une certification

Dans `_data/certifications.yml`, copie un bloc complet et change son texte. Pour montrer un logo ou un justificatif, dépose le fichier dans `assets/certifications` et écris son nom sur la bonne ligne.

## Si le site ne se met plus à jour

Une croix rouge apparaît à côté du dernier changement sur la page d'accueil du dépôt. C'est presque toujours un guillemet oublié ou un espace en trop au début d'une ligne. Compare avec les lignes voisines, ou reprends la version précédente dans **History**.

## Ce qu'il reste à compléter

- [ ] Ta photo
- [ ] L'Alsace en mouvement : les vidéos du cinémagraphe et de la parallaxe (moins de 15 Mo chacune)
- [ ] Les réseaux sociaux du BTS COM' : une capture de la bio Instagram @btscom_berges
- [ ] Les réseaux sociaux du BUT MMI : ta part précise dans le groupe
- [ ] L'Îlot : le résultat final, après février 2027
- [ ] Interview d'une chargée de communication : le lien YouTube de la vidéo, sans son nom dans le titre
- [ ] La mallette de My Haut, Le grand frère, Culturos : ta part précise dans l'équipe
- [ ] Le grand frère : le résultat du concours
- [ ] Les logos et justificatifs de tes certifications

## Pour une personne qui développe

Site Jekyll, construit directement par GitHub Pages depuis la branche `main`. Pour le lancer en local : `gem install jekyll:3.10.0 webrick jekyll-sitemap kramdown-parser-gfm`, puis `jekyll serve`.
