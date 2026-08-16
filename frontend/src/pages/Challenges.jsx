function Challenges() {
  const challenges = [
    {
      title: "S3 Explorer",
      description: "Create your first S3 bucket.",
      difficulty: "Beginner",
      xp: 50
    },
    {
      title: "Lambda Starter",
      description: "Deploy your first Lambda function.",
      difficulty: "Beginner",
      xp: 100
    },
    {
      title: "DynamoDB Builder",
      description: "Create your first DynamoDB table.",
      difficulty: "Intermediate",
      xp: 150
    }
  ];

  return (
    <div className="content-page">

      <div className="page-heading">
        <p className="eyebrow">LEVEL UP</p>
        <h1>AWS Challenges</h1>
        <p>
          Complete hands-on challenges and earn XP.
        </p>
      </div>

      <div className="challenge-grid">

        {challenges.map((challenge) => (

          <div className="challenge-card" key={challenge.title}>

            <span className="difficulty">
              {challenge.difficulty}
            </span>

            <h2>{challenge.title}</h2>

            <p>{challenge.description}</p>

            <div className="challenge-bottom">

              <strong>
                +{challenge.xp} XP
              </strong>

              <button>
                Start Challenge
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Challenges;