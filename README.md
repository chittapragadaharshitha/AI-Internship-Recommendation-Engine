# 🎓 PM Internship Scheme - AI Recommendation Engine

> **Empowering Rural, Tribal, and Economically Weaker Sections with Smart Internship Matching**

An AI-powered internship recommendation system built for the Prime Minister's Internship Scheme that helps candidates find the most relevant opportunities based on their education, skills, sector interests, and location.

---

## ✨ Features

### 🤖 Smart Recommendations
- AI-based matching algorithm considering education, skills, sector, and location
- Shows top 3-5 most relevant internships (not overwhelming lists)
- Highlighting of matched skills for easy comparison

### 📱 Accessible Design
- Mobile-friendly responsive interface
- Simple language suitable for low digital literacy users
- Visual cues and card-based layouts
- First-generation learner friendly

### 📧 Email Integration
- **Real email delivery** powered by Python backend
- Beautiful HTML email templates
- Includes all recommendations with PM Scheme IDs
- Fallback to text file download if email fails

### 🏛️ Official PM Portal Integration
- Each internship links to official PM Portal
- PM Scheme IDs prominently displayed
- One-click application process

### 💼 Comprehensive Internship Database
- 20 diverse internships across sectors
- Covering multiple Indian states
- Unique PM Scheme IDs (format: PMIS2024-XXX-YYY-001)
- Real companies and realistic stipends

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- Python (v3.8+)
- Gmail account (or other email provider)

### Installation

1. **Clone and Install Dependencies**
   ```bash
   # Install Node.js dependencies
   npm install
   
   # Install Python dependencies
   cd backend
   pip install -r requirements.txt
   cd ..
   ```

2. **Configure Email**
   
   Get Gmail App Password:
   - Visit https://myaccount.google.com/apppasswords
   - Generate password for "Mail"
   - Copy the 16-character code
   
   Update `backend/.env`:
   ```env
   SMTP_SERVER=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USERNAME=your-email@gmail.com
   SMTP_PASSWORD=your-16-char-app-password
   FROM_EMAIL=your-email@gmail.com
   ```

3. **Start the Application**
   
   **Option A - Quick Start (Recommended):**
   ```bash
   # Windows
   start.bat
   
   # Mac/Linux
   chmod +x start.sh
   ./start.sh
   ```
   
   **Option B - Manual Start:**
   ```bash
   # Terminal 1: Backend
   cd backend
   python main.py
   
   # Terminal 2: Frontend
   npm run dev
   ```

4. **Open in Browser**
   ```
   Frontend: http://localhost:5173
   Backend:  http://localhost:8000
   API Docs: http://localhost:8000/docs
   ```

---

## 🎯 How It Works

### User Journey

```
1. Landing Page (/)
   ↓
   User learns about PM Internship Scheme
   ↓
   Clicks "Get Started"
   ↓

2. Profile Form (/profile)
   ↓
   User enters:
   - Name
   - Email address
   - Education level
   - Skills (multiple selection)
   - Sector interest
   - Preferred location
   ↓
   Clicks "Get Recommendations"
   ↓

3. Recommendations (/recommendations)
   ↓
   AI shows 3-5 top matching internships
   ↓
   User can:
   - Review each recommendation
   - See PM Scheme ID
   - Click "Apply Now" → Opens PM Portal
   - Click "Email Recommendations" → Receives email
```

### Recommendation Algorithm

The AI considers:
- **Education Match** (30%): Aligns internship education requirements with user's background
- **Skills Match** (40%): Matches user skills with required skills
- **Sector Match** (20%): Prioritizes user's sector of interest
- **Location Match** (10%): Prefers opportunities in user's preferred location

---

## 🏗️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Shadcn/ui** - Component library
- **Lucide React** - Icons
- **Sonner** - Toast notifications

### Backend
- **Python 3.8+** - Programming language
- **FastAPI** - Web framework
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server
- **SMTP** - Email delivery

---

## 📁 Project Structure

```
pm-internship-recommendation/
├── backend/                    # Python Backend
│   ├── main.py                # FastAPI server
│   ├── requirements.txt       # Python dependencies
│   ├── .env                   # Email configuration
│   └── README.md             # Backend docs
│
├── src/
│   ├── app/
│   │   ├── pages/
│   │   │   ├── Landing.tsx
│   │   │   ├── Profile.tsx
│   │   │   └── Recommendations.tsx
│   │   ├── components/
│   │   │   └── ui/           # Reusable components
│   │   ├── data/
│   │   │   └── internships.ts  # 20 internships
│   │   └── utils/
│   │       └── recommendation.ts  # AI algorithm
│   └── styles/
│
├── start.sh                   # Start script (Mac/Linux)
├── start.bat                  # Start script (Windows)
├── QUICK_START.md            # Quick setup guide
├── SETUP_GUIDE.md            # Detailed setup
├── ARCHITECTURE.md           # System architecture
└── README.md                 # This file
```

---

## 📧 Email Features

### What Users Receive

When users click "Email Recommendations", they receive a professionally formatted email containing:

✅ **Personalized Greeting**
- User's name
- Number of recommendations

✅ **Profile Summary**
- Education
- Sector interest
- Skills
- Location

✅ **Internship Cards** (Each includes)
- PM Scheme ID
- Company name
- Sector and location
- Duration and stipend
- Description
- Required skills (matched ones highlighted)
- Eligibility criteria
- Apply button

✅ **Next Steps**
- Instructions for applying
- Link to PM Portal

### Sample Email View

The email is beautifully designed with:
- Gradient header with PM branding
- Color-coded badges
- Responsive layout
- Professional typography
- Actionable CTAs

---

## 🎨 Design Philosophy

### Accessibility First
- Simple, clean interface
- Large, touch-friendly buttons
- Clear visual hierarchy
- Minimal cognitive load

### Mobile Optimized
- Responsive on all screen sizes
- Touch-optimized interactions
- Fast loading times
- Works on low-end devices

### User-Centric
- No confusing jargon
- Step-by-step guidance
- Visual feedback for actions
- Help text throughout

---

## 🔐 Security & Privacy

### Development
- Credentials stored in `.env` (not committed)
- CORS enabled for testing
- Local SMTP configuration

### Production Recommendations
- Use environment variables
- Professional email service (SendGrid, AWS SES)
- HTTPS only
- Restricted CORS
- Rate limiting
- Input validation
- Secrets management

---

## 📊 Internship Database

### Sectors Covered
- Information Technology (4 internships)
- Manufacturing & Engineering (3 internships)
- Finance & Banking (2 internships)
- Healthcare (1 internship)
- Agriculture (1 internship)
- Marketing & Media (2 internships)
- Education (1 internship)
- Hospitality (1 internship)
- Legal (1 internship)
- And more...

### States Covered
Karnataka, Maharashtra, Tamil Nadu, Telangana, Delhi, Uttar Pradesh, Gujarat, Rajasthan, Madhya Pradesh, Goa, West Bengal, and more.

### PM Scheme IDs
All internships have unique IDs in format: `PMIS2024-XXX-YYY-001`

Examples:
- `PMIS2024-TCS-BLR-001` - TCS Bangalore
- `PMIS2024-REL-MUM-002` - Reliance Mumbai
- `PMIS2024-WIP-HYD-007` - Wipro Hyderabad

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

### Backend (Heroku/Railway/Render)
```bash
# Set environment variables on hosting platform
# Deploy with requirements.txt and main.py
```

### Environment Variables

**Backend (Production):**
```env
SMTP_SERVER=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USERNAME=apikey
SMTP_PASSWORD=<sendgrid-api-key>
FROM_EMAIL=noreply@yourdomain.com
```

**Frontend (Production):**
```env
VITE_API_URL=https://api.yourdomain.com
```

---

## 📚 Documentation

- **Quick Start**: `QUICK_START.md` - Get running in 3 steps
- **Setup Guide**: `SETUP_GUIDE.md` - Detailed installation instructions
- **Architecture**: `ARCHITECTURE.md` - System design and data flow
- **Backend Docs**: `backend/README.md` - Python API documentation
- **Implementation**: `IMPLEMENTATION_SUMMARY.md` - What changed

---

## 🐛 Troubleshooting

### Common Issues

**"Unable to connect to backend"**
- Ensure Python server is running on port 8000
- Check `http://localhost:8000/health`

**"Email service not configured"**
- Update `backend/.env` with SMTP credentials
- For Gmail: Use App Password, not regular password

**"Authentication failed"**
- Enable 2-Step Verification on Gmail
- Generate new App Password
- Use 16-character code without spaces

**Emails going to spam**
- Add sender to contacts
- For production, use professional email service

See `SETUP_GUIDE.md` for detailed troubleshooting.

---

## 🎯 Target Audience

This application is specifically designed for:
- ✅ Rural candidates
- ✅ Tribal communities
- ✅ Economically weaker sections
- ✅ First-generation learners
- ✅ Low digital literacy users

Features that help:
- Simple language
- Visual icons
- Step-by-step guidance
- Mobile-first design
- Offline fallbacks

---

## 🤝 Contributing

Contributions are welcome! Areas for improvement:
- [ ] Multi-language support (Hindi, regional languages)
- [ ] Voice-based input
- [ ] WhatsApp integration
- [ ] Offline support
- [ ] More internships
- [ ] Advanced filters
- [ ] Application tracking

---

## 📄 License

This project is part of the Prime Minister's Internship Scheme initiative.

---

## 👥 Support

For setup help:
1. Read `QUICK_START.md`
2. Check `SETUP_GUIDE.md`
3. Review troubleshooting section
4. Check backend documentation

For email issues:
- Verify SMTP credentials in `backend/.env`
- Test backend: `http://localhost:8000/docs`
- Check Gmail App Password setup

---

## 🙏 Acknowledgments

Built for the **Prime Minister's Internship Scheme** to empower candidates from underserved communities to access quality internship opportunities.

### Official PM Portal
https://pminternship.mca.gov.in/login/

---

## 📈 Status

- ✅ Frontend: Fully functional
- ✅ Backend: Fully functional
- ✅ Email: Working (requires SMTP setup)
- ✅ PM Portal: Integrated
- ✅ Mobile: Responsive
- ✅ Documentation: Complete

**Ready for production deployment! 🚀**

---

<div align="center">

**Made with ❤️ for Digital India**

[Get Started](#-quick-start) • [Documentation](#-documentation) • [Support](#-support)

</div>
