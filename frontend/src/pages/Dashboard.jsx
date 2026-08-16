function Dashboard() {
  return (
    <div className="dashboard-page">

      <div className="dashboard-header">

        <p className="eyebrow">
          YOUR BUILDER JOURNEY
        </p>

        <h1>Hello, Builder! 👋</h1>

        <p>
          Keep learning, keep building, keep leveling up.
        </p>

      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <span>LEVEL</span>
          <strong>7</strong>
          <p>Builder</p>
        </div>

        <div className="stat-card">
          <span>XP</span>
          <strong>720</strong>
          <p>+120 this week</p>
        </div>

        <div className="stat-card">
          <span>CHALLENGES</span>
          <strong>12</strong>
          <p>Completed</p>
        </div>

        <div className="stat-card">
          <span>BADGES</span>
          <strong>5</strong>
          <p>Earned</p>
        </div>

      </div>

      <div className="quest-card">

        <div>

          <span className="quest-label">
            🔥 CURRENT QUEST
          </span>

          <h2>
            Deploy Your First Lambda Function
          </h2>

          <p>
            Learn the basics of AWS Lambda by deploying
            your first serverless function.
          </p>

        </div>

        <button>
          Start Quest
        </button>

      </div>

    </div>
  );
}

export default Dashboard;