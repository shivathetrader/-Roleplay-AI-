const User = require('../models/User');
const Transaction = require('../models/Transaction');
const paymentService = require('../services/paymentService');

// @route   POST /api/payment/create-order
// @desc    Create Razorpay order
// @access  Private
exports.createOrder = async (req, res) => {
  try {
    const { amount } = req.body;

    // Validation
    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid amount (minimum ₹1)',
      });
    }

    // Maximum amount check (optional, for safety)
    if (amount > 100000) {
      return res.status(400).json({
        success: false,
        message: 'Maximum amount is ₹100,000 per transaction',
      });
    }

    // Create Razorpay order
    const orderResult = await paymentService.createOrder(amount, req.userId);

    if (!orderResult.success) {
      return res.status(500).json({
        success: false,
        message: orderResult.error,
      });
    }

    res.status(200).json({
      success: true,
      order: {
        orderId: orderResult.orderId,
        amount: orderResult.amount,
        currency: orderResult.currency,
        credits: orderResult.credits,
      },
      razorpayKeyId: process.env.RAZORPAY_KEY_ID,
    });

  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
    });
  }
};

// @route   POST /api/payment/verify
// @desc    Verify payment and add credits
// @access  Private
exports.verifyPayment = async (req, res) => {
  try {
    const { orderId, paymentId, signature, amount } = req.body;

    // Validation
    if (!orderId || !paymentId || !signature || !amount) {
      return res.status(400).json({
        success: false,
        message: 'Missing payment verification parameters',
      });
    }

    // Verify payment signature
    const isValid = paymentService.verifyPayment(orderId, paymentId, signature);

    if (!isValid) {
      // Log failed verification attempt
      await Transaction.create({
        userId: req.userId,
        amount: amount / 100, // Convert paise to rupees
        credits: 0,
        paymentId,
        orderId,
        signature,
        status: 'failed',
        metadata: { reason: 'Invalid signature' },
      });

      return res.status(400).json({
        success: false,
        message: 'Payment verification failed. Please contact support.',
      });
    }

    // Check if transaction already exists (prevent double credit)
    const existingTransaction = await Transaction.findOne({ paymentId });
    if (existingTransaction) {
      return res.status(400).json({
        success: false,
        message: 'This payment has already been processed',
      });
    }

    // Calculate credits
    const amountInRupees = amount / 100;
    const credits = paymentService.calculateCredits(amountInRupees);

    // Update user credits
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    user.credits += credits;
    await user.save();

    // Create transaction record
    const transaction = await Transaction.create({
      userId: req.userId,
      amount: amountInRupees,
      credits,
      paymentId,
      orderId,
      signature,
      status: 'completed',
      paymentMethod: 'razorpay',
      metadata: {
        verifiedAt: new Date(),
      },
    });

    console.log(`✅ Payment verified: ${paymentId}, Credits added: ${credits}`);

    res.status(200).json({
      success: true,
      message: 'Payment verified successfully',
      creditsAdded: credits,
      totalCredits: user.credits,
      transaction: {
        id: transaction._id,
        amount: transaction.amount,
        credits: transaction.credits,
        createdAt: transaction.createdAt,
      },
    });

  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify payment',
    });
  }
};

// @route   GET /api/payment/transactions
// @desc    Get user's transaction history
// @access  Private
exports.getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      userId: req.userId,
      status: 'completed',
    })
      .sort({ createdAt: -1 })
      .limit(50)
      .select('-signature -metadata');

    res.status(200).json({
      success: true,
      count: transactions.length,
      transactions,
    });

  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch transactions',
    });
  }
};

// @route   GET /api/payment/credits
// @desc    Get current credit balance
// @access  Private
exports.getCreditBalance = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('credits');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      credits: user.credits,
      creditsPerRupee: paymentService.creditsPerRupee,
      creditsPerMessage: parseInt(process.env.CREDITS_PER_MESSAGE) || 1,
    });

  } catch (error) {
    console.error('Get credit balance error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch credit balance',
    });
  }
};
