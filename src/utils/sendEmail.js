const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 587,
    secure: false, // Use TLS
    auth: {
        user: '914d7f001@smtp-brevo.com',
        pass: '8x7f3JHMryc5LXNW',
    },
    tls: {
        rejectUnauthorized: false,
    },
});

async function sendEmail({ to, subject, html }) {
    
    const mailOptions = {
        from: '"Todo App" <josevener.jeonsoft@gmail.com>',
        to,
        subject,
        html,
    };

    if (!to) throw new Error('No recipient email provided.');

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent:', info.response);
    } catch (error) {
        console.error('Error sending email:', error);
    }
}

module.exports = sendEmail;