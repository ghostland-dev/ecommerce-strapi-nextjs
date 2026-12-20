# Content model

The Strapi content types live in `server-strapi/src/api/`. Field names are in French, the language of the original project.

```mermaid
erDiagram
    RECETTE ||--o{ ETAPE : "etapes"
    RECETTE ||--o{ INGREDIENT : "ingredients"
    ETAPE ||--o{ INGREDIENT : "ingredients"
    USER ||--o{ RECETTE : "author"
    RECETTE {
        string nom_recette
        richtext description
        integer difficulte
        decimal temps_preparation
        media photos
    }
    ETAPE {
        richtext Instructions
    }
    INGREDIENT {
        string nom_ingredient
        decimal quantite
        enum unite
    }
    RESTAURANT {
        string Nom_restaurant
        media photos
        richtext horaires
        richtext emplacement
    }
```

## Recipe (`recette`)

| Field | Type | Meaning |
|-------|------|---------|
| `nom_recette` | string | Recipe name |
| `description` | rich text | Description |
| `difficulte` | integer | Difficulty, shown as a percentage |
| `temps_preparation` | decimal | Preparation time, in minutes |
| `photos` | media | Photos |
| `etapes` | relation, one-to-many | Steps |
| `ingredients` | relation, one-to-many | Ingredients |
| `users_permissions_user` | relation, many-to-one | Author |

## Step (`etape`)

| Field | Type | Meaning |
|-------|------|---------|
| `Instructions` | rich text | What to do in this step |
| `ingredients` | relation, one-to-many | Ingredients used in this step |
| `recette` | relation, one-to-one | Parent recipe |

## Ingredient (`ingredient`)

| Field | Type | Meaning |
|-------|------|---------|
| `nom_ingredient` | string | Name |
| `quantite` | decimal | Quantity |
| `unite` | enumeration | Unit |

## Restaurant (`restaurant`)

| Field | Type | Meaning |
|-------|------|---------|
| `Nom_restaurant` | string | Name |
| `photos` | media | Photos |
| `horaires` | rich text | Opening hours |
| `emplacement` | rich text | Location |

## REST endpoints

Strapi generates REST endpoints for each type: `/api/recettes`, `/api/etapes`, `/api/ingredients`, `/api/restaurants`. Add `?populate=*` to include relations and media.
