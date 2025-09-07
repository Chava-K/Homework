import { Component } from "react"
import './AddRecipe.css'

export default class AddRecipeForm extends Component {
    state = {
        recipeName: '',
        last: '',
        Ingredients: '',
        Directions: '',
    };


    handleChange = e => {
        console.log('update', e.target.name);
        const { name, value } = e.target;
        this.setState({
            [name]: value
        })
    }

    handleSubmit = e => {
        e.preventDefault();
        this.setState({
            recipeName: '',
            last: '',
            Ingredients: '',
            Directions: ''
        });

        console.log('handle submit of', this.state);
    }

    render() {
        const { recipeName, last, Ingredients, Directions } = this.state;

        return (
            <form onSubmit={this.handleSubmit}>
                <h3>Add My Recipe</h3>
                <div>Recipe Name: <input value={recipeName} onChange={this.handleChange} name="recipeName" /></div>
                <div>Choose an Image to Upload: <input value={last} onChange={this.handleChange} name="last" /></div>
                <div>Ingredients: <input value={Ingredients} onChange={this.handleChange} name="Ingredients" /></div>
                <div>Directions: <input value={Directions} onChange={this.handleChange} name="Directions" /></div>
                <button>Submit</button>
            </form>
        );
    }
}
