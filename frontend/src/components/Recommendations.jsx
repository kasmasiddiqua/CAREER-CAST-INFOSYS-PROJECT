import React, { useState, useEffect } from 'react';
import { BookOpen, Briefcase, Award, ExternalLink, Star, Sparkles } from 'lucide-react';

export default function Recommendations({ userSkills, targetRole }) {
  const [subTab, setSubTab] = useState('courses'); // 'courses', 'jobs', 'certs'
  const [data, setData] = useState({ courses: [], jobs: [], certifications: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommendations();
  }, [targetRole]);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const skillsQuery = (userSkills || []).join(',');
      const response = await fetch(`/api/recommendations?skills=${encodeURIComponent(skillsQuery)}&target_role=${encodeURIComponent(targetRole || '')}`);
      
      if (response.ok) {
        const result = await response.json();
        setData(result);
      } else {
        simulateRecommendations();
      }
    } catch (e) {
      simulateRecommendations();
    } finally {
      setLoading(false);
    }
  };

  const simulateRecommendations = () => {
    setData({
      courses: [
        {
          id: "c1",
          title: "Meta Front-End Developer Professional Certificate",
          platform: "Coursera",
          instructor: "Meta Staff",
          rating: 4.8,
          enrolled: "250K+",
          level: "Beginner to Intermediate",
          url: "https://www.coursera.org/professional-certificates/meta-front-end-developer",
          skills_covered: ["HTML", "CSS", "JavaScript", "React", "Git"]
        },
        {
          id: "c2",
          title: "Full Stack Web Development with Node.js & React",
          platform: "edX / MIT",
          instructor: "Dr. Charles Severance",
          rating: 4.8,
          enrolled: "180K+",
          level: "All Levels",
          url: "https://www.edx.org/",
          skills_covered: ["Node.js", "Express", "MongoDB", "React", "TypeScript"]
        },
        {
          id: "c3",
          title: "Docker and Kubernetes: The Complete Guide",
          platform: "Udemy",
          instructor: "Stephen Grider",
          rating: 4.8,
          enrolled: "310K+",
          level: "Advanced",
          url: "https://www.udemy.com/",
          skills_covered: ["Docker", "Kubernetes", "CI/CD", "DevOps"]
        }
      ],
      jobs: [
        {
          id: "j1",
          title: "Junior Full Stack Developer",
          company: "TechCorp Innovations",
          location: "Remote / Bengaluru",
          salary: "$70,000 - $90,000 / yr",
          type: "Full-Time",
          experience: "0-2 years",
          skills_required: ["React", "JavaScript", "Node.js", "PostgreSQL", "HTML"],
          match_percentage: 92.5
        },
        {
          id: "j2",
          title: "Frontend Developer Intern",
          company: "NextGen Software",
          location: "Remote",
          salary: "$1,500 / month",
          type: "Internship",
          experience: "Freshers",
          skills_required: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
          match_percentage: 95.0
        }
      ],
      certifications: [
        {
          id: "cert1",
          name: "AWS Certified Developer – Associate",
          issuer: "Amazon Web Services",
          difficulty: "Intermediate",
          validity: "3 Years",
          relevance: "High for Web & Cloud Developers"
        },
        {
          id: "cert2",
          name: "Meta Certified Front-End Developer",
          issuer: "Meta",
          difficulty: "Beginner-Intermediate",
          validity: "Lifetime",
          relevance: "High for UI & Web Developers"
        }
      ]
    });
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '32px 0 60px 0' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 32px auto' }}>
        <div className="badge badge-indigo" style={{ marginBottom: '12px' }}>
          <Sparkles size={14} /> Content-Based Recommendation Engine
        </div>
        <h2 style={{ fontSize: '32px', fontWeight: 800 }}>Recommended Learning & Opportunities</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
          Curated MOOC courses, industry certifications, and job openings matching your extracted skill gaps for <strong style={{ color: 'var(--accent-cyan)' }}>{targetRole}</strong>.
        </p>
      </div>

      {/* Subtabs Toggle */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '32px' }}>
        <button
          className={subTab === 'courses' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setSubTab('courses')}
        >
          <BookOpen size={16} /> Online Courses ({data.courses.length})
        </button>

        <button
          className={subTab === 'jobs' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setSubTab('jobs')}
        >
          <Briefcase size={16} /> Matching Jobs ({data.jobs.length})
        </button>

        <button
          className={subTab === 'certs' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setSubTab('certs')}
        >
          <Award size={16} /> Certifications ({data.certifications.length})
        </button>
      </div>

      {/* Courses Grid */}
      {subTab === 'courses' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {data.courses.map((course) => (
            <div key={course.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span className="badge badge-indigo">{course.platform}</span>
                  <span style={{ fontSize: '12px', color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={14} fill="#fbbf24" /> {course.rating} ({course.enrolled})
                  </span>
                </div>

                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>{course.title}</h3>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                  By {course.instructor} • {course.level}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                  {course.skills_covered.map((s, idx) => (
                    <span key={idx} className="badge badge-emerald" style={{ fontSize: '11px' }}>{s}</span>
                  ))}
                </div>
              </div>

              <a href={course.url} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ justifyContent: 'center', textDecoration: 'none' }}>
                Enroll Course <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      )}

      {/* Jobs Grid */}
      {subTab === 'jobs' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '850px', margin: '0 auto' }}>
          {data.jobs.map((job) => (
            <div key={job.id} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 700 }}>{job.title}</h3>
                  <span className="badge badge-emerald">{job.type}</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                  {job.company} • {job.location} • <strong style={{ color: 'var(--text-main)' }}>{job.salary}</strong>
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {job.skills_required.map((req, i) => (
                    <span key={i} className="badge badge-indigo" style={{ fontSize: '11px' }}>{req}</span>
                  ))}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '28px', fontWeight: 800, fontFamily: 'Outfit', color: 'var(--accent-emerald)' }}>
                  {job.match_percentage}%
                </span>
                <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px' }}>Match Score</span>
                <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '12px' }}>
                  Apply Now <ExternalLink size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Certifications Grid */}
      {subTab === 'certs' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {data.certifications.map((cert) => (
            <div key={cert.id} className="glass-card">
              <div className="badge badge-amber" style={{ marginBottom: '12px' }}>{cert.issuer}</div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>{cert.name}</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                Difficulty: {cert.difficulty} • Validity: {cert.validity}
              </p>
              <div style={{ fontSize: '12px', color: 'var(--accent-cyan)' }}>
                ✓ {cert.relevance}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
