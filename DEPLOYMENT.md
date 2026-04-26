# 🚀 Deployment Guide - CampusConnect AI

This guide provides step-by-step instructions to deploy CampusConnect AI on various platforms.

---

## 📋 Table of Contents

1. [Render Deployment](#render-deployment)
2. [Railway Deployment](#railway-deployment)
3. [Vercel Deployment (Frontend)](#vercel-deployment-frontend)
4. [Netlify Deployment (Frontend)](#netlify-deployment-frontend)
5. [Docker Deployment](#docker-deployment)
6. [AWS Deployment](#aws-deployment)
7. [DigitalOcean Deployment](#digitalocean-deployment)
8. [Post-Deployment Checklist](#post-deployment-checklist)

---

## Render Deployment

### Backend Deployment on Render

Render offers a free tier perfect for testing. Here's how to deploy the backend:

#### Step 1: Prepare Your Repository

1. Create a GitHub account if you don't have one
2. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/campus-connect-ai.git
   git branch -M main
   git push -u origin main
   ```

#### Step 2: Create Render Account

1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Grant GitHub access to your repositories

#### Step 3: Deploy Backend Service

1. Click **"New +"** → **"Web Service"**
2. Select your repository: `campus-connect-ai`
3. Configure settings:
   - **Name**: `campusconnect-api`
   - **Environment**: `Node`
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Plan**: Free (or Starter for production)

4. Add Environment Variables:
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Generate a secure random string
   - `NODE_ENV`: `production`
   - `OPENAI_API_KEY`: (Optional) Your OpenAI API key

5. Click **"Create Web Service"**

#### Step 4: Monitor Deployment

- Check build logs in Render dashboard
- Once deployed, you'll get a URL like: `https://campusconnect-api.onrender.com`

#### Step 5: Update Frontend API URL

Update `frontend/src/services/api.js`:
```javascript
const API_URL = 'https://campusconnect-api.onrender.com/api';
```

### Frontend Deployment on Render

1. Create another Web Service
2. Repository: same `campus-connect-ai`
3. Configuration:
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Start Command**: `npm run preview`
   - **Publish Directory**: `frontend/dist`

---

## Railway Deployment

### Backend on Railway

#### Step 1: Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Create new project

#### Step 2: Connect GitHub

1. Click **"Deploy from GitHub"**
2. Select your `campus-connect-ai` repository
3. Railway auto-detects Node.js

#### Step 3: Add MongoDB

1. Click **"Add Plugin"**
2. Select **"MongoDB"**
3. Railway provisions a MongoDB instance automatically

#### Step 4: Set Environment Variables

In Railway dashboard:
- `JWT_SECRET`: Your secure secret
- `PORT`: `5001`
- `OPENAI_API_KEY`: (Optional)

The `MONGO_URI` is automatically set when you add MongoDB plugin.

#### Step 5: Deploy

Railway automatically deploys on each push to main branch.

---

## Vercel Deployment (Frontend)

### Option 1: Deploy Frontend Only

#### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

#### Step 2: Deploy

```bash
vercel --prod
```

#### Step 3: Configure

When prompted:
- **Scope**: Your Vercel account
- **Name**: `campus-connect-frontend`
- **Framework**: React
- **Project root**: `frontend`

#### Step 4: Update API URL

Set `NEXT_PUBLIC_API_URL` environment variable in Vercel:
```
NEXT_PUBLIC_API_URL=https://your-backend-url.com/api
```

### Option 2: Use Git Integration

1. Go to [vercel.com](https://vercel.com)
2. **Import Project** → Select your GitHub repo
3. Configure:
   - **Root Directory**: `frontend`
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

4. Add environment variable:
   - `VITE_API_URL`: Your backend URL

---

## Netlify Deployment (Frontend)

### Step 1: Connect GitHub

1. Go to [netlify.com](https://netlify.com)
2. Click **"Connect to Git"**
3. Authorize GitHub
4. Select `campus-connect-ai` repository

### Step 2: Build Settings

- **Build Command**: `cd frontend && npm run build`
- **Publish Directory**: `frontend/dist`
- **Node Version**: 18

### Step 3: Environment Variables

Add in Netlify dashboard:
- `VITE_API_URL`: Your backend URL

### Step 4: Deploy

Netlify automatically deploys on push to main branch.

---

## Docker Deployment

### Prerequisites

- Docker installed
- Docker Compose installed

### Step 1: Build Images

```bash
docker-compose build
```

### Step 2: Run Containers

```bash
docker-compose up -d
```

### Step 3: Check Status

```bash
docker-compose ps
```

### Step 4: View Logs

```bash
docker-compose logs -f backend
docker-compose logs -f mongodb
```

### Step 5: Stop Containers

```bash
docker-compose down
```

### Push to Docker Hub

```bash
docker login
docker tag campus-connect-backend yourusername/campus-connect-backend:1.0
docker push yourusername/campus-connect-backend:1.0
```

---

## AWS Deployment

### Backend on EC2

#### Step 1: Launch EC2 Instance

1. Go to AWS Console → EC2
2. **Launch Instance**
3. Select Ubuntu 22.04 LTS
4. Instance type: `t2.micro` (free tier)
5. Create security group allowing ports 5001, 22

#### Step 2: Connect and Setup

```bash
ssh -i your-key.pem ubuntu@your-instance-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js & npm
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
sudo apt install -y mongodb-org

# Clone repository
git clone https://github.com/yourusername/campus-connect-ai.git
cd campus-connect-ai/backend

# Install dependencies
npm install

# Create .env
nano .env
# Add your environment variables

# Start server
npm start
```

#### Step 3: Use PM2 for Process Management

```bash
sudo npm install -g pm2
pm2 start server.js --name "campusconnect-api"
pm2 startup
pm2 save
```

### Frontend on S3 + CloudFront

1. Build frontend: `npm run build`
2. Upload `dist/` to S3 bucket
3. Create CloudFront distribution pointing to S3
4. Set `CNAME` to your domain

---

## DigitalOcean Deployment

### One-Click Deployment

1. Go to [digitalocean.com](https://digitalocean.com)
2. Create App Platform
3. Connect GitHub repository
4. Recommended configuration:
   - Backend service (Node.js)
   - MongoDB database
   - Frontend service (Static site)

### Manual Setup

1. Create Droplet (Ubuntu 22.04)
2. SSH into droplet
3. Install Node.js, npm, MongoDB
4. Clone and setup as per EC2 instructions

---

## Post-Deployment Checklist

### Security

- [ ] Change default passwords
- [ ] Use HTTPS/SSL certificates
- [ ] Set strong `JWT_SECRET`
- [ ] Enable CORS only for your domains
- [ ] Use environment variables for secrets
- [ ] Enable database backups
- [ ] Set up firewall rules
- [ ] Use rate limiting on API endpoints

### Monitoring

- [ ] Set up error tracking (Sentry)
- [ ] Enable logging
- [ ] Monitor CPU and memory usage
- [ ] Set up uptime monitoring
- [ ] Configure alerts

### Optimization

- [ ] Enable caching
- [ ] Use CDN for frontend
- [ ] Optimize database indexes
- [ ] Enable compression
- [ ] Set up auto-scaling

### Database

- [ ] Create database backups
- [ ] Enable encryption
- [ ] Set up replication
- [ ] Monitor database performance

### Performance

- [ ] Run performance tests
- [ ] Monitor API response times
- [ ] Check frontend load times
- [ ] Optimize images
- [ ] Minimize JavaScript/CSS

---

## Common Issues & Troubleshooting

### MongoDB Connection Error

**Problem**: `MongoServerError: connect ECONNREFUSED`

**Solution**:
- Ensure MongoDB is running
- Check `MONGO_URI` is correct
- For Atlas, whitelist IP addresses

### CORS Errors

**Problem**: `Access to XMLHttpRequest blocked by CORS`

**Solution**:
```javascript
// In backend/server.js
app.use(cors({
  origin: "https://your-frontend-domain.com",
  credentials: true
}));
```

### Port Already in Use

**Problem**: `EADDRINUSE: address already in use :::5001`

**Solution**:
```bash
# Find process using port
lsof -i :5001

# Kill process
kill -9 <PID>
```

### Environment Variables Not Loading

**Problem**: Variables coming as `undefined`

**Solution**:
```javascript
// Verify in backend/server.js
console.log(process.env.JWT_SECRET);

// Make sure .env file exists in backend/ directory
// Use absolute paths if needed
```

---

## Production Best Practices

1. **Use Environment Variables**: Never hardcode secrets
2. **Enable HTTPS**: Always use SSL/TLS
3. **Database Backups**: Automated daily backups
4. **Monitoring**: Real-time alerts for failures
5. **Version Control**: Tag releases
6. **CI/CD Pipeline**: Automate testing and deployment
7. **Documentation**: Keep deployment docs updated
8. **Scaling**: Design for horizontal scaling

---

## Recommended Architecture (Production)

```
┌─────────────────────────────────────────────┐
│           Cloudflare/CDN                     │
│        (Global traffic & DDoS)               │
└────────────────────┬────────────────────────┘
                     │
        ┌────────────┴───────────┐
        │                        │
   ┌────▼────┐            ┌─────▼──────┐
   │ Frontend │            │  Backend   │
   │(Vercel) │            │(Render/AWS)│
   │(Netlify)│            │            │
   └─────────┘            └─────┬──────┘
                                  │
                    ┌─────────────┼──────────────┐
                    │             │              │
              ┌─────▼──────┐ ┌────▼────┐ ┌──────▼────┐
              │  MongoDB   │ │  Redis  │ │  S3/CDN   │
              │  (Atlas)   │ │(Caching)│ │(Static)   │
              └────────────┘ └─────────┘ └───────────┘
```

---

## Support

For deployment issues:
- Check platform-specific documentation
- Review application logs
- Test locally first
- Use staging environment before production

---

**Last Updated**: April 2026
**Supported Platforms**: Render, Railway, Vercel, Netlify, AWS, DigitalOcean, Docker
