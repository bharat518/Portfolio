import React from 'react';

function Home() {
  return (
    <div className="home-container">

      <div className="profile-section">
        <div className="profile-avatar">BR</div>
        <div className="profile-info">
          <h1>Bharat Reddy</h1>
          <p className="tagline">Computer Science Student | AI and ML Enthusiast</p>
          <a href="https://www.linkedin.com/in/bharat-reddy-447a383a4" target="_blank" rel="noopener noreferrer" className="linkedin-btn">
            View LinkedIn Profile
          </a>
        </div>
      </div>

      <section className="card">
        <h2>About Me</h2>
        <p>
          Passionate about leveraging Artificial Intelligence and Machine Learning to solve
          real-world problems that create meaningful impact. With strong skills in programming,
          data analysis, and innovative problem-solving, I aim to build scalable, efficient,
          and human-centric intelligent systems. I am driven to develop cutting-edge solutions
          across industries and contribute to technology that improves everyday life.
        </p>
      </section>

      <section className="card">
        <h2>Research Interests</h2>
        <ul>
          <li>Artificial Intelligence and Machine Learning</li>
          <li>Generative AI and Large Language Models</li>
          <li>Deep Learning and Image Processing</li>
          <li>Health Tech and Human-Centric Systems</li>
        </ul>
      </section>

      <section className="card">
        <h2>Personal Details</h2>
        <table className="details-table">
          <tbody>
            <tr>
              <td><strong>Name</strong></td>
              <td>Bharat Reddy</td>
            </tr>
            <tr>
              <td><strong>Phone</strong></td>
              <td>+91 7989054103</td>
            </tr>
            <tr>
              <td><strong>Personal Email</strong></td>
              <td>mallabharatreddy@gmail.com</td>
            </tr>
            <tr>
              <td><strong>College Email</strong></td>
              <td>se23uari020@mahindrauniversity.edu.in</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>Skills</h2>

        <div className="skill-group">
          <h3>Programming Languages</h3>
          <div className="skills-grid">
            {['C', 'C++', 'Golang', 'Python', 'JavaScript', 'TypeScript', 'R'].map(function(s) {
              return <span key={s} className="skill-badge">{s}</span>;
            })}
          </div>
        </div>

        <div className="skill-group">
          <h3>Web Technologies</h3>
          <div className="skills-grid">
            {['HTML', 'CSS', 'React', 'Next.js', 'Tailwind', 'Flask'].map(function(s) {
              return <span key={s} className="skill-badge">{s}</span>;
            })}
          </div>
        </div>

        <div className="skill-group">
          <h3>AI and Language Models</h3>
          <div className="skills-grid">
            {['LangChain', 'OpenAI API', 'Anthropic Claude', 'Retrieval QA', 'Prompt Engineering'].map(function(s) {
              return <span key={s} className="skill-badge">{s}</span>;
            })}
          </div>
        </div>

        <div className="skill-group">
          <h3>Data Science and ML</h3>
          <div className="skills-grid">
            {['TensorFlow', 'PyTorch', 'scikit-learn', 'FAISS', 'ChromaDB', 'NumPy', 'Pandas', 'SciPy'].map(function(s) {
              return <span key={s} className="skill-badge">{s}</span>;
            })}
          </div>
        </div>

        <div className="skill-group">
          <h3>Specialized Areas</h3>
          <div className="skills-grid">
            {['Image Processing', 'Deep Learning', 'Generative AI', 'Health Tech'].map(function(s) {
              return <span key={s} className="skill-badge">{s}</span>;
            })}
          </div>
        </div>

      </section>

    </div>
  );
}

export default Home;