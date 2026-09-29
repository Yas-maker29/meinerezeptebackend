// Erstellt ein neues Rezept-Objekt.
// Die Funktion erwartet einen Namen und eine Liste von Zutaten.
function createRecipe(name, ingredients) {
    //Gibt ein Rezept-Objekt zurück.
    return {
        name: name,
        ingredients: ingredients
    };
}

//Damit wird die Funktion für andere Dateien verfügbar gemacht.
module.exports = {
    createRecipe
};