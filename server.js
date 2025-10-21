const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const nodemailer = require('nodemailer');
const Razorpay = require('razorpay');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// In-memory storage for appointments (use database in production)
let appointments = [];
let appointmentId = 1;

// Email configuration
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS
  }
});

// Razorpay configuration
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Routes
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Book appointment endpoint
app.post('/api/book-appointment', async (req, res) => {
  try {
    const { name, email, phone, service, date, time, message } = req.body;
    
    const appointment = {
      id: appointmentId++,
      name,
      email,
      phone,
      service,
      date,
      time,
      message,
      status: 'pending',
      createdAt: new Date()
    };
    
    appointments.push(appointment);
    
    // Send email to astrologer
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: 'kumudmmaarik@gmail.com',
      subject: 'New Consultation Booking - Astro Kumud',
      html: `
        <h2>New Consultation Request</h2>
        <p><strong>Client Details:</strong></p>
        <ul>
          <li>Name: ${name}</li>
          <li>Email: ${email}</li>
          <li>Phone: ${phone}</li>
          <li>Service: ${service}</li>
          <li>Date: ${date}</li>
          <li>Time: ${time}</li>
          <li>Message: ${message}</li>
        </ul>
        <p>Please review and confirm this consultation booking.</p>
      `
    };
    
    await transporter.sendMail(mailOptions);
    
    res.json({ success: true, appointmentId: appointment.id });
  } catch (error) {
    console.error('Error booking appointment:', error);
    res.status(500).json({ success: false, error: 'Failed to book appointment' });
  }
});

// Get appointments (admin)
app.get('/api/appointments', (req, res) => {
  res.json(appointments);
});

// Update appointment status (admin)
app.put('/api/appointments/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const appointment = appointments.find(apt => apt.id === parseInt(id));
  if (appointment) {
    appointment.status = status;
    res.json({ success: true });
  } else {
    res.status(404).json({ success: false, error: 'Appointment not found' });
  }
});

// Create Razorpay order
app.post('/api/create-order', async (req, res) => {
  try {
    const { amount, currency } = req.body;
    
    const options = {
      amount: amount * 100, // Amount in paise
      currency: currency || 'INR',
      receipt: `receipt_${Date.now()}`
    };
    
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});