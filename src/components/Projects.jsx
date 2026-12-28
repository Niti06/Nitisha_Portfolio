import { PROJECTS } from "../constants";
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";

const Projects = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="border-b border-neutral-800 bg-black px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center
          font-['Cormorant_Garamond'] text-5xl
          font-medium text-white md:text-6xl">
          Projects
        </h2>

        <div className="grid auto-rows-fr grid-cols-1
          gap-6 md:grid-cols-2 lg:grid-cols-3">

          {PROJECTS.map((project, index) => (
            <motion.a
              key={project.repoName}
              href={project.live || project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                delay: reduceMotion ? 0 : (index % 3) * 0.1,
              }}
              className="group flex h-full flex-col overflow-hidden
                rounded-2xl border border-neutral-800 bg-neutral-950
                transition-all duration-300 hover:-translate-y-1
                hover:border-cyan-400/50 focus-visible:ring-2
                focus-visible:ring-cyan-400"
            >
              {/* Project Image */}
              <div className="relative flex aspect-video w-full
                items-center justify-center overflow-hidden
                bg-gradient-to-br from-neutral-900 to-black">

                <FaGithub className="text-5xl text-neutral-600" />

                <img
                  src={
                    project.image ||
                    `https://opengraph.githubassets.com/1/Niti06/${project.repoName}`
                  }
                  alt={`${project.title} preview`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                  className="absolute inset-0 h-full w-full
                    object-cover transition-transform duration-500
                    group-hover:scale-105"
                />
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-3 text-xl font-semibold
                  leading-snug text-white transition-colors
                  group-hover:text-cyan-400">
                  {project.title}
                </h3>

                <p className="mb-5 text-sm leading-6 text-neutral-400">
                  {project.subtitle}
                </p>

                {/* Technology Stack */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-neutral-800
                        bg-black px-2.5 py-1 text-xs text-neutral-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Link */}
                <div className="mt-auto flex items-center
                  justify-between border-t border-neutral-800 pt-4">

                  <span className="flex items-center gap-2
                    text-sm font-medium text-cyan-400">
                    {project.live ? "View Website" : "View Repository"}
                    <FaArrowUpRightFromSquare />
                  </span>

                  <FaGithub className="text-xl text-neutral-400" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
