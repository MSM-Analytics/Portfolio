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

app.listen(3000, () => {
  console.log(
    'API rodando em http://localhost:3000'
  );
});