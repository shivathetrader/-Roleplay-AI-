# 🎭 Roleplay AI - Full-Stack Application

A production-ready roleplay AI web application where users buy credits to chat with custom AI characters.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Legal & Compliance](#legal--compliance)

## ✨ Features

### Core Functionality
- ✅ **Magic Link Authentication** - Passwordless email login
- ✅ **Custom AI Characters** - Create characters with personality, backstory, and speaking style
- ✅ **Credit-Based System** - ₹1 = 15 credits, 1 credit per message
- ✅ **Real-time Chat** - Immersive roleplay conversations with AI
- ✅ **Razorpay Integration** - Secure payment processing
- ✅ **Transaction History** - Track all credit purchases
- ✅ **Rate Limiting** - Prevent abuse and manage API costs

### Safety & Compliance
- ✅ Age restriction (18+)
- ✅ Content moderation
- ✅ NSFW toggle per character
- ✅ Non-refundable credits policy
- ✅ Secure payment verification

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **AI:** Groq API (LLaMA 3)
- **Payment:** Razorpay
- **Email:** Nodemailer
- **Auth:** JWT

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** JavaScript/JSX
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Notifications:** React Hot Toast

## 📁 Project Structure

\`\`\`
roleplay-ai-app/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route controllers
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Auth, rate limiting
│   │   ├── services/        # Email, AI, payment services
│   │   └── server.js        # Main server file
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── app/            # Next.js pages
│   │   ├── components/     # Reusable components
│   │   ├── lib/            # Utilities, API client
│   │   └── styles/         # Global CSS
│   ├── package.json
│   └── .env.local.example
│
└── README.md
\`\`\`

## 🚀 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Razorpay account
- Groq API key

### 1. Clone the Repository
\`\`\`bash
cd roleplay-ai-app
\`\`\`

### 2. Install Backend Dependencies
\`\`\`bash
cd backend
npm install
\`\`\`

### 3. Install Frontend Dependencies
\`\`\`bash
cd ../frontend
npm install
\`\`\`

## ⚙️ Configuration

### Backend Environment Variables

Create `backend/.env` from `.env.example`:

\`\`\`env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/roleplay-ai
# OR MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/roleplay-ai

# JWT Secret (generate with: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")
JWT_SECRET=your-super-secret-jwt-key-change-this

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=noreply@roleplay-ai.com

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Groq API
GROQ_API_KEY=your-groq-api-key
GROQ_API_URL=https://api.groq.com/openai/v1/chat/completions

# Razorpay
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret

# Credit Configuration
CREDITS_PER_RUPEE=15
CREDITS_PER_MESSAGE=1
\`\`\`

#### Getting API Keys:

**Groq API:**
1. Visit https://console.groq.com
2. Create account and generate API key
3. Free tier available

**Razorpay:**
1. Visit https://dashboard.razorpay.com
2. Sign up and complete KYC
3. Get test/live keys from dashboard

**Gmail SMTP:**
1. Enable 2-factor authentication
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Use app password in EMAIL_PASSWORD

### Frontend Environment Variables

Create `frontend/.env.local` from `.env.local.example`:

\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_RAZORPAY_KEY_ID=your-razorpay-key-id
\`\`\`

## 🎮 Running the Application

### Development Mode

**Terminal 1 - Backend:**
\`\`\`bash
cd backend
npm run dev
\`\`\`

Server runs on http://localhost:5000

**Terminal 2 - Frontend:**
\`\`\`bash
cd frontend
npm run dev
\`\`\`

App runs on http://localhost:3000

### Production Mode

**Backend:**
\`\`\`bash
cd backend
npm start
\`\`\`

**Frontend:**
\`\`\`bash
cd frontend
npm run build
npm start
\`\`\`

## 📡 API Documentation

### Authentication Endpoints

#### Request Login/Signup
\`\`\`
POST /api/auth/request-login
Body: { "email": "user@example.com" }
Response: { "success": true, "message": "Login link sent" }
\`\`\`

#### Verify Login
\`\`\`
POST /api/auth/verify-login
Body: { "token": "verification-token" }
Response: { "success": true, "token": "jwt-token", "user": {...} }
\`\`\`

#### Get Current User
\`\`\`
GET /api/auth/me
Headers: { "Authorization": "Bearer <token>" }
Response: { "success": true, "user": {...} }
\`\`\`

### Character Endpoints

#### Create Character
\`\`\`
POST /api/characters
Headers: { "Authorization": "Bearer <token>" }
Body: {
  "name": "Character Name",
  "role": "Character Role",
  "personality": "Personality traits",
  "speakingStyle": "How they speak",
  "backstory": "Character background",
  "isNSFW": false
}
\`\`\`

#### Get All Characters
\`\`\`
GET /api/characters
Headers: { "Authorization": "Bearer <token>" }
\`\`\`

### Chat Endpoints

#### Start Chat
\`\`\`
POST /api/chat/start
Headers: { "Authorization": "Bearer <token>" }
Body: { "characterId": "character-id" }
\`\`\`

#### Send Message
\`\`\`
POST /api/chat/message
Headers: { "Authorization": "Bearer <token>" }
Body: { "chatId": "chat-id", "message": "Your message" }
Response: {
  "success": true,
  "userMessage": {...},
  "assistantMessage": {...},
  "remainingCredits": 150
}
\`\`\`

### Payment Endpoints

#### Create Order
\`\`\`
POST /api/payment/create-order
Headers: { "Authorization": "Bearer <token>" }
Body: { "amount": 100 }
Response: { "orderId": "...", "credits": 1500 }
\`\`\`

#### Verify Payment
\`\`\`
POST /api/payment/verify
Headers: { "Authorization": "Bearer <token>" }
Body: {
  "orderId": "...",
  "paymentId": "...",
  "signature": "...",
  "amount": 10000
}
\`\`\`

## 🌐 Deployment

### Backend Deployment (Railway/Render/DigitalOcean)

1. **Set environment variables** in hosting platform
2. **Update FRONTEND_URL** to production URL
3. **Use MongoDB Atlas** for production database
4. **Enable production mode:** `NODE_ENV=production`

### Frontend Deployment (Vercel/Netlify)

1. **Connect GitHub repository**
2. **Set environment variables:**
   - `NEXT_PUBLIC_API_URL=https://your-api.com/api`
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_...`
3. **Deploy automatically** on push

### MongoDB Atlas Setup

1. Create cluster at https://cloud.mongodb.com
2. Add database user
3. Whitelist IP (0.0.0.0/0 for production)
4. Get connection string
5. Update MONGODB_URI in backend .env

## ⚖️ Legal & Compliance

### Disclaimers (CRITICAL)

This platform is designed for **entertainment purposes only**:

- ✅ **18+ Only** - Age verification required
- ✅ **Non-Refundable Credits** - All credit purchases are final
- ✅ **No Cash Value** - Credits cannot be exchanged for money
- ✅ **No Gambling** - No games of chance or monetary rewards
- ✅ **Content Safety** - NSFW toggle per character

### Required Legal Pages

Included in `/terms`, `/privacy`, `/refund`:
- Terms of Service
- Privacy Policy
- Refund Policy

**IMPORTANT:** Review and customize these for your jurisdiction.

## 🐛 Troubleshooting

### Email Not Sending
- Check Gmail app password
- Verify EMAIL_HOST and EMAIL_PORT
- Check firewall/network settings

### MongoDB Connection Error
- Verify MONGODB_URI format
- Check MongoDB is running (local)
- Whitelist IP in Atlas

### Payment Verification Failed
- Ensure RAZORPAY_KEY_SECRET matches
- Check signature generation logic
- Verify Razorpay webhook settings

### AI Response Errors
- Validate GROQ_API_KEY
- Check API quota/limits
- Verify network connectivity

## 📞 Support

For issues and questions:
- Review this documentation
- Check console logs for errors
- Verify all environment variables
- Test with API tools (Postman)

## 📄 License

MIT License - See LICENSE file

---

**Built with ❤️ for immersive AI roleplay experiences**
