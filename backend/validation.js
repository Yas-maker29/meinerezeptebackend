// Überprüft, ob ein komplettes Rezept die erwartete Struktur besitzt.
function validateRecipe(recipe) {

    // Prüft, ob ein Rezept vorhanden ist und ob es sich um ein Objekt handelt.
    if (!recipe || typeof recipe !== 'object') {
        return 'Rezept muss ein Objekt sein';
    }

    // Prüft, ob der Name ein String und nicht leer ist.
    // trim() entfernt Leerzeichen am Anfang und Ende.
    if (typeof recipe.name !== 'string' || recipe.name.trim() === '') {
        return 'name muss ein nicht-leerer Text sein';
    }

    // Prüft, ob ingredients ein Array ist.
    if (!Array.isArray(recipe.ingredients)) {
        return 'ingredients muss ein Array sein';
    }

    // Prüft mit some(), ob mindestens eine ungültige Zutat vorhanden ist.
    // Jede Zutat muss ein String und darf nicht leer sein.
    if (recipe.ingredients.some(
        ingredient => typeof ingredient !== 'string' || ingredient.trim() === ''
    )) {
        return 'Jede Zutat muss ein nicht-leerer Text sein';
    }

    return null;
}

// Überprüft nur das ingredients-Array.
// Diese Funktion wird beim Aktualisieren der Zutaten verwendet.
function validateIngredients(ingredients) {
    // Prüft, ob ingredients ein Array ist.
    if (!Array.isArray(ingredients)) {
        return 'ingredients muss ein Array sein';
    }

    // Prüft, ob alle Zutaten gültige, nicht-leere Strings sind.
    if (ingredients.some(
        ingredient => typeof ingredient !== 'string' || ingredient.trim() === ''
    )) {
        return 'Jede Zutat muss ein nicht-leerer Text sein';
    }

    // Keine Fehler gefunden.
    return null;
}

// Exportiert beide Validierungsfunktionen,
// damit sie im Controller verwendet werden können.
module.exports = {
    validateRecipe,
    validateIngredients
};