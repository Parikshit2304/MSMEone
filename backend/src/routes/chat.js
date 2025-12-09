const express = require('express');
const prisma = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const { processUserQuery, initializeChatbot } = require('../utils/chatbot');

const router = express.Router();

// Initialize chatbot on server start
initializeChatbot();

// Process chat query
router.post('/query', authenticateToken, async (req, res) => {
  try {
    const { inputText, sessionId, inputLanguage = 'en', audioBlobId } = req.body;
    const userId = req.user?.id; // Optional auth

    if (!inputText && !audioBlobId) {
      return res.status(400).json({ error: 'Input text or audio required' });
    }

    // Handle audio input if provided
    let processedText = inputText;
    if (audioBlobId && !inputText) {
      // In a real implementation, you would process the audio here
      // For now, we'll assume the frontend handles STT and sends text
      processedText = inputText || 'Sorry, could not process audio input';
    }

    // Get or create chat session
    let chatSession;
    if (sessionId) {
      chatSession = await prisma.chatSession.findUnique({
        where: { sessionId }
      });
    }

    if (!chatSession) {
      const newSessionId = sessionId || `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      chatSession = await prisma.chatSession.create({
        data: {
          sessionId: newSessionId,
          messages: [],
          language: inputLanguage,
          userId: userId || null
        }
      });
    }

    // Process the query
    const response = await processUserQuery(processedText, inputLanguage, userId, chatSession);

    // Update chat session with new messages
    const updatedMessages = [
      ...chatSession.messages,
      {
        type: 'user',
        text: processedText,
        timestamp: new Date().toISOString()
      },
      {
        type: 'bot',
        text: response.replyText,
        actions: response.replyActions,
        timestamp: new Date().toISOString()
      }
    ];

    await prisma.chatSession.update({
      where: { id: chatSession.id },
      data: {
        messages: updatedMessages,
        updatedAt: new Date()
      }
    });

    res.json({
      sessionId: chatSession.sessionId,
      replyText: response.replyText,
      replyActions: response.replyActions || [],
      ttsUrl: response.ttsUrl || null,
      language: inputLanguage
    });

  } catch (error) {
    console.error('Chat query error:', error);
    res.status(500).json({ error: 'Failed to process chat query' });
  }
});

// Get chat history
router.get('/history/:sessionId', authenticateToken, async (req, res) => {
  try {
    const { sessionId } = req.params;
    const userId = req.user?.id;

    const chatSession = await prisma.chatSession.findFirst({
      where: { 
        sessionId,
        ...(userId ? { userId } : {})
      }
    });

    if (!chatSession) {
      return res.status(404).json({ error: 'Chat session not found' });
    }

    res.json({
      sessionId: chatSession.sessionId,
      messages: chatSession.messages,
      language: chatSession.language
    });

  } catch (error) {
    console.error('Get chat history error:', error);
    res.status(500).json({ error: 'Failed to get chat history' });
  }
});

module.exports = router;