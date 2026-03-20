import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Download, Share2, Briefcase, Code, Layout, GraduationCap, ChevronRight, CheckCircle, User } from 'lucide-react';
import Navbar from '../components/Navbar';

const CandidateDashboard = ({ user }) => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem('candidateProfile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    } else {
      // Default mock if none saved
      setProfile({
        personal: { name: user.name, email: user.email },
        experience: [{ company: 'TalentAI', role: 'Intern', description: 'Working on AI-Powered Recruitment projects.' }],
        skills: ['React', 'Node.js', 'Figma'],
        projects: [{ title: 'SmartRecruit', description: 'An AI-driven profile builder.' }],
        education: []
      });
    }
  }, [user]);

  if (!profile) return null;

  return (
    <div className="candidate-dashboard">
      <Navbar user={user} />
      
      <main className="container pt-20">
        <div className="grid-2">
          
          {/* Left: Profile Summary */}
          <motion.section 
            className="profile-summary glass p-4 mb-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
              <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={60} color="white" />
              </div>
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>{profile.personal.name}</h2>
                <p style={{ color: 'var(--text-secondary)' }}>{profile.personal.email}</p>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button className="btn btn-secondary btn-sm" style={{ gap: '0.25rem' }}>
                    <Download size={16} /> Export PDF
                  </button>
                  <button className="btn btn-secondary btn-sm" style={{ gap: '0.25rem' }}>
                    <Share2 size={16} /> Share Link
                  </button>
                </div>
              </div>
            </div>

            <div className="dashboard-stats" style={{ display: 'flex', gap: '2rem', padding: '1.5rem', borderTop: '1px solid var(--glass-border)' }}>
              <div>
                 <h4 style={{ color: 'var(--primary-color)', fontSize: '1.5rem' }}>85%</h4>
                 <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>PROFILE STRENGTH</p>
              </div>
              <div>
                 <h4 style={{ color: 'var(--accent-color)', fontSize: '1.5rem' }}>12</h4>
                 <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>VIEWED BY RECRUITERS</p>
              </div>
            </div>
          </motion.section>

          {/* Right: Detailed View */}
          <motion.section 
            className="profile-details glass p-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="section-header">
               <h3 className="title-gradient">Your AI-Built Profile</h3>
               <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Based on your conversation with our AI.</p>
            </div>

            <div className="profile-body mt-4">
              <div className="mb-2">
                 <h4 className="detail-tag"><Briefcase size={16} /> Experience</h4>
                 {profile.experience.map((exp, i) => (
                    <div key={i} className="detail-item glass mb-0-5">
                       <h5>{exp.role} @ {exp.company}</h5>
                       <p>{exp.description}</p>
                    </div>
                 ))}
              </div>

              <div className="mb-2">
                 <h4 className="detail-tag"><Code size={16} /> Skills</h4>
                 <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {profile.skills.map((skill, i) => (
                       <span key={i} className="skill-chip">{skill}</span>
                    ))}
                 </div>
              </div>

              <div className="mb-2">
                 <h4 className="detail-tag"><Layout size={16} /> Projects</h4>
                 {profile.projects.map((proj, i) => (
                    <div key={i} className="detail-item glass mb-0-5">
                       <h5>{proj.title}</h5>
                       <p>{proj.description}</p>
                    </div>
                 ))}
              </div>
            </div>
          </motion.section>

        </div>
      </main>

      <style>{`
        .detail-tag {
          font-size: 0.9rem;
          color: var(--primary-color);
          text-transform: uppercase;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }
        .detail-item {
          padding: 1rem;
          border-radius: 0.75rem;
          margin-bottom: 1rem;
        }
        .detail-item h5 { font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--text-primary); }
        .detail-item p { color: var(--text-secondary); font-size: 0.95rem; }
        .skill-chip {
           background: var(--surface-color);
           border: 1px solid var(--glass-border);
           padding: 0.35rem 0.85rem;
           border-radius: 2rem;
           font-size: 0.875rem;
           font-weight: 600;
           color: var(--primary-color);
        }
        .mb-0-5 { margin-bottom: 0.5rem; }
      `}</style>
    </div>
  );
};

export default CandidateDashboard;
