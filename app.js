const express = require('express')

const app = express();

app.use(express.json()); // Middleware to parse JSON bodies

// CREATE, READ, UPDATE, DELETE

// In-memory data store for demonstration
let recipes = [
  { 
    id: 1,
    dish: 'jollof rice',
    ingredients: [
      { name: 'rice', quantity: '2 cups' },
      { name: 'tomatoes', quantity: '3' },
      { name: 'onions', quantity: '1' },
    ],
    prepTime: '30 minutes',
    "difficulty": "Easy", 
  },
    { 
    id: 2,
    dish: 'beans and plantain',
    ingredients: [
      { name: 'beans', quantity: '2 cups' },
      { name: 'plantain', quantity: '2' },
      { name: 'onions', quantity: '1' },
      { name: 'fresh pepper', quantity: '10psc' },
      { name: 'oil', quantity: '1/2 cup' },
      { name: 'salt', quantity: 'to taste' }, 
      { name: 'crayfish', quantity: '1 tsp' },
    ],
    prepTime: '45 minutes',
    "difficulty": "Easy", 
  },
    { 
    id: 3,
    dish: 'moi-moi',
    ingredients: [
      { name: 'beans', quantity: '2 cups' },
      { name: 'tomatoes', quantity: '3' },
      { name: 'onions', quantity: '2' },
      { name: 'oil', quantity: '1 cup' },
      { name: 'salt', quantity: 'to taste' }, 
      { name: 'crayfish', quantity: '3 tsp' },
      { name: 'fresh pepper', quantity: '10psc' },

    ],
    prepTime: '50 minutes',
    "difficulty": "Easy", 
  },
    { 
    id: 4,
    dish: 'fried rice',
    ingredients: [
      { name: 'rice', quantity: '2 cups' },
      { name: 'tumeric or curry', quantity: '1 tsp' },
      { name: 'onions', quantity: '1' },
      { name: 'oil', quantity: '1 cup' },
      { name: 'salt', quantity: 'to taste' }, 
      { name: 'crayfish', quantity: '3 tsp' },
      { name: 'fresh pepper', quantity: '10psc' },
      { name: 'carrot', quantity: '10 psc' },
      { name: 'green beans', quantity: '15 pcs' }, 
      { name: 'green pea', quantity: 'i cup' },
      { name: 'chicken', quantity: '1/2 kg' },
    ],
    prepTime: '45 minutes',
    "difficulty": "Easy", 
  },
    { 
    id: 4,
    dish: 'pap',
    ingredients: [
      { name: 'corn', quantity: '5 cups' },
      { name: 'millet', quantity: '3 cups' },
      { name: 'guinea corn', quantity: '3 cups' },
      { name: 'ginger', quantity: '3 pcs' }
    ],
    prepTime: '5 minutes',
    "difficulty": "Easy", 
  },
 ]

app.get('/api/recipes', (req, res) => {
  res.json(recipes); // res.json() sends a JSON response
});

app.get('/api/recipes/:id', (req, res) => {
  const recipeId = req.params.id;

  res.json(recipes.find(recipe => recipe.id === parseInt(recipeId)));
});

app.put('/api/recipes/:id', (req, res) => {
  const recipeId = req.params.id;
  const { dish, ingredients, prepTime, difficulty } = req.body;

  const recipeIndex = recipes.findIndex(recipe => recipe.id === parseInt(recipeId));
  if (recipeIndex !== -1) {
    recipes[recipeIndex] = { ...recipes[recipeIndex], id: recipeId, ...req.body };
  }

  res.json(recipes);
});

app.delete('/api/recipes/:id', (req, res) => {
  const recipeId = req.params.id;

  const recipeIndex = recipes.findIndex(recipe => recipe.id === parseInt(recipeId));
  if (recipeIndex !== -1) {
    recipes.splice(recipeIndex, 1);
  }

  res.json(recipes);
});

app.post('/api/recipes', (req, res) => {
  const { dish, ingredients, prepTime, difficulty } = req.body;

  const newRecipe = { id: recipes.length + 1, dish, ingredients, prepTime, difficulty };
  recipes.push(newRecipe);
  res.status(201).json(recipes);
});

app.listen(53000, () => {
  console.log('app listening on port 53000!');
});