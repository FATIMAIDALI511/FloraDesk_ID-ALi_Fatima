# 🌿 FloraDesk

**FloraDesk** est une application web de **gestion de pépinière** couplée à un **widget météo agricole**. Elle permet de suivre le stock de plantes, de calculer la valeur de l'inventaire et d'obtenir des conseils d'entretien selon la météo de sa ville (Maroc).

Projet réalisé en HTML / CSS (Tailwind) / JavaScript vanilla, sans framework ni backend.
---
Démo en ligne

👉 https://floradesk-id-ali-fatima.vercel.app

Application déployée sur Vercel.
---

## ✨ Fonctionnalités

### Gestion du stock (CRUD)
- **Ajouter** une plante (nom, nom scientifique, catégorie, exposition, arrosage, quantité, prix, image).
- **Modifier** une plante via le formulaire pré-rempli.
- **Supprimer** une plante avec confirmation.
- Image par défaut si aucune URL n'est fournie.

### Tableau de bord
Quatre indicateurs mis à jour en temps réel :
- Nombre total de références
- Quantité totale en stock
- Nombre de plantes en **stock critique** (quantité ≤ 5)
- Valeur totale de l'inventaire (en DH)

Les cartes en stock critique sont signalées visuellement (bordure rouge + badge animé).

### Recherche, filtre et tri
- **Recherche** par nom commun ou nom scientifique.
- **Filtre** par catégorie : Plante d'intérieur, Aromatique, Arbre fruitier, Succulente.
- **Tri** : nom (A-Z / Z-A), prix (croissant / décroissant), quantité (croissant / décroissant).

### Météo agricole
- Recherche d'une ville marocaine via l'API de géocodage **Open-Meteo**.
- Affichage de la température, des précipitations et de la vitesse du vent.
- **Conseil d'entretien** automatique (pluie, forte chaleur, froid, conditions favorables).
- La dernière ville recherchée est mémorisée.

### Validation du formulaire
- Nom obligatoire
- Prix : nombre positif
- Quantité : entier positif
- Messages d'erreur affichés sous le champ concerné

---

## 🛠️ Technologies

| Domaine | Outil |
|---|---|
| Structure | HTML5 |
| Style | [Tailwind CSS v4](https://tailwindcss.com/) (via CDN `@tailwindcss/browser`) |
| Logique | JavaScript (ES6+), `fetch` / `async-await` |
| Persistance | `localStorage` |
| Données initiales | `plants.json` (120 plantes) |
| Météo | [Open-Meteo](https://open-meteo.com/) (Geocoding API + Forecast API), sans clé API |

---

## 📁 Structure du projet

```
FloraDesk/
├── index.html              # Page principale (interface, formulaire, cartes)
├── app.js                  # Initialisation, rendu, statistiques, événements du formulaire
├── crud.js                 # Ajout, modification, suppression des plantes
├── tri_fitrage_search.js   # Tri, filtre par catégorie et recherche
├── meteo.js                # Appels API météo et affichage du widget
├── validation.js           # Règles de validation du formulaire
├── utils.js                # Fonctions utilitaires (statistiques, états vides / erreur, alerte stock)
└── plants.json             # Jeu de données initial (120 plantes, 5 catégories)
```

---

## 🚀 Installation et lancement

Aucune dépendance à installer.

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/<votre-utilisateur>/FloraDesk_ID-ALi_Fatima.git
   cd FloraDesk_ID-ALi_Fatima
   ```

2. **Lancer un serveur local** :
  
Utiliser l'extension **Live Server** de VS Code. 

3. **Ouvrir** `http://localhost:8000` dans votre navigateur.

> ⚠️ Une connexion Internet est requise (Tailwind CDN, API Open-Meteo, images Unsplash).

---

## 📊 Modèle de données

Chaque plante suit cette structure :

```json
{
  "id": "plt-001",
  "name": "Menthe Verte",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 46,
  "price": 15,
  "image": "https://..."
}
```

Au premier chargement, les données de `plants.json` sont copiées dans le `localStorage` (clé `plants`). Toutes les modifications ultérieures sont conservées localement dans le navigateur. Pour réinitialiser les données, supprimez la clé `plants` du `localStorage`.

---

## 🔭 Pistes d'amélioration

- Combiner recherche, filtre et tri simultanément.
- Ajouter un délai (*debounce*) sur la recherche de ville pour limiter les appels API.
- Exporter / importer l'inventaire (CSV ou JSON).
- Ajouter une version responsive plus poussée et un mode sombre.

---

## 👤 Auteur

**ID-ALi Fatima**

