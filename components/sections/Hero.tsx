import Button from "../ui/Button";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
export default function Hero() {
  return (
    <section id="home"  className="min-h-screen flex items-center justify-center p-6 font-ubuntu">
      <div
    className="
      relative
      w-full
      max-w-5xl
      min-h-[70vh]
      rounded-3xl
      border border-white/10
      bg-white/5
      backdrop-blur-md
      shadow-2xl
      shadow-cyan-500/10
      overflow-hidden
      p-8 md:p-12 space-y-4
    "
  >
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />

          <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />
        </div>
        <p className="text-lg text-gray-400">
          👋 Hi, I&apos;m
        </p>
        <h1 className="font-name text-8xl font-bold">
           Devesh {" "} <br />
          <span className="bg-linear-to-r from-cyan-600 to-cyan-400 bg-clip-text text-transparent font-bold">Gawas</span>
        </h1>

        <h2 className="text-2xl text-cyan-400">
          Aspiring AI Engineer | Full Stack Developer
        </h2>

        <p className="text-gray-600 max-w-xl leading-7">
          I&apos;m a Computer Science student passionate about building modern web
          applications and AI-powered solutions that solve real-world problems.
        </p>
        <div className="flex justify-start gap-4">
            <Button className="hover:bg-cyan-400 hover:text-black hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/40
            ">
                View Project
            </Button>
            <Button className="hover:bg-cyan-400 hover:text-black hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/40
            ">
                Contact me
            </Button>
        </div>
        <div className="flex items-center justify-center border max-w-xl border-white/10 bg-white/5 py-3 backdrop-blur-md rounded-xl">
          <div className="flex justify-center items-center gap-8">
            <a
              href="mailto:deveshg986@gmail.com"
              className="text-gray-500 hover:text-cyan-400 transition-colors duration-300 flex flex-row gap-2"
              aria-label="Email"
            >
              <FaEnvelope size={24} />
              Email
            </a>

            <a
              href="https://github.com/Deveshg986"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-cyan-400 transition-colors duration-300 flex flex-row gap-2"
              aria-label="GitHub"
            >
              <FaGithub size={24} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/devesh-gawas-b8792733a/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-cyan-400 transition-colors duration-300 flex flex-row gap-2"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={24} />
              Linkedin
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}