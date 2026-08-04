import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import ResumeAnalyzer from './components/ResumeAnalyzer';
import CareerPrediction from './components/CareerPrediction';
import RoadmapView from './components/RoadmapView';
import Recommendations from './components/Recommendations';

export default function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [userProfile, setUserProfile] = useState({
    name: "Alex Johnson",
    role: "Computer Science Student",
    skills: ["HTML", "CSS", "JavaScript", "React", "Python", "SQL", "Git"],
    target_role: "Full Stack Web Developer",
    employability_score: 82.5,
    resume_ats_score: 84.0
  });

  useEffect(() => {
    // Fetch profile from backend if available
    fetch('/api/user/profile')
      .then(res => res.json())
      .then(data => {
        if (data.skills) {
          setUserProfile(prev => ({
            ...prev,
            skills: data.skills,
            target_role: data.target_role || prev.target_role,
            employability_score: data.employability_score || prev.employability_score,
            resume_ats_score: data.resume_ats_score || prev.resume_ats_score
          }));
        }
      })
      .catch(err => console.log("Using local default user profile"));
  }, []);

  const handleSkillsExtracted = (extractedSkills) => {
    const updatedSkills = Array.from(new Set([...userProfile.skills, ...extractedSkills]));
    setUserProfile(prev => ({
      ...prev,
      skills: updatedSkills,
      resume_ats_score: 88.5,
      employability_score: 86.0
    }));
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main style={{ flex: 1 }}>
        {activeTab === 'landing' && <LandingPage setActiveTab={setActiveTab} />}
        {activeTab === 'dashboard' && <Dashboard userProfile={userProfile} setActiveTab={setActiveTab} />}
        {activeTab === 'resume' && <ResumeAnalyzer onSkillsExtracted={handleSkillsExtracted} />}
        {activeTab === 'prediction' && <CareerPrediction userSkills={userProfile.skills} setActiveTab={setActiveTab} />}
        {activeTab === 'roadmap' && <RoadmapView userSkills={userProfile.skills} targetRole={userProfile.target_role} setActiveTab={setActiveTab} />}
        {activeTab === 'recommendations' && <Recommendations userSkills={userProfile.skills} targetRole={userProfile.target_role} />}
      </main>

      {/* Footer */}
      <footer style={{
        background: '#ffffff',
        borderTop: '1px solid #e2e8f0',
        padding: '24px 0',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '13px'
      }}>
        <div className="container">
          <p style={{ fontWeight: 500, color: 'var(--text-main)' }}>© 2026 Career Cast – Final Year Computer Science Engineering Project.</p>
          <p style={{ fontSize: '12px', marginTop: '4px', color: 'var(--text-muted)' }}>
            Powered by Random Forest ML Classifier, SpaCy NLP Resume Parser & Cosine Similarity Recommendation Engine.
          </p>
        </div>
      </footer>
    </div>
  );
}
