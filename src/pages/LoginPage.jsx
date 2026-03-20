import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, Mail, Lock, ArrowRight } from 'lucide-react';

const LoginPage = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    // Predefined demo credentials
    const demoEmail = 'hire-me@anshumat.org';
    const demoPassword = 'HireMe@2025!';

    if (email === demoEmail && password === demoPassword) {
      const demoUser = {
        name: 'Evaluation User',
        email: demoEmail,
        role: 'recruiter', // Demo user as recruiter for convenience but can be either
        token: 'demo-token-123'
      };
      localStorage.setItem('user', JSON.stringify(demoUser));
      setUser(demoUser);
      navigate('/dashboard');
    } else if (email && password) {
      // Simulate other user login
      const newUser = {
        name: email.split('@')[0],
        email: email,
        role: 'candidate',
        token: 'simulated-token'
      };
      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);
      navigate('/onboarding');
    } else {
      setError('Invalid email or password');
    }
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
          <h2>Welcome Back</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Sign in to TalentAI</p>
        </div>

        <form onSubmit={handleLogin}>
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

          {error && <p className="error-text" style={{ color: 'var(--error-color)', marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}

          <button type="submit" className="btn btn-primary w-full" style={{ width: '100%', justifyContent: 'center' }}>
            Sign In <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-4 text-center">
          <p style={{ color: 'var(--text-secondary)' }}>Don't have an account? <Link to="/signup" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Sign up</Link></p>
        </div>

        <div className="mt-4 p-4 glass" style={{ borderStyle: 'dashed', borderColor: 'var(--primary-color)' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--primary-color)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Demo Login for Evaluator</p>
          <p style={{ fontSize: '0.875rem' }}><strong>Email:</strong> hire-me@anshumat.org</p>
          <p style={{ fontSize: '0.875rem' }}><strong>Password:</strong> HireMe@2025!</p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
