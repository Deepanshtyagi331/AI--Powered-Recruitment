import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Search, Filter, CheckCircle, ChevronRight, User, MoreVertical, Briefcase, FileSearch } from 'lucide-react';
import Navbar from '../components/Navbar';
import { mockCandidates } from '../utils/mockData';

const RecruiterDashboard = ({ user }) => {
  const [candidates, setCandidates] = useState(mockCandidates);
  const [searchTerm, setSearchTerm] = useState('');
  const [shortlisted, setShortlisted] = useState([]);
  const navigate = useNavigate();

  const handleShortlist = (id) => {
    if (shortlisted.includes(id)) {
      setShortlisted(prev => prev.filter(cid => cid !== id));
    } else {
      setShortlisted(prev => [...prev, id]);
    }
  };

  const filteredCandidates = candidates.filter(c => 
     c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
     c.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="recruiter-dashboard">
      <Navbar user={user} />
      
      <main className="container pt-20">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem' }}>Recruiter <span className="title-gradient">Dashboard</span></h1>
            <p style={{ color: 'var(--text-secondary)' }}>You have {candidates.length} potential matches for current roles.</p>
          </div>
          <div className="search-bar glass" style={{ display: 'flex', alignItems: 'center', padding: '0.5rem 1rem', width: '300px' }}>
            <Search size={20} color="var(--text-muted)" />
            <input 
               className="input" 
               placeholder="Search by name or skill..." 
               style={{ background: 'transparent', border: 'none', padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </header>

        <section className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
          
          {/* Main List */}
          <div className="candidate-list">
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.25rem' }}>Candidate Pool</h3>
                <button className="btn btn-secondary btn-sm" style={{ gap: '0.25rem' }}><Filter size={14} /> Filter</button>
             </div>

             <div className="candidates-list-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredCandidates.map((can, idx) => (
                   <motion.div 
                      key={can.id} 
                      className="candidate-card glass"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: 'auto 1fr auto auto', alignItems: 'center', gap: '1.5rem' }}
                   >
                      <div className="user-avatar" style={{ position: 'relative' }}>
                         <img src={can.photo} alt={can.name} style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'crop' }} />
                         <div style={{ position: 'absolute', bottom: '-4px', right: '-4px', background: 'var(--success-color)', width: '12px', height: '12px', borderRadius: '50%', border: '2px solid var(--bg-color)' }}></div>
                      </div>

                      <div>
                         <h4 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{can.name}</h4>
                         <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{can.title} • {can.experience}</p>
                         <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                            {can.skills.slice(0, 3).map(skill => (
                               <span key={skill} className="skill-tag">{skill}</span>
                            ))}
                            {can.skills.length > 3 && <span className="skill-tag">+{can.skills.length - 3}</span>}
                         </div>
                      </div>

                      <div className="match-score" style={{ textAlign: 'center', padding: '0 1rem' }}>
                         <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Match Score</p>
                         <h3 style={{ color: can.matchScore > 80 ? 'var(--success-color)' : 'var(--primary-color)', fontSize: '1.5rem' }}>{can.matchScore}%</h3>
                      </div>

                      <div className="actions" style={{ display: 'flex', gap: '0.75rem' }}>
                         <button 
                            className={`btn btn-sm ${shortlisted.includes(can.id) ? 'btn-primary' : 'btn-secondary'}`} 
                            style={{ gap: '0.25rem' }}
                            onClick={() => handleShortlist(can.id)}
                         >
                            <CheckCircle size={16} /> {shortlisted.includes(can.id) ? 'Shortlisted' : 'Shortlist'}
                         </button>
                         <button 
                            className="btn btn-secondary btn-sm" 
                            style={{ padding: '0.5rem' }}
                            onClick={() => navigate(`/recruiter/candidate/${can.id}`)}
                         >
                            <FileSearch size={18} />
                         </button>
                      </div>
                   </motion.div>
                ))}
             </div>
          </div>

          {/* Right: Sidebar / Insights */}
          <aside className="insights-sidebar">
             <div className="glass p-4 mb-2">
                <h4 style={{ color: 'var(--primary-color)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                   <Sparkles size={18} /> AI Active Insights
                </h4>
                <div style={{ fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                   <p style={{ color: 'var(--text-secondary)' }}><strong>Top Trend:</strong> Candidates with <strong>React</strong> skills are in high demand this week.</p>
                   <p style={{ color: 'var(--text-secondary)' }}><strong>Match Tip:</strong> {shortlisted.length > 0 ? `You have shortlisted ${shortlisted.length} candidates. We suggest comparing their Github projects.` : 'Try searching for "Full Stack" to see our best matches for the SDE-2 role.'}</p>
                </div>
             </div>

             <div className="glass p-4">
                <h4 style={{ marginBottom: '1rem' }}>Hiring Overview</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Total Candidates</span>
                      <span style={{ fontWeight: 600 }}>{candidates.length}</span>
                   </div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Shortlisted</span>
                      <span style={{ fontWeight: 600, color: 'var(--success-color)' }}>{shortlisted.length}</span>
                   </div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Interviews Scheduled</span>
                      <span style={{ fontWeight: 600, color: 'var(--accent-color)' }}>3</span>
                   </div>
                </div>
             </div>
          </aside>
          
        </section>
      </main>

      <style>{`
        .candidate-card {
           transition: var(--transition-smooth);
        }
        .candidate-card:hover {
           transform: translateX(10px);
           border-color: var(--primary-color);
        }
        .skill-tag {
           background: var(--surface-color);
           font-size: 0.75rem;
           padding: 0.2rem 0.6rem;
           border-radius: 0.25rem;
           color: var(--text-secondary);
           border: 1px solid var(--glass-border);
        }
      `}</style>
    </div>
  );
};

export default RecruiterDashboard;
