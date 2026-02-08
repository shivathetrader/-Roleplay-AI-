const Chat = require('../models/Chat');
const Character = require('../models/Character');
const User = require('../models/User');
const groqService = require('../services/groqService');

const CREDITS_PER_MESSAGE = parseInt(process.env.CREDITS_PER_MESSAGE) || 1;

// @route   POST /api/chat/start
// @desc    Start or get existing chat with character
// @access  Private
exports.startChat = async (req, res) => {
  try {
    const { characterId } = req.body;

    if (!characterId) {
      return res.status(400).json({
        success: false,
        message: 'Character ID is required',
      });
    }

    // Verify character belongs to user
    const character = await Character.findOne({
      _id: characterId,
      userId: req.userId,
      isActive: true,
    });

    if (!character) {
      return res.status(404).json({
        success: false,
        message: 'Character not found',
      });
    }

    // Find existing active chat or create new one
    let chat = await Chat.findOne({
      userId: req.userId,
      characterId,
      isActive: true,
    });

    if (!chat) {
      chat = new Chat({
        userId: req.userId,
        characterId,
        messages: [],
        totalCreditsUsed: 0,
      });
      await chat.save();
    }

    // Populate character details
    await chat.populate('characterId');

    res.status(200).json({
      success: true,
      chat,
    });

  } catch (error) {
    console.error('Start chat error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to start chat',
    });
  }
};

// @route   POST /api/chat/message
// @desc    Send message in chat
// @access  Private
exports.sendMessage = async (req, res) => {
  try {
    const { chatId, message } = req.body;

    if (!chatId || !message) {
      return res.status(400).json({
        success: false,
        message: 'Chat ID and message are required',
      });
    }

    // Validate message length
    if (message.length > 2000) {
      return res.status(400).json({
        success: false,
        message: 'Message too long. Maximum 2000 characters.',
      });
    }

    // Get chat
    const chat = await Chat.findOne({
      _id: chatId,
      userId: req.userId,
      isActive: true,
    }).populate('characterId');

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat not found',
      });
    }

    // Get user
    const user = await User.findById(req.userId);

    // Check if user has enough credits
    if (user.credits < CREDITS_PER_MESSAGE) {
      return res.status(402).json({
        success: false,
        message: 'Insufficient credits. Please purchase more credits to continue.',
        insufficientCredits: true,
        requiredCredits: CREDITS_PER_MESSAGE,
        currentCredits: user.credits,
      });
    }

    // Deduct credits BEFORE making API call
    user.credits -= CREDITS_PER_MESSAGE;
    await user.save();

    // Add user message to chat
    const userMessage = {
      role: 'user',
      content: message.trim(),
      timestamp: new Date(),
      creditsUsed: CREDITS_PER_MESSAGE,
    };
    chat.messages.push(userMessage);
    chat.totalCreditsUsed += CREDITS_PER_MESSAGE;

    // Prepare conversation history for AI (last 10 messages for context)
    const recentMessages = chat.messages.slice(-10).map(msg => ({
      role: msg.role,
      content: msg.content,
    }));

    // Get AI response
    const aiResponse = await groqService.chat(
      chat.characterId,
      recentMessages
    );

    if (!aiResponse.success) {
      // Refund credits if AI call failed
      user.credits += CREDITS_PER_MESSAGE;
      await user.save();
      
      // Remove user message from chat
      chat.messages.pop();
      chat.totalCreditsUsed -= CREDITS_PER_MESSAGE;
      await chat.save();

      return res.status(500).json({
        success: false,
        message: aiResponse.error || 'Failed to generate response',
      });
    }

    // Add AI response to chat
    const assistantMessage = {
      role: 'assistant',
      content: aiResponse.message,
      timestamp: new Date(),
      creditsUsed: 0, // Only user messages cost credits
    };
    chat.messages.push(assistantMessage);

    // Save chat
    await chat.save();

    res.status(200).json({
      success: true,
      message: 'Message sent successfully',
      userMessage,
      assistantMessage,
      remainingCredits: user.credits,
      creditsUsed: CREDITS_PER_MESSAGE,
    });

  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message',
    });
  }
};

// @route   GET /api/chat/:chatId
// @desc    Get chat messages
// @access  Private
exports.getChat = async (req, res) => {
  try {
    const chat = await Chat.findOne({
      _id: req.params.chatId,
      userId: req.userId,
      isActive: true,
    }).populate('characterId');

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat not found',
      });
    }

    res.status(200).json({
      success: true,
      chat,
    });

  } catch (error) {
    console.error('Get chat error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch chat',
    });
  }
};

// @route   GET /api/chat
// @desc    Get all chats for user
// @access  Private
exports.getAllChats = async (req, res) => {
  try {
    const chats = await Chat.find({
      userId: req.userId,
      isActive: true,
    })
      .populate('characterId')
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: chats.length,
      chats,
    });

  } catch (error) {
    console.error('Get all chats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch chats',
    });
  }
};

// @route   DELETE /api/chat/:chatId
// @desc    Delete chat (soft delete)
// @access  Private
exports.deleteChat = async (req, res) => {
  try {
    const chat = await Chat.findOne({
      _id: req.params.chatId,
      userId: req.userId,
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat not found',
      });
    }

    // Soft delete
    chat.isActive = false;
    await chat.save();

    res.status(200).json({
      success: true,
      message: 'Chat deleted successfully',
    });

  } catch (error) {
    console.error('Delete chat error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete chat',
    });
  }
};
