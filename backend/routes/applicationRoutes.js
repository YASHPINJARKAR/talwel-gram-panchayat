const express = require('express');
const router = express.Router();
const sendEmail = require('../utils/emailHelper');
const sendSMS = require('../utils/smsHelper');
const Service = require('../models/Service');
const Tax = require('../models/Tax');

// @desc    Apply for a service
// @route   POST /api/services/apply
// @access  Public
router.post('/apply', async (req, res) => {
  try {
    const { name, mobile, email, address, serviceType, utrNumber, paymentAmount, extraFields } = req.body;

    const transactionId = utrNumber || req.body.paymentId || `TXN-${Date.now()}`;
    const cleanServiceType = serviceType || 'other';

    if (cleanServiceType.startsWith('Tax Payment:')) {
      // Save as Tax Payment record
      let taxType = 'property';
      const lowercaseType = cleanServiceType.toLowerCase();
      if (lowercaseType.includes('property')) taxType = 'property';
      else if (lowercaseType.includes('water')) taxType = 'water';
      else if (lowercaseType.includes('house')) taxType = 'house';
      else if (lowercaseType.includes('garbage')) taxType = 'garbage';
      else if (lowercaseType.includes('professional')) taxType = 'professional';
      else if (lowercaseType.includes('light')) taxType = 'light';
      else if (lowercaseType.includes('sanitation')) taxType = 'sanitation';
      else if (lowercaseType.includes('development')) taxType = 'development';
      
      const propertyId = (extraFields && extraFields.taxId) || 'N/A';

      await Tax.create({
        taxType,
        ownerName: name,
        propertyId,
        propertyAddress: address || 'Talwel Village',
        amount: paymentAmount || 1,
        status: 'paid',
        paymentDate: Date.now(),
        paymentMethod: 'razorpay',
        transactionId,
        financialYear: '2026-2027'
      });
    } else {
      // Save as Citizen Service application
      let mappedService = 'other';
      const lowercaseService = cleanServiceType.toLowerCase();
      if (lowercaseService.includes('birth')) mappedService = 'birth';
      else if (lowercaseService.includes('death')) mappedService = 'death';
      else if (lowercaseService.includes('income')) mappedService = 'income';
      else if (lowercaseService.includes('residence')) mappedService = 'residence';
      else if (lowercaseService.includes('marriage')) mappedService = 'marriage';
      else if (lowercaseService.includes('water')) mappedService = 'water';
      else if (lowercaseService.includes('caste')) mappedService = 'caste';
      else if (lowercaseService.includes('property')) mappedService = 'property';
      else if (lowercaseService.includes('noc')) mappedService = 'noc';

      await Service.create({
        serviceType: mappedService,
        applicantName: name,
        phone: mobile,
        email: email || '',
        address: address || '',
        amount: paymentAmount || 1,
        status: 'pending',
        paymentStatus: true,
        paymentId: transactionId,
        applicationId: `SER-${Date.now()}-${Math.floor(Math.random()*1000)}`
      });
    }

    // 1. Prepare Admin Notification Email (HTML)
    const adminEmailHtml = `
      <p>Dear Administrator,</p>
      <p>A new ${serviceType} application has been received:</p>
      <table class="data-table">
        <tr><td>Service Type</td><td>${serviceType}</td></tr>
        <tr><td>Applicant Name</td><td>${name}</td></tr>
        <tr><td>Mobile Number</td><td>${mobile}</td></tr>
        <tr><td>Email Address</td><td>${email || 'N/A'}</td></tr>
        <tr><td>Address</td><td>${address}</td></tr>
        <tr><td>Payment</td><td>₹${paymentAmount}</td></tr>
        <tr><td>UTR Number</td><td>${utrNumber || 'N/A'}</td></tr>
      </table>
      <div style="background: #fdf2f2; padding: 15px; border-left: 4px solid #b91c1c; margin: 15px 0;">
        <strong>Verification Required:</strong> Please check the UTR number in the bank portal before processing.
      </div>
    `;

    // 2. Prepare User Confirmation Email (HTML)
    const userEmailHtml = `
      <p>Namaskar <strong>${name}</strong>,</p>
      <p>Thank you for submitting your request for <strong>${serviceType}</strong>. Your application has been successfully registered on the Smart Grampanchayat portal.</p>
      <table class="data-table">
        <tr><td>Service</td><td>${serviceType}</td></tr>
        <tr><td>Payment Status</td><td style="color: green; font-weight: bold;">Success (₹${paymentAmount})</td></tr>
        <tr><td>UTR Number</td><td>${utrNumber || 'N/A'}</td></tr>
        <tr><td>Date</td><td>${new Date().toLocaleDateString()}</td></tr>
      </table>
      <p>Our team will verify your details and process the request within 3-5 working days.</p>
    `;

    // 3. Send Notification Emails
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      // To Admin
      await sendEmail({
        to: 'pinjarkaryash25@gmail.com',
        subject: `New Application: ${serviceType} [${name}]`,
        html: adminEmailHtml,
      });

      // To User
      if (email) {
        await sendEmail({
          to: email,
          subject: `${serviceType} Request Submitted Successfully`,
          html: userEmailHtml,
        });
      }
    }

    // 4. Send SMS to Applicant (Logs to console in mock mode)
    const smsMessage = `Namaskar ${name}, your application for ${serviceType} has been received! Payment of ₹${paymentAmount} is successful. Dhanyavad!`;
    await sendSMS(mobile, smsMessage);

    res.status(200).json({
      success: true,
      message: 'Application submitted successfully!',
      serviceDetails: { name, serviceType, utrNumber, paymentAmount }
    });
  } catch (error) {
    console.error('Submission Error:', error);
    res.status(500).json({ success: false, message: 'Server error during submission' });
  }
});

module.exports = router;
