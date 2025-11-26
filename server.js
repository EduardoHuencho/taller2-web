const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

const API_URL = process.env.API_URL || 'http://localhost:3000';

app.get('/', async (req, res) => {
  let apiMessage = 'No se pudo conectar con la API';
  let color = 'red';

  try {
    const response = await fetch(API_URL);
    if (response.ok) {
        const data = await response.json();
        apiMessage = data.message;
        color = 'green';
    }
  } catch (error) {
    console.error('Error conectando a la API:', error.message);
  }

  res.send(`
    <html>
      <head><title>Demo Taller 2</title></head>
      <body style="font-family: sans-serif; text-align: center; padding-top: 50px;">
        <h1>Interfaz Web</h1>
        <p>Estado de la comunicación con el Backend:</p>
        <div style="border: 2px solid ${color}; padding: 20px; display: inline-block; border-radius: 10px;">
            <h2 style="color: ${color};">${apiMessage}</h2>
        </div>
        <p><small>Conectando a: ${API_URL}</small></p>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Web escuchando en puerto ${port}`);
});