const express    = require('express');
const router     = express.Router();
const nodemailer = require('nodemailer');
const db         = require('../database');

const ok   = (res, data, meta = {}) => res.json({ success: true, ...meta, data });
const fail = (res, msg, status = 400) => res.status(status).json({ success: false, error: msg });

// ── Config Gmail ──────────────────────────────────────
// ⚠️  IMPORTANT: remplace YOUR_APP_PASSWORD par ton App Password Google (16 caractères)
const GMAIL_USER = 'blayoub02@gmail.com';
const GMAIL_PASS = 'th g w o g a i a c y b ju k a';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: GMAIL_USER, pass: GMAIL_PASS }
});

// ── POST /api/contact ─────────────────────────────────
router.post('/', async (req, res) => {
  const { name, email, phone, subject, carId, message } = req.body;

  // Validation
  if (!name || !email || !message) return fail(res, 'name, email et message requis');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(res, 'Email invalide');
  if (message.trim().length < 10) return fail(res, 'Message trop court');

  // Sauvegarder dans la base de données
  const msg = db.createMessage(req.body);

  // Envoyer l'email Gmail
  try {
    await transporter.sendMail({
      from:    `"YounsCars Contact" <${GMAIL_USER}>`,
      to:      GMAIL_USER,
      replyTo: email,
      subject: `📩 YounsCars — ${subject || 'Nouveau message'} de ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0f0f12;color:#f4f4f6;padding:30px;border-radius:8px">
          <div style="border-bottom:2px solid #c8102e;padding-bottom:20px;margin-bottom:24px">
            <h1 style="color:#c8102e;margin:0;font-size:28px">🚗 YounsCars</h1>
            <p style="color:#9898a8;margin:6px 0 0">Nouveau message de contact</p>
          </div>

          <table style="width:100%;border-collapse:collapse">
            <tr>
              <td style="padding:10px 0;color:#9898a8;width:130px">👤 Nom</td>
              <td style="padding:10px 0;font-weight:bold">${name}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;color:#9898a8">📧 Email</td>
              <td style="padding:10px 0"><a href="mailto:${email}" style="color:#c8102e">${email}</a></td>
            </tr>
            ${phone ? `<tr><td style="padding:10px 0;color:#9898a8">📞 Téléphone</td><td style="padding:10px 0">${phone}</td></tr>` : ''}
            ${subject ? `<tr><td style="padding:10px 0;color:#9898a8">📋 Sujet</td><td style="padding:10px 0">${subject}</td></tr>` : ''}
            ${carId ? `<tr><td style="padding:10px 0;color:#9898a8">🚗 Véhicule</td><td style="padding:10px 0">ID: ${carId}</td></tr>` : ''}
            <tr>
              <td style="padding:10px 0;color:#9898a8;vertical-align:top">💬 Message</td>
              <td style="padding:10px 0"></td>
            </tr>
          </table>

          <div style="background:#13131a;border-left:3px solid #c8102e;padding:18px;border-radius:4px;margin-top:8px">
            <p style="margin:0;line-height:1.7">${message.replace(/\n/g, '<br>')}</p>
          </div>

          <div style="margin-top:24px;padding-top:16px;border-top:1px solid #2a2a35;color:#6b6b7a;font-size:12px">
            <p style="margin:0">Reçu le ${new Date().toLocaleString('fr-FR')} — YounsCars Pro v2.0</p>
          </div>
        </div>
      `
    });
    console.log(`✅ Email envoyé pour: ${name} <${email}>`);
  } catch (err) {
    console.error('❌ Erreur email:', err.message);
    // On continue quand même — message sauvegardé en base
  }

  res.status(201).json({ success: true, data: { id: msg.id, message: 'Message envoyé avec succès!' } });
});

// ── GET /api/contact ──────────────────────────────────
router.get('/', (req, res) => {
  const msgs = db.getMessages();
  ok(res, msgs, { total: msgs.length, unread: msgs.filter(m => !m.read).length });
});

// ── GET /api/contact/export ───────────────────────────
router.get('/export', async (req, res) => {
  const ExcelJS = require('exceljs');
  const msgs    = db.getMessages();

  const wb   = new ExcelJS.Workbook();
  const ws   = wb.addWorksheet('Messages YounsCars');

  // Style header
  ws.columns = [
    { header: 'ID',         key: 'id',        width: 18 },
    { header: 'Nom',        key: 'name',       width: 22 },
    { header: 'Email',      key: 'email',      width: 30 },
    { header: 'Téléphone',  key: 'phone',      width: 18 },
    { header: 'Sujet',      key: 'subject',    width: 28 },
    { header: 'Véhicule ID',key: 'carId',      width: 15 },
    { header: 'Message',    key: 'message',    width: 50 },
    { header: 'Lu',         key: 'read',       width: 8  },
    { header: 'Date',       key: 'createdAt',  width: 22 },
  ];

  // Style la ligne header
  ws.getRow(1).eachCell(cell => {
    cell.fill   = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC8102E' } };
    cell.font   = { bold: true, color: { argb: 'FFFFFFFF' }, name: 'Arial', size: 11 };
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });
  ws.getRow(1).height = 30;

  // Ajouter les messages
  msgs.forEach((m, i) => {
    const row = ws.addRow({
      id:        m.id,
      name:      m.name,
      email:     m.email,
      phone:     m.phone || '',
      subject:   m.subject || '',
      carId:     m.carId || '',
      message:   m.message,
      read:      m.read ? 'Oui' : 'Non',
      createdAt: new Date(m.createdAt).toLocaleString('fr-FR'),
    });
    // Alternance couleur lignes
    if (i % 2 === 0) {
      row.eachCell(cell => {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1a1a24' } };
        cell.font = { color: { argb: 'FFf4f4f6' }, name: 'Arial', size: 10 };
      });
    } else {
      row.eachCell(cell => {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF13131a' } };
        cell.font = { color: { argb: 'FFf4f4f6' }, name: 'Arial', size: 10 };
      });
    }
    row.alignment = { wrapText: true, vertical: 'top' };
  });

  // Envoyer le fichier
  const filename = `younscars_messages_${new Date().toISOString().slice(0,10)}.xlsx`;
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  await wb.xlsx.write(res);
  res.end();
});

// ── PATCH /api/contact/:id/read ───────────────────────
router.patch('/:id/read', (req, res) => {
  const msg = db.markMessageRead(req.params.id);
  if (!msg) return fail(res, 'Message non trouvé', 404);
  ok(res, msg);
});

module.exports = router;
