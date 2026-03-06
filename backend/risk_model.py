import pandas as pd
import os

def calculate_ai_risk_score(job_title: str, skills: list) -> dict:
    """
    Calculate an AI automation risk score for a given job and skill set.
    """
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    jobs_path = os.path.join(base_dir, "data", "jobs.csv")
    
    score = 50 # Base neutral score
    
    # 1. Base Role Risk
    low_risk_roles = ["data scientist", "engineer", "software", "manager", "director"]
    high_risk_roles = ["data entry", "support", "clerk", "typist", "admin"]
    
    job_lower = job_title.lower()
    
    if any(role in job_lower for role in high_risk_roles):
        score += 25
    elif any(role in job_lower for role in low_risk_roles):
        score -= 20
        
    # 2. Skills Risk Modifier
    if skills:
        high_demand_skills = ["python", "machine learning", "data science", "sql"]
        low_demand_skills = ["typing", "data entry"]
        
        for skill in skills:
            if skill.lower() in high_demand_skills:
                score -= 10
            elif skill.lower() in low_demand_skills:
                score += 10
                
    # Normalize
    score = max(0, min(100, score))
    
    analysis = "Your role involves high repetition and routine tasks which are heavily targeted by AI/RPA." if score > 60 else "Your role requires complex decision making and specialized skills, giving it lower automation risk."
    
    return {
        "risk_score": score,
        "risk_level": "High" if score > 70 else "Medium" if score > 40 else "Low",
        "analysis": analysis
    }
