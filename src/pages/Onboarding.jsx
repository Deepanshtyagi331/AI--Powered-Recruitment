import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, MessageSquare, Briefcase, Award } from 'lucide-react';
import Navbar from '../components/Navbar';

const Onboarding = ({ user }) => {
  const navigate = useNavigate();

  const steps = [
    { icon: <MessageSquare />, title: "Tell your story", desc: "Chat with our AI about your achievements." },
    { icon: <Briefcase />, title: "Showcase skills", desc: "We'll suggest skills based on your experience." },
    { icon: <Award />, title: "Stand out", desc: "Get a structured profile that recruiters love." }
  ];

  return (
    <div className="onboarding-page">
      <Navbar user={user} />
      
      <main className="container flex flex-col items-center justify-center min-h-screen pt-20">
        <motion.div 
          className="text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Sparkles className="logo-icon mb-2 mx-auto" style={{ height: '4rem', width: '4rem' }} />
          <h1 className="mb-2">Welcome, {user.name}!</h1>
          <p className="mb-2" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>
            Let's build your professional identity. No PDF uploads, just a conversation between you and our AI.
          </p>
          
          <div className="feature-grid mb-2" style={{ textAlign: 'left' }}>
            {steps.map((step, idx) => (
              <motion.div 
                key={idx} 
                className="glass p-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}
              >
                <div style={{ color: 'var(--primary-color)' }}>{step.icon}</div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{step.title}</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <button 
            className="btn btn-primary" 
            style={{ padding: '1rem 3rem', fontSize: '1.25rem' }}
            onClick={() => navigate('/profile-builder')}
          >
            Build My Profile
          </button>
        </motion.div>
      </main>
    </div>
  );
};

export default Onboarding;
