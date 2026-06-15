# TP React Hooks - Application de Blog

Ce TP a pour objectif de mettre en pratique l'utilisation des Hooks React (useState, useEffect, useCallback, useMemo) ainsi que la création de Hooks personnalisés à travers une application de blog simple.

## Installation et configuration initiale

1. Cloner le dépôt :
```bash
git clone https://github.com/pr-daaif/tp-react-hooks-blog.git
cd tp-react-hooks-blog
```

2. Créer votre propre dépôt sur Github et changer le remote :
```bash
# Supprimer le remote origine
git remote remove origin

# Ajouter votre nouveau remote
git remote add origin https://github.com/[votre-username]/tp-react-hooks-blog.git

# Premier push
git push -u origin main
```

3. Installer les dépendances :
```bash
npm install
```

4. Lancer l'application :
```bash
npm start
```

## Instructions pour le TP

Pour chaque exercice :
1. Lisez attentivement l'énoncé
2. Implémentez la solution
3. Testez votre implémentation (pensez à faire des copies d'écran)
4. Mettez à jour la section correspondante dans ce README avec :
   - Une brève explication de votre solution
   - Des captures d'écran montrant le fonctionnement
   - Les difficultés rencontrées et comment vous les avez résolues
5. Commitez vos changements avec un message descriptif

### Exercice 1 : État et Effets 
#### Objectif : Implémenter l'affichage et la recherche de posts

- [ ] 1.1 Compléter le hook `usePosts` pour récupérer les posts depuis l'API dummyjson.com
- [ ] 1.2 Implémenter le composant `PostList` pour afficher les posts
- [ ] 1.3 Ajouter la fonctionnalité de recherche par titre ou contenu dans `PostSearch`
- [ ] 1.4 Documenter votre solution ici

_Votre réponse pour l'exercice 1 :_
```
1. **Hook `usePosts`** :
   - Utilisation de `useState` pour gérer les posts, loading et error
   - Utilisation de `useEffect` pour appeler l'API dummyjson
   - Support de recherche avec paramètre `searchTerm` qui déclenche `https://dummyjson.com/posts/search?q={term}`

2. **Composant `PostList`** :
   - Affichage des posts sous forme de cartes (cards) responsive
   - Gestion des états loading et error
   - Affichage des tags, likes et dislikes

3. **Composant `PostSearch`** :
   - Barre de recherche avec bouton "Rechercher" et "Effacer"
   - Communication avec App.js via la prop `onSearch`
Expliquez votre solution ici
```
[Ajoutez vos captures d'écran]
  ![Résultat de l'application Blog](res.png)

   *L'application affiche la liste des posts avec recherche et réactions*
#### Difficultés rencontrées :
- L'API dummyjson retourne `reactions` comme objet `{likes, dislikes}` et non pas un nombre
- **Solution** : Utilisation de `post.reactions?.likes || 0`

#### Commits :
- `git commit -m "Exercice 1: Implémentation usePosts, PostList et PostSearch"`
```

### Exercice 2 : Hooks Personnalisés
#### Objectif : Créer des hooks réutilisables

- [ ] 2.1 Créer le hook `useDebounce` pour optimiser la recherche
- [ ] 2.2 Créer le hook `useLocalStorage` pour persister les préférences utilisateur
- [ ] 2.3 Utiliser ces hooks dans l'application
- [ ] 2.4 Documenter votre solution ici

_Votre réponse pour l'exercice 2 :_
```
1. **Hook `useDebounce`** :
   - Retarde la recherche jusqu'à ce que l'utilisateur arrête d'écrire (500ms)
   - Optimise les appels API

2. **Hook `useLocalStorage`** :
   - Persiste le mode d'affichage (grille/liste) dans localStorage
   - Le choix reste même après fermeture du navigateur

3. **Utilisation dans l'application** :
   - Recherche optimisée avec debounce
   - Bouton pour basculer entre vue grille et vue liste
   - Préférence sauvegardée automatiquement
Expliquez votre solution ici
[Ajoutez vos captures d'écran]

 Exercice 2 - ![Vue grille](ex2-1.png)
![Vue liste](ex2-2.png)

#### Commits :
```bash
git commit -m "Exercice 2: Ajout useDebounce et useLocalStorage"
```

### Exercice 3 : Optimisation et Context
#### Objectif : Gérer le thème global et optimiser les rendus

- [ ] 3.1 Créer le `ThemeContext` pour gérer le thème clair/sombre
- [ ] 3.2 Implémenter le composant `ThemeToggle`
- [ ] 3.3 Utiliser `useCallback` et `useMemo` pour optimiser les performances
- [ ] 3.4 Documenter votre solution ici

_Votre réponse pour l'exercice 3 :_
```
Expliquez votre solution ici
 1. **ThemeContext** :
   - Gestion du thème clair/sombre avec Context API
   - Persistance du thème dans localStorage
   - Hook personnalisé `useTheme` pour accéder au contexte

2. **ThemeToggle** :
   - Bouton pour basculer entre les thèmes
   - Icônes (🌙/☀️) pour meilleure UX

3. **Optimisation des performances** :
   - **useCallback** : Pour `handleSearchChange` et `toggleViewMode` (évite les re-renders inutiles)
   - **useMemo** : Pour calculer les statistiques (total posts, likes, tags)
   - Les statistiques ne se recalculent que quand `posts` change

4. **Styles CSS** :
   - Classes pour dark mode appliquées dynamiquement
   - Transition fluide entre les thèmes
```
[Ajoutez vos captures d'écran]
**Mode Clair :**
![Mode Clair](ex3-clair.png)

**Mode Sombre :**
![Mode Sombre](ex3-sombre.png)

#### Commits :
```bash
git commit -m "Exercice 3: Ajout ThemeContext, ThemeToggle et optimisation useCallback/useMemo"
```

### Exercice 4 : Fonctionnalités avancées
#### Objectif : Ajouter des fonctionnalités de chargement et détail

- [ ] 4.1 Implémenter le chargement infini des posts avec `useIntersectionObserver`
- [ ] 4.2 Créer le composant `PostDetails` pour afficher les détails d'un post
- [ ] 4.3 Ajouter la fonctionnalité de filtrage par tags
- [ ] 4.4 Documenter votre solution ici

_Votre réponse pour l'exercice 4 :_
```
#### Objectif :
Ajouter le chargement infini, les détails des posts et le filtrage par tags

#### Solution implémentée :

**4.1 - Chargement infini avec `useIntersectionObserver`**
- Création d'un hook personnalisé qui détecte quand l'utilisateur atteint le bas de la page
- Utilisation de l'API Intersection Observer API native du navigateur
- Chargement automatique de 12 posts supplémentaires à chaque fois
- Paramètres : `limit=12` et `skip` qui s'incrémente à chaque chargement
- Désactivation du chargement infini pendant la recherche ou le filtrage

**4.2 - Composant `PostDetails`**
- Affichage des détails complets d'un post dans un modal Bootstrap
- Récupération des données via `GET https://dummyjson.com/posts/{id}`
- Affichage du titre, contenu complet, tags, likes/dislikes, userId
- Bouton "Fermer" pour retourner à la liste
- État de chargement avec `LoadingSpinner`

**4.3 - Filtrage par tags**
- Extraction automatique des tags uniques de tous les posts chargés
- Affichage des boutons de filtrage avec compteur (ex: "crime (5)")
- Filtrage côté client (client-side) avec `useMemo` pour performance
- Possibilité de combiner recherche ET filtrage
- Bouton "Tous" pour réinitialiser le filtre

**4.4 - Optimisations**
- `useMemo` pour les statistiques et le filtrage (évite les recalculs inutiles)
- `useCallback` pour les gestionnaires d'événements
- Accumulation des posts chargés avec `useEffect` pour garder l'historique
- Reset automatique quand la recherche change

Expliquez votre solution ici
```
[Ajoutez vos captures d'écran]
#### Captures d'écran :

**Chargement infini en action :**
![Chargement infini](ex4-chargement-infini.png)
*En scrolant vers le bas, de nouveaux posts se chargent automatiquement*

**Modal des détails d'un post :**
![Détails du post](ex4-details-modal.png)
*Affichage des informations complètes d'un article*

**Filtrage par tags :**
![Filtrage par tags](ex4-filtrage-tags.png)
*Filtrage des posts par catégorie (history, american, crime, etc.)*

#### Difficultés rencontrées :

1. **Problème :** Le filtrage par tags ne fonctionnait pas correctement car les posts se chargeaient progressivement
   - **Solution :** Création d'un état `allLoadedPosts` qui accumule tous les posts chargés, et filtrage sur cet état au lieu de `posts`

2. **Problème :** Le chargement infini continuait même pendant le filtrage
   - **Solution :** Condition `hasMore && !selectedTag` pour désactiver le chargement infini quand un filtre est actif

3. **Problème :** Les tags s'affichaient avant que tous les posts soient chargés
   - **Solution :** Extraction des tags depuis `allLoadedPosts` au lieu de `posts`

#### Fonctionnalités implémentées :

- ✅ Chargement infini avec détection du bas de page
- ✅ Modal de détails pour chaque post
- ✅ Filtrage dynamique par tags avec compteurs
- ✅ Désactivation du chargement infini pendant filtrage
- ✅ Message "Fin des articles" quand tout est chargé
- ✅ Indicateur de chargement pour les nouveaux posts

#### Tests effectués :

1. Scroller jusqu'en bas → nouveaux posts apparaissent
2. Cliquer sur un post → modal s'ouvre avec détails
3. Cliquer sur un tag → seulement les posts avec ce tag s'affichent
4. Combiner recherche + tag → résultats filtrés correctement
5. Changer de tag → mise à jour immédiate de la liste

#### Commits :
```bash
git add .
git commit -m "Exercice 4: Implémentation chargement infini, PostDetails et filtrage tags"

```

## Structure détaillée du projet

```
📁 ./
├─ 📄 README.md
├─ 📄 package.json
├─ 📁 public/
│  └─ 📄 index.html
└─ 📁 src/
   ├─ 📄 App.js               # Composant principal de l'application
   ├─ 📄 App.css              # Styles CSS de l'application
   ├─ 📁 components/
   │  ├─ 📄 PostList.js       # Liste des posts
   │  ├─ 📄 PostSearch.js     # Barre de recherche
   │  ├─ 📄 PostDetails.js    # Détails d'un post
   │  ├─ 📄 ThemeToggle.js    # Bouton pour changer de thème
   │  └─ 📄 LoadingSpinner.js # Indicateur de chargement
   ├─ 📁 hooks/
   │  ├─ 📄 usePosts.js       # Hook pour gérer les posts
   │  ├─ 📄 useDebounce.js    # Hook pour débouncer les valeurs
   │  ├─ 📄 useLocalStorage.js # Hook pour gérer le localStorage
   │  └─ 📄 useIntersectionObserver.js # Hook pour le chargement infini
   ├─ 📁 context/
   │  └─ 📄 ThemeContext.js   # Contexte pour le thème
   ├─ 📄 index.css
   └─ 📄 index.js
```

## Ressources utiles

- Documentation de l'API: [https://dummyjson.com/docs/posts](https://dummyjson.com/docs/posts)
- Documentation React Hooks: [https://fr.reactjs.org/docs/hooks-intro.html](https://fr.reactjs.org/docs/hooks-intro.html)
- Guide sur les hooks personnalisés: [https://fr.reactjs.org/docs/hooks-custom.html](https://fr.reactjs.org/docs/hooks-custom.html)

## Rendu

- Ajoutez l'URL de votre dépôt Github dans **Classroom** et envoyez la réponse dès le démarrage de votre projet.
- Les push doivent se faire au fur et à mesure que vous avancez dans votre projet.
- Le README.md doit être à jour avec vos réponses et captures d'écran.
- Chaque exercice doit faire l'objet d'au moins un commit avec un message mentionnant le numéro de l'exercice.

---

# Documentation de l'API dummyjson - Posts

Pour réaliser ce TP, vous utiliserez l'API dummyjson.com qui fournit des données fictives de posts de blog. Voici les points d'entrée que vous utiliserez :

## Points d'entrée API

### Récupérer tous les posts
```
GET https://dummyjson.com/posts
```

Paramètres de requête optionnels :
- `limit` : nombre de posts à récupérer (défaut: 30)
- `skip` : nombre de posts à sauter (pour la pagination)

Exemple : `https://dummyjson.com/posts?limit=10&skip=10`

### Récupérer un post spécifique
```
GET https://dummyjson.com/posts/{id}
```

Exemple : `https://dummyjson.com/posts/1`

### Rechercher des posts
```
GET https://dummyjson.com/posts/search?q={terme}
```

Exemple : `https://dummyjson.com/posts/search?q=love`

### Récupérer les posts par tag
```
GET https://dummyjson.com/posts/tag/{tag}
```

Exemple : `https://dummyjson.com/posts/tag/history`

## Format de réponse

### Liste de posts

```json
{
  "posts": [
    {
      "id": 1,
      "title": "His mother had always taught him",
      "body": "His mother had always taught him not to ever think of himself as better than others. He'd tried to live by this motto. He never looked down on those who were less fortunate or whose decisions had led them astray.",
      "userId": 9,
      "tags": ["history", "american", "crime"],
      "reactions": 2
    },
    ...
  ],
  "total": 150,
  "skip": 0,
  "limit": 30
}
```

### Post unique

```json
{
  "id": 1,
  "title": "His mother had always taught him",
  "body": "His mother had always taught him not to ever think of himself as better than others. He'd tried to live by this motto. He never looked down on those who were less fortunate or whose decisions had led them astray.",
  "userId": 9,
  "tags": ["history", "american", "crime"],
  "reactions": 2
}
```

## Conseils d'utilisation

- Pour la pagination, utilisez les paramètres `limit` et `skip`
- Pour calculer le nombre total de pages, utilisez la formule : `Math.ceil(total / limit)`
- Pour implémenter le défilement infini, chargez plus de posts quand l'utilisateur atteint le bas de la page
- Pour la recherche, utilisez le point d'entrée `/posts/search` avec le paramètre `q`
- Vous pouvez combiner les paramètres de recherche avec les paramètres de pagination
