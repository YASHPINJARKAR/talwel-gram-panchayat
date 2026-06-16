const nodemailer = require('nodemailer');

/**
 * Professional Email Template Wrapper
 */
const getHtmlTemplate = (title, content) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        .container { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden; }
        .header { background: #1e3a8a; color: #ffffff; padding: 25px; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; color: #fbbf24; }
        .content { padding: 30px; line-height: 1.6; color: #333333; }
        .footer { background: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-top: 1px solid #e5e7eb; }
        .button { display: inline-block; padding: 12px 24px; background: #1e3a8a; color: #ffffff; text-decoration: none; border-radius: 5px; font-weight: bold; margin-top: 20px; }
        .data-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .data-table td { padding: 10px; border-bottom: 1px solid #f3f4f6; }
        .data-table td:first-child { font-weight: bold; color: #1e3a8a; width: 40%; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Smart Grampanchayat</h1>
        </div>
        <div class="content">
          <h2 style="color: #1e3a8a; border-bottom: 2px solid #fbbf24; padding-bottom: 8px;">${title}</h2>
          ${content}
          <p>This is an automated receipt for your submission. Our team will process your request shortly.</p>
        </div>
        <div class="footer">
          <p>© ${new Date().getFullYear()} Digital Village Initiative - Talwel Gram Panchayat</p>
          <p>This is a system-generated email. Please do not reply directly to this message.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

const sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const htmlBody = options.html ? getHtmlTemplate(options.subject, options.html) : null;

  const mailOptions = {
    from: `"Talwel Grampanchayat" <${process.env.EMAIL_USER}>`,
    to: options.to,
    subject: options.subject,
    text: options.text,
    html: htmlBody,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent: ' + info.messageId);
    return info;
  } catch (error) {
    console.error('❌ Email failed:', error);
    throw error;
  }
};

module.exports = sendEmail;
