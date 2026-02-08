# 🌐 DEPLOYMENT GUIDE

## Deployment Options

### Option 1: Vercel (Frontend) + Railway (Backend) [RECOMMENDED]

#### Deploy Backend to Railway

1. **Create Railway Account**
   - Visit https://railway.app
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your repository

3. **Configure Service**
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`

4. **Add Environment Variables**
   ```
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=<your-mongodb-atlas-uri>
   JWT_SECRET=<generate-strong-secret>
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=<your-gmail>
   EMAIL_PASSWORD=<gmail-app-password>
   EMAIL_FROM=noreply@roleplay-ai.com
   FRONTEND_URL=<your-vercel-url>
   GROQ_API_KEY=<your-groq-key>
   GROQ_API_URL=https://api.groq.com/openai/v1/chat/completions
   RAZORPAY_KEY_ID=<live-key-id>
   RAZORPAY_KEY_SECRET=<live-key-secret>
   CREDITS_PER_RUPEE=15
   CREDITS_PER_MESSAGE=1
   ```

5. **Deploy**
   - Railway will auto-deploy
   - Note the deployment URL (e.g., https://your-app.railway.app)

#### Deploy Frontend to Vercel

1. **Create Vercel Account**
   - Visit https://vercel.com
   - Sign up with GitHub

2. **Import Project**
   - Click "New Project"
   - Select your repository
   - Framework: Next.js
   - Root directory: `frontend`

3. **Configure Environment Variables**
   ```
   NEXT_PUBLIC_API_URL=https://your-app.railway.app/api
   NEXT_PUBLIC_RAZORPAY_KEY_ID=<razorpay-live-key-id>
   ```

4. **Deploy**
   - Click "Deploy"
   - Vercel auto-deploys on git push

5. **Update Backend FRONTEND_URL**
   - Go to Railway dashboard
   - Update FRONTEND_URL to your Vercel URL
   - Redeploy backend

---

### Option 2: DigitalOcean Droplet (Full Stack)

#### 1. Create Droplet
- Ubuntu 22.04 LTS
- Minimum: 2GB RAM, 1 CPU ($12/month)
- Add SSH key

#### 2. Initial Server Setup
\`\`\`bash
# SSH into droplet
ssh root@your-droplet-ip

# Update system
apt update && apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-6.0.list
apt update
apt install -y mongodb-org
systemctl start mongod
systemctl enable mongod

# Install PM2
npm install -g pm2

# Install Nginx
apt install -y nginx
\`\`\`

#### 3. Deploy Application
\`\`\`bash
# Clone repository
cd /var/www
git clone <your-repo-url> roleplay-ai
cd roleplay-ai

# Setup backend
cd backend
npm install
cp .env.example .env
nano .env  # Edit with your values

# Start backend with PM2
pm2 start src/server.js --name roleplay-api
pm2 save
pm2 startup

# Setup frontend
cd ../frontend
npm install
cp .env.local.example .env.local
nano .env.local  # Edit with your values
npm run build

# Start frontend with PM2
pm2 start npm --name roleplay-frontend -- start
pm2 save
\`\`\`

#### 4. Configure Nginx
\`\`\`bash
nano /etc/nginx/sites-available/roleplay-ai
\`\`\`

Add configuration:
\`\`\`nginx
# Backend API
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Frontend
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
\`\`\`

Enable site:
\`\`\`bash
ln -s /etc/nginx/sites-available/roleplay-ai /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
\`\`\`

#### 5. Setup SSL with Certbot
\`\`\`bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d yourdomain.com -d www.yourdomain.com -d api.yourdomain.com
\`\`\`

---

### MongoDB Atlas Setup (REQUIRED for Cloud Deployment)

1. **Create Account**
   - Visit https://cloud.mongodb.com
   - Sign up (free tier available)

2. **Create Cluster**
   - Choose free tier (M0)
   - Select region (closest to your users)
   - Click "Create Cluster"

3. **Setup Database Access**
   - Database Access → Add New Database User
   - Username: roleplay_admin
   - Password: (generate strong password)
   - Database User Privileges: Read and write to any database

4. **Setup Network Access**
   - Network Access → Add IP Address
   - For development: Add 0.0.0.0/0 (allow from anywhere)
   - For production: Add your server IP

5. **Get Connection String**
   - Clusters → Connect → Connect your application
   - Copy connection string
   - Replace <password> with your password
   - Use this as MONGODB_URI

---

## Environment Variables Checklist

### Backend (.env)
- [ ] PORT
- [ ] NODE_ENV (production)
- [ ] MONGODB_URI (MongoDB Atlas)
- [ ] JWT_SECRET (strong random string)
- [ ] EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASSWORD, EMAIL_FROM
- [ ] FRONTEND_URL (production URL)
- [ ] GROQ_API_KEY
- [ ] GROQ_API_URL
- [ ] RAZORPAY_KEY_ID (LIVE key)
- [ ] RAZORPAY_KEY_SECRET (LIVE secret)
- [ ] CREDITS_PER_RUPEE
- [ ] CREDITS_PER_MESSAGE

### Frontend (.env.local)
- [ ] NEXT_PUBLIC_API_URL (production API URL)
- [ ] NEXT_PUBLIC_RAZORPAY_KEY_ID (LIVE key)

---

## Post-Deployment Checklist

- [ ] Test user registration
- [ ] Verify email delivery
- [ ] Test character creation
- [ ] Test chat functionality
- [ ] Test credit purchase (small amount)
- [ ] Verify payment webhook
- [ ] Check all legal pages load
- [ ] Test on mobile devices
- [ ] Enable HTTPS/SSL
- [ ] Setup monitoring (UptimeRobot, etc.)
- [ ] Configure backups for MongoDB
- [ ] Setup error tracking (Sentry)

---

## Razorpay Live Mode Setup

### Before Going Live:

1. **Complete KYC**
   - Submit business documents
   - Wait for approval

2. **Switch to Live Mode**
   - Dashboard → Mode switcher (top right)
   - Generate Live API keys

3. **Update Environment Variables**
   - Replace test keys with live keys
   - Both frontend and backend

4. **Test in Production**
   - Make test purchase with real payment
   - Verify credits added correctly
   - Check transaction in Razorpay dashboard

---

## Monitoring & Maintenance

### Recommended Tools:
- **Uptime Monitoring:** UptimeRobot (free)
- **Error Tracking:** Sentry
- **Analytics:** Google Analytics
- **Performance:** Vercel Analytics
- **Logs:** PM2 logs, Railway logs

### Regular Maintenance:
- Monitor MongoDB storage usage
- Check API rate limits (Groq)
- Review error logs weekly
- Backup database regularly
- Update dependencies monthly

---

## Cost Estimate (Monthly)

### Minimal Setup:
- Vercel (Frontend): $0 (hobby tier)
- Railway (Backend): $5-10
- MongoDB Atlas: $0 (M0 tier, 512MB)
- Domain: $10-15/year
- **Total: ~$5-10/month**

### Recommended Setup:
- Vercel (Frontend): $20 (Pro)
- Railway (Backend): $20-30 (better resources)
- MongoDB Atlas: $10-25 (M10 tier)
- Groq API: Pay-per-use (very cheap)
- **Total: ~$50-75/month**

---

## Support

For deployment issues:
1. Check service logs
2. Verify environment variables
3. Test API endpoints individually
4. Check firewall/security groups
5. Review DNS settings

**Good luck with your deployment! 🚀**
