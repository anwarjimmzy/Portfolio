import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 5174;

// Middleware
app.use(express.json());
app.use(cors({ origin: true }));
app.use(helmet());

// Serve static frontend
app.use(express.static(path.join(__dirname, "../public")));

// Nodemailer Transporter (Gmail App Password)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

// POST /api/contact
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message)
    return res.status(400).json({ message: "Missing required fields." });

  try {
    await transporter.sendMail({
      from: `"Anwar Portfolio" <${process.env.MAIL_USER}>`,
      to: "anwarjimale58@gmail.com",
      replyTo: email,
      subject: `New Contact Message from ${name}`,
      text: `
You received a new message from your portfolio:

Name: ${name}
Email: ${email}

Message:
${message}

Time: ${new Date().toLocaleString()}
`,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error("Mail error:", err);
    res.status(500).json({ message: "Failed to send email." });
  }
});

// Serve frontend for all routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);
