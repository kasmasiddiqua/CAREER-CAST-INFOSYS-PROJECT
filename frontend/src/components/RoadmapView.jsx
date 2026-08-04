import React, { useState, useEffect } from 'react';
import { Map, CheckCircle2, Clock, Sparkles, BookOpen } from 'lucide-react';

export default function RoadmapView({ userSkills, targetRole, setActiveTab }) {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoadmap();
  }, [targetRole]);

  const fetchRoadmap = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/ai/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skills: userSkills || ["React", "JavaScript", "Python"],
          target_role: targetRole || "Full Stack Web Developer"
        })
      });

      if (response.ok) {
        const data = await response.json();
        setRoadmap(data);
      } else {
        simulateRoadmap();
      }
    } catch (e) {
      simulateRoadmap();
    } finally {
      setLoading(false);
    }
  };

  const simulateRoadmap = () => {
    setRoadmap({
      target_role: targetRole || "Full Stack Web Developer",
      overall_completion_percentage: 65.0,
      acquired_skills: ["HTML", "CSS", "JavaScript", "React", "Python", "Git"],
      missing_skills: ["Node.js", "PostgreSQL", "Docker", "REST API", "TypeScript"],
      phases: [
        {
          phase_number: 1,
          title: "Phase 1: Backend Fundamentals & APIs",
          duration: "Weeks 1 - 3",
          description: "Master Node.js, Express, and RESTful API architecture.",
          skills_to_learn: ["Node.js", "Express.js", "REST API Design"],
          status: "In Progress"
        },
        {
          phase_number: 2,
          title: "Phase 2: Database Management & ORM",
          duration: "Weeks 4 - 6",
          description: "Design relational schemas and integrate PostgreSQL with ORMs.",
          skills_to_learn: ["PostgreSQL", "Prisma / Sequelize", "Database Indexing"],
          status: "Upcoming"
        },
        {
          phase_number: 3,
          title: "Phase 3: Containerization & Cloud Deployment",
          duration: "Weeks 7 - 9",
          description: "Package applications into Docker containers and deploy to cloud environments.",
          skills_to_learn: ["Docker", "AWS EC2/S3", "CI/CD Workflows"],
          status: "Upcoming"
        },
        {
          phase_number: 4,
          title: "Phase 4: TypeScript & Enterprise Architecture",
          duration: "Weeks 10 - 12",
          description: "Refactor codebase to TypeScript and build a capstone full-stack product.",
          skills_to_learn: ["TypeScript", "Next.js", "System Design & Portfolio Project"],
          status: "Upcoming"
        }
      ]
    });
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '32px 0 60px 0' }}>
      {/* Title */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 32px auto' }}>
        <div className="badge badge-emerald" style={{ marginBottom: '12px' }}>
          <Sparkles size={14} /> Personalised Skill Gap Analysis
        </div>
        <h2 style={{ fontSize: '32px', fontWeight: 800 }}>
          Learning Roadmap: <span className="gradient-text">{targetRole || "Full Stack Web Developer"}</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
          Sequential 4-phase step-by-step roadmap designed to bridge your missing skill gaps efficiently.
        </p>
      </div>

      {roadmap && (
        <div style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* Progress Banner */}
          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Target Role Alignment</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '4px' }}>
                <span style={{ fontSize: '32px', fontWeight: 800, fontFamily: 'Outfit', color: 'var(--accent-emerald)' }}>
                  {roadmap.overall_completion_percentage}%
                </span>
                <span className="badge badge-emerald">6 Core Skills Mastered</span>
              </div>
            </div>

            <div style={{ width: '220px' }}>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${roadmap.overall_completion_percentage}%`, background: 'var(--accent-emerald)' }}></div>
              </div>
            </div>
          </div>

          {/* Timeline Nodes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {roadmap.phases.map((phase, idx) => (
              <div key={idx} className="glass-card" style={{ position: 'relative', paddingLeft: '32px', borderLeft: `4px solid ${phase.status === 'In Progress' ? 'var(--primary)' : '#cbd5e1'}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 700 }}>{phase.title}</h3>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span className="badge badge-indigo" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} /> {phase.duration}
                    </span>
                    <span className={`badge ${phase.status === 'In Progress' ? 'badge-amber' : 'badge-emerald'}`}>
                      {phase.status}
                    </span>
                  </div>
                </div>

                <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                  {phase.description}
                </p>

                <div>
                  <h5 style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Skills to Acquire:
                  </h5>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {phase.skills_to_learn.map((skill, i) => (
                      <span key={i} className="badge badge-emerald" style={{ padding: '6px 12px', fontSize: '12px' }}>
                        <CheckCircle2 size={12} /> {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <button className="btn-primary" onClick={() => setActiveTab('recommendations')}>
              <BookOpen size={18} /> View Courses For Missing Skills
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
