import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { calculateExpression } from './calculator.js';
import { initDatabase, getCalculations, createCalculation, clearCalculations } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 3000;

initDatabase();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/calculations', (req, res) => {
  res.json(getCalculations());
});

app.post('/api/calculations', (req, res) => {
  const { expression } = req.body;

  try {
    const result = calculateExpression(expression);
    const calculation = createCalculation({
      expression: String(expression).trim(),
      result,
      status: 'success'
    });

    res.status(201).json(calculation);
  } catch (error) {
    const calculation = createCalculation({
      expression: String(expression || '').trim(),
      result: 'Ошибка',
      status: 'error',
      errorMessage: error.message
    });

    res.status(400).json(calculation);
  }
});

app.delete('/api/calculations', (req, res) => {
  const deletedCount = clearCalculations();
  res.json({ deletedCount });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Маршрут не найден' });
});

app.listen(port, () => {
  console.log(`Calculator app is running on http://localhost:${port}`);
});
