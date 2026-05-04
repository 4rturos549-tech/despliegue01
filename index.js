const express = require('express');
require('dotenv').config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('<h1>Backend Node.js desplegado correctamente</h1><p>Laboratorio 08 - JWT Deploy</p>');
});

app.get('/api/status', (req, res) => {
  res.json({ message: 'API funcionando', status: 'ok', port: PORT });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
