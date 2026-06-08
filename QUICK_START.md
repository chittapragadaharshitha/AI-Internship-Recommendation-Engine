# 🚀 Quick Start - PM Internship Recommendation Engine

## ⚡ 3-Step Setup

### STEP 1: Install Dependencies

```bash
# Install Node.js dependencies (Frontend)
npm install

# Install Python dependencies (Backend)
cd backend
pip install -r requirements.txt
cd ..
```

### STEP 2: Configure Email (Gmail Example)

1. **Get Gmail App Password:**
   - Go to https://myaccount.google.com/apppasswords
   - Generate password for "Mail"
   - Copy the 16-character code

2. **Update `backend/.env`:**
   ```env
   SMTP_SERVER=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USERNAME=your-email@gmail.com
   SMTP_PASSWORD=abcd efgh ijkl mnop
   FROM_EMAIL=your-email@gmail.com
   ```

### STEP 3: Start Both Servers

**Option A - Quick (Run Script):**

Windows:
```bash
start.bat
```

Mac/Linux:
```bash
chmod +x start.sh
./start.sh
```

**Option B - Manual (Two Terminals):**

Terminal 1:
```bash
cd backend
python main.py
```

Terminal 2:
```bash
npm run dev
```

---

## ✅ Verify It's Working

1. **Frontend:** http://localhost:5173 ✓
2. **Backend:** http://localhost:8000 ✓
3. **Backend Docs:** http://localhost:8000/docs ✓
4. **Test Email:** Fill profile and click "Email Recommendations" ✓

---

## 🎯 Application Flow

```
1. Landing Page (/)
   ↓ Click "Get Started"
   
2. Profile Form (/profile)
   - Enter name
   - Enter YOUR email
   - Select education
   - Choose skills
   - Pick sector
   - Select location
   ↓ Click "Get Recommendations"
   
3. Recommendations (/recommendations)
   - View 3-5 top matches
   - See PM Scheme IDs
   - Click "Apply Now" → Opens PM Portal
   - Click "Email Recommendations" → Sends to your email
```

---

## 📧 Email Testing

**Test Scenario:**
1. Go to http://localhost:5173
2. Fill profile form with **your real email**
3. Click "Get Recommendations"
4. Click "Email Recommendations"
5. Check your inbox! 📬

**Expected Email:**
- Subject: "Your X PM Internship Scheme Recommendations"
- Beautiful HTML design
- All recommendations with PM IDs
- Links to apply

---

## 🐛 Common Issues

### "Unable to connect to backend"
```bash
# Make sure Python server is running:
cd backend
python main.py
```

### "Email service not configured"
```bash
# Update backend/.env with SMTP credentials
nano backend/.env  # or use any text editor
```

### "Authentication failed"
```bash
# For Gmail:
# 1. Enable 2-Step Verification
# 2. Generate App Password (NOT regular password)
# 3. Use the 16-char code in .env
```

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `backend/main.py` | Python API server |
| `backend/.env` | **Email credentials** (must configure!) |
| `src/app/pages/Recommendations.tsx` | Sends email via Python |
| `SETUP_GUIDE.md` | Detailed setup instructions |
| `IMPLEMENTATION_SUMMARY.md` | What changed |

---

## 🎨 Features

### ✅ Already Working (No Setup Needed)
- Landing page
- Profile form
- AI recommendations
- PM Scheme IDs
- Apply to PM Portal
- Responsive design
- Mobile-friendly

### ✅ Needs Email Setup
- Send recommendations to email
- HTML email templates
- Automatic delivery

---

## 🔧 Production Checklist

Before deploying to production:

- [ ] Use environment variables (not .env file)
- [ ] Use professional email service (SendGrid/AWS SES)
- [ ] Restrict CORS to your domain
- [ ] Enable HTTPS only
- [ ] Add rate limiting
- [ ] Test on multiple devices
- [ ] Update API URL in frontend for production

---

## 📞 Need Help?

1. **Setup Issues:** Read `SETUP_GUIDE.md`
2. **Backend Issues:** Read `backend/README.md`
3. **API Testing:** Visit http://localhost:8000/docs
4. **Email Issues:** Check Gmail App Password setup

---

## ✨ What's New?

### Python Backend Added:
- ✅ FastAPI REST API
- ✅ Real email sending (SMTP)
- ✅ Beautiful HTML emails
- ✅ Professional templates

### Frontend Updated:
- ✅ Calls Python backend for email
- ✅ Better error handling
- ✅ Updated PM Portal URL
- ✅ Same beautiful UI (no visual changes!)

---

## 🎉 You're Ready!

**Start the app:**
```bash
# Windows
start.bat

# Mac/Linux
./start.sh
```

**Open browser:** http://localhost:5173

**Test email with YOUR email address!**

---

**Have fun building the future of PM Internship recommendations! 🚀**
