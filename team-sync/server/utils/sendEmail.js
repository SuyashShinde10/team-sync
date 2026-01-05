const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // 1. Create a Transporter (The Postman)
  // For Dev, we use Ethereal (Fake Email). For Real, use Gmail/Outlook.
  const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
      user: 'daron27@ethereal.email', // These are temporary demo credentials
      pass: 'DNeeZnda5yfrQSxS9G'           // You can generate your own at ethereal.email
    }
  });

  // 2. Define the Email
  const message = {
    from: '"Team-Sync Support" <noreply@teamsync.com>',
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: `<div style="font-family: sans-serif; padding: 20px; border: 1px solid #ccc;">
            <h2>Team-Sync Invitation</h2>
            <p>${options.message}</p>
            <p><strong>Role:</strong> ${options.role}</p>
            <a href="${options.link}" style="background: blue; color: white; padding: 10px 20px; text-decoration: none;">Join Team</a>
           </div>`
  };

  // 3. Send It
  const info = await transporter.sendMail(message);

  console.log("Message sent: %s", info.messageId);
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
};

module.exports = sendEmail;