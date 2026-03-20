import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, Mail, Lock, User, ArrowRight } from 'lucide-react';

const SignupPage = ({ setUser }) => {
  const [role, setRole] = useState('candidate');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    const newUser = {
      name,
      email,
      role,
      token: 'simulated-token'
    };
    localStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);
    navigate(role === 'candidate' ? '/onboarding' : '/dashboard');
  };

  return (
    <div className="auth-page">
      <motion.div 
        className="auth-card glass"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="auth-title">
          <Sparkles className="logo-icon mb-2" style={{ margin: '0 auto' }} />
          <h2>Join TalentAI</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Get started for free</p>
        </div>

        <div className="role-selector mb-2 glass" style={{ display: 'flex', padding: '0.25rem' }}>
          <button 
            className={`btn btn-sm ${role === 'candidate' ? 'btn-primary' : ''}`}
            style={{ flex: 1, background: role === 'candidate' ? 'linear-gradient(135deg, var(--primary-color), var(--accent-color))' : 'transparent', color: role === 'candidate' ? 'white' : 'var(--text-secondary)' }}
            onClick={() => setRole('candidate')}
          >
            Candidate
          </button>
          <button 
             className={`btn btn-sm ${role === 'recruiter' ? 'btn-primary' : ''}`}
             style={{ flex: 1, background: role === 'recruiter' ? 'linear-gradient(135deg, var(--primary-color), var(--accent-color))' : 'transparent', color: role === 'recruiter' ? 'white' : 'var(--text-secondary)' }}
             onClick={() => setRole('recruiter')}
          >
            Recruiter
          </button>
        </div>

        <form onSubmit={handleSignup}>
          <div className="input-group">
            <label className="label">Full Name</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                className="input" 
                placeholder="John Doe"
                style={{ paddingLeft: '3rem' }}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label className="label">Work Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="email" 
                className="input" 
                placeholder="email@example.com"
                style={{ paddingLeft: '3rem' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label className="label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="password" 
                className="input" 
                placeholder="••••••••"
                style={{ paddingLeft: '3rem' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full" style={{ width: '100%', justifyContent: 'center' }}>
            {role === 'candidate' ? 'Build My Profile' : 'Start Hiring'} <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-4 text-center">
          <p style={{ color: 'var(--text-secondary)' }}>Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Sign in</Link></p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignupPage;
