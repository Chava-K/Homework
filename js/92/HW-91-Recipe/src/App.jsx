import React, { Component } from 'react';
import Recipe from './Recipe';
import RecipeList from './RecipeList';
import AddRecipeForm from './AddRecipeForm';


export default class App extends Component {
  state = {
    recipes: [],
    selectedRecipe: 1,
    showAddForm: false
  }

  async componentDidMount() {
    try {
      const r = await fetch('./recipes.json');
      if (!r.ok) {
        throw new Error(`${r.status} - ${r.statusText}`);
      }
      const recipes = await r.json();
      this.setState({
        recipes
      });
    } catch (e) {
      console.error(e);
    }
  }

  recipeSelected = index => {
    this.setState({
      selectedRecipe: index
    });
  }

  handleAddRecipe = () => {
    this.setState({
      showAddForm: !this.state.showAddForm
    })
  }

  render() {
    const { recipes, selectedRecipe, showAddForm } = this.state;
    const recipeJsx = recipes.length ? <Recipe recipe={recipes[selectedRecipe]} /> : <div>loading...</div>;
    const addRecipe = showAddForm ? <AddRecipeForm /> : null

    return (
      <div className="container text-center">
        <h1>PCS Recipes</h1>
        <RecipeList recipes={recipes} recipeSelectedHandler={this.recipeSelected} />
        <button onClick={this.handleAddRecipe}> {showAddForm ? "Hide Form" : "Add Recipe"}</button>
        {addRecipe}
        <hr />
        {recipeJsx}
      </div>
    )
  }
}