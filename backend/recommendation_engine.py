import pandas as pd
import os

def recommend_courses(skills: list, target_role: str) -> list:
    """
    Recommend a week-by-week reskilling path based on extracted skills and target role.
    """
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    courses_path = os.path.join(base_dir, "data", "courses.csv")
    
    try:
        courses_df = pd.read_csv(courses_path)
    except FileNotFoundError:
        return []
        
    recommendations = []
    
    # Simple logic: If they don't have Python/SQL, prioritize those for Tech transitions.
    needs_python = "Python" not in skills and any(term in target_role.lower() for term in ["data", "engineer", "software"])
    needs_sql = "SQL" not in skills and any(term in target_role.lower() for term in ["data", "analyst"])
    
    for _, row in courses_df.iterrows():
        if needs_python and "Python" in row['skills_covered']:
            recommendations.append(row.to_dict())
        elif needs_sql and "SQL" in row['skills_covered']:
            recommendations.append(row.to_dict())
        elif "Visualization" in row['skills_covered']: # Default add
            recommendations.append(row.to_dict())
            
    # Ensure unique
    unique_recs = []
    seen = set()
    for rec in recommendations:
        if rec['course_name'] not in seen:
            unique_recs.append(rec)
            seen.add(rec['course_name'])
            
    if not unique_recs and not courses_df.empty:
        # Fallback randomize
        unique_recs = courses_df.head(3).to_dict('records')
        
    return unique_recs
