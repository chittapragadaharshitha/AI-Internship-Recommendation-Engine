# Complete Setup Guide - PM Internship Recommendation Engine

## 🚀 Full Stack Application Setup

This application now has:
- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Python FastAPI with email functionality

---

## 📋 Prerequisites

1. **Node.js** (v18+) - For frontend
2. **Python** (v3.8+) - For backend
3. **Gmail Account** (or other email provider) - For sending emails

---

## 🔧 Step-by-Step Setup

### STEP 1: Install Frontend Dependencies

```bash
# In the root directory
npm install
```

### STEP 2: Setup Python Backend

#### 2.1 Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

Or use virtual environment (recommended):
```bash
cd backend
python -m venv venv

# On Windows:
venv\Scripts\activate

# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

#### 2.2 Configure Email Settings

**Option A: Using Gmail (Recommended for Testing)**

1. **Enable 2-Step Verification:**
   - Go to https://myaccount.google.com/security
   - Click "2-Step Verification" and enable it

2. **Generate App Password:**
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and your device
   - Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

3. **Update backend/.env file:**
   ```env
   SMTP_SERVER=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USERNAME=your-email@gmail.com
   SMTP_PASSWORD=abcdefghijklmnop
   FROM_EMAIL=your-email@gmail.com
   ```

**Option B: Using Outlook/Hotmail**

```env
SMTP_SERVER=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USERNAME=your-email@outlook.com
SMTP_PASSWORD=your-password
FROM_EMAIL=your-email@outlook.com
```

**Option C: Using SendGrid (Professional)**

```env
SMTP_SERVER=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USERNAME=apikey
SMTP_PASSWORD=your-sendgrid-api-key
FROM_EMAIL=noreply@yourdomain.com
```

### STEP 3: Start Both Servers

You need to run BOTH servers simultaneously:

#### Terminal 1 - Backend Server:
```bash
cd backend
python main.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

#### Terminal 2 - Frontend Server:
```bash
# In root directory
npm run dev
```

You should see:
```
Local:   http://localhost:5173/
```

### STEP 4: Test the Application

1. **Open browser:** http://localhost:5173
2. **Fill out profile form** with your details (use YOUR email address)
3. **View recommendations**
4. **Click "Email Recommendations"**
5. **Check your email inbox** - you should receive a beautiful HTML email!

---

## ✅ Verification Checklist

- [ ] Frontend running on http://localhost:5173
- [ ] Backend running on http://localhost:8000
- [ ] Backend health check works: http://localhost:8000/health
- [ ] SMTP credentials configured in `backend/.env`
- [ ] Email successfully sent when clicking "Email Recommendations"
- [ ] Apply buttons open PM Portal: https://pminternship.mca.gov.in/login/

---

## 🐛 Troubleshooting

### Issue: "Unable to connect to backend"

**Solution:**
- Make sure Python backend is running on port 8000
- Check terminal for any Python errors
- Visit http://localhost:8000 to verify backend is running

### Issue: "Email service not configured"

**Solution:**
- Check `backend/.env` file exists
- Verify SMTP_USERNAME and SMTP_PASSWORD are set
- Remove any quotes or extra spaces from credentials

### Issue: "Authentication failed" (Gmail)

**Solution:**
- Use App Password, NOT your regular Gmail password
- Enable 2-Step Verification first
- Generate new App Password: https://myaccount.google.com/apppasswords
- Use the 16-character password without spaces

### Issue: "Connection refused"

**Solution:**
- Check internet connection
- Some networks block port 587 - try different network
- For Gmail, ensure "Less secure app access" is not required (use App Password instead)

### Issue: Emails going to spam

**Solution:**
- Add sender email to your contacts
- Check spam folder
- For production, use professional email service (SendGrid, AWS SES)

### Issue: Backend port 8000 already in use

**Solution:**
```bash
# Find process using port 8000
# On Mac/Linux:
lsof -ti:8000 | xargs kill -9

# On Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Or change port in backend/main.py:
uvicorn.run(app, host="0.0.0.0", port=8001)

# And update frontend to use port 8001:
# In src/app/pages/Recommendations.tsx, change:
fetch('http://localhost:8001/api/send-recommendations', ...)
```

---

## 📧 Email Features

### What Users Receive:

1. **Beautiful HTML Email** with:
   - Professional header with gradient design
   - User's profile summary
   - All recommended internships as styled cards
   - PM Scheme IDs prominently displayed
   - Skills matched to user's profile highlighted
   - Direct links to PM Portal
   - Next steps instructions

2. **Fallback Text File:**
   - If email sending fails, a text file is downloaded
   - Contains all recommendations in readable format
   - Can be emailed manually or saved for reference

### Email Sending Flow:

```
User clicks "Email Recommendations"
↓
Frontend sends request to Python backend
↓
Backend creates beautiful HTML email
↓
Backend sends via SMTP (Gmail/Outlook/etc.)
↓
User receives email in their inbox
↓
Success message shown to user
```

---

## 🔐 Security Best Practices

### For Development:
✅ Use App Passwords, not regular passwords
✅ Keep `.env` file in `.gitignore`
✅ Don't commit credentials to Git

### For Production:
✅ Use environment variables (not `.env` file)
✅ Use professional email service (SendGrid, AWS SES, Mailgun)
✅ Enable HTTPS only
✅ Add rate limiting
✅ Restrict CORS to your domain
✅ Use secrets management (AWS Secrets Manager, etc.)

---

## 🌐 Deployment

### Frontend Deployment (Vercel/Netlify):
```bash
npm run build
# Deploy dist/ folder
```

### Backend Deployment (Heroku/Railway/Render):

1. **Create `Procfile`:**
   ```
   web: uvicorn main:app --host 0.0.0.0 --port $PORT
   ```

2. **Set environment variables** on hosting platform:
   ```
   SMTP_SERVER=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USERNAME=your-email@gmail.com
   SMTP_PASSWORD=your-app-password
   FROM_EMAIL=your-email@gmail.com
   ```

3. **Update frontend API URL** in production:
   ```typescript
   // In src/app/pages/Recommendations.tsx
   const API_URL = import.meta.env.PROD 
     ? 'https://your-backend.herokuapp.com'
     : 'http://localhost:8000';
   
   fetch(`${API_URL}/api/send-recommendations`, ...)
   ```

---

## 📁 Project Structure

```
pm-internship-recommendation/
├── backend/                    # Python FastAPI backend
│   ├── main.py                # Main API server
│   ├── requirements.txt       # Python dependencies
│   ├── .env                   # Email credentials (DO NOT COMMIT)
│   ├── .env.example          # Template for .env
│   └── README.md             # Backend documentation
├── src/
│   ├── app/
│   │   ├── pages/
│   │   │   ├── Landing.tsx
│   │   │   ├── Profile.tsx
│   │   │   └── Recommendations.tsx  # Updated to call Python backend
│   │   ├── data/
│   │   │   └── internships.ts       # 20 internships with PM IDs
│   │   └── utils/
│   │       └── recommendation.ts    # AI matching algorithm
│   └── styles/
├── package.json               # Node dependencies
├── SETUP_GUIDE.md            # This file
└── README.md                 # Main documentation
```

---

## 🎯 Features Summary

### ✅ Frontend Features:
- Landing page with scheme overview
- Profile form (education, skills, sector, location)
- AI-based recommendation algorithm
- 3-5 top internship matches
- PM Scheme IDs displayed prominently
- Apply buttons linking to PM Portal
- Mobile-friendly responsive design
- Accessible for low digital literacy

### ✅ Backend Features:
- FastAPI REST API
- Email sending via SMTP
- Beautiful HTML email templates
- Profile and recommendation validation
- Error handling and fallbacks
- CORS enabled for frontend
- Health check endpoint
- Detailed error messages

---

## 📞 Support

If you encounter issues:

1. Check this guide's troubleshooting section
2. Review `backend/README.md` for backend-specific help
3. Check console logs in browser (F12)
4. Check terminal output for backend errors
5. Verify both servers are running

---

## 🎉 Success!

When everything is working:
- Frontend displays recommendations perfectly ✓
- Email button sends beautiful HTML emails ✓
- Apply buttons open PM Portal ✓
- Users receive emails in their inbox ✓
- No errors in browser or terminal ✓

**Your PM Internship Recommendation Engine is now fully operational! 🚀**
