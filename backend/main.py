from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import List
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="PM Internship Recommendation API")

# CORS middleware to allow frontend to call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response
class Internship(BaseModel):
    id: str
    pmSchemeId: str
    title: str
    company: str
    sector: str
    location: str
    state: str
    duration: str
    stipend: str
    skills: List[str]
    education: List[str]
    description: str
    eligibility: str

class Profile(BaseModel):
    name: str
    email: EmailStr
    education: str
    skills: List[str]
    sectorInterest: str
    location: str

class EmailRequest(BaseModel):
    profile: Profile
    recommendations: List[Internship]

class EmailResponse(BaseModel):
    success: bool
    message: str

# Email configuration from environment variables
SMTP_SERVER = os.getenv("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USERNAME = os.getenv("SMTP_USERNAME", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
FROM_EMAIL = os.getenv("FROM_EMAIL", SMTP_USERNAME)

def create_email_body(profile: Profile, recommendations: List[Internship]) -> str:
    """Create HTML email body with recommendations"""
    
    # Create internship cards HTML
    internships_html = ""
    for index, intern in enumerate(recommendations, 1):
        skills_badges = " ".join([f'<span style="background-color: #e3f2fd; color: #1976d2; padding: 4px 8px; border-radius: 4px; font-size: 12px; display: inline-block; margin: 2px;">{skill}</span>' for skill in intern.skills])
        
        internships_html += f"""
        <div style="border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px; margin-bottom: 20px; background-color: #ffffff;">
            <div style="background-color: #2196f3; color: white; padding: 4px 12px; border-radius: 4px; display: inline-block; font-size: 12px; margin-bottom: 10px;">
                MATCH #{index}
            </div>
            
            <h2 style="color: #1976d2; margin: 10px 0;">{intern.title}</h2>
            
            <div style="background-color: #e3f2fd; padding: 8px 12px; border-radius: 4px; display: inline-block; margin-bottom: 15px;">
                <strong>PM Scheme ID:</strong> {intern.pmSchemeId}
            </div>
            
            <div style="margin: 15px 0;">
                <p style="margin: 5px 0;"><strong>🏢 Company:</strong> {intern.company}</p>
                <p style="margin: 5px 0;"><strong>💼 Sector:</strong> {intern.sector}</p>
                <p style="margin: 5px 0;"><strong>📍 Location:</strong> {intern.location}, {intern.state}</p>
                <p style="margin: 5px 0;"><strong>📅 Duration:</strong> {intern.duration}</p>
                <p style="margin: 5px 0;"><strong>💰 Stipend:</strong> {intern.stipend}</p>
            </div>
            
            <div style="margin: 15px 0;">
                <p style="margin: 5px 0;"><strong>Description:</strong></p>
                <p style="color: #666; margin: 5px 0;">{intern.description}</p>
            </div>
            
            <div style="margin: 15px 0;">
                <p style="margin: 5px 0;"><strong>Skills Required:</strong></p>
                <div style="margin-top: 8px;">
                    {skills_badges}
                </div>
            </div>
            
            <div style="margin: 15px 0;">
                <p style="margin: 5px 0;"><strong>Eligibility:</strong> {intern.eligibility}</p>
            </div>
            
            <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #e0e0e0;">
                <a href="https://pminternship.mca.gov.in/login/" 
                   style="background-color: #2196f3; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: 600;">
                    Apply Now on PM Portal →
                </a>
            </div>
        </div>
        """
    
    # Complete email HTML
    html_body = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
        
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #1976d2 0%, #2196f3 100%); color: white; padding: 30px; border-radius: 8px; margin-bottom: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">🎓 PM Internship Scheme</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px;">Your Personalized Internship Recommendations</p>
        </div>
        
        <!-- Greeting -->
        <div style="background-color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h2 style="color: #1976d2; margin-top: 0;">Hello {profile.name}! 👋</h2>
            <p>Thank you for using the PM Internship Scheme AI-Powered Recommendation Engine.</p>
            <p>Based on your profile, we've found <strong>{len(recommendations)} top internship matches</strong> for you!</p>
        </div>
        
        <!-- Your Profile Summary -->
        <div style="background-color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="color: #1976d2; margin-top: 0;">📋 Your Profile</h3>
            <ul style="list-style: none; padding: 0;">
                <li style="margin: 8px 0;">✓ <strong>Education:</strong> {profile.education}</li>
                <li style="margin: 8px 0;">✓ <strong>Sector Interest:</strong> {profile.sectorInterest}</li>
                <li style="margin: 8px 0;">✓ <strong>Skills:</strong> {", ".join(profile.skills)}</li>
                <li style="margin: 8px 0;">✓ <strong>Preferred Location:</strong> {profile.location}</li>
            </ul>
        </div>
        
        <!-- Recommendations Header -->
        <div style="background-color: #fff3e0; padding: 15px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #ff9800;">
            <h2 style="color: #e65100; margin: 0;">🎯 Your Top {len(recommendations)} Internship Recommendations</h2>
        </div>
        
        <!-- Internship Cards -->
        {internships_html}
        
        <!-- Next Steps -->
        <div style="background-color: #e8f5e9; padding: 20px; border-radius: 8px; margin-top: 30px; border-left: 4px solid #4caf50;">
            <h3 style="color: #2e7d32; margin-top: 0;">📌 Next Steps</h3>
            <ol style="color: #1b5e20; padding-left: 20px;">
                <li style="margin: 8px 0;">Review each recommendation carefully</li>
                <li style="margin: 8px 0;">Note down the PM Scheme ID for internships you're interested in</li>
                <li style="margin: 8px 0;">Visit the PM Internship Portal to apply</li>
                <li style="margin: 8px 0;">Use the PM Scheme ID when submitting your application</li>
            </ol>
            
            <div style="margin-top: 20px; text-align: center;">
                <a href="https://pminternship.mca.gov.in/login/" 
                   style="background-color: #4caf50; color: white; padding: 15px 30px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: 600; font-size: 16px;">
                    🚀 Visit PM Portal to Apply
                </a>
            </div>
        </div>
        
        <!-- Footer -->
        <div style="margin-top: 30px; padding: 20px; text-align: center; color: #666; font-size: 14px; border-top: 2px solid #e0e0e0;">
            <p style="margin: 5px 0;">Best regards,</p>
            <p style="margin: 5px 0; font-weight: 600;">PM Internship Scheme Team</p>
            <p style="margin: 15px 0 5px 0; font-size: 12px;">© 2026 Prime Minister's Internship Scheme</p>
            <p style="margin: 5px 0; font-size: 12px; color: #999;">This email contains your personalized internship recommendations</p>
        </div>
        
    </body>
    </html>
    """
    
    return html_body

def send_email_smtp(to_email: str, subject: str, html_body: str) -> bool:
    """Send email using SMTP"""
    try:
        # Create message
        message = MIMEMultipart("alternative")
        message["Subject"] = subject
        message["From"] = FROM_EMAIL
        message["To"] = to_email
        
        # Add HTML body
        html_part = MIMEText(html_body, "html")
        message.attach(html_part)
        
        # Connect to SMTP server and send
        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
            server.starttls()
            if SMTP_USERNAME and SMTP_PASSWORD:
                server.login(SMTP_USERNAME, SMTP_PASSWORD)
            server.send_message(message)
        
        return True
    except Exception as e:
        print(f"Error sending email: {str(e)}")
        raise e

@app.get("/")
def read_root():
    return {
        "message": "PM Internship Recommendation API",
        "version": "1.0.0",
        "status": "active"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/api/send-recommendations", response_model=EmailResponse)
async def send_recommendations(request: EmailRequest):
    """Send internship recommendations to user's email"""
    
    try:
        # Check if SMTP is configured
        if not SMTP_USERNAME or not SMTP_PASSWORD:
            raise HTTPException(
                status_code=500,
                detail="Email service not configured. Please set SMTP credentials in .env file"
            )
        
        # Create email subject
        subject = f"Your {len(request.recommendations)} PM Internship Scheme Recommendations"
        
        # Create email body
        html_body = create_email_body(request.profile, request.recommendations)
        
        # Send email
        send_email_smtp(request.profile.email, subject, html_body)
        
        return EmailResponse(
            success=True,
            message=f"Recommendations sent successfully to {request.profile.email}"
        )
        
    except HTTPException as he:
        raise he
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to send email: {str(e)}"
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
