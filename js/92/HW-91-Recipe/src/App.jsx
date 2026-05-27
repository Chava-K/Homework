import { useState } from 'react';
import Recipe from './Recipe';
import RecipeList from './RecipeList';
import AddRecipeForm from './AddRecipeForm';


export default function App(props) {
  const [state, setState] = useState({
    recipes: [],
    selectedRecipe: 1,
    showAddForm: false
  });

  async componentDidMount() {
    try {
      const r = await fetch('./recipes.json');
      if (!r.ok) {
        throw new Error(`${r.status} - ${r.statusText}`);
      }
      const recipes = await r.json();
      setState({
        recipes
      });
    } catch (e) {
      console.error(e);
    }
  }

  recipeSelected = index => {
    setState({
      ...state,
      selectedRecipe: index
    });
  }

  handleAddRecipe = () => {
    setState({
      ...state,
      showAddForm: !state.showAddForm
    })
  }

  const { recipes, selectedRecipe, showAddForm } = state;
  const recipeJsx = recipes.length ? <Recipe recipe={recipes[selectedRecipe]} /> : <div>loading...</div>;
  const addRecipe = showAddForm ? <AddRecipeForm /> : null

  return (
    <div className="container text-center">
      <h1>PCS Recipes</h1>
      <RecipeList recipes={recipes} recipeSelectedHandler={recipeSelected} />
      <button onClick={handleAddRecipe}> {showAddForm ? "Hide Form" : "Add Recipe"}</button>
      {addRecipe}
      <hr />
      {recipeJsx}
    </div>
  )
}