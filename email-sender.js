//task 5 
const nodemailer = require('nodemailer');

async function sendMail() {
  // Replace with your temporary test credentials or Gmail (be sure to remove before GitHub!)
  let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'your_email@gmail.com',
      pass: 'your_app_password'
    }
  });

  let info = await transporter.sendMail({
    from: 'your_email@gmail.com',
    to: 'receiver_email@gmail.com',
    subject: 'Hello from Node.js',
    text: 'This is a test email sent using Node.js and Nodemailer!'
  });

  console.log('Email sent:', info.response);
}

sendMail().catch(console.error);
