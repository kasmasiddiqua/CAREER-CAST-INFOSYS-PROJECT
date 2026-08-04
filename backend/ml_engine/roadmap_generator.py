from ml_engine.career_predictor import CAREER_DATABASE

class RoadmapGenerator:
    def generate_roadmap(self, current_skills: list, target_role: str) -> dict:
        """
        Calculates skill gaps and generates a 4-phase structured learning roadmap.
        """
        required_skills = CAREER_DATABASE.get(target_role, [
            "html", "css", "javascript", "react", "node.js", "git", "rest api", "sql"
        ])
        
        normalized_current = set([s.lower().strip() for s in current_skills])
        normalized_required = set([s.lower().strip() for s in required_skills])

        acquired_skills = list(normalized_required.intersection(normalized_current))
        missing_skills = list(normalized_required - normalized_current)

        # Total completion percentage
        completion_pct = round((len(acquired_skills) / max(1, len(normalized_required))) * 100, 1)

        # Categorize missing skills into structured phases
        num_missing = len(missing_skills)
        if num_missing == 0:
            missing_skills = ["Advanced Architecture", "System Design", "Cloud Optimization"]

        chunk_size = max(1, (len(missing_skills) + 2) // 3)
        
        phase1_skills = missing_skills[:chunk_size]
        phase2_skills = missing_skills[chunk_size:chunk_size*2]
        phase3_skills = missing_skills[chunk_size*2:]

        roadmap_phases = [
            {
                "phase_number": 1,
                "title": "Foundation & Core Concepts",
                "duration": "Weeks 1 - 3",
                "description": f"Master fundamental principles for {target_role}.",
                "skills_to_learn": [s.title() for s in phase1_skills],
                "status": "In Progress" if completion_pct < 40 else "Completed"
            },
            {
                "phase_number": 2,
                "title": "Frameworks & Applied Development",
                "duration": "Weeks 4 - 7",
                "description": "Gain hands-on experience with industry-standard tools and libraries.",
                "skills_to_learn": [s.title() for s in (phase2_skills if phase2_skills else ["Practical Projects", "API Integration"])],
                "status": "Upcoming" if completion_pct < 70 else "Completed"
            },
            {
                "phase_number": 3,
                "title": "Advanced Topics & System Optimization",
                "duration": "Weeks 8 - 10",
                "description": "Deep dive into performance tuning, security, and enterprise architecture.",
                "skills_to_learn": [s.title() for s in (phase3_skills if phase3_skills else ["Testing", "Deployment", "CI/CD Setup"])],
                "status": "Upcoming"
            },
            {
                "phase_number": 4,
                "title": "Portfolio Projects & Interview Readiness",
                "duration": "Weeks 11 - 12",
                "description": "Build capstone projects and prepare for technical interviews.",
                "skills_to_learn": ["Capstone Project", "Mock Interviews", "Resume Optimization"],
                "status": "Upcoming"
            }
        ]

        return {
            "target_role": target_role,
            "overall_completion_percentage": completion_pct,
            "acquired_skills": [s.title() for s in acquired_skills],
            "missing_skills": [s.title() for s in missing_skills],
            "total_skills_required": len(normalized_required),
            "phases": roadmap_phases
        }

roadmap_gen = RoadmapGenerator()
