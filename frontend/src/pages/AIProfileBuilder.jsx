import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Send, CheckCircle, ChevronRight, Briefcase, GraduationCap, Code, Layout, Trash2, User } from 'lucide-react';
import Navbar from '../components/Navbar';

const AIProfileBuilder = ({ user }) => {
  const [messages, setMessages] = useState([
    { type: 'ai', text: `Hi ${user.name}! I'm your AI career partner. Let's build your story together, one detail at a time. No PDF resumes needed here!`, section: 'intro' },
    { type: 'ai', text: "Let's start with your background. Where have you worked or interned?", section: 'experience' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [currentSection, setCurrentSection] = useState('experience');
  const [profile, setProfile] = useState({
    personal: { name: user.name, email: user.email },
    experience: [],
    education: [],
    skills: [],
    projects: []
  });
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const userMsg = { type: 'user', text: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI parsing and responding
    setTimeout(() => {
      processInput(inputValue);
    }, 1500);
  };

  const processInput = (text) => {
    setIsTyping(false);
    let aiResponse = "";
    let nextSection = currentSection;

    // VERY BASIC SIMULATION OF NLP PARSING
    if (currentSection === 'experience') {
      const newExp = {
        company: text.includes(' at ') ? text.split(' at ')[1] : 'Company',
        role: text.includes(' as ') ? text.split(' as ')[1]?.split(' at ')[0] : (text.match(/(\w+ Engineer|Developer|Designer|Manager)/i)?.[0] || 'Role'),
        description: text
      };
      setProfile(prev => ({ ...prev, experience: [...prev.experience, newExp] }));
      aiResponse = `Got it! Your experience at ${newExp.company} sounds impactful. What main skills did you use there? (e.g., React, Python, Figma)`;
      setCurrentSection('skills');
    } else if (currentSection === 'skills') {
      const skills = text.split(/[, ]+/).filter(s => s.length > 1);
      setProfile(prev => ({ ...prev, skills: [...new Set([...prev.skills, ...skills])] }));
      aiResponse = "Excellent list! Skills updated. Now, tell me about a project you're particularly proud of. What was the goal?";
      setCurrentSection('projects');
    } else if (currentSection === 'projects') {
      const newProj = { title: text.slice(0, 20) + "...", description: text };
      setProfile(prev => ({ ...prev, projects: [...prev.projects, newProj] }));
      aiResponse = "That sounds like a great project! We've captured enough to build a solid initial profile. Would you like to review it or add your education details?";
      setCurrentSection('review');
    } else {
      aiResponse = "I'm processing that. Your profile is getting stronger!";
    }

    setMessages(prev => [...prev, { type: 'ai', text: aiResponse }]);
  };

  const calculateProgress = () => {
    let progress = 0;
    if (profile.experience.length > 0) progress += 30;
    if (profile.skills.length > 0) progress += 30;
    if (profile.projects.length > 0) progress += 30;
    if (profile.education.length > 0) progress += 10;
    return progress;
  };

  const handleFinish = () => {
    localStorage.setItem('candidateProfile', JSON.stringify(profile));
    window.location.href = '/dashboard';
  };

  return (
    <div className="builder-page">
      <Navbar user={user} />
      
      <main className="container builder-container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 400px', gap: '2rem', paddingTop: '6rem', minHeight: 'calc(100vh - 2rem)' }}>
        
        {/* Left: AI Chat Interface */}
        <section className="chat-interface glass" style={{ display: 'flex', flexDirection: 'column', height: '80vh', position: 'relative' }}>
          <header style={{ padding: '1.5rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Sparkles className="logo-icon" size={24} />
            <div>
              <h3 style={{ fontSize: '1.1rem' }}>AI Career Partner</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--success-color)' }}>Online & Ready</p>
            </div>
          </header>

          <div className="messages-scroll" ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <AnimatePresence>
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx}
                  className={`message-bubble ${msg.type}`}
                  initial={{ opacity: 0, x: msg.type === 'ai' ? -10 : 10, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  style={{
                    maxWidth: '80%',
                    padding: '1rem 1.25rem',
                    borderRadius: '1rem',
                    alignSelf: msg.type === 'ai' ? 'flex-start' : 'flex-end',
                    background: msg.type === 'ai' ? 'var(--surface-color)' : 'var(--primary-color)',
                    border: msg.type === 'ai' ? '1px solid var(--glass-border)' : 'none',
                    color: msg.type === 'ai' ? 'var(--text-primary)' : 'white',
                    boxShadow: msg.type === 'user' ? '0 4px 12px rgba(99, 102, 241, 0.3)' : 'none'
                  }}
                >
                  {msg.text}
                </motion.div>
              ))}
              {isTyping && (
                <motion.div className="ai-typing" style={{ alignSelf: 'flex-start', padding: '0.5rem 1rem', background: 'var(--surface-color)', borderRadius: '1rem' }}>
                   <div className="typing-dots">
                      <span>.</span><span>.</span><span>.</span>
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <form onSubmit={handleSendMessage} style={{ padding: '1.5rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '1rem' }}>
            <input 
              type="text" 
              className="input" 
              placeholder="Type your experience, skills, or projects..." 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isTyping}
            />
            <button className="btn btn-primary" style={{ padding: '0.75rem', borderRadius: '0.5rem' }} disabled={isTyping}>
              <Send size={20} />
            </button>
          </form>
        </section>

        {/* Right: Real-time Profile Preview */}
        <section className="profile-preview glass" style={{ height: '80vh', overflowY: 'auto', padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Live Profile Preview</h3>
            <div className="progress-badge" style={{ fontSize: '0.8rem', fontWeight: 700, background: 'var(--primary-color)', padding: '0.2rem 0.6rem', borderRadius: '1rem' }}>
              {calculateProgress()}% Complete
            </div>
          </div>

          <div className="preview-content">
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--surface-color)', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--primary-color)' }}>
                <User size={40} className="text-muted" />
              </div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{profile.personal.name}</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{profile.personal.email}</p>
            </div>

            {/* Experience */}
            <div className="preview-section mb-2">
              <h4 className="preview-section-title"><Briefcase size={16} /> Experience</h4>
              {profile.experience.length === 0 ? (
                <p className="empty-state">Tell AI about your work history...</p>
              ) : (
                profile.experience.map((exp, i) => (
                  <div key={i} className="preview-item">
                    <h5>{exp.role} @ {exp.company}</h5>
                    <p>{exp.description.length > 100 ? exp.description.slice(0, 100) + "..." : exp.description}</p>
                  </div>
                ))
              )}
            </div>

            {/* Skills */}
            <div className="preview-section mb-2">
              <h4 className="preview-section-title"><Code size={16} /> Skills</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                {profile.skills.length === 0 ? (
                  <p className="empty-state">Add some skills via chat...</p>
                ) : (
                  profile.skills.map((skill, i) => (
                    <span key={i} className="skill-pill">{skill}</span>
                  ))
                )}
              </div>
            </div>

            {/* Projects */}
            <div className="preview-section mb-2">
              <h4 className="preview-section-title"><Layout size={16} /> Projects</h4>
              {profile.projects.length === 0 ? (
                <p className="empty-state">Share your best work...</p>
              ) : (
                profile.projects.map((proj, i) => (
                  <div key={i} className="preview-item">
                    <h5>{proj.title}</h5>
                    <p>{proj.description.length > 100 ? proj.description.slice(0, 100) + "..." : proj.description}</p>
                  </div>
                ))
              )}
            </div>

            {calculateProgress() >= 70 && (
              <button onClick={handleFinish} className="btn btn-primary w-full mt-4">
                Finish & Submit Profile <CheckCircle size={20} />
              </button>
            )}
          </div>
        </section>

      </main>

      <style>{`
        .builder-page {
          background: radial-gradient(circle at top left, rgba(99, 102, 241, 0.05) 0%, transparent 40%),
                      radial-gradient(circle at bottom right, rgba(6, 182, 212, 0.05) 0%, transparent 40%);
        }
        .preview-section-title {
           font-size: 0.8rem;
           text-transform: uppercase;
           letter-spacing: 1px;
           color: var(--primary-color);
           display: flex;
           align-items: center;
           gap: 0.5rem;
           margin-bottom: 0.75rem;
           border-bottom: 1px solid var(--glass-border);
           padding-bottom: 0.25rem;
        }
        .preview-item {
          background: var(--glass-bg);
          padding: 0.75rem;
          border-radius: 0.5rem;
          margin-bottom: 0.5rem;
          border: 1px solid var(--glass-border);
        }
        .preview-item h5 { font-size: 0.9rem; margin-bottom: 0.25rem; font-weight: 600; }
        .preview-item p { font-size: 0.8rem; color: var(--text-secondary); line-height: 1.4; }
        .empty-state { font-size: 0.8rem; color: var(--text-muted); font-style: italic; }
        .skill-pill {
           background: var(--primary-color);
           color: white;
           padding: 0.2rem 0.6rem;
           border-radius: 0.25rem;
           font-size: 0.75rem;
           font-weight: 600;
        }
        .typing-dots span {
          animation: blink 1.4s infinite both;
          font-size: 1.5rem;
          line-height: 0;
        }
        .typing-dots span:nth-child(2) { animation-delay: 0.2s; }
        .typing-dots span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes blink {
          0% { opacity: .2; }
          20% { opacity: 1; }
          100% { opacity: .2; }
        }
      `}</style>
    </div>
  );
};

export default AIProfileBuilder;
