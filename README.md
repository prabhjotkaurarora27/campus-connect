# 🎓 CampusConnect AI

**Empowering the next generation of campus ambassadors with AI-driven task management and insightful performance analytics.**

CampusConnect AI is a comprehensive platform designed to revolutionize how campus ambassadors manage tasks, track performance, and build community engagement. Built with modern web technologies, it combines an intuitive frontend with a robust backend to provide a seamless experience for both administrators and ambassadors.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Installation & Setup](#installation--setup)
- [Running the Project](#running-the-project)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Project Overview

**CampusConnect AI** addresses the challenges faced by campus ambassador programs by providing:

- **Centralized Task Management**: Admins create tasks, ambassadors submit proof of completion
- **AI-Powered Evaluation**: Intelligent scoring system evaluates submissions based on quality, engagement, and impact
- **Real-time Leaderboard**: Track top performers and celebrate achievements
- **Streak System**: Gamified daily engagement tracking to motivate consistent participation
- **Badge System**: Unlock achievements (First Task, Five Tasks, Points Milestone)
- **Performance Analytics**: Visual dashboards showing task completion trends

**Use Case**: Campus ambassador programs, recruitment drives, event promotion, and community building initiatives.

---

## ✨ Key Features

### For Ambassadors
- ✅ View assigned tasks with clear descriptions and point values
- ✅ Submit task proofs (links to social media posts, event coverage, etc.)
- ✅ Track personal performance and earnings
- ✅ View streak count and earned badges
- ✅ Check standing on live leaderboard
- ✅ Receive AI-generated feedback on submissions

### For Administrators
- ✅ Create and assign tasks to ambassadors
- ✅ Review and approve/reject submissions with AI evaluation
- ✅ Award points and badges based on performance
- ✅ Access comprehensive leaderboard and analytics
- ✅ Monitor ambassador engagement trends
- ✅ Manage user roles and permissions

### Platform Features
- 🤖 **AI Task Evaluation**: Rules-based scoring system analyzing proof quality (ready for OpenAI integration)
- 📊 **Analytics Dashboard**: Weekly task completion charts and performance metrics
- 🏆 **Gamification**: Points, streaks, and achievements to drive engagement
- 🔐 **Secure Authentication**: JWT-based auth with role-based access control (RBAC)
- 🎨 **Modern UI**: Responsive design with Tailwind CSS and smooth animations
- 📱 **Mobile Friendly**: Works seamlessly on desktop and mobile devices

---

## 🏗️ Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + Vite)                   │
│                                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │Dashboard │  │  Tasks   │  │Leaderboard│ │ Profile  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                               │
│         React Router | Context API | Axios HTTP             │
└─────────────────────────────────────────────────────────────┘
                              ↕ REST API
┌─────────────────────────────────────────────────────────────┐
│                 Backend (Node.js + Express)                  │
│                                                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │Auth Routes  │  │Task Routes  │  │Leaderboard  │        │
│  │(JWT Auth)   │  │(CRUD Ops)   │  │Routes       │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │AIService     │  │BadgeService  │  │Auth Middleware    │     │
│  │(Evaluator)   │  │(Achievement) │  │(RBAC)       │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                               │
│            Mongoose ORM | Express Middleware                │
└─────────────────────────────────────────────────────────────┘
                              ↕
┌─────────────────────────────────────────────────────────────┐
│                 MongoDB Database                              │
│                                                               │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐      │
│  │ Users   │  │  Tasks  │  │ Comments│  │ Streaks │      │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘      │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

1. **User Authentication**
   - User submits credentials (email/password)
   - Backend validates and issues JWT token
   - Token stored in localStorage for subsequent requests

2. **Task Submission Flow**
   - Ambassador views tasks and submits proof
   - Backend stores submission with metadata
   - Admin reviews submission
   - AI evaluates quality automatically
   - Points awarded to ambassador
   - Badges unlocked if thresholds met

3. **Leaderboard Update**
   - Real-time ranking based on points
   - Streak counter updated on daily login
   - Weekly analytics aggregation

---

## 💻 Tech Stack

### Frontend
- **React 19** - UI library
- **Vite 8** - Build tool (fast HMR)
- **React Router v7** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS 3.4** - Utility-first styling
- **Lucide React** - Icon library
- **Chart.js & React-ChartJS-2** - Data visualization

### Backend
- **Node.js** - JavaScript runtime
- **Express.js 4** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose 8** - MongoDB ORM
- **JWT** - Secure authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin handling
- **Nodemon** - Development auto-reload

### DevOps & Tools
- **npm** - Package management
- **dotenv** - Environment variable management
- **ESLint** - Code quality
- **PostCSS & Autoprefixer** - CSS optimization

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (local or Atlas connection string)

### One-Command Setup
```bash
# Clone, install dependencies, and start both servers
git clone <your-repo-url>
cd campus\ connect
npm install
cd backend && npm install && cd ../frontend && npm install && cd ..
npm run dev
```

---

## 📦 Installation & Setup

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/campus-connect-ai.git
cd campus\ connect
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
cd ..
```

### 4. Environment Variables

**Backend (.env)**
```bash
MONGO_URI=mongodb://localhost:27017/campusconnect
JWT_SECRET=your_jwt_secret_key_here
PORT=5001
OPENAI_API_KEY=your_openai_key_here  # Optional for AI features
```

**Frontend (uses default localhost:5001)**
- No .env needed - configured in `src/services/api.js`

### 5. Database Setup
```bash
# Option 1: Local MongoDB
mongod

# Option 2: MongoDB Atlas
# Update MONGO_URI in backend/.env with your Atlas connection string
```

---

## ▶️ Running the Project

### Development Mode (Both Frontend & Backend)

**Terminal 1 - Start Backend:**
```bash
cd backend
npm run dev
```
Backend runs on: **http://localhost:5001**

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on: **http://localhost:5174**

### Demo Credentials
**Admin Account:**
- Email: `admin@campus.com`
- Password: `admin123`

**Ambassador Account:**
- Email: `alice@campus.com`
- Password: `pass123`

### Production Build

**Backend:**
```bash
cd backend
npm start  # Uses node server.js
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview  # Preview production build locally
```

---

## 📡 API Documentation

### Base URL: `http://localhost:5001/api`

### Authentication Endpoints

**POST /auth/register**
```json
{
  "name": "John Doe",
  "email": "john@campus.com",
  "password": "password123",
  "role": "ambassador"
}
```
Returns: `{ token, user }`

**POST /auth/login**
```json
{
  "email": "john@campus.com",
  "password": "password123"
}
```
Returns: `{ token, user }`

**GET /auth/me** (Protected)
Returns: Current user details

### Task Endpoints

**GET /tasks** (Protected)
- Returns all tasks (admin: all tasks, ambassador: assigned tasks)

**POST /tasks** (Admin only)
```json
{
  "title": "Social Media Campaign",
  "description": "Create Instagram story...",
  "category": "social_media",
  "points": 50,
  "deadline": "2026-05-01",
  "assignedTo": "user_id"
}
```

**POST /tasks/:id/submit** (Protected)
```json
{
  "proofUrl": "https://instagram.com/p/...",
  "proofDescription": "Posted 3 stories with 500+ impressions"
}
```

**POST /tasks/:id/approve** (Admin only)
- Triggers AI evaluation and awards points

**GET /tasks/stats** (Protected)
- Returns weekly task completion statistics

### Leaderboard Endpoints

**GET /leaderboard**
- Returns top ambassadors sorted by points

---

## 🌐 Deployment

### Option 1: Deploy Backend on Render

1. Create account at [render.com](https://render.com)
2. Connect GitHub repository
3. Create new Web Service
4. Set environment variables:
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Secure random string
   - `PORT`: 5001
5. Deploy!

**Render Deployment Dashboard URL:**
```
https://dashboard.render.com/
```

### Option 2: Deploy Backend on Railway

1. Create account at [railway.app](https://railway.app)
2. Connect GitHub
3. Create new project
4. Add MongoDB plugin
5. Set environment variables
6. Deploy!

### Option 3: Deploy Frontend on Vercel

1. Create account at [vercel.com](https://vercel.com)
2. Import GitHub repository
3. Set build command: `npm run build` (Frontend only)
4. Set output directory: `dist`
5. Deploy!

**Important:** Update `frontend/src/services/api.js`:
```javascript
const API_URL = 'https://your-backend-url.com/api';
```

### Option 4: Deploy Frontend on Netlify

1. Create account at [netlify.com](https://netlify.com)
2. Connect GitHub repository
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy!

### Docker Deployment (Optional)

**Dockerfile (Backend)**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5001
CMD ["node", "server.js"]
```

**Docker Compose**
```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
  backend:
    build: ./backend
    ports:
      - "5001:5001"
    environment:
      MONGO_URI: mongodb://mongodb:27017/campusconnect
    depends_on:
      - mongodb
```

---

## 📁 Project Structure

```
campus\ connect/
├── backend/
│   ├── controllers/
│   │   ├── authController.js       # Auth logic
│   │   └── taskController.js       # Task operations
│   ├── middleware/
│   │   └── auth.js                 # JWT & RBAC
│   ├── models/
│   │   ├── User.js                 # User schema
│   │   └── Task.js                 # Task schema
│   ├── routes/
│   │   ├── auth.js                 # Auth endpoints
│   │   ├── tasks.js                # Task endpoints
│   │   └── leaderboard.js          # Leaderboard endpoints
│   ├── services/
│   │   ├── AIService.js            # AI evaluation logic
│   │   ├── BadgeService.js         # Achievement system
│   │   └── seedData.js             # Demo data seeding
│   ├── .env                        # Environment variables
│   ├── package.json
│   └── server.js                   # Main server entry
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Top navigation
│   │   │   └── ProtectedRoute.jsx  # Route guard
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # Auth state management
│   │   ├── pages/
│   │   │   ├── Login.jsx           # Login page
│   │   │   ├── Dashboard.jsx       # Main dashboard
│   │   │   ├── Tasks.jsx           # Task management
│   │   │   ├── Leaderboard.jsx     # Rankings
│   │   │   └── Profile.jsx         # User profile
│   │   ├── services/
│   │   │   └── api.js              # HTTP client config
│   │   ├── App.jsx                 # Main app component
│   │   ├── App.css                 # App styles
│   │   ├── index.css               # Global styles
│   │   └── main.jsx                # Entry point
│   ├── public/                     # Static assets
│   ├── package.json
│   ├── vite.config.js              # Vite configuration
│   ├── tailwind.config.js          # Tailwind setup
│   └── postcss.config.js           # PostCSS config
│
├── README.md                       # This file
└── package-lock.json
```

---

## 🎮 Usage Examples

### Create a Task (Admin)
```bash
curl -X POST http://localhost:5001/api/tasks \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Instagram Story Campaign",
    "description": "Create 3 Instagram stories about our event",
    "category": "social_media",
    "points": 50,
    "deadline": "2026-05-15"
  }'
```

### Submit Task Proof (Ambassador)
```bash
curl -X POST http://localhost:5001/api/tasks/<task_id>/submit \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "proofUrl": "https://instagram.com/p/abc123xyz",
    "proofDescription": "Posted 3 stories that reached 500+ students"
  }'
```

### Check Leaderboard
```bash
curl http://localhost:5001/api/leaderboard
```

---

## 🧪 Testing

### Manual Testing
1. Create admin account
2. Log in as admin
3. Create tasks
4. Switch to ambassador account
5. Submit task proofs
6. Approve submissions as admin
7. Verify points and badges awarded

### Test Accounts (Pre-seeded)
- **Admin**: admin@campus.com / admin123
- **Ambassador**: alice@campus.com / pass123
- **Ambassador**: bob@campus.com / pass123

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

### Code Standards
- Use meaningful variable names
- Add comments for complex logic
- Follow existing code style
- Test before submitting PR

---

## 📝 Future Enhancements

- [ ] OpenAI integration for real AI-powered evaluation
- [ ] Email notifications for task reviews
- [ ] Mobile app (React Native)
- [ ] Advanced analytics and reporting
- [ ] Batch task creation
- [ ] Ambassador performance forecasting
- [ ] Automated daily recap emails
- [ ] Integration with campus LMS systems

---

## 🐛 Known Issues & Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is running locally or MongoDB Atlas is accessible
- Check `MONGO_URI` in `.env` is correct

### CORS Errors
- Verify frontend URL is included in backend CORS configuration
- Check both servers are running

### JWT Token Expired
- Tokens expire after 7 days
- Re-login to get new token

### Port Already in Use
```bash
# Kill process on port 5001 (macOS/Linux)
lsof -ti :5001 | xargs kill -9

# Kill process on port 5173 (macOS/Linux)
lsof -ti :5173 | xargs kill -9
```

---

## 📧 Support & Contact

For issues, questions, or suggestions:
- Open an issue on GitHub
- Email: support@campusconnect.ai
- Discord: [Join Our Community](https://discord.gg/campusconnect)

---

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built for campus ambassador programs worldwide
- Special thanks to the open-source community
- Inspired by modern SaaS platforms and gamification principles

---

## 📊 Project Statistics

- **Frontend Files**: 12+ components and pages
- **Backend Routes**: 10+ REST endpoints
- **Database Models**: 2 (Users, Tasks)
- **Authentication**: JWT with RBAC
- **Development Time**: Built with modern best practices
- **Lines of Code**: 2000+

---

**Happy Ambassading! 🚀**

*Last Updated: April 2026*
*Stars: ⭐ Please star this repo if you found it helpful!*
