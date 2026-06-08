# System Architecture - PM Internship Recommendation Engine

## 📐 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                          USER BROWSER                           │
│                     http://localhost:5173                       │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ React App
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Landing    │───▶│   Profile    │───▶│Recommenda-   │
│     Page     │    │     Form     │    │   tions      │
│      /       │    │   /profile   │    │/recommenda-  │
│              │    │              │    │   tions      │
└──────────────┘    └──────────────┘    └───────┬──────┘
                                                 │
                    ┌────────────────────────────┤
                    │                            │
                    ▼                            ▼
            ┌──────────────┐           ┌──────────────┐
            │ Apply Button │           │Email Button  │
            │              │           │              │
            │ Opens PM     │           │ Calls Python │
            │ Portal       │           │ Backend      │
            └──────┬───────┘           └──────┬───────┘
                   │                          │
                   │                          │ POST /api/send-recommendations
                   │                          │
                   ▼                          ▼
    ┌──────────────────────┐      ┌─────────────────────────┐
    │  PM Portal (External)│      │   Python Backend        │
    │ pminternship.mca.    │      │   http://localhost:8000 │
    │  gov.in/login/       │      │                         │
    └──────────────────────┘      │   FastAPI Server        │
                                  └───────────┬─────────────┘
                                              │
                                              │ SMTP
                                              │
                                              ▼
                                  ┌─────────────────────────┐
                                  │   Email Service         │
                                  │   (Gmail/Outlook/       │
                                  │    SendGrid)            │
                                  └───────────┬─────────────┘
                                              │
                                              │ Sends HTML Email
                                              │
                                              ▼
                                  ┌─────────────────────────┐
                                  │   User's Email Inbox    │
                                  │   📧 Recommendations    │
                                  └─────────────────────────┘
```

---

## 🏗️ Technology Stack

### Frontend (Port 5173)
```
┌─────────────────────────────────┐
│       React 18                  │
│       TypeScript                │
│       Tailwind CSS              │
│       React Router              │
│       Shadcn/ui Components      │
│       Lucide Icons              │
│       Sonner (Toasts)           │
└─────────────────────────────────┘
```

### Backend (Port 8000)
```
┌─────────────────────────────────┐
│       Python 3.8+               │
│       FastAPI                   │
│       Pydantic                  │
│       Uvicorn (ASGI)            │
│       SMTP (smtplib)            │
│       python-dotenv             │
└─────────────────────────────────┘
```

---

## 🔄 Data Flow

### 1. User Profile Submission
```
User fills form
      ↓
Profile data stored in sessionStorage
      ↓
{
  name: "John Doe",
  email: "john@example.com",
  education: "B.Tech",
  skills: ["Programming", "Web Development"],
  sectorInterest: "Information Technology",
  location: "Bangalore"
}
      ↓
Recommendation algorithm runs
      ↓
Top 3-5 matches returned
      ↓
Display recommendation cards
```

### 2. Email Sending Flow
```
User clicks "Email Recommendations"
      ↓
Frontend sends POST request
      ↓
{
  profile: { ... },
  recommendations: [ ... ]
}
      ↓
Python Backend receives request
      ↓
Creates HTML email template
      ↓
Connects to SMTP server
      ↓
Sends email
      ↓
Returns success/error
      ↓
Frontend shows toast notification
```

### 3. Apply to Internship Flow
```
User clicks "Apply Now on PM Portal"
      ↓
window.open('https://pminternship.mca.gov.in/login/', '_blank')
      ↓
PM Portal opens in new tab
      ↓
User logs in and applies using PM Scheme ID
```

---

## 📊 Component Architecture

### Frontend Components
```
src/
├── app/
│   ├── App.tsx                    # Main app component
│   ├── routes.ts                  # React Router config
│   │
│   ├── pages/
│   │   ├── Landing.tsx           # Homepage (/)
│   │   ├── Profile.tsx           # Profile form (/profile)
│   │   └── Recommendations.tsx   # Results (/recommendations)
│   │
│   ├── components/
│   │   └── ui/                   # Reusable UI components
│   │       ├── button.tsx
│   │       ├── badge.tsx
│   │       ├── input.tsx
│   │       └── ...
│   │
│   ├── data/
│   │   └── internships.ts        # 20 internships data
│   │
│   └── utils/
│       └── recommendation.ts     # AI matching algorithm
│
└── styles/
    ├── theme.css                 # Design tokens
    └── fonts.css                 # Font imports
```

### Backend Structure
```
backend/
├── main.py                       # FastAPI app
│   ├── /                        # API info endpoint
│   ├── /health                  # Health check
│   └── /api/send-recommendations # Email endpoint
│
├── requirements.txt             # Python dependencies
├── .env                        # SMTP configuration
└── README.md                   # Backend docs
```

---

## 🔐 Security Architecture

### Development Environment
```
Frontend ──────▶ Backend
(5173)          (8000)
   │               │
   │               ├─ CORS: Allow All (*)
   │               ├─ HTTP (not HTTPS)
   │               └─ .env file for secrets
   │
   └─────────────▶ External APIs
                   (PM Portal, Email SMTP)
```

### Production Environment (Recommended)
```
Frontend ──────▶ Backend
(HTTPS)         (HTTPS)
   │               │
   │               ├─ CORS: Restricted to domain
   │               ├─ HTTPS only
   │               ├─ Environment variables
   │               ├─ Rate limiting
   │               └─ API authentication
   │
   └─────────────▶ External APIs
                   (Professional email service)
```

---

## 📧 Email Template Architecture

```
HTML Email
├── Header Section
│   ├── Gradient background (#1976d2 → #2196f3)
│   ├── PM Internship Scheme logo/title
│   └── Subtitle
│
├── Greeting Section
│   ├── Personalized name
│   ├── Thank you message
│   └── Number of recommendations
│
├── Profile Summary
│   ├── Education
│   ├── Sector interest
│   ├── Skills list
│   └── Location
│
├── Recommendations (Loop)
│   ├── For each internship:
│   │   ├── Match number badge
│   │   ├── Title
│   │   ├── PM Scheme ID (highlighted)
│   │   ├── Company
│   │   ├── Sector, Location, Duration, Stipend
│   │   ├── Description
│   │   ├── Skills (matched ones highlighted)
│   │   ├── Eligibility
│   │   └── Apply button
│
├── Next Steps Section
│   ├── Numbered instructions
│   └── Link to PM Portal
│
└── Footer
    ├── Signature
    ├── Copyright
    └── Disclaimer
```

---

## 🚀 Deployment Architecture

### Frontend Deployment
```
GitHub Repository
      ↓
Vercel/Netlify/GitHub Pages
      ↓
Build: npm run build
      ↓
Deploy: dist/ folder
      ↓
Custom domain (optional)
      ↓
https://pm-internship.yourdomain.com
```

### Backend Deployment
```
GitHub Repository
      ↓
Heroku/Railway/Render/AWS
      ↓
Install: requirements.txt
      ↓
Set environment variables
      ↓
Run: uvicorn main:app
      ↓
https://api.yourdomain.com
```

### Environment Variables (Production)
```
Frontend:
├── VITE_API_URL=https://api.yourdomain.com
└── VITE_PM_PORTAL_URL=https://pminternship.mca.gov.in/login/

Backend:
├── SMTP_SERVER=smtp.sendgrid.net
├── SMTP_PORT=587
├── SMTP_USERNAME=apikey
├── SMTP_PASSWORD=<secret>
├── FROM_EMAIL=noreply@yourdomain.com
└── ALLOWED_ORIGINS=https://pm-internship.yourdomain.com
```

---

## 📈 Scalability Considerations

### Current Capacity (Local)
- Users: 1-10 concurrent
- Emails: ~50 per day (Gmail limit)
- Storage: sessionStorage (browser)
- Processing: Client-side algorithm

### Production Ready Improvements
```
1. Database
   ├── Store user profiles
   ├── Track applications
   └── Analytics

2. Queue System
   ├── Redis/RabbitMQ
   ├── Background jobs for emails
   └── Retry mechanism

3. Caching
   ├── Cache recommendations
   ├── Cache internship data
   └── CDN for static assets

4. Load Balancing
   ├── Multiple backend instances
   ├── Auto-scaling
   └── Health checks

5. Monitoring
   ├── Error tracking (Sentry)
   ├── Analytics (Google Analytics)
   └── Logging (CloudWatch/ELK)
```

---

## 🔍 Algorithm Architecture

### Recommendation Engine
```
Input: User Profile
      ↓
┌──────────────────────────┐
│ 1. Education Match       │
│    Weight: 30%           │
│    - Exact match: +30    │
│    - Partial: +15        │
└──────────────────────────┘
      ↓
┌──────────────────────────┐
│ 2. Skills Match          │
│    Weight: 40%           │
│    - Per skill: +10      │
│    - Max: +40            │
└──────────────────────────┘
      ↓
┌──────────────────────────┐
│ 3. Sector Match          │
│    Weight: 20%           │
│    - Exact match: +20    │
└──────────────────────────┘
      ↓
┌──────────────────────────┐
│ 4. Location Match        │
│    Weight: 10%           │
│    - Same city: +10      │
│    - Same state: +5      │
└──────────────────────────┘
      ↓
Total Score (0-100)
      ↓
Sort by score (descending)
      ↓
Return top 3-5 matches
```

---

## 🎯 System Requirements

### Development
- **Node.js**: v18+
- **Python**: v3.8+
- **RAM**: 2GB minimum
- **Storage**: 500MB
- **Internet**: Required for email

### Production
- **CPU**: 2+ cores recommended
- **RAM**: 4GB+ recommended
- **Storage**: 2GB+
- **Bandwidth**: 100GB/month
- **SSL**: Required
- **Email Service**: Professional provider

---

## 📊 Performance Metrics

### Current Performance
- Page load: < 1 second
- Recommendation calculation: < 100ms
- Email sending: 2-5 seconds
- Total user journey: < 2 minutes

### Target Metrics
- 99.9% uptime
- < 200ms API response time
- < 3 seconds email delivery
- Support 1000+ concurrent users

---

This architecture is designed to be:
- ✅ **Simple** - Easy to understand and maintain
- ✅ **Scalable** - Can grow with user demand
- ✅ **Secure** - Follows security best practices
- ✅ **Reliable** - Fallback mechanisms in place
- ✅ **Maintainable** - Well-documented and organized
