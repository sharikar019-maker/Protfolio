function About() {
  return (
    <section
      id="about"
      className="py-32 bg-slate-900"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-12">
          <span className="text-sky-400 uppercase tracking-widest text-sm">
            About
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            My Journey
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
            <h3 className="text-xl font-semibold mb-4">
              Who I Am
            </h3>

            <p className="text-slate-400 leading-8">
              I'm a self-taught developer currently
              learning Full Stack Web Development and
              building practical projects to strengthen
              my skills.
            </p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
            <h3 className="text-xl font-semibold mb-4">
              Career Goal
            </h3>

            <p className="text-slate-400 leading-8">
              My goal is to become a professional Full
              Stack Developer and contribute to
              real-world products that solve meaningful
              problems.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;