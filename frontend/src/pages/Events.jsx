function Events() {
  const events = [
    {
      title: "AWS GenAI Workshop",
      date: "20 August 2026",
      location: "Online"
    },
    {
      title: "Serverless Saturday",
      date: "28 August 2026",
      location: "AWS Student Builder Group"
    }
  ];

  return (
    <div className="content-page">

      <div className="page-heading">
        <p className="eyebrow">COMMUNITY</p>
        <h1>Upcoming Events</h1>
        <p>
          Learn, connect and build together.
        </p>
      </div>

      <div className="event-grid">

        {events.map((event) => (

          <div className="event-card" key={event.title}>

            <span>📅 {event.date}</span>

            <h2>{event.title}</h2>

            <p>📍 {event.location}</p>

            <button>
              Register
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Events;