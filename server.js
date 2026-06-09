const express = require('express');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/submit', (req, res) => {
  try {
    const data = req.body;
    if (!data.name || !data.teaching_rating || !data.content_rating || !data.material_rating) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }
    const result = db.insertFeedback({
      name: String(data.name).trim(),
      phone: String(data.phone || '').trim(),
      level: String(data.level || '').trim(),
      teaching_rating: Number(data.teaching_rating),
      content_rating: Number(data.content_rating),
      material_rating: Number(data.material_rating),
      comment_q1: String(data.comment_q1 || '').trim(),
      comment_q2: String(data.comment_q2 || '').trim(),
      comment_q3: String(data.comment_q3 || '').trim(),
      comment_q4: String(data.comment_q4 || '').trim()
    });
    res.json({ success: true, code: result.id });
  } catch (err) {
    console.error('POST /api/submit error:', err.message);
    res.status(500).json({ error: 'Error saving feedback.' });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
