# Curated Databases for Recommendations

COURSES_CATALOG = [
    {
        "id": "c1",
        "title": "Meta Front-End Developer Professional Certificate",
        "platform": "Coursera",
        "instructor": "Meta Staff",
        "rating": 4.8,
        "enrolled": "250K+",
        "level": "Beginner to Intermediate",
        "url": "https://www.coursera.org/professional-certificates/meta-front-end-developer",
        "skills_covered": ["HTML", "CSS", "JavaScript", "React", "Git", "Figma", "Web Development"]
    },
    {
        "id": "c2",
        "title": "Python for Data Science and Machine Learning Bootcamp",
        "platform": "Udemy",
        "instructor": "Jose Portilla",
        "rating": 4.7,
        "enrolled": "600K+",
        "level": "Intermediate",
        "url": "https://www.udemy.com/course/python-for-data-science-and-machine-learning-bootcamp/",
        "skills_covered": ["Python", "Pandas", "NumPy", "Scikit-Learn", "TensorFlow", "Data Visualization", "Machine Learning"]
    },
    {
        "id": "c3",
        "title": "AWS Certified Solutions Architect – Associate",
        "platform": "Udemy / AWS Training",
        "instructor": "Stephane Maarek",
        "rating": 4.9,
        "enrolled": "400K+",
        "level": "Intermediate",
        "url": "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
        "skills_covered": ["AWS", "Cloud Security", "Networking", "Terraform", "Docker", "EC2", "S3"]
    },
    {
        "id": "c4",
        "title": "Full Stack Web Development with Node.js & React",
        "platform": "edX / MIT",
        "instructor": "Dr. Charles Severance",
        "rating": 4.8,
        "enrolled": "180K+",
        "level": "All Levels",
        "url": "https://www.edx.org/course/full-stack-web-development",
        "skills_covered": ["Node.js", "Express", "MongoDB", "React", "TypeScript", "REST API", "PostgreSQL"]
    },
    {
        "id": "c5",
        "title": "Google Data Analytics Professional Certificate",
        "platform": "Coursera",
        "instructor": "Google Career Certificates",
        "rating": 4.8,
        "enrolled": "1.2M+",
        "level": "Beginner",
        "url": "https://www.coursera.org/professional-certificates/google-data-analytics",
        "skills_covered": ["SQL", "R", "Tableau", "Data Analytics", "Spreadsheets", "Data Visualization"]
    },
    {
        "id": "c6",
        "title": "Docker and Kubernetes: The Complete Guide",
        "platform": "Udemy",
        "instructor": "Stephen Grider",
        "rating": 4.8,
        "enrolled": "310K+",
        "level": "Advanced",
        "url": "https://www.udemy.com/course/docker-and-kubernetes-the-complete-guide/",
        "skills_covered": ["Docker", "Kubernetes", "CI/CD", "DevOps", "Linux", "Microservices"]
    }
]

JOBS_CATALOG = [
    {
        "id": "j1",
        "title": "Junior Full Stack Developer",
        "company": "TechCorp Innovations",
        "location": "Remote / Bengaluru",
        "salary": "$70,000 - $90,000 / yr",
        "type": "Full-Time",
        "experience": "0-2 years",
        "skills_required": ["React", "JavaScript", "Node.js", "PostgreSQL", "HTML", "CSS"],
        "match_percentage": 92
    },
    {
        "id": "j2",
        "title": "Associate Data Scientist",
        "company": "Analytics Insights",
        "location": "Hybrid / Hyderabad",
        "salary": "$80,000 - $105,000 / yr",
        "type": "Full-Time",
        "experience": "1-3 years",
        "skills_required": ["Python", "Pandas", "Scikit-Learn", "SQL", "Machine Learning"],
        "match_percentage": 88
    },
    {
        "id": "j3",
        "title": "Cloud Infrastructure Engineer",
        "company": "CloudScale Systems",
        "location": "Remote",
        "salary": "$95,000 - $125,000 / yr",
        "type": "Full-Time",
        "experience": "2-4 years",
        "skills_required": ["AWS", "Docker", "Kubernetes", "Linux", "Terraform", "Python"],
        "match_percentage": 85
    },
    {
        "id": "j4",
        "title": "Frontend Developer Intern",
        "company": "NextGen Software",
        "location": "Remote",
        "salary": "$1,500 / month",
        "type": "Internship",
        "experience": "Entry Level / Freshers",
        "skills_required": ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
        "match_percentage": 94
    },
    {
        "id": "j5",
        "title": "AI / NLP Research Engineer",
        "company": "Cognitive AI Labs",
        "location": "San Francisco, CA / Remote",
        "salary": "$110,000 - $140,000 / yr",
        "type": "Full-Time",
        "experience": "1-3 years",
        "skills_required": ["Python", "PyTorch", "TensorFlow", "NLP", "Deep Learning"],
        "match_percentage": 82
    }
]

CERTIFICATIONS_CATALOG = [
    {
        "id": "cert1",
        "name": "AWS Certified Developer – Associate",
        "issuer": "Amazon Web Services",
        "difficulty": "Intermediate",
        "validity": "3 Years",
        "relevance": "High for Cloud & Backend Engineers"
    },
    {
        "id": "cert2",
        "name": "Meta Certified Front-End Developer",
        "issuer": "Meta / Coursera",
        "difficulty": "Beginner-Intermediate",
        "validity": "Lifetime",
        "relevance": "High for UI & Web Developers"
    },
    {
        "id": "cert3",
        "name": "TensorFlow Developer Certificate",
        "issuer": "Google DeepMind",
        "difficulty": "Advanced",
        "validity": "2 Years",
        "relevance": "High for AI & ML Engineers"
    },
    {
        "id": "cert4",
        "name": "CompTIA Security+",
        "issuer": "CompTIA",
        "difficulty": "Intermediate",
        "validity": "3 Years",
        "relevance": "High for Cybersecurity & Network Analysts"
    }
]

class RecommendationEngine:
    def get_course_recommendations(self, user_skills: list, missing_skills: list = None) -> list:
        """Filter courses that cover missing or relevant user skills."""
        user_skills_set = set([s.lower() for s in user_skills])
        missing_set = set([s.lower() for s in (missing_skills or [])])
        
        scored_courses = []
        for course in COURSES_CATALOG:
            course_skills = set([s.lower() for s in course["skills_covered"]])
            
            # Priority score: bonus for covering missing skills
            missing_overlap = len(missing_set.intersection(course_skills))
            total_overlap = len(user_skills_set.intersection(course_skills))
            
            relevance_score = (missing_overlap * 3) + total_overlap + (course["rating"] * 2)
            
            scored_courses.append({
                **course,
                "relevance_score": relevance_score,
                "missing_skills_covered": [s.title() for s in missing_set.intersection(course_skills)]
            })

        scored_courses.sort(key=lambda x: x["relevance_score"], reverse=True)
        return scored_courses

    def get_job_recommendations(self, user_skills: list, target_role: str = None) -> list:
        """Filter job opportunities matching user skills."""
        user_skills_set = set([s.lower() for s in user_skills])
        
        matched_jobs = []
        for job in JOBS_CATALOG:
            job_reqs = set([s.lower() for s in job["skills_required"]])
            overlap = len(user_skills_set.intersection(job_reqs))
            match_pct = round(max(55, min(98, (overlap / max(1, len(job_reqs))) * 100 + 35)), 1)
            
            matched_jobs.append({
                **job,
                "match_percentage": match_pct,
                "matching_skills": [s.title() for s in user_skills_set.intersection(job_reqs)]
            })

        matched_jobs.sort(key=lambda x: x["match_percentage"], reverse=True)
        return matched_jobs

    def get_certifications(self, target_role: str = None) -> list:
        return CERTIFICATIONS_CATALOG

recommender = RecommendationEngine()
