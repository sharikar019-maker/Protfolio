function Education() {
  return (
    <section id="education" className="py-32">
      <div className="max-w-5xl mx-auto px-6">

        <div className="mb-14">
          <span className="text-sky-400 uppercase tracking-widest text-sm">
            Education
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Learning Journey
          </h2>
        </div>

        <div className="space-y-8">

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold">
              BA Political Science (Hons)
            </h3>

            <p className="text-slate-400 mt-2">
              IGNOU University
            </p>

            <p className="text-slate-500 mt-4">
              Pursuing graduation while developing
              professional skills in web development.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold">
              Full Stack Web Development
            </h3>

            <p className="text-slate-400 mt-2">
              Bridgeon Institute
            </p>

            <p className="text-slate-500 mt-4">
              Learning React, Node.js, Express,
              MongoDB, Git, and modern web technologies.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;