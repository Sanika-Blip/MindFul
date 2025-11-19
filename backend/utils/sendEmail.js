const nodemailer = require('nodemailer');

async function sendWelcomeEmail(userEmail, userName) {
  let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
  await transporter.sendMail({
    from: `"Mindfull App" <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject: 'Welcome to Mindfull! ✅',
    html: `<h3>Hey ${userName},</h3><p>Your registration was successful. Welcome aboard!</p>`,
  });
}

module.exports = sendWelcomeEmail;
