const express = require('express')

const app = express();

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

app.listen(53000, () => {
  console.log('app listening on port 53000!');
});