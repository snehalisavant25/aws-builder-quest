function Projects() {
  const projects = [
    {
      title: "Smart Irrigation",
      author: "Snehali",
      services: "AWS IoT • Lambda • DynamoDB"
    },
    {
      title: "AI Resume Analyzer",
      author: "Builder Community",
      services: "Amazon Bedrock • S3 • Lambda"
    }
  ];

  return (
    <div className="content-page">

      <div className="page-heading">
        <p className="eyebrow">BUILDERS</p>
        <h1>Project Showcase</h1>
        <p>
          Explore what AWS Student Builders are creating.
        </p>
      </div>

      <div className="project-grid">

        {projects.map((project) => (

          <div className="project-card" key={project.title}>

            <div className="project-icon">
              🚀
            </div>

            <h2>{project.title}</h2>

            <p>
              Built by {project.author}
            </p>

            <span>
              {project.services}
            </span>

            <button>
              View Project
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Projects;