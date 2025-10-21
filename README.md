# Astro Kumud Website

A modern, elegant astrology consultation website with appointment booking, payment integration, and admin dashboard.

## Features

### User Features
- **Modern UI**: Celestial dark theme with glowing effects and animations
- **Responsive Design**: Mobile and desktop compatible
- **Service Booking**: Direct appointment scheduling with Gmail integration
- **Multiple Contact Options**: WhatsApp, Email, and direct messaging
- **Multilingual Support**: Global greetings in multiple languages
- **Payment Integration**: Razorpay support for INR and USD
- **Service Categories**: Career, Health, Matchmaking, and General consultations

### Admin Features
- **Dashboard**: View all appointments and statistics
- **Appointment Management**: Approve, reject, or modify bookings
- **Email Notifications**: Automatic email alerts for new bookings
- **Real-time Updates**: Live appointment status tracking

### Technical Features
- **Node.js Backend**: Express.js server with RESTful APIs
- **Email Integration**: Nodemailer with Gmail SMTP
- **Payment Gateway**: Razorpay integration
- **Modern Frontend**: Tailwind CSS with custom animations
- **Responsive Design**: Mobile-first approach

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd astro-kumud
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `.env.example` to `.env`
   - Fill in your configuration:
     ```
     PORT=3000
     GMAIL_USER=your-gmail@gmail.com
     GMAIL_PASS=your-app-password
     RAZORPAY_KEY_ID=your-razorpay-key-id
     RAZORPAY_KEY_SECRET=your-razorpay-key-secret
     ```

4. **Build CSS**
   ```bash
   npm run build:css
   ```

5. **Start the server**
   ```bash
   npm start
   ```

## Configuration

### Gmail Setup
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password for the application
3. Use the App Password in the `GMAIL_PASS` environment variable

### Razorpay Setup
1. Create a Razorpay account
2. Get your Key ID and Key Secret from the dashboard
3. Add them to your environment variables
4. Update the Razorpay key in `public/js/script.js`

### WhatsApp Integration
- Update the phone number in `public/js/script.js`
- Ensure the number includes country code (e.g., +918210490151)

## Usage

### For Users
1. Visit the website homepage
2. Browse available services and pricing
3. Click "Book Consultation", "Chat on WhatsApp", or select a service card
4. Fill in the appointment form
5. Submit and optionally proceed with payment
6. Receive confirmation via email

### For Admin
1. Visit `/admin.html` for the admin dashboard
2. View appointment statistics and requests
3. Click on appointments to view details
4. Approve or reject appointments as needed
5. Monitor real-time booking updates

## File Structure

```
├── public/
│   ├── css/
│   │   ├── input.css          # Tailwind input file
│   │   └── style.css          # Compiled CSS
│   ├── js/
│   │   ├── script.js          # Main frontend logic
│   │   └── admin.js           # Admin dashboard logic
│   ├── index.html             # Main website
│   └── admin.html             # Admin dashboard
├── server.js                  # Express server
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind configuration
├── .env.example               # Environment template
└── README.md                  # This file
```

## API Endpoints

- `POST /api/book-appointment` - Create new appointment
- `GET /api/appointments` - Get all appointments (admin)
- `PUT /api/appointments/:id` - Update appointment status
- `POST /api/create-order` - Create Razorpay payment order

## Customization

### Styling
- Modify `public/css/input.css` for custom styles
- Update `tailwind.config.js` for theme changes
- Rebuild CSS with `npm run build:css`

### Services & Pricing
- Update service cards in `index.html`
- Modify pricing in `public/js/script.js`
- Adjust service options in the appointment form

### Contact Information
- Update email addresses in server.js and HTML files
- Change WhatsApp number in JavaScript files
- Modify social media links in the footer

## Security Notes

- Never commit `.env` file to version control
- Use strong passwords for email accounts
- Regularly update dependencies
- Implement proper authentication for admin panel in production
- Use HTTPS in production environment

## Government Compliance

The website includes a government guidance footer note as requested:
"सरकारी मार्गदर्शन के अंतर्गत (Under Government Guidance)"

## Support

For technical support or customization requests, please contact the development team.

## License

This project is proprietary software for Astro Kumud.