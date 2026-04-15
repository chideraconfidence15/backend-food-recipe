const express = require('express')

const app = express();

app.use(express.json()); // Middleware to parse JSON bodies

// CREATE, READ, UPDATE, DELETE

// GET, POST, PUT, DELETE, PATCH, OPTIONS, HEAD
app.get('/about', (req, res) => {
    fetch('https://jsonplaceholder.typicode.com/todos/')
      .then(response => response.json())
      .then(json => res.json(json))

});

app.post('/about', (req, res) => {
  res.send('This is the about page!');
});

app.post('/', (req, res) => {
  res.send('You tried to create something!');
});

app.put('/', (req, res) => {
  res.send('You tried to update something!');
});

app.delete('/', (req, res) => {
  res.send('You tried to delete something!');
});

app.patch('/', (req, res) => {
  res.send('You tried to patch something!');
});


// In-memory data store for demonstration
let users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
];

app.get('/api/users', (req, res) => {
  res.json(users); // res.json() sends a JSON response
});

app.get('/api/users/:asiwaju', (req, res) => {
  const userId = req.params.asiwaju;
  console.log(userId)

  res.json(users[userId]);
});

app.put('/api/users/:asiwaju', (req, res) => {
  const userId = req.params.asiwaju;
  const { name, email } = req.body;

  users[userId] = { id: userId, name: req.body.name, email: req.body.email };
  
  res.json(users);
});

app.delete('/api/users/:asiwaju', (req, res) => {
  const userId = req.params.asiwaju;

  console.log(users.splice(userId, 1))

  res.json(users);
});

app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  
  const newUser = { id: users.length + 1, name: req.body.name, email: req.body.email };
  users.push(newUser);
  res.status(201).json(users);
});

app.listen(53000, () => {
  console.log('app listening on port 53000!');
});