/**
 * SMS Helper Utility
 * Supports Console Mocking by default.
 * To integrate a provider: add API logic in sendSMS function.
 */

const sendSMS = async (to, message) => {
  const isSmsEnabled = process.env.SMS_ENABLED === 'true';
  const provider = process.env.SMS_PROVIDER; // 'twilio', 'fast2sms', etc.

  console.log(`\n--- [SMS TRIGGERED] ---`);
  console.log(`To: ${to}`);
  console.log(`Message: ${message}`);

  if (!isSmsEnabled) {
    console.log(`[LOG] SMS is in MOCK mode. Set SMS_ENABLED=true in .env to use a real service.`);
    return { success: true, mock: true };
  }

  try {
    // Example: Twilio Integration
    if (provider === 'twilio') {
      const client = require('twilio')(
        process.env.TWILIO_ACCOUNT_SID,
        process.env.TWILIO_AUTH_TOKEN
      );
      await client.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: to.startsWith('+') ? to : `+91${to}` // Default to India if no prefix
      });
      console.log(`✅ SMS sent via Twilio`);
    } 
    // Example: Fast2SMS (Common in India)
    else if (provider === 'fast2sms') {
      // Logic for Fast2SMS API
      console.log(`[INFO] Fast2SMS integration pending API key.`);
    }

    return { success: true };
  } catch (error) {
    console.error(`❌ SMS Failed:`, error.message);
    return { success: false, error: error.message };
  }
};

module.exports = sendSMS;
