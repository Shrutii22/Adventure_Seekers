// sendEmail.js
require('dotenv').config();
const nodemailer = require('nodemailer');

// Create a transporter
const transporter = nodemailer.createTransport({
    service: 'gmail', // Use your email service
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS// Your email password or app-specific password
    }
});

// Set up email data
const mailOptions = {
    from: 'your_email@gmail.com', // Sender address
    to: 'recipient@example.com', // List of receivers
    subject: 'Hello from Node.js', // Subject line
    text: 'This is a test email sent using Node.js and Nodemailer!', // Plain text body
    html: '<b>This is a test email sent using Node.js and Nodemailer!</b>' // HTML body
};

// Send the email
transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        return console.log('Error occurred: ' + error.message);
    }
    console.log('Email sent: ' + info.response);
});
