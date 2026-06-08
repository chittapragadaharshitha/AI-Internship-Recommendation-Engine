# 🎬 Demo Script - PM Internship Recommendation Engine

## Complete Walkthrough for Testing & Demonstration

---

## 🚀 Part 1: Initial Setup (One-Time)

### Step 1: Get Gmail App Password (5 minutes)

```
SCRIPT:
"First, we need to configure email delivery. I'll use Gmail for this demo."

ACTIONS:
1. Open browser → https://myaccount.google.com/apppasswords
2. Sign in with your Gmail account
3. Select "Mail" from dropdown
4. Select your device type
5. Click "Generate"
6. COPY the 16-character password (e.g., "abcd efgh ijkl mnop")

SAY:
"This App Password allows our application to send emails securely through Gmail."
```

### Step 2: Configure Backend (2 minutes)

```
SCRIPT:
"Now let's add these credentials to our backend configuration."

ACTIONS:
1. Open `backend/.env` file in text editor
2. Update the values:
   SMTP_SERVER=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USERNAME=your-actual-email@gmail.com
   SMTP_PASSWORD=abcdefghijklmnop  (paste the 16-char code, no spaces)
   FROM_EMAIL=your-actual-email@gmail.com
3. Save the file

SAY:
"That's it for configuration! We only need to do this once."
```

### Step 3: Start the Application (1 minute)

```
SCRIPT:
"Let's start both the frontend and backend servers."

ACTIONS (Windows):
1. Open Command Prompt
2. Navigate to project folder
3. Run: start.bat
4. Wait for both servers to start

ACTIONS (Mac/Linux):
1. Open Terminal
2. Navigate to project folder
3. Run: ./start.sh
4. Wait for both servers to start

SAY:
"In production, these would be hosted online, but for demo we're running locally."

EXPECTED OUTPUT:
- Backend running on http://localhost:8000
- Frontend running on http://localhost:5173
```

---

## 🎯 Part 2: User Journey Demo (5 minutes)

### Scene 1: Landing Page

```
SCRIPT:
"Let me show you the PM Internship Recommendation Engine. This tool helps candidates 
from rural, tribal, and economically weaker sections find relevant internships."

ACTIONS:
1. Open browser → http://localhost:5173
2. Show the landing page

POINT OUT:
- Clean, simple design
- Clear value proposition
- "Get Started" button
- Mobile-friendly layout

SAY:
"The interface is designed for users with low digital literacy - simple language, 
clear actions, and visual cues throughout."
```

### Scene 2: Profile Form

```
SCRIPT:
"Let's fill out a candidate profile. I'll use a real email address so we can 
see the email feature work."

ACTIONS:
1. Click "Get Started"
2. Fill out form:
   - Name: Priya Kumar
   - Email: your-actual-email@gmail.com (USE YOUR REAL EMAIL!)
   - Education: B.Tech
   - Skills: Programming, Web Development, Problem Solving (check 3-4)
   - Sector: Information Technology
   - Location: Bangalore
3. Click "Get Recommendations"

POINT OUT:
- Simple form with clear labels
- Visual icons for each field
- Multi-select for skills
- Dropdown for sector and location
- Validation on submit

SAY:
"The form collects just enough information to provide meaningful recommendations 
without overwhelming the user."
```

### Scene 3: Recommendations Page

```
SCRIPT:
"And here are the personalized recommendations! The AI algorithm matched this 
candidate's profile with our database of 20 internships."

ACTIONS:
1. Wait for recommendations to load
2. Scroll through the page

POINT OUT:
- Profile summary at top
- "3 Best Matches for You" heading
- Match badges (#1, #2, #3)
- PM Scheme IDs prominently displayed
- Matched skills highlighted in blue
- All key information visible

SAY:
"Notice how the algorithm shows only 3-5 top matches - we don't want to overwhelm 
users with too many options. Each card shows:"

HIGHLIGHT:
- PM Scheme ID (e.g., PMIS2024-TCS-BLR-001)
- Company and position
- Location and duration
- Stipend information
- Skills required (with user's skills highlighted)
- Eligibility criteria
```

### Scene 4: Apply to Internship

```
SCRIPT:
"Let's see what happens when a user wants to apply for an internship."

ACTIONS:
1. Click "Apply Now on PM Portal" on any card
2. Show that PM Portal opens in new tab

POINT OUT:
- External link icon indicating new tab
- Correct PM Portal URL: https://pminternship.mca.gov.in/login/
- PM Scheme ID is visible on the card for reference

SAY:
"The apply button takes users directly to the official PM Internship Portal. 
They can use the PM Scheme ID we've shown them to find and apply for this 
specific internship."
```

---

## 📧 Part 3: Email Feature Demo (The Main Event!)

### Scene 5: Send Email

```
SCRIPT:
"Now for the best part - let's send these recommendations to the user's email."

ACTIONS:
1. Scroll to bottom of recommendations page
2. Point to "Email Recommendations" button
3. Click it
4. Show loading spinner
5. Wait for success message

EXPECTED:
- Button shows "Sending Email..." with spinner
- After 2-5 seconds: Success toast appears
- Message: "✓ Recommendations sent successfully to your-email@gmail.com"

SAY:
"Behind the scenes, our Python backend just sent a beautifully formatted email 
to the user's inbox. Let's check the email now."
```

### Scene 6: Check Email Inbox

```
SCRIPT:
"Let's open the email client and see what the user receives."

ACTIONS:
1. Open Gmail (or your email client)
2. Check inbox
3. Find email with subject "Your 3 PM Internship Scheme Recommendations"
4. Open the email

POINT OUT:
- Professional sender name
- Clear subject line
- Email arrives quickly (within 30 seconds)

SAY:
"Look at this professional email template! This is automatically generated 
by our Python backend."
```

### Scene 7: Email Content Review

```
SCRIPT:
"Let's look at what's inside the email."

SCROLL THROUGH EMAIL AND POINT OUT:

1. HEADER:
   "Beautiful gradient header with PM Internship Scheme branding"

2. GREETING:
   "Personalized with the user's name - 'Hello Priya Kumar!'"

3. PROFILE SUMMARY:
   "Their profile information clearly displayed"

4. RECOMMENDATION CARDS:
   "Each internship as a styled card with:
   - Match number
   - PM Scheme ID highlighted in blue
   - All key details
   - Matched skills highlighted
   - Apply button that works directly from email"

5. NEXT STEPS:
   "Clear instructions on what to do next"

6. FOOTER:
   "Professional signature and branding"

SAY:
"This email contains everything a user needs to review and apply for internships, 
even when they're offline or away from the website."
```

### Scene 8: Click Email Links

```
SCRIPT:
"All the links in the email are functional."

ACTIONS:
1. Click "Apply Now on PM Portal" button in email
2. Show PM Portal opens
3. Go back to email
4. Click the big "Visit PM Portal" button at bottom
5. Show PM Portal opens again

SAY:
"Users can apply directly from their email without having to return to our website."
```

---

## 🔄 Part 4: Error Handling Demo (Optional)

### Scene 9: Backend Down Scenario

```
SCRIPT:
"Let's see what happens if the backend server is unavailable."

ACTIONS:
1. Stop Python backend (Ctrl+C in backend terminal)
2. Go back to recommendations page
3. Click "Email Recommendations"
4. Show error handling

EXPECTED:
- Error toast appears
- Message: "Unable to connect to backend. Please ensure Python server is running..."
- Fallback: Text file automatically downloads
- File contains all recommendations in plain text

SAY:
"Even if the email service fails, users still get their recommendations through 
a downloadable text file. They can email this to themselves manually or save it 
for reference."

THEN:
"Let me restart the backend..."
5. Restart backend: `cd backend && python main.py`
6. Click "Email Recommendations" again
7. Show it works now

SAY:
"And we're back online! The system is resilient with multiple fallback mechanisms."
```

---

## 📱 Part 5: Mobile Experience Demo

### Scene 10: Mobile Responsive

```
SCRIPT:
"This application is designed mobile-first for users in rural areas who primarily 
use smartphones."

ACTIONS:
1. Open browser DevTools (F12)
2. Click mobile device icon
3. Select "iPhone 12 Pro" or similar
4. Refresh page

DEMONSTRATE:
1. Landing page on mobile
   - Everything stacks vertically
   - Large touch-friendly buttons
   - Text is readable

2. Profile form on mobile
   - Form fields full width
   - Easy to tap
   - Keyboard-friendly

3. Recommendations on mobile
   - Cards stack nicely
   - All information visible
   - Buttons are large
   - Scrolling is smooth

SAY:
"Every element is optimized for touch interaction and small screens. This is 
crucial for our target audience who are primarily mobile users."
```

---

## 🎓 Part 6: Behind the Scenes (Technical Demo)

### Scene 11: Backend API

```
SCRIPT:
"Let me show you the technical side. We have a Python FastAPI backend."

ACTIONS:
1. Open browser → http://localhost:8000
2. Show API information
3. Navigate to http://localhost:8000/docs
4. Show Swagger/OpenAPI documentation

POINT OUT:
- RESTful API design
- Interactive documentation
- POST /api/send-recommendations endpoint
- Request/response schemas

SAY:
"This is our Python backend built with FastAPI. It provides the email sending 
functionality and can be easily extended with more features."
```

### Scene 12: Recommendation Algorithm

```
SCRIPT:
"The matching algorithm considers multiple factors."

OPEN: src/app/utils/recommendation.ts

EXPLAIN:
"The algorithm scores each internship based on:
- 30% Education match
- 40% Skills match
- 20% Sector preference
- 10% Location preference

Then it returns the top 3-5 highest scoring matches."

SHOW IN DEVTOOLS:
1. Open browser console
2. Type: sessionStorage.getItem('candidateProfile')
3. Show stored profile data
4. Explain how recommendations are calculated in real-time

SAY:
"This runs entirely in the browser for instant results, but could be moved to 
the backend for more complex AI/ML models in the future."
```

---

## 🎯 Part 7: Key Features Summary

### Scene 13: Feature Showcase

```
SCRIPT:
"Let me summarize the key features that make this application special:"

POINT OUT (with visuals):

✅ "AI-Powered Recommendations"
   - Show recommendation algorithm working
   - Highlight score-based matching

✅ "Email Delivery"
   - Show email in inbox
   - Point out professional design

✅ "PM Scheme Integration"
   - Show PM Scheme IDs
   - Click Apply button

✅ "Mobile Optimized"
   - Switch to mobile view
   - Show responsive design

✅ "Accessible Design"
   - Large buttons
   - Clear language
   - Visual icons
   - Simple flow

✅ "Fallback Mechanisms"
   - Show text file download option
   - Explain error handling

✅ "Production Ready"
   - Mention documentation
   - Show folder structure
   - Point to deployment guides
```

---

## 📊 Part 8: Use Case Scenarios

### Scenario A: Rural Candidate

```
STORY:
"Imagine Ramesh, a B.Tech student from a rural area in Uttar Pradesh. 
He has basic programming skills and wants an IT internship near his hometown."

DEMONSTRATE:
1. Fill profile:
   - Name: Ramesh Kumar
   - Email: ramesh@example.com
   - Education: B.Tech
   - Skills: Programming, Basic Computer
   - Sector: Information Technology
   - Location: Lucknow

2. Show recommendations match:
   - IFFCO Agriculture Tech in Lucknow
   - Paytm Mobile Dev in Noida (nearby)

3. Send email
4. Show how simple the process is

SAY:
"Ramesh gets personalized matches close to home, with clear next steps. 
The email gives him all information to apply even when offline."
```

### Scenario B: First-Generation Learner

```
STORY:
"Meet Priya, the first in her family to attend college. She's pursuing BCom 
and interested in banking but unsure where to start."

DEMONSTRATE:
1. Fill profile:
   - Name: Priya Singh
   - Email: priya@example.com
   - Education: BCom
   - Skills: Accounting, Excel, Communication
   - Sector: Banking & Finance
   - Location: Delhi

2. Show recommendations:
   - ICICI Bank Finance Intern in Delhi
   - Clear eligibility: "Commerce or Business students"
   - Stipend: ₹12,000/month

3. Highlight how skills match
4. Show email with all details

SAY:
"Priya gets opportunities that match her background, with clear eligibility 
criteria. The email serves as a reference she can discuss with her family."
```

### Scenario C: Tribal Area Candidate

```
STORY:
"Arjun is from a tribal area in Madhya Pradesh, interested in 
electrical engineering internships."

DEMONSTRATE:
1. Fill profile:
   - Name: Arjun Patel
   - Education: Diploma Electrical Engineering
   - Skills: Technical Skills, Problem Solving
   - Sector: Power & Energy
   - Location: Bhopal

2. Show perfect match:
   - BHEL Electrical Engineering Intern in Bhopal
   - Duration: 4 months
   - Stipend: ₹12,000/month
   - Eligibility: "Electrical Engineering students"

SAY:
"The system understands diploma students too, not just degree holders. 
It found a government PSU opportunity perfect for Arjun's profile."
```

---

## 🎬 Part 9: Closing & Next Steps

### Final Message

```
SCRIPT:
"This PM Internship Recommendation Engine demonstrates how technology can 
democratize access to opportunities for underserved communities.

KEY ACHIEVEMENTS:
✅ Simple, accessible interface for low digital literacy
✅ AI-powered matching for relevant recommendations
✅ Professional email delivery system
✅ Mobile-first responsive design
✅ Integration with official PM Portal
✅ Production-ready with comprehensive documentation

READY FOR:
✅ Deployment to production
✅ Scaling to thousands of users
✅ Integration with PM Internship database
✅ Extension with more features

The complete codebase includes:
- Python FastAPI backend
- React TypeScript frontend
- Comprehensive documentation
- Deployment guides
- Setup scripts
- Email templates

Everything you need to launch this to help real candidates find real opportunities."

SHOW:
1. Documentation files in folder
2. README.md
3. Setup guides
4. Architecture diagrams

SAY:
"All source code, documentation, and deployment instructions are included. 
You can deploy this to production today and start helping candidates tomorrow."
```

---

## ⏱️ Demo Timing Guide

| Section | Duration | Purpose |
|---------|----------|---------|
| Setup (Part 1) | 5-8 min | One-time configuration |
| User Journey (Part 2) | 5-7 min | Show user experience |
| Email Demo (Part 3) | 5-8 min | **Main feature showcase** |
| Error Handling (Part 4) | 3-5 min | Show robustness |
| Mobile (Part 5) | 3-5 min | Responsive design |
| Technical (Part 6) | 5-7 min | For technical audience |
| Features (Part 7) | 3-5 min | Summary |
| Use Cases (Part 8) | 5-10 min | Real-world scenarios |
| Closing (Part 9) | 2-3 min | Wrap up |

**Total Demo Time:**
- Quick Demo: 15-20 minutes (Parts 1, 2, 3, 9)
- Standard Demo: 30-40 minutes (Parts 1-7, 9)
- Full Demo: 45-60 minutes (All parts)

---

## 📝 Demo Preparation Checklist

### Before Demo:
- [ ] Backend `.env` configured with valid SMTP credentials
- [ ] Both servers tested and working
- [ ] Test email sent successfully
- [ ] Browser cache cleared
- [ ] Browser zoom at 100%
- [ ] Close unnecessary tabs/windows
- [ ] Prepare sample profiles to demonstrate
- [ ] Have backup plan if internet fails

### During Demo:
- [ ] Speak clearly and not too fast
- [ ] Pause after each action
- [ ] Point out UI elements with mouse
- [ ] Scroll slowly to show all content
- [ ] Check email actually received
- [ ] Answer questions as they come
- [ ] Have documentation ready to show

### After Demo:
- [ ] Share documentation links
- [ ] Provide setup guide
- [ ] Offer to help with deployment
- [ ] Collect feedback
- [ ] Follow up with any questions

---

**Pro Tips:**
1. **Use YOUR real email** for demo - shows email actually works
2. **Keep backend terminal visible** - shows it's actually running
3. **Check inbox LIVE** - proves email delivery
4. **Show mobile view** - emphasizes accessibility
5. **Handle errors gracefully** - demonstrates robustness
6. **Tell user stories** - makes it relatable
7. **Show documentation** - proves production-ready

---

**Good luck with your demo! 🎉**
