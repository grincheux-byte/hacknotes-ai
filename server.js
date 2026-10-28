require('dotenv').config();
const express = require('express');
const path = require('path');
const notesRouter = require('./src/routes/notes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/notes', notesRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'hacknotes-ai' });
});

app.listen(PORT, () => {
  console.log(`hacknotes-ai listening on http://localhost:${PORT}`);
});
