import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json({ limit: '10mb' }));

  // API Routes
  app.post('/api/enroll', async (req, res) => {
    const { studentName, fatherName, country, contactNumber, email, course, pdfBase64 } = req.body;

    if (!studentName || !email || !pdfBase64) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    const emailHost = process.env.EMAIL_HOST;
    const emailPort = parseInt(process.env.EMAIL_PORT || '587');
    // Port 465 is usually implicit SSL (true), others (587) are STARTTLS (false)
    const emailSecure = emailPort === 465 ? true : (process.env.EMAIL_SECURE === 'true');

    if (!emailUser || !emailPass || !emailHost) {
      console.error('Email configuration missing in environment variables');
      return res.status(500).json({ 
        error: 'Email server not configured. Please add EMAIL_USER, EMAIL_PASS, and EMAIL_HOST to Settings.' 
      });
    }

    console.log(`Attempting enrollment email via ${emailHost}:${emailPort} (Secure: ${emailSecure})`);

    try {
      const transporter = nodemailer.createTransport({
        host: emailHost,
        port: emailPort,
        secure: emailSecure,
        auth: {
          user: emailUser,
          pass: emailPass,
        },
        tls: {
          // Do not fail on invalid certs - helpful for some SMTP providers
          rejectUnauthorized: false
        }
      });

      // 1. Send Email to ASAS with PDF Attachment
      await transporter.sendMail({
        from: `"ASAS Enrollment" <${emailUser}>`,
        to: 'info@asasedusys.com',
        subject: `New Enrollment: ${studentName}`,
        text: `New enrollment application received for ${studentName}.\n\nStudent Details:\n- Father Name: ${fatherName}\n- Country: ${country}\n- Contact: ${contactNumber}\n- Email: ${email}\n- Course: ${course}\n\nPlease find the attached application PDF.`,
        attachments: [
          {
            filename: `Enrollment_${studentName.replace(/\s+/g, '_')}.pdf`,
            content: pdfBase64.split(',')[1],
            encoding: 'base64',
          },
        ],
      });

      // 2. Send Confirmation Email to Student
      await transporter.sendMail({
        from: `"ASAS Educational System" <${emailUser}>`,
        to: email,
        subject: `Enrollment Confirmation - ${studentName}`,
        text: `Assalamu Alaikum ${studentName},\n\nThank you for choosing ASAS Educational System. We have received your enrollment application for "${course}".\n\nOur academic team will review your application and get back to you within 24-48 hours with the next steps.\n\nDetails Submitted:\n- Student Name: ${studentName}\n- Father Name: ${fatherName}\n- Selected Course: ${course}\n\nIf you have any urgent questions, please contact us via WhatsApp: +92 344 0800880.\n\nJazakAllah Khair,\nASAS Educational System Team`,
      });

      console.log(`Enrollment emails sent successfully for ${studentName}`);
      res.status(200).json({ message: 'Enrollment successful' });
    } catch (error: any) {
      console.error('SMTP Error Detail:', error.message);
      res.status(500).json({ 
        error: `Email Error: ${error.message}. Please check your SMTP settings in the Settings menu.` 
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
