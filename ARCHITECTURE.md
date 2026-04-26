# 🏗️ Architecture & System Design - CampusConnect AI

A comprehensive guide to the system architecture, data flow, and technical decisions behind CampusConnect AI.

---

## 📑 Table of Contents

1. [System Architecture](#system-architecture)
2. [Data Models](#data-models)
3. [API Architecture](#api-architecture)
4. [Authentication & Authorization](#authentication--authorization)
5. [AI Evaluation System](#ai-evaluation-system)
6. [Gamification System](#gamification-system)
7. [Data Flow Diagrams](#data-flow-diagrams)
8. [Database Schema](#database-schema)
9. [Scalability Considerations](#scalability-considerations)

---

## System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Login UI   │  │ Dashboard UI │  │ Leaderboard  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│        │                   │                  │               │
│        └───────────────────┼──────────────────┘               │
│                            │                                   │
│                    React Router & Context                    │
│                    Authentication State                      │
└────────────────────────────┬────────────────────────────────┘
                              │ REST API (Axios HTTP)
                              │
┌─────────────────────────────┼────────────────────────────────┐
│                    API GATEWAY / LAYER                        │
│                  Express.js with Middleware                  │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │CORS Handler  │  │JWT Middleware│  │Error Handler │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└────────────────────────────┬────────────────────────────────┘
                              │
┌─────────────────────────────┼────────────────────────────────┐
│               BUSINESS LOGIC LAYER (Services)                │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │AuthService   │  │TaskService   │  │AIService     │      │
│  │(Auth Logic)  │  │(CRUD + Biz)  │  │(Evaluation)  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐                         │
│  │BadgeService  │  │LeaderboardSvc│                         │
│  │(Achievements)│  │(Rankings)    │                         │
│  └──────────────┘  └──────────────┘                         │
└────────────────────────────┬────────────────────────────────┘
                              │
┌─────────────────────────────┼────────────────────────────────┐
│              DATA ACCESS LAYER (Mongoose ORM)                │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │UserModel     │  │TaskModel     │  │IndexModels   │      │
│  │(CRUD)        │  │(CRUD)        │  │(Optimization)│      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└────────────────────────────┬────────────────────────────────┘
                              │
┌─────────────────────────────┼────────────────────────────────┐
│               DATABASE LAYER (MongoDB)                        │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Collections: users, tasks, sessions, logs           │   │
│  │  Replication: Available (Atlas)                      │   │
│  │  Backup: Daily snapshots                             │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Layer | Component | Responsibility |
|-------|-----------|---|
| **Presentation** | React Components | UI rendering, user interaction |
| **State Management** | AuthContext, localStorage | App state, auth token persistence |
| **API Integration** | Axios + Interceptors | HTTP communication |
| **Gateway** | Express Server | Routing, CORS, error handling |
| **Middleware** | Auth, RBAC, Error | Security, authorization checks |
| **Business Logic** | Services | Core application logic |
| **Data Access** | Mongoose Models | Database operations |
| **Storage** | MongoDB | Persistent data storage |

---

## Data Models

### User Model (Schema)

```javascript
{
  _id: ObjectId,                    // MongoDB ID
  name: String,                     // Full name (required)
  email: String,                    // Email (unique, required)
  password: String,                 // Hashed password (bcryptjs)
  role: Enum['admin', 'ambassador'], // User role (default: ambassador)
  points: Number,                   // Total points earned (default: 0)
  badges: [String],                 // Array of badge names
  streak: Number,                   // Current login streak (default: 0)
  lastActive: Date,                 // Last login timestamp
  avatar: String,                   // Avatar URL (optional)
  createdAt: Date,                  // Account creation timestamp
  updatedAt: Date                   // Last update timestamp
}
```

**Indexes**:
- `email` (unique): O(1) email lookup
- `points` (descending): Fast leaderboard queries
- `createdAt` (ascending): Recent user queries

### Task Model (Schema)

```javascript
{
  _id: ObjectId,
  title: String,                    // Task title (required)
  description: String,              // Detailed instructions (required)
  category: Enum[
    'social_media',
    'recruitment',
    'event',
    'content',
    'outreach',
    'other'
  ],
  points: Number,                   // Points if completed (required)
  deadline: Date,                   // Task deadline
  assignedTo: ObjectId,             // Assigned ambassador (flexible)
  createdBy: ObjectId,              // Admin who created (foreign key: User)
  status: Enum[
    'open',
    'submitted',
    'approved',
    'rejected',
    'expired'
  ],
  proof: {
    url: String,                    // Link to proof (Instagram, Drive, etc.)
    description: String,            // Submission description
    submittedAt: Date               // When submitted
  },
  aiScore: Number,                  // AI evaluation score (0-100)
  aiFeedback: String,               // AI-generated feedback
  aiBreakdown: {
    descriptionQuality: Number,     // 0-30 pts
    keywordRichness: Number,        // 0-25 pts
    positiveLanguage: Number,       // 0-15 pts
    proofProvided: Number,          // 0-20 pts
    categoryBonus: Number,          // 0-10 pts
    negativePenalty: Number         // 0-10 pts deduction
  },
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- `status`: Filter tasks by status
- `assignedTo`: Get user's tasks
- `createdBy`: Get admin's created tasks
- `updatedAt` (descending): Recent submissions

### Relationships

```
User (admin)
    ├─ creates → Task (createdBy)
    └─ reviews & approves

User (ambassador)
    ├─ assigned to → Task (assignedTo)
    └─ submits proof

Task
    ├─ has proof & evaluation
    └─ awards points to ambassador
```

---

## API Architecture

### RESTful Design Principles

CampusConnect AI follows REST best practices:

- **Resources**: `/users`, `/tasks`, `/tasks/:id`, `/leaderboard`
- **Methods**: GET (retrieve), POST (create), PUT (update), DELETE (remove)
- **Status Codes**: 200 (OK), 201 (Created), 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 500 (Server Error)
- **Response Format**: JSON with consistent structure
- **Error Handling**: Structured error messages with context

### API Endpoints Map

```
Authentication
├── POST   /api/auth/register          → Create new user
├── POST   /api/auth/login             → Authenticate user
├── GET    /api/auth/me                → Get current user
└── GET    /api/auth/ambassadors       → List all ambassadors (admin)

Tasks
├── GET    /api/tasks                  → List tasks (filtered by role)
├── POST   /api/tasks                  → Create task (admin only)
├── GET    /api/tasks/:id              → Get task details
├── POST   /api/tasks/:id/submit       → Submit task proof
├── POST   /api/tasks/:id/approve      → Approve & evaluate (admin)
├── POST   /api/tasks/:id/reject       → Reject submission (admin)
└── GET    /api/tasks/stats            → Get weekly stats

Leaderboard
└── GET    /api/leaderboard            → Get ranked ambassadors

User Profile
├── GET    /api/users/:id              → Get user profile
├── PUT    /api/users/:id              → Update profile
└── POST   /api/users/:id/avatar       → Upload avatar
```

### Request/Response Examples

**Login Request**
```json
POST /api/auth/login
{
  "email": "alice@campus.com",
  "password": "pass123"
}
```

**Login Response (200 OK)**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Alice Johnson",
    "email": "alice@campus.com",
    "role": "ambassador",
    "points": 340,
    "badges": ["first_task", "five_tasks", "points_100"],
    "streak": 7
  }
}
```

**Error Response (401 Unauthorized)**
```json
{
  "message": "Invalid credentials"
}
```

---

## Authentication & Authorization

### JWT (JSON Web Token) Flow

```
1. User logs in with credentials
   ↓
2. Backend validates email/password against hashed password
   ↓
3. Backend generates JWT containing:
   - user.id (subject)
   - user.email
   - user.role
   - user.name
   - issued at (iat)
   - expiration (exp) - 7 days
   ↓
4. Token sent to frontend
   ↓
5. Frontend stores in localStorage
   ↓
6. Frontend includes in Authorization header for requests:
   Authorization: Bearer <token>
   ↓
7. Backend verifies token signature & expiration
   ↓
8. Extract user info from token payload
   ↓
9. Proceed with request or return 401 Unauthorized
```

### Token Structure

```javascript
// Header
{
  "alg": "HS256",
  "typ": "JWT"
}

// Payload
{
  "id": "507f1f77bcf86cd799439011",
  "email": "alice@campus.com",
  "role": "ambassador",
  "name": "Alice Johnson",
  "iat": 1677802334,      // Issued at
  "exp": 1678407134       // Expires in 7 days
}

// Signature
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  "your_jwt_secret_key"
)
```

### Role-Based Access Control (RBAC)

```javascript
// Middleware for route protection
authMiddleware → Verifies JWT token
              ↓ Adds req.user

adminOnly → Checks if req.user.role === 'admin'
          ↓ Denies access to ambassadors (403 Forbidden)

// Example: Task approval route
POST /tasks/:id/approve
  - authMiddleware: Verify logged in
  - adminOnly: Verify is admin
  - taskController.approveTask: Business logic
```

### Authorization Levels

| Action | Ambassador | Admin |
|--------|-----------|-------|
| View own tasks | ✅ | ✅ (all) |
| Create tasks | ❌ | ✅ |
| Submit task proof | ✅ | ✅ |
| Approve submissions | ❌ | ✅ |
| Award points | ❌ | ✅ |
| View all ambassadors | ✅ | ✅ |
| Modify team members | ❌ | ✅ |

---

## AI Evaluation System

### Scoring Algorithm

The AI Service uses a **rules-based scoring system** designed to evaluate task submission quality:

#### Evaluation Criteria

```
Total Score = 100 points distributed as follows:

1. Description Quality (0-30 pts)
   - 5-14 words: 7 pts
   - 15-29 words: 14 pts
   - 30-49 words: 22 pts
   - 50+ words: 30 pts

2. Keyword Richness (0-25 pts)
   - Counts quality keywords: promote, campaign, engage, reach,
     awareness, community, event, share, post, story, hashtag, etc.
   - Score = min(25, (hits / total_keywords) * 40)

3. Positive Language (0-15 pts)
   - Counts positive phrases: successfully, completed, achieved,
     launched, collaborated, increased, generated, organized, etc.
   - Score = min(15, positive_phrase_count * 5)

4. Proof URL (0-20 pts)
   - No URL: 0 pts
   - Generic URL: 15 pts
   - Major platform (Instagram, LinkedIn, YouTube, etc.): 20 pts

5. Category Bonus (0-10 pts)
   - social_media: 10 pts
   - recruitment: 9 pts
   - event: 8 pts
   - content: 7 pts
   - outreach: 6 pts
   - other: 3 pts

6. Negative Signals (-10 pts max)
   - Deducts for: didn't, couldn't, failed, problem, issue, not done
   - Score = -1 * (negative_count * 5)
```

### Example Evaluation

**Task Submission:**
```
Title: Instagram Campaign Success
Description: "I successfully posted 3 Instagram stories promoting our 
campus tech festival. The stories reached over 500 students and generated 
200+ engagement interactions. Used official hashtags and tagged all 
department accounts to maximize awareness."

Proof URL: https://instagram.com/p/abc123xyz/
Category: social_media
```

**Scoring Breakdown:**
- Description Quality: 30/30 (65+ words)
- Keyword Richness: 22/25 (promote, reach, awareness, posted, engagement, stories, etc.)
- Positive Language: 15/15 (successfully, reached, generated, tagged, maximize)
- Proof URL: 20/20 (Instagram link - major platform)
- Category Bonus: 10/10 (social_media)
- Negative Penalty: 0/-10

**Total Score: 97/100** ✅

### Future Enhancement: OpenAI Integration

```python
# Planned integration
from openai import OpenAI

async def evaluateWithGPT(submission):
    prompt = f"""
    Evaluate this campus ambassador task submission:
    
    Task: {submission.taskDescription}
    Submission: {submission.proofDescription}
    Proof URL: {submission.proofUrl}
    
    Rate on scale 0-100 considering:
    - Quality and completeness
    - Engagement metrics mentioned
    - Authenticity of effort
    - Impact on campus community
    
    Provide:
    1. Score (0-100)
    2. Key strengths
    3. Areas for improvement
    4. Specific feedback
    """
    
    response = await client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7
    )
    
    return parseResponse(response)
```

---

## Gamification System

### Badge System

**Achievement Badges Awarded:**

1. **First Task** - Awarded when ambassador completes first task
2. **Five Tasks** - After completing 5 tasks
3. **Points 100** - When accumulated 100 points
4. **Leaderboard Gold** - Top 3 ambassadors
5. **Streak Warrior** - 7-day login streak
6. **Perfect Score** - AI evaluation score ≥ 90
7. **Community Hero** - 20 completed tasks

**Implementation:**
```javascript
// In BadgeService.js
async function awardBadges(ambassador) {
  const newBadges = [];
  
  // Check each badge condition
  if (ambassador.taskCount === 1) {
    newBadges.push('first_task');
  }
  
  if (ambassador.taskCount === 5) {
    newBadges.push('five_tasks');
  }
  
  if (ambassador.points >= 100 && !ambassador.badges.includes('points_100')) {
    newBadges.push('points_100');
  }
  
  // Save and return new badges
  ambassador.badges.push(...newBadges);
  await ambassador.save();
  return newBadges;
}
```

### Points System

```
Base Points: Set by admin when creating task (e.g., 50 pts)

Points Awarded (scaled by AI score):
  = task.points × (0.8 + (aiScore / 100) × 0.2)
  
  where:
  - 0.8 = 80% base points guaranteed
  - 0.2 = up to 20% bonus based on AI evaluation quality
  
Examples:
  - Task: 50 pts, AI Score: 50 → 50 × (0.8 + 0.1) = 45 pts
  - Task: 50 pts, AI Score: 80 → 50 × (0.8 + 0.16) = 48 pts
  - Task: 50 pts, AI Score: 100 → 50 × (0.8 + 0.2) = 50 pts
```

### Streak System

```
Streak Logic:
- Increment on daily login (if not already done today)
- Reset if > 1 day missed since last login
- Display on profile and leaderboard

Implementation:
function updateStreak(user) {
  const today = new Date().toDateString();
  const lastActiveDay = user.lastActive?.toDateString();
  
  if (lastActiveDay === today) {
    // Already logged in today
    return user.streak;
  }
  
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  
  if (lastActiveDay === yesterday) {
    // Consecutive day
    user.streak += 1;
  } else {
    // Streak broken
    user.streak = 1;
  }
  
  user.lastActive = new Date();
  return user.streak;
}
```

---

## Data Flow Diagrams

### Task Submission & Approval Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    AMBASSADOR                                │
│                  Views Task List                             │
│         Selects Task → Submits Proof                        │
└────────────────────────┬────────────────────────────────────┘
                          │ POST /tasks/:id/submit
                          │ { proofUrl, proofDescription }
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  BACKEND SERVER                              │
│                                                               │
│  1. Validate Request                                        │
│     - Check task exists                                      │
│     - Check user assigned or can submit                     │
│     - Validate proof URL format                             │
│                                                               │
│  2. Store Submission                                        │
│     - Save proof to task.proof                              │
│     - Set status = 'submitted'                              │
│     - Log timestamp                                          │
│                                                               │
│  3. Notify Admin (future)                                   │
│     - Send email/notification                               │
│     - Add to review queue                                   │
└────────────────────────┬────────────────────────────────────┘
                          │ Return { message, task }
                          ↓
                    Ambassador sees
                  "Submission received!"
  
                    ⏳ Waiting for review...
  
  ┌────────────────────────────────────────────────────┐
  │              ADMIN REVIEW PROCESS                   │
  │                                                     │
  │  1. View Submissions Dashboard                     │
  │  2. Click "Review" on task                         │
  │  3. See proof URL & description                    │
  │  4. Click "Approve" or "Reject"                    │
  └────────────┬──────────────────────────────────────┘
                │ POST /tasks/:id/approve
                ↓
┌─────────────────────────────────────────────────────────────┐
│            AI EVALUATION SERVICE                             │
│                                                               │
│  1. Extract submission text                                 │
│  2. Run scoring algorithm                                   │
│  3. Generate feedback                                       │
│  4. Return { score, feedback, breakdown }                   │
└────────────────────────┬────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│          AWARD POINTS & BADGES                               │
│                                                               │
│  1. Calculate points earned                                 │
│  2. Add to ambassador.points                                │
│  3. Check badge conditions                                  │
│  4. Award new badges                                        │
│  5. Update leaderboard                                      │
└────────────────────────┬────────────────────────────────────┘
                          ↓
                   Task status = 'approved'
                   Save all changes to DB
                          ↓
┌─────────────────────────────────────────────────────────────┐
│              AMBASSADOR NOTIFICATION                         │
│                                                               │
│  > Task Approved! ✅                                         │
│  > AI Score: 88/100                                          │
│  > Points Awarded: 48 pts                                    │
│  > New Badge: Five Tasks! 🏆                                │
│  > View Feedback                                             │
└─────────────────────────────────────────────────────────────┘
```

### Leaderboard Update Flow

```
Every day at 00:00 UTC (or on request):

1. Query all ambassadors
   ↓
2. Sort by points (descending)
   ↓
3. Account for streak multiplier (optional enhancement)
   ↓
4. Generate ranking with badges
   ↓
5. Cache results (Redis - future optimization)
   ↓
6. Return to frontend for display
   ↓
7. Frontend renders with animations
```

---

## Database Schema

### Indexes for Performance

```javascript
// User Collection
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ points: -1 })  // For leaderboard sorting
db.users.createIndex({ createdAt: 1 })

// Task Collection  
db.tasks.createIndex({ status: 1 })
db.tasks.createIndex({ assignedTo: 1 })
db.tasks.createIndex({ createdBy: 1 })
db.tasks.createIndex({ updatedAt: -1 })  // For recent queries

// Composite indexes for common queries
db.tasks.createIndex({ assignedTo: 1, status: 1 })  // Get user's submitted tasks
db.tasks.createIndex({ status: 1, updatedAt: -1 })  // Recent submissions
```

### Database Queries

**Get Leaderboard (Top 10)**
```javascript
db.users
  .find({ role: 'ambassador' })
  .sort({ points: -1 })
  .limit(10)
  .select({ name: 1, points: 1, badges: 1, streak: 1 })
```

**Get User's Submitted Tasks**
```javascript
db.tasks
  .find({ 
    assignedTo: userId,
    status: { $in: ['submitted', 'approved'] }
  })
  .sort({ updatedAt: -1 })
```

**Weekly Stats**
```javascript
db.tasks.aggregate([
  {
    $match: {
      status: 'approved',
      updatedAt: {
        $gte: new Date(new Date().setDate(new Date().getDate() - 7))
      }
    }
  },
  {
    $group: {
      _id: {
        $dateToString: { format: "%a", date: "$updatedAt" }
      },
      count: { $sum: 1 }
    }
  },
  { $sort: { _id: 1 } }
])
```

---

## Scalability Considerations

### Current Limitations

- Single MongoDB instance
- No caching layer
- Synchronous AI evaluation
- In-memory data structures

### Scaling Strategies

#### 1. Database Scaling

```
Current: Single MongoDB instance
         ↓
Future: MongoDB Replica Set (3 nodes)
        - Automatic failover
        - Read replicas for reporting
        - Point-in-time recovery
```

#### 2. Caching Layer

```
Add Redis for:
- Leaderboard cache (TTL: 1 hour)
- Session storage
- Rate limiting
- Real-time events

Example:
GET /leaderboard
  1. Check Redis cache
  2. If miss, query MongoDB
  3. Cache result for 1 hour
  4. Return cached data
```

#### 3. API Scaling

```
Current:  Single Node.js process
          ↓
Future:   Load Balancer (Nginx)
            ├─ Node.js Instance 1
            ├─ Node.js Instance 2
            └─ Node.js Instance 3
          
          Sticky sessions via Redis
          Horizontal scaling on demand
```

#### 4. Async Processing

```
Current:  AI evaluation runs synchronously
          User waits for response
          ↓
Future:   Task Queue (Bull/RabbitMQ)
          - Submit job to queue
          - Return immediately
          - Process in background
          - Notify via WebSocket
          
Example:
1. Admin clicks approve
2. Job enqueued
3. Response sent immediately
4. Worker processes AI evaluation
5. Results saved to DB
6. WebSocket notification to admin
```

#### 5. Content Delivery

```
Static Assets:
- Images: CloudFront/CDN
- JavaScript/CSS: Gzip compression
- Browser caching headers

API:
- Rate limiting (100 req/min per user)
- Response compression
- Pagination for large datasets
```

### Load Testing

```bash
# Using Apache Bench
ab -n 1000 -c 10 http://localhost:5001/api/leaderboard

# Expected results:
# Requests per second: >= 100 req/s
# Response time: < 100ms
# Error rate: < 1%
```

### Monitoring & Observability

```
Metrics to track:
- API response times (p50, p95, p99)
- Database query times
- Error rates
- Active users
- Task submissions/min

Tools:
- Prometheus: Metrics collection
- Grafana: Visualization
- Sentry: Error tracking
- New Relic: APM
```

---

## Security Considerations

### Authentication & Encryption

```
✅ Passwords: bcryptjs (salt rounds: 10)
✅ JWT: HS256 algorithm
✅ HTTPS: TLS 1.3 in production
✅ CORS: Explicit whitelist
✅ Environment: Secrets in .env
```

### Data Protection

```
✅ SQL Injection: Mongoose ORM prevents
✅ XSS: React auto-escapes
✅ CSRF: SameSite cookies policy
✅ Rate Limiting: Prevent DDoS
✅ Validation: Input sanitization
```

### Best Practices

1. Never log sensitive data
2. Rotate JWT secret periodically
3. Use HTTPS everywhere
4. Database backups daily
5. Audit logging for admin actions
6. Regular security updates
7. Penetration testing quarterly

---

## Performance Optimization

### Frontend Optimization

- Code splitting with Vite
- Lazy loading for routes
- Image optimization
- CSS minification
- JavaScript tree-shaking

### Backend Optimization

- Database indexing
- Query optimization
- Connection pooling
- Response compression
- Caching strategies (Redis)

### Monitoring

- Application Performance Monitoring (APM)
- Real User Monitoring (RUM)
- Synthetic monitoring
- Error tracking

---

## References & Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Official Docs](https://react.dev/)
- [JWT Introduction](https://jwt.io/)
- [OWASP Security Guidelines](https://owasp.org/)

---

**Last Updated**: April 2026
**Architecture Version**: 1.0
**Maintainers**: CampusConnect Team
