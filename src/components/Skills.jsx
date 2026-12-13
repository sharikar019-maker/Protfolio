const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "Responsive Design",
];
function Skills() {
  return (
    <section
      id="skills"
      className="py-32"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-14">
          <span className="text-sky-400 uppercase tracking-widest text-sm">
            Skills
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Technologies I Use
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {skills.map((skill) => (
            <div
              key={skill}
              className="
                group
                bg-slate-900
                border
                border-slate-800
                rounded-2xl
                p-8
                hover:border-sky-500
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <h3 className="text-xl font-semibold group-hover:text-sky-400 transition">
                {skill}
              </h3>

              <p className="text-slate-400 mt-3">
                Building modern and scalable
                applications using {skill}.
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;