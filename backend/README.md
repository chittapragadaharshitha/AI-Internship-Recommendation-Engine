# PM Internship Recommendation Engine - Python Backend

## 🐍 Python FastAPI Backend

This is the Python backend for the PM Internship Recommendation Engine. It handles sending email recommendations to users.

## Features

- ✅ FastAPI REST API
- ✅ Email sending via SMTP
- ✅ Beautiful HTML email templates
- ✅ CORS enabled for frontend integration
- ✅ Pydantic validation
- ✅ Error handling

## Setup Instructions

### 1. Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Email (SMTP)

#### Option A: Gmail (Recommended for Testing)

1. Go to your Google Account settings
2. Enable 2-Step Verification
3. Generate an App Password:
   - Google Account > Security > 2-Step Verification > App Passwords
   - Select "Mail" and your device
   - Copy the 16-character password

4. Update `backend/.env`:
```env
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-16-char-app-password
FROM_EMAIL=your-email@gmail.com
```

#### Option B: Other Email Providers

**Outlook/Hotmail:**
```env
SMTP_SERVER=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USERNAME=your-email@outlook.com
SMTP_PASSWORD=your-password
FROM_EMAIL=your-email@outlook.com
```

**Yahoo:**
```env
SMTP_SERVER=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_USERNAME=your-email@yahoo.com
SMTP_PASSWORD=your-app-password
FROM_EMAIL=your-email@yahoo.com
```

**SendGrid (Professional):**
```env
SMTP_SERVER=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USERNAME=apikey
SMTP_PASSWORD=your-sendgrid-api-key
FROM_EMAIL=your-verified-sender@yourdomain.com
```

### 3. Run the Backend Server

```bash
cd backend
python main.py
```

Or using uvicorn directly:
```bash
uvicorn main:app --reload --port 8000
```

The server will start at: **http://localhost:8000**

### 4. Test the API

Visit http://localhost:8000/docs for interactive API documentation (Swagger UI)

## API Endpoints

### GET `/`
Returns API information

### GET `/health`
Health check endpoint

### POST `/api/send-recommendations`
Send internship recommendations to user's email

**Request Body:**
```json
{
  "profile": {
    "name": "John Doe",
    "email": "john@example.com",
    "education": "B.Tech",
    "skills": ["Programming", "Web Development"],
    "sectorInterest": "Information Technology",
    "location": "Bangalore"
  },
  "recommendations": [
    {
      "id": "1",
      "pmSchemeId": "PMIS2024-TCS-BLR-001",
      "title": "Software Development Intern",
      "company": "TCS Limited",
      "sector": "Information Technology",
      "location": "Bangalore",
      "state": "Karnataka",
      "duration": "3 months",
      "stipend": "₹15,000/month",
      "skills": ["Programming", "Web Development"],
      "education": ["B.Tech", "BCA"],
      "description": "Learn software development practices",
      "eligibility": "Engineering students"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Recommendations sent successfully to john@example.com"
}
```

## Email Template

The backend sends beautifully formatted HTML emails with:
- 🎓 Professional header with gradient
- 📋 User profile summary
- 🎯 Personalized recommendations with cards
- 💼 PM Scheme IDs prominently displayed
- 📌 Next steps and application instructions
- 🚀 Direct links to PM Portal

## Troubleshooting

### Error: "Email service not configured"
- Make sure you've set SMTP_USERNAME and SMTP_PASSWORD in `.env`
- Check that the `.env` file is in the `backend/` directory

### Error: "Authentication failed"
- For Gmail: Make sure you're using an App Password, not your regular password
- Enable 2-Step Verification first
- Check that username and password are correct

### Error: "Connection refused"
- Check your internet connection
- Verify SMTP_SERVER and SMTP_PORT are correct
- Some networks block SMTP ports - try a different network

### Emails going to spam
- Add your FROM_EMAIL to recipient's contacts
- For production, use a professional email service (SendGrid, AWS SES)
- Configure SPF and DKIM records for your domain

## Security Notes

- ⚠️ Never commit `.env` file with real credentials
- ⚠️ Use App Passwords, not regular passwords
- ⚠️ For production, use environment variables, not `.env` files
- ⚠️ Consider using professional email services (SendGrid, Mailgun, AWS SES)

## Production Deployment

For production deployment:

1. **Use environment variables** instead of `.env` file
2. **Use professional email service** (SendGrid, AWS SES, Mailgun)
3. **Add rate limiting** to prevent abuse
4. **Enable HTTPS** only
5. **Restrict CORS** to your frontend domain only
6. **Add authentication** if needed

Example with SendGrid:
```python
SMTP_SERVER=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USERNAME=apikey
SMTP_PASSWORD=your_sendgrid_api_key
FROM_EMAIL=noreply@yourdomain.com
```

## Tech Stack

- **FastAPI** - Modern Python web framework
- **Pydantic** - Data validation
- **SMTP** - Email sending
- **Uvicorn** - ASGI server
- **Python 3.8+** - Required

## License

Part of PM Internship Scheme Recommendation Engine
