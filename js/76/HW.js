/*global $*/
(function () {
    'use strict';
    let div = $(`<div></div>`).appendTo($('body'));

    function setUpHTML(recipe) {
        const recipeDiv = $(`<div class="border border-secondary container my-5"></div>`).appendTo(div).css('text-align', 'center');

        $(`<h1  class="fw-bold display-4 p-1 text-info">${recipe.recipeName}</h1>`).appendTo(recipeDiv); //NAME
        $(`<img src=${recipe.picture} alt=""> class="my-5"`).appendTo(recipeDiv);                        //IMAGE
        $('<h3 class="fw-bold mt-4">INGREDIENTS:</h3>').appendTo(recipeDiv);                             //INGREDIENTS TITLE
        (recipe.ingredients).forEach(i => {                                                             //INGREDIENTS
            $(`<h5 >${i}</h5>`).appendTo(recipeDiv);
        });
    }

    const recipeList = $('#dropdownList');

    $('#recButton').click(async () => {
        recipeList.empty();
        try {
            const recipes = await fetch('RecipeList.json');
            if (!recipes.ok) {
                throw new Error(`${recipes.status} - ${recipes.statusText}`);
            }
            const loadedRecipeList = await recipes.json();

            loadedRecipeList.forEach((r) => {
                const newRecipe = $(`<li><a class="dropdown-item" href="#"> ${r.name}</a></li>;`).appendTo(recipeList);

                newRecipe.click(async () => {
                    try {
                        const recipe = await fetch(`${r.name}.json`);
                        if (!recipe.ok) {
                            throw new Error(`${recipe.status} - ${recipe.statusText}`);
                        }
                        const loadedRecipe = await recipe.json();
                        div.empty();
                        setUpHTML(loadedRecipe);
                    } catch (e) { console.error(e); }
                });
            });
        } catch (e) { console.error(e); }
    });
}());