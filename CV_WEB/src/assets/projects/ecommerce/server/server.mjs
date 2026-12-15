import express from 'express';
import cors from 'cors';
import catalogHandler from '../api/catalog.mjs';

const app = express();

app.use(cors());

app.get('/api/catalog', async (req, res) => {
  try {
    await catalogHandler(req, res);
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API rodando na porta ${PORT}`);
});
