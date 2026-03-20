# TalentAI: AI-Powered Recruitment Platform

TalentAI is a modern recruitment experience designed to eliminate the inefficiencies of traditional resume-based hiring. Instead of uploading static PDF resumes, candidates engage with an AI-assisted profile builder that captures structured, high-quality data.

## 🚀 Objective
Redesign the hiring process by replacing PDF uploads with **Smart Profile Creation**. This ensures:
- **Zero Parsing Errors**: Data is captured directly in a structured format.
- **Consistent Comparison**: Recruiters can compare candidates side-by-side using standardized metrics.
- **Reduced Bias**: Focus on skills and quantifiable impact rather than resume formatting.

## 🛠️ Tech Stack
- **Frontend**: Vite + React (Fast, modern, and high performance).
- **Animations**: Framer Motion (Premium micro-interactions and transitions).
- **Icons**: Lucide React.
- **Styling**: Vanilla CSS (Custom design system with glassmorphism).
- **Backend**: Node.js + Express.
- **Routing**: React Router DOM.

## 📦 Project Structure
- `/frontend` → React + Vite UI.
- `/backend` → Express API with JWT authentication and mock data.
- `README.md` → Project documentation.

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v18+)
- npm

### 1. Clone the repository
```bash
git clone <your-repo-link>
cd AI-Powered-Recruitment
```

### 2. Setup Backend
```bash
cd backend
npm install
npm start
```
The backend will run on `http://localhost:5001`.

### 3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:5173` (or the port shown in your terminal).

## 🔑 Demo Login (Mandatory)
For evaluation purposes, use the following credentials to access the recruiter dashboard:
- **Email**: hire-me@anshumat.org
- **Password**: HireMe@2025!

## ✨ Key Features
1. **Conversational Profile Builder**: AI asks targeted questions to extract skills, experience, and projects.
2. **Live Profile Preview**: Real-time visualization of the candidate's profile as they chat.
3. **AI Match Score**: Recruiters see how well a candidate fits a role using a proprietary match algorithm (simulated).
4. **Structured Dashboards**: Clean, data-driven views for both candidates and recruiters.
5. **PDF Export**: Generate a professional resume from structured data with one click.

## 🧠 Approach & Thinking
The core challenge was to make profile creation as natural as a chat. Many candidates struggle with "blank page syndrome" when writing resumes. By using a bot-driven guided flow, we reduce cognitive load and ensure that important details (like project impact and specific tools) are not missed. For recruiters, the structured data allows for faster decision-making without the "noise" of varying PDF formats.

---
**Author**: Antigravity (AI Assistant)
**Internship Assignment**: Web Design - AI-Powered Recruitment
