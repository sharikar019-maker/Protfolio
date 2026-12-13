
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = `Portfolio Contact - Message from ${name}`;

    const body = `
Name: ${name}
Email: ${email}

Message:
${message}
    `;

    const mailtoLink = `mailto:sharikar019@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;

    e.target.reset();
  };

  return (
    <section
      id="contact"
      className="py-32 bg-slate-900"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-14">
          <span className="text-sky-400 uppercase tracking-widest text-sm">
            Contact
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Let's Connect
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Section */}

          <div>
            <p className="text-slate-400 leading-8 mb-8">
              I'm currently looking for Full Stack Developer
              and Junior Developer opportunities. Feel free
              to reach out if you have an opportunity or
              would like to connect!
            </p>

            <div className="space-y-6">

              {/* Email */}

              <a
                href="mailto:sharikar019@gmail.com"
                className="flex items-center gap-4 text-slate-300 hover:text-sky-400 transition"
              >
                <FaEnvelope className="text-xl text-sky-400" />
                sharikar019@gmail.com
              </a>

              {/* LinkedIn */}

              <a
                href="https://www.linkedin.com/in/sharikar/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-slate-300 hover:text-sky-400 transition"
              >
                <FaLinkedin className="text-xl text-sky-400" />
                LinkedIn Profile
              </a>

              {/* GitHub */}

              <a
                href="https://github.com/sharikar019-maker"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-slate-300 hover:text-sky-400 transition"
              >
                <FaGithub className="text-xl text-sky-400" />
                GitHub Profile
              </a>

            </div>
          </div>

          {/* Right Section - Contact Form */}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="
                w-full
                p-4
                rounded-xl
                bg-slate-800
                border border-slate-700
                text-white
                placeholder:text-slate-400
                outline-none
                focus:border-sky-500
                transition
              "
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="
                w-full
                p-4
                rounded-xl
                bg-slate-800
                border border-slate-700
                text-white
                placeholder:text-slate-400
                outline-none
                focus:border-sky-500
                transition
              "
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              required
              className="
                w-full
                p-4
                rounded-xl
                bg-slate-800
                border border-slate-700
                text-white
                placeholder:text-slate-400
                outline-none
                focus:border-sky-500
                transition
                resize-none
              "
            />

            <button
              type="submit"
              className="
                px-8
                py-4
                rounded-xl
                bg-sky-500
                hover:bg-sky-600
                text-white
                font-semibold
                transition
              "
            >
              Send Message →
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;
