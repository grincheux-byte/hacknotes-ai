const express = require('express');
const db = require('../db');
const { summarizeNote } = require('../services/ai');

const router = express.Router();

router.get('/', (req, res) => {
  db.all('SELECT * FROM notes ORDER BY created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post('/', async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'title and content required' });
  }
  const summary = await summarizeNote(content).catch(() => null);
  db.run(
    'INSERT INTO notes (title, content, summary) VALUES (?, ?, ?)',
    [title, content, summary],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID, title, content, summary });
    }
  );
});

module.exports = router;
