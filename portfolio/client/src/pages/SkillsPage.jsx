import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import SectionWrapper from "../components/SectionWrapper";

const skillGroups = [
  {
    category: "Frontend Development",
    badge: "UI Engineering",
    skills: [
      {
        name: "HTML",
        level: "Advanced",
        progress: 92,
        description:
          "Build semantic, accessible page structures for maintainable interfaces.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS",
        level: "Advanced",
        progress: 90,
        description:
          "Craft responsive layouts, modern design systems, and polished UI states.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        level: "Advanced",
        progress: 90,
        description:
          "Create interactive client experiences and reusable app-level logic.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "React",
        level: "Advanced",
        progress: 88,
        description:
          "Develop scalable SPA architecture with reusable components and hooks.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Tailwind CSS",
        level: "Advanced",
        progress: 86,
        description:
          "Ship consistent, utility-first styling patterns quickly across projects.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
    ],
  },
  {
    category: "Backend Development",
    badge: "API & Services",
    skills: [
      {
        name: "Node.js",
        level: "Advanced",
        progress: 88,
        description:
          "Build server-side features and business logic for web applications.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        level: "Advanced",
        progress: 87,
        description:
          "Design modular API layers with middleware, validation, and routing.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      },
      {
        name: "REST APIs",
        level: "Advanced",
        progress: 86,
        description:
          "Develop robust endpoints with clear contracts and predictable responses.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "Authentication & Security",
        level: "Intermediate",
        progress: 72,
        description:
          "Implement JWT/session auth patterns and protect route-level access.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jsonwebtokens/jsonwebtokens-original.svg",
      },
    ],
  },
  {
    category: "Database",
    badge: "Data Layer",
    skills: [
      {
        name: "MongoDB",
        level: "Advanced",
        progress: 85,
        description:
          "Model flexible schemas and optimize queries for production scenarios.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "Mongoose",
        level: "Advanced",
        progress: 84,
        description:
          "Use schema models, validation rules, and relationships in Node apps.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongoose/mongoose-original.svg",
      },
    ],
  },
  {
    category: "Programming Languages",
    badge: "Core Logic",
    skills: [
      {
        name: "Java",
        level: "Advanced",
        progress: 82,
        description:
          "Practice OOP patterns, DSA problem solving, and backend fundamentals.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      },
      {
        name: "JavaScript",
        level: "Advanced",
        progress: 90,
        description:
          "Use across full stack development to connect frontend and backend.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "Python",
        level: "Beginner",
        progress: 52,
        description:
          "Use for scripting, quick automations, and solving basic algorithm tasks.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
    ],
  },
  {
    category: "Tools & Technologies",
    badge: "Workflow",
    skills: [
      {
        name: "Git",
        level: "Advanced",
        progress: 84,
        description:
          "Manage branch workflows, clean commits, and collaborative development.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        level: "Advanced",
        progress: 83,
        description:
          "Work with pull requests, issue tracking, and deployment integrations.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      },
      {
        name: "VS Code",
        level: "Advanced",
        progress: 88,
        description:
          "Use productive editor workflows, debugging, and extension-driven tooling.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      },
      {
        name: "Postman",
        level: "Advanced",
        progress: 80,
        description:
          "Validate API contracts, automate request collections, and test responses.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
      },
      {
        name: "Linux",
        level: "Intermediate",
        progress: 70,
        description:
          "Operate through CLI tools for development workflows and server basics.",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
      },
    ],
  },
];

const levelStyle = {
  Beginner:
    "border-emerald-400/40 bg-emerald-500/15 text-emerald-200 dark:text-emerald-300",
  Intermediate:
    "border-amber-400/40 bg-amber-500/15 text-amber-200 dark:text-amber-300",
  Advanced:
    "border-cyan-400/40 bg-cyan-500/15 text-cyan-200 dark:text-cyan-300",
};

function SkillsPage() {
  return (
    <>
      <Helmet>
        <title>Skills | GAIKWAD MADHAV</title>
      </Helmet>

      <SectionWrapper title="Skills & Technical Expertise">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10 rounded-2xl border border-white/10 bg-gradient-to-r from-cyan-500/15 via-violet-500/10 to-blue-500/15 p-6 shadow-[0_10px_40px_-20px_rgba(34,211,238,0.45)] backdrop-blur-md"
        >
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Skills & Technical Expertise
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            Each technology below represents tools I use to design and build
            scalable web applications, with focus on maintainable architecture,
            product quality, and real-world delivery as a MERN stack developer.
          </p>
        </motion.div>

        <div className="space-y-8">
          {skillGroups.map((group, groupIndex) => (
            <motion.section
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: groupIndex * 0.08 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {group.category}
                </h3>
                <span className="rounded-full border border-cyan-300/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                  {group.badge}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {group.skills.map((skill, index) => (
                  <motion.article
                    key={skill.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    className="group rounded-2xl border border-white/10 bg-slate-900/45 p-5 shadow-[0_10px_30px_-20px_rgba(59,130,246,0.65)] backdrop-blur-md transition-all duration-300 hover:border-cyan-300/30 hover:shadow-[0_14px_35px_-18px_rgba(34,211,238,0.7)]"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/10 transition-colors group-hover:bg-cyan-500/20">
                        <img
                          src={skill.icon}
                          alt={`${skill.name} logo`}
                          className="h-8 w-8 object-contain"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-100">
                          {skill.name}
                        </h4>
                        <p className="text-xs text-slate-400">Technology</p>
                      </div>
                    </div>

                    <p className="mb-4 text-sm leading-relaxed text-slate-300">
                      {skill.description}
                    </p>

                    <div className="mb-3 flex items-center justify-between">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide ${levelStyle[skill.level]}`}
                      >
                        {skill.level}
                      </span>
                      <p className="text-xs font-medium text-slate-400">
                        Proficiency
                      </p>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-700/70">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.progress}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <p className="text-[11px] uppercase tracking-wide text-slate-500">
                        Skill confidence
                      </p>
                      <p className="text-[11px] font-semibold text-slate-400">
                        {skill.progress}%
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}

export default SkillsPage;
