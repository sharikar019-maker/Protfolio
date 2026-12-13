
function Experience() {
  const experiences = [
    {
      title: "Full Stack Developer Intern",
      company: "Bridgeon Solutions",
      period: "Internship",
      description:
        "Gained practical experience in full-stack web development by building and implementing real-world application features. Worked with technologies like JavaScript, React, Node.js, Express.js, and MongoDB. Followed a structured learning and development process with weekly technical reviews, mentor guidance, and continuous feedback to improve code quality and problem-solving skills.",
    },
    {
      title: "Freelance UI/UX Designer",
      company: "Self Employed",
      period: "Freelance",
      description:
        "Designed modern and user-friendly interfaces for clients. Focused on improving usability, visual hierarchy, navigation, and overall user experience using Figma and Adobe XD.",
    },
  ];

  return (
    <section id="experience" className="py-32 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-14">
          <span className="text-sky-400 uppercase tracking-widest text-sm">
            Experience
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Professional Experience
          </h2>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="
                bg-slate-800/50
                border
                border-slate-700
                rounded-2xl
                p-8
                hover:border-sky-500
                transition-all
                duration-300
              "
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 mb-4">
                <div>
                  <h3 className="text-2xl font-semibold">
                    {exp.title}
                  </h3>

                  <p className="text-sky-400">
                    {exp.company}
                  </p>
                </div>

                <span className="text-slate-400">
                  {exp.period}
                </span>
              </div>

              <p className="text-slate-400 leading-8">
                {exp.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;
