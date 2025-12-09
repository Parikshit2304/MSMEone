const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const prisma = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Best practice is to pass the API key directly, not in an object.
// This ensures compatibility with the SDK.
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Enhanced chatbot with Gemini AI
router.post('/query', authenticateToken, async (req, res) => {
  try {
    const { inputText, sessionId, inputLanguage = 'en', voiceInput = false } = req.body;
    const userId = req.user?.id;

    if (!inputText?.trim()) {
      return res.status(400).json({ error: 'Input text is required' });
    }

    // Get or create chat session
    let chatSession = sessionId
      ? await prisma.chatSession.findUnique({ where: { sessionId } })
      : null;

    if (!chatSession) {
      const newSessionId = sessionId || `gemini_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      chatSession = await prisma.chatSession.create({
        data: {
          sessionId: newSessionId,
          messages: [],
          language: inputLanguage,
          userId: userId || null,
        },
      });
    }

    // Get user context
    let userContext = '';
    if (userId) {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
          msmeRegistrations: { where: { status: 'approved' }, take: 1 },
          assignedZone: true,
        },
      });

      if (user) {
        userContext = `
User Context:
- Business Name: ${user.businessName || 'Not specified'}
- Zone: ${user.assignedZone?.name || 'Not assigned'}
- Registration Status: ${user.msmeRegistrations?.[0] ? 'Approved' : 'Pending'}
- Location: ${user.pinCode || 'Not specified'}
`;
      }
    }

    // System prompt
    const systemPrompt = `
You are an AI assistant for the "One Nation One Portal" MSME platform for Delhi. You help MSMEs with:

1. Registration processes (Aadhaar, PAN, MSME, GST, FSSAI, DPCC, etc.)
2. Government schemes and eligibility
3. Smart Industrial Zone services (infrastructure booking, training programs)
4. Compliance tracking and deadlines
5. Credit marketplace and loan applications
6. Export-import support
7. Insolvency and exit procedures

${userContext}

Guidelines:
- Respond in ${inputLanguage === 'hi' ? 'Hindi' : 'English'}
- Be helpful, accurate, and specific to MSME needs
- Provide actionable steps when possible
- Reference specific portal features and services
- Keep responses concise but comprehensive
- If you don't know something specific about the portal, say so

User Query: ${inputText}
`;

    // Call Gemini
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash-latest' });
    const result = await model.generateContent(systemPrompt);
    
    // ✅ CORRECTED PART: How to get the text response from the Gemini API
    const response = result.response;
    const replyText = response.text() || 'Sorry, I could not generate a response.';

    // Generate contextual actions
    const actions = generateContextualActions(inputText, inputLanguage, userId);

    // Update chat session
    const updatedMessages = [
      ...chatSession.messages,
      { type: 'user', text: inputText, timestamp: new Date().toISOString(), voiceInput },
      { type: 'bot', text: replyText, actions, timestamp: new Date().toISOString() },
    ];

    await prisma.chatSession.update({
      where: { id: chatSession.id },
      data: { messages: updatedMessages, updatedAt: new Date() },
    });

    res.json({
      sessionId: chatSession.sessionId,
      replyText,
      replyActions: actions,
      language: inputLanguage,
      canSpeak: true,
    });
  } catch (error) {
    console.error('Gemini chat error:', error);

    const inputLanguage = req.body?.inputLanguage || 'en';
    const fallbackText =
      inputLanguage === 'hi'
        ? 'क्षमा करें, मुझे आपके प्रश्न का उत्तर देने में कोई समस्या हुई है। कृपया बाद में पुनः प्रयास करें।'
        : 'Sorry, I encountered an error processing your question. Please try again later.';

    res.json({
      sessionId: req.body.sessionId || `fallback_${Date.now()}`,
      replyText: fallbackText,
      replyActions: [
        { label: inputLanguage === 'hi' ? 'सहायता संपर्क करें' : 'Contact Support', url: '/support' },
      ],
      language: inputLanguage,
      canSpeak: true,
    });
  }
});

// -------------------- Contextual actions --------------------
function generateContextualActions(query, language, userId) {
  const lowerQuery = query.toLowerCase();
  const actions = [];

  if (/(register|registration|पंजीकरण|रजिस्टर)/.test(lowerQuery)) actions.push({ label: language === 'hi' ? 'पंजीकरण शुरू करें' : 'Start Registration', url: '/registration' });
  if (/(scheme|benefit|योजना|लाभ)/.test(lowerQuery)) actions.push({ label: language === 'hi' ? 'योजनाएं देखें' : 'View Schemes', url: '/schemes' });
  if (/(infrastructure|booking|training|zone|इंफ्रास्ट्रक्चर|प्रशिक्षण)/.test(lowerQuery)) actions.push({ label: language === 'hi' ? 'जोन सेवाएं' : 'Zone Services', url: '/zones' });
  if (/(loan|credit|finance|ऋण|लोन)/.test(lowerQuery)) actions.push({ label: language === 'hi' ? 'क्रेडिट मार्केटप्लेस' : 'Credit Marketplace', url: '/credit' });
  if (/(compliance|deadline|renewal|अनुपालन|नवीनीकरण)/.test(lowerQuery)) actions.push({ label: language === 'hi' ? 'अनुपालन ट्रैकर' : 'Compliance Tracker', url: '/compliance' });
  if (/(export|import|iec|निर्यात)/.test(lowerQuery)) actions.push({ label: language === 'hi' ? 'निर्यात सहायता' : 'Export Support', url: '/exim' });
  if (/(help|support|contact|सहायता)/.test(lowerQuery)) actions.push({ label: language === 'hi' ? 'सहायता केंद्र' : 'Support Center', url: '/support' });

  if (actions.length === 0) actions.push({ label: language === 'hi' ? 'डैशबोर्ड' : 'Dashboard', url: '/dashboard' });
  return actions;
}

// -------------------- Chat history --------------------
router.get('/history/:sessionId', authenticateToken, async (req, res) => {
  try {
    const { sessionId } = req.params;
    const userId = req.user?.id;

    const chatSession = await prisma.chatSession.findFirst({
      where: { sessionId, ...(userId ? { userId } : {}) },
    });

    if (!chatSession) return res.status(404).json({ error: 'Chat session not found' });

    res.json({ sessionId: chatSession.sessionId, messages: chatSession.messages, language: chatSession.language });
  } catch (error) {
    console.error('Get chat history error:', error);
    res.status(500).json({ error: 'Failed to get chat history' });
  }
});

// -------------------- Clear chat session --------------------
router.delete('/session/:sessionId', authenticateToken, async (req, res) => {
  try {
    const { sessionId } = req.params;
    const userId = req.user?.id;

    await prisma.chatSession.deleteMany({
      where: { sessionId, ...(userId ? { userId } : {}) },
    });

    res.json({ message: 'Chat session cleared successfully' });
  } catch (error) {
    console.error('Clear chat session error:', error);
    res.status(500).json({ error: 'Failed to clear chat session' });
  }
});

module.exports = router;
