import React from 'react';
import { Compass, FileText, Target, Map, BookOpen, LayoutDashboard, Sparkles } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'landing', label: 'Home', icon: Compass },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'resume', label: 'AI Resume Analyzer', icon: FileText, badge: 'ATS AI' },
    { id: 'prediction', label: 'Career Predictor', icon: Target },
    { id: 'roadmap', label: 'Skill Roadmap', icon: Map },
    { id: 'recommendations', label: 'Courses & Jobs', icon: BookOpen },
  ];

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid #e2e8f0',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.02)'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('landing')}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
        >
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'var(--primary-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(79, 70, 229, 0.3)'
          }}>
            <Sparkles size={22} color="#fff" />
          </div>
          <div>
            <span style={{ fontSize: '20px', fontWeight: '800', fontFamily: 'Outfit', color: 'var(--text-main)' }}>
              CAREER <span className="gradient-text">CAST</span>
            </span>
            <span style={{ display: 'block', fontSize: '10px', color: 'var(--accent-cyan)', letterSpacing: '1px', fontWeight: 700 }}>
              AI CAREER & ATS PLATFORM
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav style={{ display: 'flex', gap: '6px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  background: isActive ? 'rgba(79, 70, 229, 0.08)' : 'transparent',
                  color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                  border: isActive ? '1px solid rgba(79, 70, 229, 0.25)' : '1px solid transparent',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s'
                }}
              >
                <Icon size={16} color={isActive ? 'var(--primary)' : 'currentColor'} />
                {item.label}
                {item.badge && (
                  <span className="badge badge-amber" style={{ fontSize: '9px', padding: '1px 5px' }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
