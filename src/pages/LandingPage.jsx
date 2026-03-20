import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Zap, PieChart, ShieldCheck, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="badge">New: AI-Assisted Smart Profiles</div>
          <h1>
            The End of <span className="title-gradient">Resume PDFs.</span>
          </h1>
          <p>
            Traditional resumes are broken. Stop uploading files and start building your career story 
            with our structured, AI-powered matching system.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => navigate('/signup')}>
              Build Your Profile <ArrowRight size={20} />
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/login')}>
              Recruiter Login
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="features container">
        <div className="text-center">
          <h2 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Why Smart Profiles?</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Better for candidates. Better for recruiters.</p>
        </div>

        <div className="feature-grid">
          <motion.div 
            className="feature-card glass"
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Zap className="feature-icon" />
            <h3>AI-Assisted Input</h3>
            <p>Our AI helps you articulate your achievements. No more writer's block or formatting headaches.</p>
          </motion.div>

          <motion.div 
            className="feature-card glass"
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <PieChart className="feature-icon" />
            <h3>Structured Data</h3>
            <p>Your skills and experience are captured in a way that's easy for hiring managers to compare and shortlist.</p>
          </motion.div>

          <motion.div 
            className="feature-card glass"
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <ShieldCheck className="feature-icon" />
            <h3>Zero Bias</h3>
            <p>By focusing on skills and quantifiable impact, we remove the noise and bias found in traditional resumes.</p>
          </motion.div>
        </div>
      </section>

      {/* Social Proof / Trust */}
      <section className="mt-4 text-center mb-2">
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
          Trusted by top hiring teams
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginTop: '1.5rem', opacity: 0.5 }}>
          {/* Fictional Logos */}
          <Sparkles /> <span>TechFlow</span>
          <Sparkles /> <span>NexGen</span>
          <Sparkles /> <span>InnoHire</span>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
