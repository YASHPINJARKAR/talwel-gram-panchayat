const Chatbot = require('../models/Chatbot');

// @desc    Get answer for question
// @route   POST /api/chatbot/ask
// @access  Public
exports.askQuestion = async (req, res) => {
  try {
    const { question } = req.body;
    
    // Find matching question
    const qa = await Chatbot.findOne({
      $or: [
        { question: { $regex: question, $options: 'i' } },
        { keywords: { $in: question.toLowerCase().split(' ') } }
      ]
    });

    if (qa) {
      // Increment hits
      qa.hits += 1;
      await qa.save();
      
      return res.json({ success: true, answer: qa.answer });
    }

    // If not found in DB, query Google Gemini API
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const systemPrompt = `You are 'Gram Sahayak AI', an intelligent, helpful virtual assistant for the Talwel Gram Panchayat (village portal) in Amravati district, Maharashtra.
Respond politely and concisely in the language of the user's query (English, Marathi, or Hindi).
Provide information about village services, schemes, map locations, citizen certificates, and taxes.
Do not talk about things completely unrelated to village administrative affairs.
Always maintain a helpful, welcoming, and professional tone.
User query: "${question}"`;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${geminiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  { text: systemPrompt }
                ]
              }
            ]
          })
        });

        const data = await response.json();
        if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0]) {
          const answer = data.candidates[0].content.parts[0].text;
          return res.json({ success: true, answer });
        }
      } catch (err) {
        console.error('Gemini API Error:', err);
      }
    }

    // Default response
    res.json({ 
      success: true, 
      answer: "I'm sorry, I don't have information about that. Please contact the Gram Panchayat office for assistance." 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add Q&A (Admin only)
// @route   POST /api/chatbot/add
// @access  Private (Admin/Creator)
exports.addQA = async (req, res) => {
  try {
    const qa = await Chatbot.create(req.body);
    res.status(201).json({ success: true, qa });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all Q&A
// @route   GET /api/chatbot/all
// @access  Private (Admin/Creator)
exports.getAllQA = async (req, res) => {
  try {
    const qas = await Chatbot.find().sort({ hits: -1 });
    res.json({ success: true, qas });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};