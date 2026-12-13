
const projects = [
  {
    id: 1,
    title: "Soniq - E-Commerce Website",
    description:
      "A responsive e-commerce platform for headphones featuring product listings, shopping cart functionality, and a modern user interface.",
    tech: ["React.js", "Tailwind CSS", "JavaScript", "MongoDB"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
    github:
      "https://github.com/sharikar019-maker/soniq-backend",
  },
  {
    id: 2,
    title: "DietMate - Diet Consultation Platform",
    description:
      "A full-stack diet consultation platform connecting users with dieticians. Features include subscription management, personalized diet plans, real-time chat, video consultations, and appointment booking.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Zustand",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "WebRTC",
    ],
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    github:
      "https://github.com/sharikar019-maker/diteMate--backend",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-32 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-14">
          <span className="text-sky-400 uppercase tracking-widest text-sm">
            Projects
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Featured Work
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="
                overflow-hidden
                rounded-3xl
                bg-slate-800/50
                border border-slate-700
                hover:border-sky-500
                hover:-translate-y-2
                transition-all duration-300
              "
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-400 mb-5 leading-7">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="
                        px-3 py-1
                        rounded-full
                        bg-slate-700
                        text-sm
                        text-slate-300
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex
                      items-center
                      gap-2
                      px-5 py-3
                      rounded-lg
                      bg-sky-500
                      hover:bg-sky-600
                      text-white
                      transition
                    "
                  >
                    GitHub
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
