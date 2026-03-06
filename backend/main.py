from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import os

from scraper import get_latest_market_data
from risk_model import calculate_ai_risk_score
from skill_extractor import extract_skills_from_text
from recommendation_engine import recommend_courses

app = FastAPI(title="Skills Mirage API", version="1.0.0")

# Allow React frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For Hackathon MVP
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class WorkerProfile(BaseModel):
    job_title: str
    city: str
    experience: int
    write_up: str

@app.get("/")
def read_root():
    return {"message": "Welcome to Skills Mirage API"}

@app.get("/api/dashboard-data")
def get_dashboard_data(refresh: bool = False):
    """
    Returns aggregated data for all 3 dashboard tabs based on live scraped jobs.
    """
    market_data = get_latest_market_data(force_refresh=refresh)
    jobs_list = market_data.get("data", [])
    
    if not jobs_list:
        return {"tabA": {}, "tabB": {}, "tabC": {}}

    # Convert to DataFrame for easier aggregation
    df = pd.DataFrame(jobs_list)

    # --- TAB A: Hiring Trends ---
    # 1. Active Tech & Core Jobs by City
    city_counts = df['city'].value_counts().reset_index()
    city_counts.columns = ['name', 'value']
    cityData = city_counts.to_dict('records') # All cities for heatmap

    # 2. Top Job Roles
    role_counts = df['job_title'].value_counts().reset_index()
    role_counts.columns = ['name', 'value']
    roleData = role_counts.head(10).to_dict('records')

    # 3. Top Hiring Companies
    company_counts = df['company'].value_counts().reset_index()
    company_counts.columns = ['name', 'value']
    companyData = company_counts.head(10).to_dict('records')

    # --- TAB B: Skills Intelligence ---
    skill_counts = {}
    total_jobs_with_skills = 0
    for desc in df['description'].dropna():
        extracted = extract_skills_from_text(desc)
        if extracted:
             total_jobs_with_skills += 1
        for skill in extracted:
            skill_counts[skill] = skill_counts.get(skill, 0) + 1

    skillsData = []
    # Sort skills by occurrence
    sorted_skills = sorted(skill_counts.items(), key=lambda x: x[1], reverse=True)
    
    # Calculate a simplified demand score (0-100 based on frequency relative to max)
    max_freq = sorted_skills[0][1] if sorted_skills else 1
    
    for skill, count in sorted_skills[:30]: # Top 30 skills
        demand_score = int((count / max_freq) * 100)
        
        # Mocking rising/stable/declining status for MVP since we don't have historical data yet
        if demand_score >= 70:
             status = 'Rising'
             color = '#10b981'
        elif demand_score >= 40:
             status = 'Stable'
             color = '#f59e0b'
        else:
             status = 'Declining'
             color = '#ef4444'

        skillsData.append({
            "skill": skill,
            "demand": demand_score,
            "status": status,
            "color": color
        })

    # --- TAB C: AI Vulnerability Index ---
    riskData = []
    # Group by job role and average risk
    for role, group in df.groupby('job_title'):
        if len(group) < 2: continue # Filter rare roles
        
        # Aggregate skills for this role
        role_skills = set()
        for desc in group['description'].dropna():
             role_skills.update(extract_skills_from_text(desc))
        
        risk_result = calculate_ai_risk_score(role, list(role_skills))
        riskData.append({
            "job": role,
            "risk": risk_result['risk_score']
        })

    # Sort risk high to low and take top 15
    riskData.sort(key=lambda x: x['risk'], reverse=True)
    riskData = riskData[:15]

    return {
        "source": market_data.get("source"),
        "last_updated": market_data.get("last_updated"),
        "total_analyzed": len(jobs_list),
        "tabA": {
            "cityData": cityData,
            "roleData": roleData,
            "companyData": companyData
        },
        "tabB": {
            "skillsData": skillsData
        },
        "tabC": {
            "riskData": riskData
        }
    }

@app.post("/api/analyze-worker")
def analyze_worker(profile: WorkerProfile):
    """
    Main Intelligence Engine Endpoint.
    1. Extracts skills from user write-up
    2. Calculates AI risk score based on role & skills
    3. Recommends courses
    """
    # 1. NLP Skill Extraction
    extracted_skills = extract_skills_from_text(profile.write_up)
    
    # 2. Risk Calculation
    risk_assessment = calculate_ai_risk_score(profile.job_title, extracted_skills)
    
    # 3. Course Recommendations
    courses = recommend_courses(extracted_skills, profile.job_title)
    
    # 4. Generate a Transition Path string
    # E.g Data Entry -> Data Analyst
    target_role = "Data Analyst / Operations Engineer" if risk_assessment['risk_score'] > 60 else "Senior " + profile.job_title
    transition_path = f"{profile.job_title} → {target_role}"
    
    return {
        "extracted_skills": extracted_skills,
        "risk_assessment": risk_assessment,
        "recommended_courses": courses,
        "transition_path": transition_path,
        "market_demand_summary": {
            "demand": "Low (-15% YoY)" if risk_assessment['risk_score'] > 60 else "High (+20% YoY)",
            "insight": "The market is shifting towards technical and analytical skills."
        }
    }

class ChatMessage(BaseModel):
    message: str

@app.post("/api/chat")
def chat(payload: ChatMessage):
    """
    Mock AI Chatbot logic.
    For Hackathon speed, returning hardcoded intelligent responses based on keywords.
    In prod: Connect to OpenAI API.
    """
    msg = payload.message.lower()
    
    if "safe" in msg or "risk" in msg:
        reply = "Based on market data, roles involving routine manual tasks have high automation risk. I recommend analyzing your exact skills in the 'Worker Engine' tab and pivoting to roles like Business Operations or Data Analysis."
    elif "transition" in msg or "learn" in msg or "skills" in msg:
         reply = "Based on live market trends, Python, Cloud infrastructure, AI tools, and SQL are highly demanded. Check our reskilling paths and trying courses from NPTEL or SWAYAM."
    elif "hello" in msg or "hi" in msg:
        reply = "Hello! I am your AI Career Advisor. Ask me things like: 'Is my job safe from AI?' or 'What skills should I learn?'"
    else:
        reply = "That's a great question. Based on current workforce intelligence, continuous learning in data literacy and AI tools is the best approach to ensure career longevity. Can I help you analyze a specific job role?"
        
    return {"reply": reply}

# Run via: uvicorn main:app --reload
