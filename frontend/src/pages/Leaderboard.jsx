function Leaderboard() {
  const builders = [
    { rank: "🥇", name: "Aditi", xp: 1250 },
    { rank: "🥈", name: "Rahul", xp: 1100 },
    { rank: "🥉", name: "Shruti", xp: 950 },
    { rank: "4", name: "Priya", xp: 820 },
    { rank: "5", name: "Arjun", xp: 760 }
  ];

  return (
    <div className="content-page">

      <div className="page-heading">
        <p className="eyebrow">COMPETE & GROW</p>
        <h1>Builder Leaderboard</h1>
        <p>
          See who's leading the AWS learning journey.
        </p>
      </div>

      <div className="leaderboard">

        {builders.map((builder) => (

          <div className="leader-row" key={builder.name}>

            <span className="rank">
              {builder.rank}
            </span>

            <strong>
              {builder.name}
            </strong>

            <span>
              {builder.xp} XP
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Leaderboard;