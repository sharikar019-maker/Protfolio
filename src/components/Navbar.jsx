import { FaBars } from "react-icons/fa";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-slate-950/70 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-sky-400">
          Sharika
        </h1>

        <ul className="hidden md:flex gap-8 text-slate-300">
          <li><a href="#about" className="hover:text-sky-400">About</a></li>
          <li><a href="#skills" className="hover:text-sky-400">Skills</a></li>
          <li><a href="#projects" className="hover:text-sky-400">Projects</a></li>
          <li><a href="#contact" className="hover:text-sky-400">Contact</a></li>
        </ul>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          <FaBars />
        </button>

      </div>
    </nav>
  );
}

export default Navbar;