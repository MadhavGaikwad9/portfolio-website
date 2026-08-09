function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: "StayNest",
      tagline: "Full Stack Property Booking Platform",
      story:
        "I built StayNest to simulate how a production-grade booking app handles listings, media, and reservation workflows end to end.",
      features: [
        "User authentication and authorization",
        "Property listing creation and management",
        "Image uploads for properties",
        "Booking functionality",
        "Responsive UI",
        "RESTful API integration",
      ],
      technologies: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "JWT Authentication",
        "Cloud Image Storage",
      ],
      githubUrl: "https://github.com/MadhavGaikwad9/StayNest-project",
      liveDemoUrl: "https://staynest-demo.example.com",
      insight:
        "This project helped me understand full-stack architecture, API design, and managing complex state between frontend and backend.",
    },{
      id:2,
      title:"Government complaint portal",
      tagline:"Turning Public Concerns into Digital Solutions.",
      story:"I built this government complaint portal to simulate how a modern digital governance platform manages citizen complaints, tracks their progress, and streamlines communication between citizens and government authorities.",
      features: [
  "Citizen registration and secure authentication",
  "Online complaint submission and management",
  "Complaint status tracking and updates",
  "Admin dashboard for complaint management",
  "Complaint categorization and priority handling",
  "Role-based access control",
  "RESTful API integration",
  "Error handling and validation",
  "Responsive user interface",
],
  technologies :["Node.js", "Express.js" ,"MongoDB"],
  githubUrl : "https://github.com/MadhavGaikwad9/gov-complaint-portal",
  insight : "Built to simulate a real-world government platform, focusing on transparent complaint tracking, efficient administration, and seamless citizen communication."
    },
    {
      id: 2,
      title: "CRUD Post Simple API",
      tagline: "Backend REST API Project",
      story:
        "I created this API-first project to strengthen my backend fundamentals and practice writing maintainable server-side code.",
      features: [
        "Create, Read, Update, Delete posts",
        "RESTful route structure",
        "JSON-based API responses",
        "Error handling middleware",
        "Organized MVC project structure",
      ],
      technologies: ["Node.js", "Express.js", "MongoDB"],
      githubUrl: "https://github.com/MadhavGaikwad9/crud-posts-simple-api-project",
      liveDemoUrl: "",
      insight:
        "This project strengthened my understanding of backend architecture, API testing, and clean route/controller separation.",
    },
    {
      id: 3,
      title: "Currently Building",
      tagline: "Upcoming Project",
      story:
        "I am currently exploring advanced full-stack patterns and design decisions to build a more scalable and resilient application.",
      features: [
        "Scalable backend architecture",
        "Advanced authentication",
        "Performance optimization",
        "Clean UI/UX",
      ],
      technologies: ["MERN Stack"],
      githubUrl: "https://github.com/MadhavGaikwad9",
      liveDemoUrl: "",
      insight:
        "I am continuously improving my development workflow and exploring better ways to build scalable applications.",
    },
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-brand/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl dark:bg-sky-500/20" />

      <p className="inline-flex rounded-full border border-slate-200/80 bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 backdrop-blur dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
        Featured Projects
      </p>
      <h1 className="mt-4 text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-4xl">
        Things I&apos;ve Built
      </h1>
      <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-300">
        Real products, APIs, and experiments that helped me grow as a full-stack engineer.
        I focus on building practical systems, clean experiences, and maintainable code.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-slate-700 dark:from-slate-900 dark:to-slate-800"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand/15 blur-2xl" />
            </div>

            <div className="relative">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {project.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-brand dark:text-sky-300">
                {project.tagline}
              </p>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {project.story}
            </p>

            <div className="mt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Key Features
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                {project.features.map((feature) => (
                  <li key={`${project.id}-${feature}`} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-brand" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Tech Stack
              </h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={`${project.id}-${tech}`}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition group-hover:border-brand/40 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
              <p className="font-semibold text-slate-900 dark:text-slate-100">Developer Insight</p>
              <p className="mt-1 leading-6">{project.insight}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 pt-1">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.09 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.32 9.32 0 0 1 12 6.9c.85 0 1.7.12 2.5.36 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.96-2.34 4.83-4.57 5.08.36.32.68.95.68 1.92 0 1.39-.01 2.5-.01 2.84 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z" />
                </svg>
                GitHub Repo
              </a>

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M14 3h7v7" />
                    <path d="M10 14 21 3" />
                    <path d="M21 14v7h-7" />
                    <path d="M3 10V3h7" />
                    <path d="m3 3 7 7" />
                  </svg>
                  Live Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsPage;
