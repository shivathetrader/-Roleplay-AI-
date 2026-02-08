# 🚀 QUICK START GUIDE

## Prerequisites
- Node.js v18+ installed
- MongoDB installed OR MongoDB Atlas account
- Razorpay account (test mode OK)
- Groq API key (free tier available)

## Step-by-Step Setup

### 1. Install Dependencies

**Backend:**
\`\`\`bash
cd backend
npm install
\`\`\`

**Frontend:**
\`\`\`bash
cd frontend
npm install
\`\`\`

### 2. Configure Environment Variables

**Backend (.env):**
\`\`\`bash
cd backend
cp .env.example .env
# Edit .env with your values:
# - MongoDB URI
# - JWT Secret (generate random string)
# - Email credentials (Gmail)
# - Groq API key
# - Razorpay keys
\`\`\`

**Frontend (.env.local):**
\`\`\`bash
cd frontend
cp .env.local.example .env.local
# Edit .env.local:
# - API URL (http://localhost:5000/api for local)
# - Razorpay Key ID
\`\`\`

### 3. Start MongoDB

**Local MongoDB:**
\`\`\`bash
mongod
\`\`\`

**OR use MongoDB Atlas** (recommended for production)

### 4. Run the Application

**Terminal 1 - Backend:**
\`\`\`bash
cd backend
npm run dev
\`\`\`
✅ Server running on http://localhost:5000

**Terminal 2 - Frontend:**
\`\`\`bash
cd frontend  
npm run dev
\`\`\`
✅ App running on http://localhost:3000

### 5. Test the Application

1. Open http://localhost:3000
2. Click "Get Started" or "Sign Up"
3. Enter your email
4. Check email for magic link
5. Click link to log in
6. Explore the dashboard!

## Getting API Keys

### Groq API (FREE)
1. Visit: https://console.groq.com
2. Sign up / Log in
3. Go to API Keys
4. Create new key
5. Copy to backend/.env as GROQ_API_KEY

### Razorpay (FREE TEST MODE)
1. Visit: https://dashboard.razorpay.com/signup
2. Complete registration
3. Switch to "Test Mode" in dashboard
4. Go to Settings → API Keys
5. Copy Key ID and Secret to:
   - backend/.env (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET)
   - frontend/.env.local (NEXT_PUBLIC_RAZORPAY_KEY_ID)

### Gmail SMTP
1. Enable 2-Factor Authentication on your Google account
2. Visit: https://myaccount.google.com/apppasswords
3. Generate "App Password" for "Mail"
4. Copy 16-character password to backend/.env as EMAIL_PASSWORD

## Troubleshooting

### "Cannot connect to MongoDB"
- Check MongoDB is running: `sudo systemctl status mongod`
- OR use MongoDB Atlas connection string

### "Email not sending"
- Verify Gmail app password (not regular password)
- Check EMAIL_HOST=smtp.gmail.com and EMAIL_PORT=587

### "Payment verification failed"
- Ensure RAZORPAY_KEY_SECRET matches in backend
- Use test mode keys for development

### "AI not responding"
- Verify GROQ_API_KEY is correct
- Check API quota at console.groq.com

## Production Deployment

See `DEPLOYMENT.md` for detailed deployment instructions.

## Need Help?

- Check `README.md` for full documentation
- Review console logs for errors
- Verify all environment variables are set
- Test API endpoints with Postman/Insomnia

---

**Happy Building! 🎭**
