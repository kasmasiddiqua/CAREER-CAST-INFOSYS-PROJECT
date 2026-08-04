import React from 'react';
import { LayoutDashboard, FileText, Target, Map, Award, CheckCircle, ArrowRight, User } from 'lucide-react';

export default function Dashboard({ userProfile, setActiveTab }) {
  return (
    <div className="container animate-fade-in" style={{ padding: '32px 0 60px 0' }}>
      {/* Header Greeting */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '28px', fontWeight: 700 }}>Welcome back, {userProfile.name} 👋</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
            {userProfile.role} • Target Goal: <strong style={{ color: 'var(--accent-cyan)' }}>{userProfile.target_role}</strong>
          </p>
        </div>
        <button className="btn-primary" onClick={() => setActiveTab('resume')}>
          <FileText size={16} /> Re-analyze Resume
        </button>
      </div>

      {/* Top Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        {/* Employability Score */}
        <div className="glass-card">
          <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Overall Employability Score</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px' }}>
            <span style={{ fontSize: '36px', fontWeight: 800, fontFamily: 'Outfit' }} className="gradient-text">
              {userProfile.employability_score}%
            </span>
            <span className="badge badge-emerald">Ready for Jobs</span>
          </div>
          <div className="progress-track" style={{ marginTop: '12px' }}>
            <div className="progress-fill" style={{ width: `${userProfile.employability_score}%` }}></div>
          </div>
        </div>

        {/* Resume ATS Score */}
        <div className="glass-card">
          <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Resume ATS Score</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px' }}>
            <span style={{ fontSize: '36px', fontWeight: 800, fontFamily: 'Outfit', color: 'var(--accent-cyan)' }}>
              {userProfile.resume_ats_score}%
            </span>
            <span className="badge badge-indigo">Parsed PDF</span>
          </div>
          <div className="progress-track" style={{ marginTop: '12px' }}>
            <div className="progress-fill" style={{ width: `${userProfile.resume_ats_score}%`, background: 'var(--accent-cyan)' }}></div>
          </div>
        </div>

        {/* Skill Count */}
        <div className="glass-card">
          <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Verified Technical Skills</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px' }}>
            <span style={{ fontSize: '36px', fontWeight: 800, fontFamily: 'Outfit', color: 'var(--accent-emerald)' }}>
              {userProfile.skills.length}
            </span>
            <span className="badge badge-emerald">In Skill Profile</span>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
            React, Python, JS, SQL, Git & more
          </p>
        </div>
      </div>

      {/* Main Dashboard Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        {/* Left Column: Skills & Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Current Skills Inventory */}
          <div className="glass-card">
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={20} color="var(--accent-emerald)" /> Verified Skill Inventory
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {userProfile.skills.map((skill, i) => (
                <span key={i} className="badge badge-indigo" style={{ padding: '6px 12px', fontSize: '13px' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Action Hub */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div 
              className="glass-card" 
              onClick={() => setActiveTab('prediction')}
              style={{ cursor: 'pointer', borderLeft: '4px solid var(--primary)' }}
            >
              <Target size={24} color="var(--primary)" style={{ marginBottom: '12px' }} />
              <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>Predict Career Path</h4>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Run Random Forest ML model on your skills.</p>
            </div>

            <div 
              className="glass-card" 
              onClick={() => setActiveTab('roadmap')}
              style={{ cursor: 'pointer', borderLeft: '4px solid var(--accent-emerald)' }}
            >
              <Map size={24} color="var(--accent-emerald)" style={{ marginBottom: '12px' }} />
              <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>Learning Roadmap</h4>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>View 4-phase step-by-step skill gap roadmap.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Active Goal */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <span className="badge badge-amber" style={{ marginBottom: '12px' }}>Current Target</span>
            <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>{userProfile.target_role}</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
              You are currently 82% aligned with this position based on your uploaded resume and skills.
            </p>
          </div>

          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setActiveTab('recommendations')}>
            View Matching Courses & Jobs <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
