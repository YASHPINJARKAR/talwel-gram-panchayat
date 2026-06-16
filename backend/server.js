const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load env vars - use __dirname so it always finds .env in the backend folder
dotenv.config({ path: path.join(__dirname, '.env') });

// Import routes
const authRoutes = require('./routes/authRoutes');
const memberRoutes = require('./routes/memberRoutes');
const newsRoutes = require('./routes/newsRoutes');
const schemeRoutes = require('./routes/schemeRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const taxRoutes = require('./routes/taxRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const smartDeviceRoutes = require('./routes/smartDeviceRoutes');
const voteRoutes = require('./routes/voteRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');
const galleryRoutes = require('./routes/galleryRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const complaintSubmitRoute = require('./routes/complaintSubmitRoute');
const paymentRoutes = require('./routes/paymentRoutes');

// Import DB connection
const connectDB = require('./config/db');

// Import default admin creator
const { createDefaultAdmins } = require('./controllers/authController');

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create uploads folder if not exists
const fs = require('fs');
if (!fs.existsSync('./uploads')) {
  fs.mkdirSync('./uploads');
}
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/schemes', schemeRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/taxes', taxRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/smart-devices', smartDeviceRoutes);
app.use('/api/votes', voteRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/complaints', complaintSubmitRoute);
app.use('/api/payments', paymentRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({ 
    message: '🏡 Smart Grampanchayat API', 
    version: '1.0.0',
    endpoints: [
      '/api/auth',
      '/api/members',
      '/api/news',
      '/api/schemes',
      '/api/services',
      '/api/taxes',
      '/api/complaints',
      '/api/smart-devices',
      '/api/votes',
      '/api/chatbot',
      '/api/gallery'
    ]
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  
  // Create default admin accounts
  await createDefaultAdmins();
  
  console.log(`📝 API Documentation: http://localhost:${PORT}`);
});