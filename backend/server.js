
import express from "express";
import cors from "cors";
import helmet from "helmet";
import nodemailer from "nodemailer";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  methods: ["GET", "POST"],
}));

app.use(express.json({ limit: "10kb" }));

// Limit contact form submissions
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    message: "Too many submissions. Please try again later."
  },
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Arkavira Technologies API is running",
    emailConfigured: Boolean(
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.CONTACT_RECEIVER
    ),
  });
});

// Contact form
app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const { name, email, service, message } = req.body;

    // Validate inputs
    if (!name || !email || !service || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields."
      });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim();
    const cleanService = String(service).trim();
    const cleanMessage = String(message).trim();

    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanService.length > 100 ||
      cleanMessage.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields are too long."
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    // Check email configuration
    if (
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      !process.env.CONTACT_RECEIVER
    ) {
      return res.status(500).json({
        success: false,
        message: "Email service is not configured yet."
      });
    }

    // Create email transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Send enquiry email
    await transporter.sendMail({
      from: `"Arkavira Technologies Website" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_RECEIVER,
      replyTo: cleanEmail,
      subject: `New Website Enquiry: ${cleanService}`,
      text: `
New enquiry received through Arkavira Technologies website.

Name: ${cleanName}
Email: ${cleanEmail}
Service: ${cleanService}

Message:
${cleanMessage}
      `,
      html: `
        <h2>New Website Enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
        <p><strong>Service:</strong> ${escapeHtml(cleanService)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(cleanMessage).replace(/\n/g, "<br>")}</p>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Your enquiry has been sent successfully!"
    });

  } catch (error) {
    console.error("Contact form error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to send your enquiry. Please try again later."
    });
  }
});

// Escape user input before placing it in HTML email
function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[char]);
}

// Start server
app.listen(PORT, () => {
  console.log(`Arkavira backend running at http://localhost:${PORT}`);
});
