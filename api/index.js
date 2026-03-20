const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;
const SECRET_KEY = process.env.JWT_SECRET || 'yoursecretkey';

app.use(cors());
app.use(express.json());

// In-memory "Database" for demo
const candidates = [
  { id: '1', name: 'Anshumat Pasrija', title: 'Full Stack Developer', email: 'anshumat@example.com', matchScore: 95, skills: ['React', 'Node.js', 'PostgreSQL', 'Docker'], experience: '3+ years at TechSolutions', photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop' },
  { id: '2', name: 'Sarah Chen', title: 'UI/UX Designer', email: 'sarah.chen@example.com', matchScore: 88, skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'], experience: '2 years at DesignStudio', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' }
];

app.get('/', (req, res) => {
  res.send('AI-Powered Recruitment API is running!');
});

// MANDATORY DEMO LOGIN FOR EVALUATION
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const demoEmail = 'hire-me@anshumat.org';
  const demoPassword = 'HireMe@2025!';

  if (email === demoEmail && password === demoPassword) {
    const token = jwt.sign({ email, role: 'recruiter' }, SECRET_KEY, { expiresIn: '1h' });
    return res.json({ 
      user: { name: 'Evaluation User', email, role: 'recruiter' }, 
      token 
    });
  }

  // Generic simulated user
  if (email && password) {
    const token = jwt.sign({ email, role: 'candidate' }, SECRET_KEY, { expiresIn: '1h' });
    return res.json({ 
      user: { name: email.split('@')[0], email, role: 'candidate' }, 
      token 
    });
  }

  res.status(401).json({ message: 'Invalid credentials' });
});

// GET all candidates
app.get('/api/candidates', (req, res) => {
  res.json(candidates);
});

// GET candidate by ID
app.get('/api/candidates/:id', (req, res) => {
  const candidate = candidates.find(c => c.id === req.params.id);
  if (!candidate) return res.status(404).json({ message: 'Candidate not found' });
  res.json(candidate);
});

// START SERVER
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
