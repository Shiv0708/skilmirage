import pandas as pd
import spacy
from typing import List
import os

# Load SpaCy small english model.
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    print("Downloading en_core_web_sm...")
    spacy.cli.download("en_core_web_sm")
    nlp = spacy.load("en_core_web_sm")

def extract_skills_from_text(text: str) -> List[str]:
    """
    Extract technical and soft skills from user write-ups or job descriptions using NLP.
    For this MVP, we match against our mock skills database.
    """
    if not text:
        return []

    doc = nlp(text.lower())
    extracted = set()

    # Load master skills to match against
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    skills_path = os.path.join(base_dir, "data", "skills.csv")
    
    try:
        skills_df = pd.read_csv(skills_path)
        master_skills = skills_df['skill'].str.lower().tolist()
    except FileNotFoundError:
        master_skills = ["python", "excel", "data entry", "machine learning", "sql", "typing", "data science", "communication", "customer service"]

    # Simple matching logic for MVP
    for token in doc.ents:
        if token.text in master_skills:
            extracted.add(token.text.title())
            
    for chunk in doc.noun_chunks:
       if chunk.text in master_skills:
           extracted.add(chunk.text.title())
           
    for word in text.replace(",", " ").split():
        if word.lower() in master_skills:
            extracted.add(word.title())

    return list(extracted)
