const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Dev Env Project!',
    environment: 'Docker Dev Container',
    timestamp: new Date().toISOString()
  });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Dev Env app listening at http://localhost:${port}`);
});

