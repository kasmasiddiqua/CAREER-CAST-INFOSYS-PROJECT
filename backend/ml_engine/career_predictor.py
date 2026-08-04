import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.feature_extraction.text import CountVectorizer

# Definitive list of career paths and skill benchmarks
CAREER_DATABASE = {
    "Full Stack Web Developer": [
        "html", "css", "javascript", "react", "node.js", "express", "mongodb", "postgresql", 
        "git", "rest api", "typescript", "tailwind css", "next.js", "docker"
    ],
    "Data Scientist": [
        "python", "r", "sql", "pandas", "numpy", "scikit-learn", "tensorflow", "pytorch", 
        "data visualization", "statistics", "machine learning", "deep learning", "tableau", "jupyter"
    ],
    "AI / Machine Learning Engineer": [
        "python", "c++", "tensorflow", "pytorch", "deep learning", "nlp", "computer vision", 
        "scikit-learn", "numpy", "pandas", "mlops", "docker", "cuda", "onnx"
    ],
    "Cloud Architecture & DevOps Engineer": [
        "aws", "azure", "docker", "kubernetes", "terraform", "ansible", "linux", "bash", 
        "ci/cd", "jenkins", "python", "networking", "cloud security", "git"
    ],
    "Cybersecurity Analyst": [
        "linux", "networking", "python", "siem", "wireshark", "ethical hacking", 
        "cryptography", "firewalls", "penetration testing", "incident response", "cissp", "soc"
    ],
    "Mobile App Developer": [
        "flutter", "dart", "react native", "swift", "kotlin", "java", "ios", "android", 
        "firebase", "rest api", "git", "mobile ui/ux", "sqlite"
    ],
    "UI / UX Designer": [
        "figma", "adobe xd", "wireframing", "prototyping", "user research", "usability testing", 
        "design systems", "html", "css", "information architecture", "design thinking"
    ],
    "Data Engineer": [
        "python", "sql", "apache spark", "hadoop", "kafka", "airflow", "snowflake", 
        "bigquery", "etl", "data warehousing", "aws", "docker"
    ],
    "Product Manager": [
        "agile", "scrum", "jira", "product roadmap", "market research", "data analytics", 
        "user stories", "kpi tracking", "communication", "stakeholder management", "wireframing"
    ],
    "Backend Engineer": [
        "python", "java", "c#", "go", "node.js", "postgresql", "mysql", "redis", 
        "microservices", "docker", "rest api", "grpc", "git"
    ]
}

class CareerPredictor:
    def __init__(self):
        self.vectorizer = CountVectorizer(binary=True, lowercase=True)
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.careers = list(CAREER_DATABASE.keys())
        self._train_dummy_model()

    def _train_dummy_model(self):
        # Create training synthetic samples based on skill combinations
        X_texts = []
        y_labels = []
        
        for career, skills in CAREER_DATABASE.items():
            # Sample with full skill set
            X_texts.append(" ".join(skills))
            y_labels.append(career)
            
            # Synthetic subset samples for training robustness
            for i in range(5):
                subset = np.random.choice(skills, size=max(3, len(skills) - i*2), replace=False)
                X_texts.append(" ".join(subset))
                y_labels.append(career)
        
        X_vec = self.vectorizer.fit_transform(X_texts)
        self.model.fit(X_vec, y_labels)

    def predict_career(self, user_skills: list):
        """
        Takes a list of user skills and returns top 3 best fitting career paths with match probabilities.
        """
        if not user_skills:
            # Fallback default recommendations if no skills provided
            return [
                {"role": "Full Stack Web Developer", "probability": 85.0, "match_level": "High"},
                {"role": "Data Scientist", "probability": 75.0, "match_level": "Medium"},
                {"role": "Cloud Architecture & DevOps Engineer", "probability": 65.0, "match_level": "Medium"}
            ]

        user_text = " ".join([s.lower().strip() for s in user_skills])
        user_vec = self.vectorizer.transform([user_text])
        
        # Get prediction probabilities
        probs = self.model.predict_proba(user_vec)[0]
        classes = self.model.classes_

        # Direct skill overlap calculation for boost
        match_scores = []
        user_skill_set = set([s.lower().strip() for s in user_skills])
        
        for idx, role in enumerate(classes):
            role_skills = set(CAREER_DATABASE.get(role, []))
            overlap = len(user_skill_set.intersection(role_skills))
            total_req = max(1, len(role_skills))
            overlap_pct = (overlap / total_req) * 100
            
            # Combine ML model probability with direct overlap score
            combined_score = round(0.5 * (probs[idx] * 100) + 0.5 * overlap_pct, 1)
            
            # Ensure reasonable non-zero display score
            final_score = min(98.5, max(combined_score, overlap_pct * 1.2, 35.0 if overlap > 0 else 15.0))
            
            match_level = "High" if final_score >= 70 else ("Medium" if final_score >= 45 else "Low")
            match_scores.append({
                "role": role,
                "probability": round(final_score, 1),
                "match_level": match_level,
                "matching_skills_count": overlap,
                "required_skills_count": len(role_skills)
            })

        # Sort descending by score
        match_scores.sort(key=lambda x: x["probability"], reverse=True)
        return match_scores[:4]

predictor = CareerPredictor()
