from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import List, Optional
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="PM Internship Recommendation API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─── Internship Data ───────────────────────────────────────────────────────────

internships_db = [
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
        "skills": ["Programming", "Web Development", "Problem Solving"],
        "education": ["B.Tech", "BCA", "MCA", "BSc Computer Science"],
        "description": "Learn software development practices and work on real projects",
        "eligibility": "Engineering or Computer Science students",
    },
    {
        "id": "2",
        "pmSchemeId": "PMIS2024-REL-MUM-002",
        "title": "Digital Marketing Intern",
        "company": "Reliance Industries",
        "sector": "Marketing",
        "location": "Mumbai",
        "state": "Maharashtra",
        "duration": "2 months",
        "stipend": "₹10,000/month",
        "skills": ["Social Media", "Communication", "Content Writing"],
        "education": ["Any Degree", "BA", "BCom", "BBA"],
        "description": "Support digital marketing campaigns and social media strategy",
        "eligibility": "Any graduate with interest in marketing",
    },
    {
        "id": "3",
        "pmSchemeId": "PMIS2024-MAH-PUN-003",
        "title": "Manufacturing Engineering Intern",
        "company": "Mahindra & Mahindra",
        "sector": "Manufacturing",
        "location": "Pune",
        "state": "Maharashtra",
        "duration": "4 months",
        "stipend": "₹12,000/month",
        "skills": ["Engineering", "Technical Skills", "Quality Control"],
        "education": ["B.Tech", "Diploma Engineering", "Mechanical Engineering"],
        "description": "Hands-on experience in manufacturing processes and quality management",
        "eligibility": "Engineering students - Mechanical/Production",
    },
    {
        "id": "4",
        "pmSchemeId": "PMIS2024-ICI-DEL-004",
        "title": "Finance & Accounting Intern",
        "company": "ICICI Bank",
        "sector": "Banking & Finance",
        "location": "Delhi",
        "state": "Delhi",
        "duration": "3 months",
        "stipend": "₹12,000/month",
        "skills": ["Accounting", "Excel", "Financial Analysis"],
        "education": ["BCom", "BBA", "CA", "MBA"],
        "description": "Learn banking operations and financial analysis",
        "eligibility": "Commerce or Business students",
    },
    {
        "id": "5",
        "pmSchemeId": "PMIS2024-IFF-LKO-005",
        "title": "Agriculture Technology Intern",
        "company": "IFFCO",
        "sector": "Agriculture",
        "location": "Lucknow",
        "state": "Uttar Pradesh",
        "duration": "3 months",
        "stipend": "₹8,000/month",
        "skills": ["Agriculture", "Technology", "Research"],
        "education": ["BSc Agriculture", "B.Tech Agriculture", "Any Science Degree"],
        "description": "Work on modern farming techniques and agri-tech solutions",
        "eligibility": "Agriculture or Science background students",
    },
    {
        "id": "6",
        "pmSchemeId": "PMIS2024-APO-CHE-006",
        "title": "Healthcare Assistant Intern",
        "company": "Apollo Hospitals",
        "sector": "Healthcare",
        "location": "Chennai",
        "state": "Tamil Nadu",
        "duration": "2 months",
        "stipend": "₹10,000/month",
        "skills": ["Healthcare", "Communication", "Patient Care"],
        "education": ["Any Degree", "Nursing", "Medical", "Life Sciences"],
        "description": "Support healthcare services and patient management",
        "eligibility": "Any graduate with interest in healthcare",
    },
    {
        "id": "7",
        "pmSchemeId": "PMIS2024-WIP-HYD-007",
        "title": "Data Analytics Intern",
        "company": "Wipro Limited",
        "sector": "Information Technology",
        "location": "Hyderabad",
        "state": "Telangana",
        "duration": "3 months",
        "stipend": "₹14,000/month",
        "skills": ["Data Analysis", "Excel", "Statistics", "Programming"],
        "education": ["B.Tech", "BCA", "BSc", "Statistics"],
        "description": "Analyze data and create reports to support business decisions",
        "eligibility": "Students with analytical and technical skills",
    },
    {
        "id": "8",
        "pmSchemeId": "PMIS2024-OGI-MUM-008",
        "title": "Graphic Design Intern",
        "company": "Ogilvy India",
        "sector": "Creative & Design",
        "location": "Mumbai",
        "state": "Maharashtra",
        "duration": "2 months",
        "stipend": "₹9,000/month",
        "skills": ["Design", "Creativity", "Software Skills"],
        "education": ["Any Degree", "Fine Arts", "Design", "Multimedia"],
        "description": "Create visual content for marketing and branding campaigns",
        "eligibility": "Creative students with design interest",
    },
    {
        "id": "9",
        "pmSchemeId": "PMIS2024-AMZ-BLR-009",
        "title": "Customer Service Intern",
        "company": "Amazon India",
        "sector": "E-commerce",
        "location": "Bangalore",
        "state": "Karnataka",
        "duration": "2 months",
        "stipend": "₹11,000/month",
        "skills": ["Communication", "Problem Solving", "Customer Support"],
        "education": ["Any Degree"],
        "description": "Handle customer queries and provide excellent service",
        "eligibility": "Good communication skills required",
    },
    {
        "id": "10",
        "pmSchemeId": "PMIS2024-LNT-AHM-010",
        "title": "Civil Engineering Intern",
        "company": "L&T Construction",
        "sector": "Construction",
        "location": "Ahmedabad",
        "state": "Gujarat",
        "duration": "4 months",
        "stipend": "₹13,000/month",
        "skills": ["Engineering", "Site Management", "Technical Drawing"],
        "education": ["B.Tech Civil", "Diploma Civil Engineering"],
        "description": "Site experience in construction projects and project management",
        "eligibility": "Civil Engineering students",
    },
    {
        "id": "11",
        "pmSchemeId": "PMIS2024-TIM-DEL-011",
        "title": "Content Writing Intern",
        "company": "Times Internet",
        "sector": "Media & Journalism",
        "location": "Delhi",
        "state": "Delhi",
        "duration": "2 months",
        "stipend": "₹8,000/month",
        "skills": ["Writing", "Research", "Communication"],
        "education": ["Any Degree", "BA", "Mass Communication", "Journalism"],
        "description": "Write articles and content for digital platforms",
        "eligibility": "Good writing and language skills",
    },
    {
        "id": "12",
        "pmSchemeId": "PMIS2024-RET-JAI-012",
        "title": "Retail Management Intern",
        "company": "Reliance Retail",
        "sector": "Retail",
        "location": "Jaipur",
        "state": "Rajasthan",
        "duration": "3 months",
        "stipend": "₹10,000/month",
        "skills": ["Management", "Customer Service", "Sales"],
        "education": ["Any Degree", "BCom", "BBA"],
        "description": "Learn retail operations and store management",
        "eligibility": "Any graduate interested in retail",
    },
    {
        "id": "13",
        "pmSchemeId": "PMIS2024-PAY-NOI-013",
        "title": "Mobile App Development Intern",
        "company": "Paytm",
        "sector": "Information Technology",
        "location": "Noida",
        "state": "Uttar Pradesh",
        "duration": "3 months",
        "stipend": "₹16,000/month",
        "skills": ["Programming", "Mobile Development", "Problem Solving"],
        "education": ["B.Tech", "BCA", "MCA"],
        "description": "Develop and test mobile applications",
        "eligibility": "Computer Science or IT students",
    },
    {
        "id": "14",
        "pmSchemeId": "PMIS2024-INF-PUN-014",
        "title": "Human Resources Intern",
        "company": "Infosys",
        "sector": "Human Resources",
        "location": "Pune",
        "state": "Maharashtra",
        "duration": "2 months",
        "stipend": "₹10,000/month",
        "skills": ["Communication", "Management", "Coordination"],
        "education": ["Any Degree", "MBA HR", "BBA"],
        "description": "Support recruitment, training and employee engagement activities",
        "eligibility": "Any graduate with people skills",
    },
    {
        "id": "15",
        "pmSchemeId": "PMIS2024-TER-DEL-015",
        "title": "Environmental Science Intern",
        "company": "TERI",
        "sector": "Environment",
        "location": "Delhi",
        "state": "Delhi",
        "duration": "3 months",
        "stipend": "₹7,000/month",
        "skills": ["Research", "Environment", "Data Collection"],
        "education": ["BSc Environmental Science", "Any Science Degree"],
        "description": "Research on environmental issues and sustainability",
        "eligibility": "Science students with environmental interest",
    },
    {
        "id": "16",
        "pmSchemeId": "PMIS2024-BHE-BHO-016",
        "title": "Electrical Engineering Intern",
        "company": "BHEL",
        "sector": "Power & Energy",
        "location": "Bhopal",
        "state": "Madhya Pradesh",
        "duration": "4 months",
        "stipend": "₹12,000/month",
        "skills": ["Engineering", "Technical Skills", "Problem Solving"],
        "education": ["B.Tech Electrical", "Diploma Electrical Engineering"],
        "description": "Hands-on experience in power generation and electrical systems",
        "eligibility": "Electrical Engineering students",
    },
    {
        "id": "17",
        "pmSchemeId": "PMIS2024-BYJ-BLR-017",
        "title": "Teaching Assistant Intern",
        "company": "BYJU'S",
        "sector": "Education",
        "location": "Bangalore",
        "state": "Karnataka",
        "duration": "2 months",
        "stipend": "₹9,000/month",
        "skills": ["Teaching", "Communication", "Subject Knowledge"],
        "education": ["Any Degree", "B.Ed", "BSc", "BA"],
        "description": "Support online teaching and content development",
        "eligibility": "Good academic record and communication skills",
    },
    {
        "id": "18",
        "pmSchemeId": "PMIS2024-TAJ-GOA-018",
        "title": "Tourism & Hospitality Intern",
        "company": "Taj Hotels",
        "sector": "Hospitality",
        "location": "Goa",
        "state": "Goa",
        "duration": "3 months",
        "stipend": "₹8,000/month",
        "skills": ["Customer Service", "Communication", "Management"],
        "education": ["Any Degree", "Hotel Management", "Tourism"],
        "description": "Experience in hotel operations and guest services",
        "eligibility": "Any graduate with hospitality interest",
    },
    {
        "id": "19",
        "pmSchemeId": "PMIS2024-CYR-MUM-019",
        "title": "Legal Research Intern",
        "company": "Cyril Amarchand Mangaldas",
        "sector": "Legal",
        "location": "Mumbai",
        "state": "Maharashtra",
        "duration": "2 months",
        "stipend": "₹12,000/month",
        "skills": ["Research", "Writing", "Legal Knowledge"],
        "education": ["LLB", "BA LLB", "Law"],
        "description": "Support legal research and documentation",
        "eligibility": "Law students only",
    },
    {
        "id": "20",
        "pmSchemeId": "PMIS2024-FLP-KOL-020",
        "title": "Supply Chain Intern",
        "company": "Flipkart",
        "sector": "Logistics",
        "location": "Kolkata",
        "state": "West Bengal",
        "duration": "3 months",
        "stipend": "₹11,000/month",
        "skills": ["Management", "Problem Solving", "Coordination"],
        "education": ["Any Degree", "BCom", "BBA", "B.Tech"],
        "description": "Learn supply chain and logistics operations",
        "eligibility": "Any graduate with analytical skills",
    },
]


# ─── Pydantic Models ───────────────────────────────────────────────────────────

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


class CandidateProfile(BaseModel):
    name: str
    email: EmailStr
    education: str
    skills: List[str]
    sectorInterest: str
    location: str


class RecommendationResponse(BaseModel):
    recommendations: List[Internship]
    scores: List[dict]


class EmailRequest(BaseModel):
    profile: CandidateProfile
    recommendations: List[Internship]


class EmailResponse(BaseModel):
    success: bool
    message: str


# ─── Recommendation Engine (Python) ───────────────────────────────────────────

def calculate_match_score(candidate: CandidateProfile, internship: dict) -> dict:
    """Calculate match score between candidate profile and internship."""
    score = 0
    breakdown = {}

    # Education match (30 points)
    edu_score = 0
    if "Any Degree" in internship["education"]:
        edu_score = 20
    else:
        for edu in internship["education"]:
            if (candidate.education.lower() in edu.lower()
                    or edu.lower() in candidate.education.lower()):
                edu_score = 30
                break
    score += edu_score
    breakdown["education"] = edu_score

    # Skills match (40 points)
    matching_skills = []
    for candidate_skill in candidate.skills:
        for internship_skill in internship["skills"]:
            if (internship_skill.lower() in candidate_skill.lower()
                    or candidate_skill.lower() in internship_skill.lower()):
                matching_skills.append(candidate_skill)
                break
    skills_score = min(len(matching_skills) * 13, 40)
    score += skills_score
    breakdown["skills"] = skills_score
    breakdown["matching_skills"] = matching_skills

    # Sector interest match (20 points)
    sector_score = 0
    if (internship["sector"].lower() in candidate.sectorInterest.lower()
            or candidate.sectorInterest.lower() in internship["sector"].lower()):
        sector_score = 20
    score += sector_score
    breakdown["sector"] = sector_score

    # Location match (10 points)
    location_score = 0
    if candidate.location == "Any Location":
        location_score = 5
    elif (internship["state"].lower() == candidate.location.lower()
          or candidate.location.lower() in internship["location"].lower()):
        location_score = 10
    score += location_score
    breakdown["location"] = location_score

    breakdown["total"] = score
    return breakdown


def get_recommendations(candidate: CandidateProfile, top_n: int = 5) -> RecommendationResponse:
    """Get top N internship recommendations for a candidate."""
    scored = []
    for internship in internships_db:
        breakdown = calculate_match_score(candidate, internship)
        scored.append((internship, breakdown))

    scored.sort(key=lambda x: x[1]["total"], reverse=True)
    top = scored[:top_n]

    recommendations = [Internship(**item[0]) for item in top]
    scores = [item[1] for item in top]

    return RecommendationResponse(recommendations=recommendations, scores=scores)


# ─── API Endpoints ─────────────────────────────────────────────────────────────

@app.get("/")
def read_root():
    return {
        "message": "PM Internship Recommendation API",
        "version": "2.0.0",
        "status": "active",
        "engine": "python",
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.post("/api/recommendations", response_model=RecommendationResponse)
async def recommend(profile: CandidateProfile):
    """Get AI-powered internship recommendations based on candidate profile."""
    return get_recommendations(profile)


@app.get("/api/internships")
async def list_internships():
    """Return all available internships."""
    return internships_db


@app.get("/api/sectors")
async def list_sectors():
    """Return unique sectors."""
    sectors = sorted(set(i["sector"] for i in internships_db))
    return sectors


@app.get("/api/states")
async def list_states():
    """Return unique states."""
    states = sorted(set(i["state"] for i in internships_db))
    return states


# ─── Email Endpoint ────────────────────────────────────────────────────────────

SMTP_SERVER = os.getenv("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USERNAME = os.getenv("SMTP_USERNAME", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
FROM_EMAIL = os.getenv("FROM_EMAIL", SMTP_USERNAME)


def create_email_body(profile: CandidateProfile, recommendations: List[Internship]) -> str:
    """Create HTML email body with recommendations."""
    internships_html = ""
    for index, intern in enumerate(recommendations, 1):
        skills_badges = " ".join(
            f'<span style="background-color: #e3f2fd; color: #1976d2; padding: 4px 8px; '
            f'border-radius: 4px; font-size: 12px; display: inline-block; margin: 2px;">'
            f'{skill}</span>'
            for skill in intern.skills
        )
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
                <p style="margin: 5px 0;"><strong>Company:</strong> {intern.company}</p>
                <p style="margin: 5px 0;"><strong>Sector:</strong> {intern.sector}</p>
                <p style="margin: 5px 0;"><strong>Location:</strong> {intern.location}, {intern.state}</p>
                <p style="margin: 5px 0;"><strong>Duration:</strong> {intern.duration}</p>
                <p style="margin: 5px 0;"><strong>Stipend:</strong> {intern.stipend}</p>
            </div>
            <div style="margin: 15px 0;">
                <p><strong>Skills:</strong></p>
                <div style="margin-top: 8px;">{skills_badges}</div>
            </div>
            <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #e0e0e0;">
                <a href="https://pminternship.mca.gov.in/login/"
                   style="background-color: #2196f3; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: 600;">
                    Apply Now on PM Portal
                </a>
            </div>
        </div>
        """

    html_body = f"""
    <!DOCTYPE html>
    <html>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
        <div style="background: linear-gradient(135deg, #1976d2 0%, #2196f3 100%); color: white; padding: 30px; border-radius: 8px; margin-bottom: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">PM Internship Scheme</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px;">Your Personalized Internship Recommendations</p>
        </div>
        <div style="background-color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h2 style="color: #1976d2; margin-top: 0;">Hello {profile.name}!</h2>
            <p>Based on your profile, we found <strong>{len(recommendations)} top internship matches</strong> for you.</p>
        </div>
        {internships_html}
        <div style="margin-top: 30px; padding: 20px; text-align: center; color: #666; font-size: 14px;">
            <p>PM Internship Scheme Team</p>
        </div>
    </body>
    </html>
    """
    return html_body


@app.post("/api/send-recommendations", response_model=EmailResponse)
async def send_recommendations(request: EmailRequest):
    """Send internship recommendations to user's email."""
    if not SMTP_USERNAME or not SMTP_PASSWORD:
        raise HTTPException(
            status_code=500,
            detail="Email service not configured. Set SMTP credentials in .env file.",
        )

    try:
        subject = f"Your {len(request.recommendations)} PM Internship Scheme Recommendations"
        html_body = create_email_body(request.profile, request.recommendations)

        message = MIMEMultipart("alternative")
        message["Subject"] = subject
        message["From"] = FROM_EMAIL
        message["To"] = request.profile.email

        message.attach(MIMEText(html_body, "html"))

        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
            server.starttls()
            if SMTP_USERNAME and SMTP_PASSWORD:
                server.login(SMTP_USERNAME, SMTP_PASSWORD)
            server.send_message(message)

        return EmailResponse(
            success=True,
            message=f"Recommendations sent successfully to {request.profile.email}",
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to send email: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
