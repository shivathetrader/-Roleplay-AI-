const User = require('../models/User');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { sendMagicLink, sendWelcomeEmail } = require('../services/emailService');

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @route   POST /api/auth/request-login
// @desc    Request magic link login
// @access  Public
exports.requestLogin = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required',
      });
    }

    // Validate email format
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address',
      });
    }

    // Find or create user
    let user = await User.findOne({ email: email.toLowerCase() });
    let isNewUser = false;

    if (!user) {
      user = new User({
        email: email.toLowerCase(),
        isVerified: false,
      });
      isNewUser = true;
    }

    // Generate login token
    const loginToken = crypto.randomBytes(32).toString('hex');
    const loginTokenExpiry = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    user.loginToken = loginToken;
    user.loginTokenExpiry = loginTokenExpiry;
    await user.save();

    // Send magic link email
    try {
      await sendMagicLink(email, loginToken);
      
      res.status(200).json({
        success: true,
        message: 'Login link sent to your email. Please check your inbox.',
        isNewUser,
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      res.status(500).json({
        success: false,
        message: 'Failed to send email. Please try again.',
      });
    }

  } catch (error) {
    console.error('Request login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
};

// @route   POST /api/auth/verify-login
// @desc    Verify magic link and login
// @access  Public
exports.verifyLogin = async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'Token is required',
      });
    }

    // Find user with valid token
    const user = await User.findOne({
      loginToken: token,
      loginTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired login link. Please request a new one.',
      });
    }

    // Check if new user
    const isNewUser = !user.isVerified;

    // Update user
    user.isVerified = true;
    user.loginToken = null;
    user.loginTokenExpiry = null;
    user.lastLogin = new Date();
    await user.save();

    // Send welcome email for new users
    if (isNewUser) {
      try {
        await sendWelcomeEmail(user.email);
      } catch (error) {
        console.error('Failed to send welcome email:', error);
      }
    }

    // Generate JWT
    const jwtToken = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token: jwtToken,
      user: {
        id: user._id,
        email: user.email,
        credits: user.credits,
        createdAt: user.createdAt,
      },
      isNewUser,
    });

  } catch (error) {
    console.error('Verify login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
};

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-loginToken -loginTokenExpiry');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        credits: user.credits,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin,
      },
    });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

// @route   POST /api/auth/logout
// @desc    Logout user (client-side token removal)
// @access  Private
exports.logout = async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
};
