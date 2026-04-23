import React from 'react';

const projects = [
  {
    id: 1,
    title: 'Voice OTC Trading Assistant',
    duration: 'Mar – May 2025 | Mahindra University',
    description: 'Built a voice-enabled OTC trading assistant using Bland.ai APIs with Flask backend, real-time voice intent parsing, and a JavaScript UI.',
    tech: ['Python', 'Flask', 'Bland.ai', 'JavaScript'],
    github: 'https://github.com/your-username/voice-otc-trading-assistant',
  },
  {
    id: 2,
    title: 'NLP Word2Vec',
    duration: 'Oct – Nov 2025 | Mahindra University',
    description: 'Implemented Word2Vec skip-gram from scratch in Python, trained embeddings, and visualized semantic similarity on custom datasets.',
    tech: ['Python', 'NLP', 'Word2Vec', 'NumPy'],
    github: 'https://github.com/your-username/nlp-word2vec',
  },
];

function Projects() {
  return (
    <div className="projects-container">
      <h1>My Projects</h1>
      <p className="projects-subtitle">Here are some things I've built:</p>
      <div className="projects-grid">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <h2>{project.title}</h2>
            <p className="project-duration">📅 {project.duration}</p>
            <p>{project.description}</p>
            <div className="tech-tags">
              {project.tech.map(t => (
                <span key={t} className="tech-badge">{t}</span>
              ))}
            </div>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="github-btn">
              View on GitHub →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;