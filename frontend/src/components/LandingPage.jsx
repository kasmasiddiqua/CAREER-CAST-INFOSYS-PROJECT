import React from 'react';
import { Sparkles, FileText, Target, Map, ArrowRight, ShieldCheck, Zap, Award } from 'lucide-react';

export default function LandingPage({ setActiveTab }) {
  return (
    <div className="animate-fade-in" style={{ paddingBottom: '60px' }}>
      {/* Hero Section */}
      <div className="container" style={{ paddingTop: '60px', textAlign: 'center', maxWidth: '900px' }}>
        <div className="badge badge-indigo" style={{ marginBottom: '16px', padding: '6px 14px', fontSize: '13px' }}>
          <Sparkles size={14} /> Next-Gen AI Career Path & Resume Intelligence
        </div>
        <h1 style={{ fontSize: '48px', fontWeight: '800', lineHeight: 1.15, marginBottom: '20px' }}>
          Predict Your Dream Career & <br />
          <span className="gradient-text">Optimize Your Resume with AI</span>
        </h1>
        <p style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '32px', lineHeight: 1.6 }}>
          Career Cast analyzes your skills, experience, and uploaded resume using Machine Learning & NLP to predict high-fit career trajectories, calculate ATS compatibility, bridge skill gaps, and recommend curated learning roadmaps.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={() => setActiveTab('resume')}>
            <FileText size={18} /> Analyze Your Resume Now
          </button>
          <button className="btn-secondary" onClick={() => setActiveTab('prediction')}>
            <Target size={18} /> Predict Career Path <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Highlights Grid */}
      <div className="container" style={{ marginTop: '72px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          <div className="glass-card">
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <FileText size={24} color="var(--primary)" />
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>AI Resume & ATS Parser</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              Upload your PDF/DOCX resume to instantly receive an ATS Compatibility Score (0-100), formatting check, and keyword density analysis.
            </p>
          </div>

          <div className="glass-card">
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(6, 182, 212, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <Target size={24} color="var(--accent-cyan)" />
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>ML Career Prediction</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              Random Forest Machine Learning model maps your skill vector against 15+ industry career roles with match percentages.
            </p>
          </div>

          <div className="glass-card">
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <Map size={24} color="var(--accent-emerald)" />
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Skill Gap Roadmap</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              Detects exact missing skills required for your target job role and generates a 4-phase step-by-step learning timeline.
            </p>
          </div>

          <div className="glass-card">
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <Award size={24} color="var(--accent-amber)" />
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Smart Course & Job Match</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              Content-based recommendation engine connects your missing skills directly to top Coursera/Udemy courses and remote job openings.
            </p>
          </div>
        </div>
      </div>

      {/* Banner Statistics */}
      <div className="container" style={{ marginTop: '60px' }}>
        <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '20px', textAlign: 'center', padding: '32px' }}>
          <div>
            <span style={{ fontSize: '36px', fontWeight: 800, fontFamily: 'Outfit' }} className="gradient-text">85%+</span>
            <span style={{ display: 'block', fontSize: '13px', color: 'var(--text-muted)' }}>ML Prediction Accuracy</span>
          </div>
          <div>
            <span style={{ fontSize: '36px', fontWeight: 800, fontFamily: 'Outfit', color: 'var(--accent-cyan)' }}>15+</span>
            <span style={{ display: 'block', fontSize: '13px', color: 'var(--text-muted)' }}>Tech & Business Careers</span>
          </div>
          <div>
            <span style={{ fontSize: '36px', fontWeight: 800, fontFamily: 'Outfit', color: 'var(--accent-emerald)' }}>100%</span>
            <span style={{ display: 'block', fontSize: '13px', color: 'var(--text-muted)' }}>Automated Resume Parsing</span>
          </div>
        </div>
      </div>
    </div>
  );
}
