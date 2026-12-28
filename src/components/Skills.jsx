import { motion, useReducedMotion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaChartLine,
  FaTools,
} from "react-icons/fa";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: FaCode,
    skills: [
      "C++",
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL",
    ],
  },
  {
    title: "Frontend Development",
    icon: FaLaptopCode,
    skills: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
      "Framer Motion",
      "Responsive Design",
    ],
  },
  {
    title: "Backend Development",
    icon: FaServer,
    skills: [
      "Node.js",
      "Express.js",
      "Flask",
      "REST APIs",
      "JWT Authentication",
      "CRUD Operations",
    ],
  },
  {
    title: "Databases",
    icon: FaDatabase,
    skills: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Supabase",
    ],
  },
  {
    title: "Data Analytics & Visualization",
    icon: FaChartLine,
    skills: [
      "Microsoft Excel",
      "Power BI",
      "Chart.js",
      "D3.js",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Product Analytics",
    ],
  },
  {
    title: "Developer Tools & Fundamentals",
    icon: FaTools,
    skills: [
      "Git",
      "GitHub",
      "Vite",
      "Vercel",
      "Data Structures",
      "Algorithms",
      "Problem Solving",
    ],
  },
];

const Skills = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="border-b border-neutral-800 bg-black px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">

        <h2 className="mb-12 text-center
          font-['Cormorant_Garamond'] text-5xl
          font-medium text-white md:text-6xl">
          Technical Skills
        </h2>

        <div className="grid auto-rows-fr grid-cols-1
          gap-5 md:grid-cols-2 lg:grid-cols-3">

          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={
                  reduceMotion ? false : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : (index % 3) * 0.1,
                }}
                className="h-full rounded-2xl border
                  border-neutral-800 bg-neutral-950 p-6
                  transition-all duration-300
                  hover:border-cyan-400/50"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0
                    items-center justify-center rounded-xl
                    border border-cyan-400/20 bg-cyan-400/10
                    text-xl text-cyan-400">
                    <Icon />
                  </div>

                  <h3 className="text-lg font-semibold text-white">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-neutral-800
                        bg-black px-3 py-2 text-sm text-neutral-300
                        transition-colors hover:border-cyan-400/40
                        hover:text-cyan-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default Skills;
