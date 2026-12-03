import 'dotenv/config';
import express from 'express';
import axios from 'axios';

const app = express();

app.use('/api/tmdb', async (req, res) => {
  try {
    const response = await axios({
      method: req.method,
      url: `${process.env.TMDB_BASE_URL}${req.path}`,
      headers: {
        Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
        accept: 'application/json',
      },
      params: {
        language: 'es-MX',
        region: 'MX',
        ...req.query,
      },
    });
    res.json(response.data);  
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Error al consultar TMDB',
    });
  }
});

app.listen(process.env.PORT, '127.0.0.1', () => {
  console.log(`Proxy local listo en http://127.0.0.1:${process.env.PORT}`);
});