import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Briefcase, Code, Layout, GraduationCap, ChevronLeft, CheckCircle, XCircle, Calendar, ShieldCheck, Mail, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import { mockCandidates } from '../utils/mockData';

const RecruiterCandidateView = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState(null);

  useEffect(() => {
    const found = mockCandidates.find(c => c.id === id);
    setCandidate(found);
  }, [id]);

  if (!candidate) return null;

  return (
    <div className="candidate-view">
      <Navbar user={user} />
      
      <main className="container pt-20">
        <button onClick={() => navigate('/dashboard')} className="btn btn-secondary btn-sm mb-2" style={{ gap: '0.25rem' }}>
          <ChevronLeft size={16} /> Back to Dashboard
        </button>

        <section style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
          
          {/* Main Profile Area */}
          <div className="main-profile glass p-4">
            <header style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2.5rem' }}>
              <img src={candidate.photo} style={{ width: '120px', height: '120px', borderRadius: '50%', border: '4px solid var(--primary-color)' }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{candidate.name}</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}>{candidate.title}</p>
                    <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                       <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Mail size={16} /> {candidate.email}</span>
                       <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={16} /> Bengaluru, India</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>AI Match Score</p>
                    <h2 style={{ fontSize: '3rem', color: 'var(--success-color)' }}>{candidate.matchScore}%</h2>
                  </div>
                </div>
              </div>
            </header>

            <div className="profile-sections">
              <div className="mb-2">
                 <h4 className="detail-tag"><Sparkles size={16} /> AI Summary</h4>
                 <div className="glass p-3" style={{ background: 'rgba(99, 102, 241, 0.05)', borderColor: 'rgba(99, 102, 241, 0.2)' }}>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', fontStyle: 'italic' }}>
                      "Highly skilled {candidate.title} with over {candidate.experience}. Proactive approach to solving complex problems using modern tech stacks like {candidate.skills.slice(0, 3).join(', ')}. Strong at leading team projects with a focus on outcome-driven development."
                    </p>
                 </div>
              </div>

              <div className="grid-2">
                <div>
                   <h4 className="detail-tag"><Briefcase size={16} /> Experience</h4>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div className="detail-item glass">
                         <h5>{candidate.title}</h5>
                         <p style={{ color: 'var(--primary-color)', fontSize: '0.8rem', fontWeight: 600 }}>{candidate.experience}</p>
                         <ul style={{ paddingLeft: '1.2rem', marginTop: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            <li>Led the migration of core services from monolithic to microservices.</li>
                            <li>Improved application performance by 35% through efficient React components.</li>
                            <li>Mentored junior developers and implemented CI/CD pipelines.</li>
                         </ul>
                      </div>
                   </div>
                </div>

                <div>
                   <h4 className="detail-tag"><Code size={16} /> Top Skills</h4>
                   <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                      {candidate.skills.map(skill => (
                         <span key={skill} className="skill-chip-lg">{skill}</span>
                      ))}
                   </div>

                   <h4 className="detail-tag mt-4"><Layout size={16} /> Recent Projects</h4>
                   <div className="detail-item glass">
                      <h5>Collaborative Task Manager</h5>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>A real-time workspace for agile teams using Next.js and WebSockets.</p>
                      <button className="btn btn-secondary btn-sm mt-0-5" style={{ fontSize: '0.7rem' }}>View Source</button>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Sidebar */}
          <aside className="action-sidebar">
             <div className="glass p-4 sticky-top">
                <h4 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                   <ShieldCheck size={20} color="var(--primary-color)" /> Evaluation Matrix
                </h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                   <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                         <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Technical Profeciency</span>
                         <span style={{ fontWeight: 600 }}>92%</span>
                      </div>
                      <div style={{ background: 'var(--surface-color)', height: '6px', borderRadius: '3px' }}>
                         <div style={{ background: 'var(--primary-color)', width: '92%', height: '100%', borderRadius: '3px' }}></div>
                      </div>
                   </div>

                   <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                         <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Problem Solving</span>
                         <span style={{ fontWeight: 600 }}>88%</span>
                      </div>
                      <div style={{ background: 'var(--surface-color)', height: '6px', borderRadius: '3px' }}>
                         <div style={{ background: 'var(--primary-color)', width: '88%', height: '100%', borderRadius: '3px' }}></div>
                      </div>
                   </div>

                   <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                         <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Communication</span>
                         <span style={{ fontWeight: 600 }}>80%</span>
                      </div>
                      <div style={{ background: 'var(--surface-color)', height: '6px', borderRadius: '3px' }}>
                         <div style={{ background: 'var(--accent-color)', width: '80%', height: '100%', borderRadius: '3px' }}></div>
                      </div>
                   </div>
                </div>

                <div className="mt-4" style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
                   <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem', fontStyle: 'italic' }}>
                     "Based on the data, {candidate.name.split(' ')[0]} is highly recommended for the Senior SDE role."
                   </p>
                   
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                         <Calendar size={18} /> Schedule Interview
                      </button>
                      <div style={{ display: 'flex', gap: '0.75rem' }}>
                         <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center', borderColor: 'var(--success-color)', color: 'var(--success-color)' }}>
                            <CheckCircle size={18} /> Shortlist
                         </button>
                         <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center', borderColor: 'var(--error-color)', color: 'var(--error-color)' }}>
                            <XCircle size={18} /> Reject
                         </button>
                      </div>
                   </div>
                </div>
             </div>
          </aside>

        </section>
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
        .skill-chip-lg {
           background: var(--surface-color);
           border: 1px solid var(--glass-border);
           padding: 0.5rem 1rem;
           border-radius: 0.5rem;
           font-size: 0.9rem;
           font-weight: 600;
           color: var(--text-primary);
        }
        .mb-2 { margin-bottom: 2rem; }
        .sticky-top { position: sticky; top: 8rem; }
        .mt-4 { margin-top: 4rem; }
        .mt-0-5 { margin-top: 0.5rem; }
      `}</style>
    </div>
  );
};

export default RecruiterCandidateView;
