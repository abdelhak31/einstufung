const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const SMTP_HOST = process.env.SMTP_HOST || 'mail.sprachconnect.com';
const SMTP_PORT = parseInt(process.env.SMTP_PORT || '465', 10);
const SMTP_USER = process.env.SMTP_USER || 'contact@sprachconnect.com';
const SMTP_PASS = process.env.SMTP_PASS || 'QCaXYrzdV6arqNq';
const FROM_EMAIL = process.env.FROM_EMAIL || 'contact@sprachconnect.com';
const BCC_EMAIL = process.env.BCC_EMAIL || 'contact@sprachconnect.com';

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: true,
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS
  }
});

function buildEmailBody(r) {
  return `
EINSTUFUNGSTEST — Connect German Center
========================================

PERSÖNLICHE DATEN
─────────────────
Vorname:      ${r.first_name}
Nachname:     ${r.last_name}
E-Mail:       ${r.email}
Telefon:      ${r.phone || '—'}
Vorkenntnisse: ${r.prior_knowledge || '—'}

SCHRIFTLICHER TEST
──────────────────
Punkte:       ${r.score} / ${r.total}
Genauigkeit:  ${r.percentage}%
Niveau:       ${r.level_cefr} — ${r.level_name}
Beschreibung: ${r.level_desc}

MÜNDLICHE PRÜFUNG
─────────────────
Bewertung:    ${r.speaking_grade || '—'}
Endniveau:    ${r.final_level || '—'}
Notizen:      ${r.speaking_notes || '—'}

========================================
Connect German Center
contact@sprachconnect.com
Code: ${r.code}
`.trim();
}

function buildEmailHtml(r) {
  return `
<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#111">
  <h2 style="margin-bottom:4px">Einstufungstest — Ergebnis</h2>
  <p style="color:#888;margin-top:0;font-size:13px">Connect German Center</p>

  <table style="width:100%;border-collapse:collapse;margin:16px 0">
    <tr><td colspan="2" style="background:#0a0a0a;color:#f7f4ef;padding:8px 12px;font-weight:bold;font-size:14px">Persönliche Daten</td></tr>
    <tr><td style="padding:6px 12px;color:#888;width:140px">Vorname</td><td style="padding:6px 12px;font-weight:bold">${r.first_name}</td></tr>
    <tr style="background:#f9f9f9"><td style="padding:6px 12px;color:#888">Nachname</td><td style="padding:6px 12px;font-weight:bold">${r.last_name}</td></tr>
    <tr><td style="padding:6px 12px;color:#888">E-Mail</td><td style="padding:6px 12px">${r.email}</td></tr>
    <tr style="background:#f9f9f9"><td style="padding:6px 12px;color:#888">Telefon</td><td style="padding:6px 12px">${r.phone || '—'}</td></tr>
  </table>

  <table style="width:100%;border-collapse:collapse;margin:16px 0">
    <tr><td colspan="2" style="background:#0a0a0a;color:#f7f4ef;padding:8px 12px;font-weight:bold;font-size:14px">Schriftlicher Test</td></tr>
    <tr><td style="padding:6px 12px;color:#888;width:140px">Punkte</td><td style="padding:6px 12px;font-weight:bold">${r.score} / ${r.total} (${r.percentage}%)</td></tr>
    <tr style="background:#f9f9f9"><td style="padding:6px 12px;color:#888">Niveau</td><td style="padding:6px 12px;font-weight:bold;color:#c0392b">${r.level_cefr} — ${r.level_name}</td></tr>
    <tr><td style="padding:6px 12px;color:#888">Beschreibung</td><td style="padding:6px 12px">${r.level_desc}</td></tr>
  </table>

  <table style="width:100%;border-collapse:collapse;margin:16px 0">
    <tr><td colspan="2" style="background:#0a0a0a;color:#f7f4ef;padding:8px 12px;font-weight:bold;font-size:14px">Mündliche Prüfung</td></tr>
    <tr><td style="padding:6px 12px;color:#888;width:140px">Bewertung</td><td style="padding:6px 12px;font-weight:bold">${r.speaking_grade || '—'}</td></tr>
    <tr style="background:#f9f9f9"><td style="padding:6px 12px;color:#888">Endniveau</td><td style="padding:6px 12px;font-weight:bold;color:#c0392b">${r.final_level || '—'}</td></tr>
    <tr><td style="padding:6px 12px;color:#888">Notizen</td><td style="padding:6px 12px">${(r.speaking_notes || '—').replace(/\n/g,'<br>')}</td></tr>
  </table>

  <hr style="border:none;border-top:1px solid #ddd;margin:24px 0">
  <p style="color:#aaa;font-size:12px;font-family:monospace">Code: ${r.code} · Connect German Center · contact@sprachconnect.com</p>
</div>`.trim();
}

async function sendResultEmail(r) {
  const info = await transporter.sendMail({
    from: `"Connect German Center" <${FROM_EMAIL}>`,
    to: r.email,
    bcc: BCC_EMAIL,
    subject: `Einstufungsergebnis — ${r.first_name} ${r.last_name} (${r.code})`,
    text: buildEmailBody(r),
    html: buildEmailHtml(r)
  });
  return info;
}

// ── API routes ──

// Student submits test
app.post('/api/submit', (req, res) => {
  try {
    const data = req.body;
    if (!data.first_name || !data.last_name || !data.email || data.score === undefined) {
      return res.status(400).json({ error: 'Fehlende Pflichtfelder.' });
    }
    const result = db.insertResult({
      first_name: String(data.first_name).trim(),
      last_name: String(data.last_name).trim(),
      email: String(data.email).trim(),
      phone: String(data.phone || '').trim(),
      prior_knowledge: String(data.prior_knowledge || '').trim(),
      score: Number(data.score),
      total: Number(data.total),
      percentage: Number(data.percentage),
      level_cefr: String(data.level_cefr),
      level_name: String(data.level_name),
      level_desc: String(data.level_desc)
    });
    res.json({ code: result.code });
  } catch (err) {
    console.error('POST /api/submit error:', err.message);
    res.status(500).json({ error: 'Fehler beim Speichern.' });
  }
});

// Teacher fetches result by code
app.get('/api/result/:code', (req, res) => {
  try {
    const r = db.getResultByCode(req.params.code.toUpperCase());
    if (!r) return res.status(404).json({ error: 'Code nicht gefunden.' });
    res.json(r);
  } catch (err) {
    console.error('GET /api/result/:code error:', err.message);
    res.status(500).json({ error: 'Fehler beim Abrufen.' });
  }
});

// Teacher saves speaking evaluation
app.put('/api/result/:code', (req, res) => {
  try {
    const code = req.params.code.toUpperCase();
    const existing = db.getResultByCode(code);
    if (!existing) return res.status(404).json({ error: 'Code nicht gefunden.' });
    const updated = db.updateResult(code, req.body);
    res.json(updated);
  } catch (err) {
    console.error('PUT /api/result/:code error:', err.message);
    res.status(500).json({ error: 'Fehler beim Aktualisieren.' });
  }
});

// Send email with final result
app.post('/api/result/:code/send', async (req, res) => {
  try {
    const code = req.params.code.toUpperCase();
    const r = db.getResultByCode(code);
    if (!r) return res.status(404).json({ error: 'Code nicht gefunden.' });
    if (!r.speaking_grade && !r.final_level) {
      return res.status(400).json({ error: 'Bitte zuerst das Gespräch bewerten.' });
    }
    await sendResultEmail(r);
    db.updateResult(code, { status: 'emailed' });
    db.markEmailed(code);
    res.json({ success: true, message: 'E-Mail wurde gesendet.' });
  } catch (err) {
    console.error('POST /api/result/:code/send error:', err.message);
    res.status(500).json({ error: 'E-Mail-Versand fehlgeschlagen. ' + err.message });
  }
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// SPA fallback — serve index.html for any unmatched route
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
