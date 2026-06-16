const express = require('express');
const router = express.Router();
const sendEmail = require('../utils/emailHelper');
const sendSMS = require('../utils/smsHelper');
const { v4: uuidv4 } = require('uuid');

const multer = require('multer');
const path = require('path');
const Complaint = require('../models/Complaint');

// Configure Multer for Complaint Images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = './uploads/complaints';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `CMP-${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage });
const fs = require('fs');

// @desc    Submit a complaint
// @route   POST /api/complaints/submit
// @access  Public
router.post('/submit', upload.array('attachments', 5), async (req, res) => {
  try {
    const { name, mobile, email, description } = req.body;
    const trackingId = `GP-${new Date().getFullYear()}-${uuidv4().substring(0, 4).toUpperCase()}`;

    // Get images paths
    const images = req.files ? req.files.map(file => `/uploads/complaints/${file.filename}`) : [];

    // 0. Save to Database
    const complaint = await Complaint.create({
      name,
      mobile,
      email,
      description,
      trackingId,
      images,
      issueType: 'Other', // Default or extracted from body
      status: 'pending'
    });

    // 1. Prepare Admin Notification Email
    const adminEmailHtml = `
      <p>Dear Administrator,</p>
      <p>A new grievance has been registered on the portal:</p>
      <table class="data-table">
        <tr><td>Tracking ID</td><td style="color: #b91c1c; font-weight: bold;">${trackingId}</td></tr>
        <tr><td>Citizen Name</td><td>${name}</td></tr>
        <tr><td>Mobile Number</td><td>${mobile}</td></tr>
        <tr><td>Email Address</td><td>${email || 'N/A'}</td></tr>
        ${images.length > 0 ? `<tr><td>Attachments</td><td><a href="http://localhost:5000${images[0]}">View Image</a></td></tr>` : ''}
      </table>
      <div style="background: #eff6ff; padding: 15px; border-left: 4px solid #1e3a8a; margin: 15px 0;">
        <p><strong>Complaint Description:</strong></p>
        <p>${description}</p>
      </div>
    `;

    // 2. Prepare User Confirmation Email
    const userEmailHtml = `
      <p>Namaskar <strong>${name}</strong>,</p>
      <p>Your complaint has been successfully registered. Please save your Tracking ID for future reference.</p>
      <div style="background: #fdf2f2; padding: 20px; text-align: center; border: 1px dashed #b91c1c; border-radius: 8px; margin: 20px 0;">
        <p style="text-transform: uppercase; font-size: 10px; margin-bottom: 5px; color: #666;">Your Tracking ID</p>
        <h2 style="margin: 0; color: #1e3a8a;">${trackingId}</h2>
      </div>
      <p><strong>Description:</strong> ${description}</p>
      <p>Our team will look into this issue and update you soon.</p>
    `;

    // 3. Send Notification Emails
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      // To Admin
      await sendEmail({
        to: 'pinjarkaryash25@gmail.com',
        subject: `New Complaint: [${trackingId}] from ${name}`,
        html: adminEmailHtml,
      });

      // To User
      if (email) {
        await sendEmail({
          to: email,
          subject: `Complaint Registered: ${trackingId}`,
          html: userEmailHtml,
        });
      }
    }

    // 4. Send SMS to Applicant with Tracking ID
    const smsMessage = `Namaskar ${name}, your complaint is registered! Tracking ID: ${trackingId}. Dhanyavad!`;
    await sendSMS(mobile, smsMessage);

    res.status(200).json({
      success: true,
      message: 'Complaint submitted successfully!',
      trackingId,
    });
  } catch (error) {
    console.error('Complaint Error:', error);
    res.status(500).json({ success: false, message: 'Server error during submission' });
  }
});

module.exports = router;
