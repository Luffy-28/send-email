import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import { configDotenv } from "dotenv";

configDotenv();
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Email Sending Endpoint
app.post("/email", async (req, res) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: process.env.SMTP_SECURE,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    const info = await transporter.sendMail({
      from: process.envSMTP_USER,
      to: "priyankatmz.04@gmail.com",
      subject: "Test Email from NOde.js",
      text: "oi kina risako k vayo ",
      html: "<p>oi kina risako k vayo</p>",
    });
    console.log("email sent:", info.messageId);
    return res.send("Email Send");
  } catch (error) {
    console.error("Error sending email:", error);
    res
      .status(500)
      .json({ error: "Failed to send email. Check your SMTP credentials." });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
