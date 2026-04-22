const express = require('express')
const app = express();
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const compression = require('compression');
const { check, validationResult } = require('express-validator');
const passport = require('passport');


const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use(cors()); // Use CORS middleware to enable Cross-Origin Resource Sharing
app.use(morgan('dev')); // Use morgan middleware for logging
app.use(helmet()); // Use helmet middleware for security
app.use(limiter); // Use rate limiting middleware
app.use(express.json()); // Middleware to parse JSON bodies
app.use(morgan('dev'));
app.use(passport.initialize());
app.use(express.static());
app.use(passport.session());
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded bodies
app.use(check('dish').notEmpty().withMessage('Dish name is required'));


app.use(compression()); // Use compression middleware to compress response bodies
// CREATE, READ, UPDATE, DELETE

// In-memory data store for demonstration
let recipes = [
  { 
    id: 1,
    dish: 'jollof rice',
    ingredients: [
      { name: 'rice', quantity: '2 cups' },
      { name: 'tomatoes', quantity: '3' },
      { name: 'onions', quantity: '1'},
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
    id: 3,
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
 //app.get("/", middleware1 , middleware2, middleware3 , callback)

app.get('/api/recipes', (req, res) => {
  res.json(recipes); // res.json() sends a JSON response
});

app.get('/api/recipes/:id', getrecipes,(req, res) => {
  res.json(recipes);
});

function getrecipes(req, res, next) {
  const vaultKey = req.headers['x-vault-key'];
  if (vaultKey == '123456') {
    next(); // Call the next middleware function
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
}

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
