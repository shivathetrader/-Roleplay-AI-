const Character = require('../models/Character');
const Chat = require('../models/Chat');

// @route   POST /api/characters
// @desc    Create a new character
// @access  Private
exports.createCharacter = async (req, res) => {
  try {
    const { name, role, personality, speakingStyle, backstory, isNSFW } = req.body;

    // Validation
    if (!name || !role || !personality || !speakingStyle || !backstory) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required',
      });
    }

    // Create character
    const character = new Character({
      userId: req.userId,
      name: name.trim(),
      role: role.trim(),
      personality: personality.trim(),
      speakingStyle: speakingStyle.trim(),
      backstory: backstory.trim(),
      isNSFW: isNSFW || false,
    });

    await character.save();

    res.status(201).json({
      success: true,
      message: 'Character created successfully',
      character,
    });

  } catch (error) {
    console.error('Create character error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create character',
    });
  }
};

// @route   GET /api/characters
// @desc    Get all characters for logged-in user
// @access  Private
exports.getCharacters = async (req, res) => {
  try {
    const characters = await Character.find({ 
      userId: req.userId,
      isActive: true 
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: characters.length,
      characters,
    });

  } catch (error) {
    console.error('Get characters error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch characters',
    });
  }
};

// @route   GET /api/characters/:id
// @desc    Get single character
// @access  Private
exports.getCharacter = async (req, res) => {
  try {
    const character = await Character.findOne({
      _id: req.params.id,
      userId: req.userId,
      isActive: true,
    });

    if (!character) {
      return res.status(404).json({
        success: false,
        message: 'Character not found',
      });
    }

    res.status(200).json({
      success: true,
      character,
    });

  } catch (error) {
    console.error('Get character error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch character',
    });
  }
};

// @route   PUT /api/characters/:id
// @desc    Update character
// @access  Private
exports.updateCharacter = async (req, res) => {
  try {
    const { name, role, personality, speakingStyle, backstory, isNSFW } = req.body;

    const character = await Character.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!character) {
      return res.status(404).json({
        success: false,
        message: 'Character not found',
      });
    }

    // Update fields
    if (name) character.name = name.trim();
    if (role) character.role = role.trim();
    if (personality) character.personality = personality.trim();
    if (speakingStyle) character.speakingStyle = speakingStyle.trim();
    if (backstory) character.backstory = backstory.trim();
    if (typeof isNSFW !== 'undefined') character.isNSFW = isNSFW;

    await character.save();

    res.status(200).json({
      success: true,
      message: 'Character updated successfully',
      character,
    });

  } catch (error) {
    console.error('Update character error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update character',
    });
  }
};

// @route   DELETE /api/characters/:id
// @desc    Delete character (soft delete)
// @access  Private
exports.deleteCharacter = async (req, res) => {
  try {
    const character = await Character.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!character) {
      return res.status(404).json({
        success: false,
        message: 'Character not found',
      });
    }

    // Soft delete
    character.isActive = false;
    await character.save();

    // Also deactivate related chats
    await Chat.updateMany(
      { characterId: character._id },
      { isActive: false }
    );

    res.status(200).json({
      success: true,
      message: 'Character deleted successfully',
    });

  } catch (error) {
    console.error('Delete character error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete character',
    });
  }
};
