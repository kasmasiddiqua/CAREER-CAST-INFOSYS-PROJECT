import sqlite3
import json
import os
from typing import Dict, Any

DB_FILE = os.path.join(os.path.dirname(__file__), "career_cast.db")

def init_db():
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    
    # Users table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            role TEXT DEFAULT 'Student',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Profiles table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS profiles (
            user_id INTEGER PRIMARY KEY,
            skills TEXT,
            target_role TEXT,
            employability_score REAL DEFAULT 75.0,
            resume_ats_score REAL DEFAULT 0.0,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')

    # Saved Roadmaps
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS roadmaps (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            target_role TEXT,
            data JSON,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    conn.commit()
    conn.close()

def seed_sample_user():
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM users")
    if cursor.fetchone()[0] == 0:
        cursor.execute("INSERT INTO users (name, email, role) VALUES (?, ?, ?)", 
                       ("Alex Johnson", "alex.johnson@example.com", "Student"))
        user_id = cursor.lastrowid
        default_skills = json.dumps(["HTML", "CSS", "JavaScript", "React", "Python", "Git"])
        cursor.execute("INSERT INTO profiles (user_id, skills, target_role, employability_score, resume_ats_score) VALUES (?, ?, ?, ?, ?)",
                       (user_id, default_skills, "Full Stack Web Developer", 78.5, 82.0))
        conn.commit()
    conn.close()

init_db()
seed_sample_user()
