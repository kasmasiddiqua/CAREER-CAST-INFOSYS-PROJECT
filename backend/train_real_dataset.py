"""
Career Cast - Real-World Dataset Training Pipeline
=================================================
This script demonstrates how to train the AI model on real employee datasets 
(e.g., Kaggle Employee Skill Datasets, LinkedIn Resumes, or HR analytics CSVs).

Steps included:
1. Load employee CSV dataset.
2. Clean and vectorize skill text features using CountVectorizer / TF-IDF.
3. Train Random Forest / XGBoost Classifier to map employee skills -> Job Title.
4. Evaluate with Confusion Matrix & Classification Report.
5. Save trained model to disk (.pkl) for live inference.
"""

import pandas as pd
import numpy as np
import pickle
import os
import sys

# Ensure UTF-8 output encoding for Windows terminal
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.metrics import classification_report, accuracy_score

def train_on_employee_csv(csv_path: str):
    print(f"[+] Loading dataset from: {csv_path}")
    
    # 1. Load Data
    if not os.path.exists(csv_path):
        print("⚠️ File not found! Generating sample employee CSV for demonstration...")
        df = generate_sample_employee_dataset()
    else:
        df = pd.read_csv(csv_path)

    print(f"✅ Loaded {len(df)} employee records.")
    print("Dataset Columns:", df.columns.tolist())

    # Ensure required columns exist
    # Expected columns: 'skills' (comma/space separated text) and 'job_title' (target label)
    if 'skills' not in df.columns or 'job_title' not in df.columns:
        raise ValueError("CSV must contain 'skills' and 'job_title' columns.")

    # 2. Preprocessing & Feature Extraction
    X_raw = df['skills'].astype(str).str.lower()
    y = df['job_title']

    vectorizer = CountVectorizer(binary=True, stop_words='english', max_features=500)
    X_vectorized = vectorizer.fit_transform(X_raw)

    # 3. Train-Test Split (80% Train, 20% Test)
    X_train, X_test, y_train, y_test = train_test_split(X_vectorized, y, test_size=0.2, random_state=42, stratify=y)

    # 4. Model Training (Random Forest Classifier)
    print("🤖 Training Random Forest Classifier on Real Dataset...")
    classifier = RandomForestClassifier(n_estimators=150, max_depth=15, random_state=42)
    classifier.fit(X_train, y_train)

    # 5. Model Evaluation
    y_pred = classifier.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"\n🎯 Model Accuracy on Test Set: {accuracy * 100:.2f}%")
    print("\nDetailed Performance Report:")
    print(classification_report(y_test, y_pred))

    # 6. Save Model Artifacts
    model_dir = os.path.join(os.path.dirname(__file__), "ml_engine")
    os.makedirs(model_dir, exist_ok=True)
    
    with open(os.path.join(model_dir, "vectorizer.pkl"), "wb") as f:
        pickle.dump(vectorizer, f)
        
    with open(os.path.join(model_dir, "career_model.pkl"), "wb") as f:
        pickle.dump(classifier, f)

    print(f"💾 Model saved successfully to: {os.path.join(model_dir, 'career_model.pkl')}")

def generate_sample_employee_dataset():
    """Generates synthetic employee data matching Kaggle HR dataset schemas."""
    data = []
    roles = {
        "Full Stack Web Developer": ["react, javascript, node.js, html, css, express, mongodb, sql, git",
                                     "react, typescript, next.js, tailwind css, postgresql, rest api",
                                     "vue, javascript, node.js, mysql, docker, git"],
        "Data Scientist": ["python, pandas, numpy, scikit-learn, r, sql, statistics, tableau",
                           "python, tensorflow, pytorch, machine learning, deep learning, pandas",
                           "r, sql, data visualization, stats, pandas, jupyter, excel"],
        "DevOps & Cloud Engineer": ["aws, docker, kubernetes, terraform, linux, bash, ci/cd, jenkins",
                                    "azure, docker, ansible, python, networking, linux, git",
                                    "aws, cloud security, bash, terraform, python, kubernetes"],
        "Cybersecurity Analyst": ["linux, networking, python, siem, wireshark, ethical hacking, firewalls",
                                  "cissp, incident response, penetration testing, soc, python, linux"],
        "UI / UX Designer": ["figma, adobe xd, wireframing, prototyping, user research, html, css",
                             "figma, design systems, usability testing, information architecture"]
    }
    
    for role, skill_sets in roles.items():
        for skills in skill_sets * 20: # 100 samples per role
            data.append({"skills": skills, "job_title": role})
            
    df = pd.DataFrame(data)
    df.to_csv("employee_dataset.csv", index=False)
    return df

if __name__ == "__main__":
    train_on_employee_csv("employee_dataset.csv")
