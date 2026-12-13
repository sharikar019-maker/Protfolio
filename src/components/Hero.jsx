
function Hero() {
  const resumeUrl =
    "https://drive.google.com/uc?export=download&id=1fa7h6RFfDgMd0AtMsfPX89c8TijlVcS6";

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* Background Blur */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-sky-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="max-w-3xl">

          <span className="inline-block px-4 py-2 rounded-full border border-sky-500/30 text-sky-400 text-sm mb-6">
            Available For Opportunities
          </span>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
            Hi, I'm{" "}
            <span className="text-sky-400">
              Sharika R
            </span>
          </h1>

          <h2 className="text-2xl md:text-4xl text-slate-300 font-medium mb-6">
            Full Stack Developer
          </h2>

          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mb-10">
            Passionate about building modern,
            scalable and responsive web applications
            with React, JavaScript and modern web
            technologies.
          </p>

          <div className="flex flex-wrap gap-4">

            {/* Download Resume Button */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                px-8
                py-4
                rounded-xl
                bg-sky-500
                hover:bg-sky-600
                transition-all
                duration-300
                font-medium
                text-white
              "
            >
              Download Resume
              <span>↓</span>
            </a>

            {/* Contact Button */}
            <a
              href="#contact"
              className="
                inline-flex
                items-center
                px-8
                py-4
                rounded-xl
                border
                border-slate-700
                hover:border-sky-500
                hover:bg-slate-900
                transition-all
                duration-300
                text-white
              "
            >
              Contact Me
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
