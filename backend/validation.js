function validateRecipe(recipe) {
    if (!recipe || typeof recipe !== 'object') {
        return 'Rezept muss ein Objekt sein';
    }

    if (typeof recipe.name !== 'string' || recipe.name.trim() === '') {
        return 'name muss ein nicht-leerer Text sein';
    }

    if (!Array.isArray(recipe.ingredients)) {
        return 'ingredients muss ein Array sein';
    }

    if (recipe.ingredients.some(
        ingredient => typeof ingredient !== 'string' || ingredient.trim() === ''
    )) {
        return 'Jede Zutat muss ein nicht-leerer Text sein';
    }

    return null;
}

function validateIngredients(ingredients) {
    if (!Array.isArray(ingredients)) {
        return 'ingredients muss ein Array sein';
    }

    if (ingredients.some(
        ingredient => typeof ingredient !== 'string' || ingredient.trim() === ''
    )) {
        return 'Jede Zutat muss ein nicht-leerer Text sein';
    }

    return null;
}

module.exports = {
    validateRecipe,
    validateIngredients
};