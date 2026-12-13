import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div>
            <h3 className="font-bold text-xl text-sky-400">
              Sharika R
            </h3>

            <p className="text-slate-500 mt-2">
              Aspiring Full Stack Developer
            </p>
          </div>

          <div className="flex gap-5 text-xl">
            <a href="#">
              <FaGithub />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-500">
          © 2026 Sharika R. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;