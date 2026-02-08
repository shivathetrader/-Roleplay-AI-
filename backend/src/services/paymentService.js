const Razorpay = require('razorpay');
const crypto = require('crypto');

class PaymentService {
  constructor() {
    this.razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
    this.creditsPerRupee = parseInt(process.env.CREDITS_PER_RUPEE) || 15;
  }

  // Create Razorpay order
  async createOrder(amount, userId) {
    try {
      const options = {
        amount: amount * 100, // Convert to paise (smallest currency unit)
        currency: 'INR',
        receipt: `rcpt_${userId}_${Date.now()}`,
        notes: {
          userId: userId.toString(),
          credits: amount * this.creditsPerRupee,
        },
      };

      const order = await this.razorpay.orders.create(options);
      
      return {
        success: true,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        credits: amount * this.creditsPerRupee,
      };
    } catch (error) {
      console.error('❌ Razorpay order creation error:', error);
      return {
        success: false,
        error: 'Failed to create payment order. Please try again.',
      };
    }
  }

  // Verify Razorpay payment signature
  verifyPayment(orderId, paymentId, signature) {
    try {
      const body = orderId + '|' + paymentId;
      const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(body.toString())
        .digest('hex');

      const isValid = expectedSignature === signature;
      
      if (isValid) {
        console.log('✅ Payment signature verified successfully');
      } else {
        console.log('❌ Payment signature verification failed');
      }

      return isValid;
    } catch (error) {
      console.error('❌ Payment verification error:', error);
      return false;
    }
  }

  // Calculate credits from amount
  calculateCredits(amount) {
    return amount * this.creditsPerRupee;
  }

  // Fetch payment details
  async getPaymentDetails(paymentId) {
    try {
      const payment = await this.razorpay.payments.fetch(paymentId);
      return {
        success: true,
        payment,
      };
    } catch (error) {
      console.error('❌ Failed to fetch payment details:', error);
      return {
        success: false,
        error: 'Failed to fetch payment details',
      };
    }
  }
}

module.exports = new PaymentService();
