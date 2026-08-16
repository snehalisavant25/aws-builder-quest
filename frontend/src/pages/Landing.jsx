function Landing() {
  return (
    <div className="page">

      <section className="hero">

        <div className="hero-content">

          <p className="eyebrow">
            AWS STUDENT BUILDER GROUP
          </p>

          <h1>
            Learn AWS.
            <br />
            Build Real Projects.
            <br />
            <span>Level Up Together.</span>
          </h1>

          <p className="hero-description">
            Builder Quest is a gamified learning and collaboration
            platform designed for AWS Student Builder Groups.
          </p>

          <div className="hero-buttons">

            <a href="/dashboard" className="primary-button">
              Start Your Quest
            </a>

            <a href="/challenges" className="secondary-button">
              Explore Challenges
            </a>

          </div>

        </div>

      </section>

      <section className="features">

        <h2>Everything You Need to Become a Builder</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>🎯 Challenges</h3>
            <p>
              Complete hands-on AWS challenges and earn XP.
            </p>
          </div>

          <div className="feature-card">
            <h3>🏆 Badges</h3>
            <p>
              Unlock achievements as you grow your AWS skills.
            </p>
          </div>

          <div className="feature-card">
            <h3>🚀 Projects</h3>
            <p>
              Showcase the AWS projects you build.
            </p>
          </div>

          <div className="feature-card">
            <h3>🤝 Community</h3>
            <p>
              Connect with builders and participate in events.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Landing;