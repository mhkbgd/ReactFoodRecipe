import React, {useEffect, useState} from 'react';
import Recipe from "./recipe";
import './App.css';

// Edamam Recipe Search API credentials. Get a free pair at
// https://developer.edamam.com/ and put them in a .env file (see .env.example).
const APP_ID = process.env.REACT_APP_EDAMAM_APP_ID;
const APP_KEY = process.env.REACT_APP_EDAMAM_APP_KEY;

const App = ()=>{
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('chicken');
  const [error, setError] = useState('');

  useEffect( ()=>{
    const getRecipies = async ()=>{
      if (!APP_ID || !APP_KEY) {
        setError('Missing Edamam API keys. Copy .env.example to .env, add your keys and restart the app.');
        return;
      }
      try {
        const response = await fetch(`https://api.edamam.com/api/recipes/v2?type=public&q=${encodeURIComponent(query)}&app_id=${APP_ID}&app_key=${APP_KEY}`);
        if (!response.ok) {
          throw new Error(`Recipe search failed (HTTP ${response.status})`);
        }
        const data = await response.json();
        setRecipes(data.hits || []);
        setError('');
      } catch (err) {
        setRecipes([]);
        setError(err.message);
      }
    }
    getRecipies();
  }, [query]);

  const updateSearch = e =>{
    setSearch(e.target.value);
  }

  const getSearch = e=>{
    e.preventDefault(); 
    setQuery(search);
    setSearch('');
  }
  return(
    <div className="App">
      <form onSubmit={getSearch} className="search-form">
        <input className="search-bar" type="text" value = {search} onChange={updateSearch}></input>
        <button className="search-button" type="submit">Search</button>
      </form>
      {error && <p className="error">{error}</p>}
      {recipes.map(recipe => (
        <Recipe  
          key = {recipe.recipe.uri}
          title={recipe.recipe.label} 
          calories ={recipe.recipe.calories} 
          image = {recipe.recipe.image}
          />
      )
       )}
    </div>
  )

}

export default App;
