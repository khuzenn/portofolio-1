const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(bodyParser.json());
app.use(cors());

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'khuzen.ard@gmail.com',
    pass: 'jumw xkxt ymsc wggn',
  },
});

app.post('/send-email', (req, res) => {
  try {
    const { firstname, lastname, email, phone, service, message } = req.body;
    console.log('Received form data:', req.body);

    const mailOptions = {
      from: email,
      to: 'khuzen.ard@gmail.com',
      subject: `New message from ${firstname} ${lastname}`,
      text: `You have received a new message from ${firstname} ${lastname} (${email}, ${phone}):\n\nService: ${service}\n\nMessage:\n${message}`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Error sending email:', error);
        return res.status(500).json({ error: error.toString() });
      }
      res.status(200).send('Email sent successfully');
    });
  } catch (error) {
    console.error('Error handling request:', error);
    res.status(500).json({ error: error.toString() });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});