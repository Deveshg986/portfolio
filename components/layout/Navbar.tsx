
import { NavLink } from "../ui/Navlink";

export default function Navbar() {
  return (
    <nav className="font-ubuntu fixed top-0 left-0 z-50 w-full px-6 py-5 text-lg sm:text-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-white/10 px-6 py-4 shadow-lg backdrop-blur-md">
        
        <a href="#home" className="font-bold tracking-wider text-white transition-opacity hover:opacity-80">
          DG
        </a>

        <div className="flex items-center gap-6 md:flex lg:gap-8">
          <NavLink href="#home">Home</NavLink>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#skills">Skills</NavLink>
          <NavLink href="#project">Project</NavLink>
          <NavLink href="#certificates">Certificates</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </div>
        
      </div>
    </nav>
  );
}