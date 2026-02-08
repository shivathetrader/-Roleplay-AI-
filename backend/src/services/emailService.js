const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Verify connection
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ Email transporter error:', error);
  } else {
    console.log('✅ Email server is ready to send messages');
  }
});

// Send magic link email
const sendMagicLink = async (email, token) => {
  const loginUrl = `${process.env.FRONTEND_URL}/verify-login?token=${token}`;

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Login to Roleplay AI - Magic Link',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .button { 
            display: inline-block; 
            padding: 12px 30px; 
            background: #6366f1; 
            color: white; 
            text-decoration: none; 
            border-radius: 5px;
            margin: 20px 0;
          }
          .footer { margin-top: 30px; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <h2>🎭 Login to Roleplay AI</h2>
          <p>Click the button below to securely log in to your account:</p>
          <a href="${loginUrl}" class="button">Login to Your Account</a>
          <p>This link will expire in 15 minutes for your security.</p>
          <p>If you didn't request this login, you can safely ignore this email.</p>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Roleplay AI. All rights reserved.</p>
            <p>This is an automated message, please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Email send error:', error);
    throw error;
  }
};

// Send welcome email
const sendWelcomeEmail = async (email) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Welcome to Roleplay AI! 🎭',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; padding: 30px; border-radius: 10px; text-align: center; }
          .content { padding: 20px; }
          .footer { margin-top: 30px; font-size: 12px; color: #666; border-top: 1px solid #eee; padding-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to Roleplay AI! 🎭</h1>
          </div>
          <div class="content">
            <p>Thank you for joining Roleplay AI!</p>
            <p>Get started by:</p>
            <ul>
              <li>Creating your first AI character</li>
              <li>Purchasing credits to start chatting</li>
              <li>Exploring endless roleplay possibilities</li>
            </ul>
            <p><strong>Remember:</strong> Credits are for entertainment purposes only and are non-refundable.</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Roleplay AI. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('✅ Welcome email sent to:', email);
  } catch (error) {
    console.error('❌ Welcome email error:', error);
  }
};

module.exports = {
  sendMagicLink,
  sendWelcomeEmail,
};
