import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import multer from 'multer'
import nodemailer from 'nodemailer'
const app = express(), upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } })
app.use(cors()); app.use(express.json())
const mailer = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: +process.env.SMTP_PORT, secure: +process.env.SMTP_PORT === 465, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } })
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
app.post('/api/contact', upload.single('file'), async (req, res) => {
  const b = req.body
  if (!b.name || !b.company || !b.email || !b.phone || !b.message) return res.status(400).json({ error: 'Missing required fields' })
  try {
    await mailer.sendMail({ from: process.env.SMTP_USER, to: process.env.MAIL_TO, replyTo: b.email, subject: `Quotation request: ${b.company} (${b.name})`,
      html: Object.entries(b).map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join(''),
      attachments: req.file ? [{ filename: req.file.originalname, content: req.file.buffer }] : [] })
    res.json({ ok: true })
  } catch (e) { console.error(e); res.status(500).json({ error: 'Mail failed' }) }
})
app.get('/api/health', (_, res) => res.json({ ok: true }))
app.listen(process.env.PORT || 5000, () => console.log('MSP API running'))
