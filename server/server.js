const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mailgun = require('mailgun-js');

const app = express();
const port = 5000;

app.use(bodyParser.json());
app.use(cors());

// Initialize Mailgun
const mg = mailgun({
  apiKey: '9af9f8850a0f37a82c2d04c7f05db162-6fafb9bf-ef5da965',
  domain: 'sandboxf3e458bba3904a73a29168222dcde2f3.mailgun.org',
});

app.post('/send-email', (req, res) => {
  try {
    const { firstname, lastname, email, phone, service, message } = req.body;
    console.log('Received form data:', req.body);

    const data = {
      from: 'khuzen.ard@gmail.com',
      to: 'khuzen.ard@gmail.com',
      'h:Reply-To': email,
      subject: `New message from ${firstname} ${lastname}`,
      text: `You have received a new message from ${firstname} ${lastname} (${email}, ${phone}):\n\nService: ${service}\n\nMessage:\n${message}`,
    };

    mg.messages().send(data, (error, body) => {
      if (error) {
        console.error('Error sending email:', error.message);
        return res.status(500).json({ error: 'Failed to send email: ' + error.message });
      }
      console.log('Email sent:', body);
      res.status(200).send('Email sent successfully');
    });
  } catch (error) {
    console.error('Error handling request:', error);
    res.status(500).json({ error: 'Internal server error: ' + error.message });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
