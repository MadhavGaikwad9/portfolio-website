import {
  BookOpen,
  Code2,
  Rocket,
  Target,
  TrendingUp,
  UserCircle2
} from "lucide-react";

function AboutPage() {
  const aboutCards = [
    {
      title: "Who I Am",
      description:
        "I am Madhav Gaikwad, a 2nd year B.Tech Computer Science Engineering student. I am focused on becoming a developer who builds real impact through code.",
      icon: UserCircle2,
    },
    {
      title: "My Passion",
      description:
        "Software development and problem solving drive me every day. I enjoy turning ideas into products and challenges into learning opportunities.",
      icon: Code2,
    },
    {
      title: "What I'm Learning",
      description:
        "I am currently learning Java, Python, and Data Structures & Algorithms. I am strengthening my fundamentals to write clean, scalable solutions.",
      icon: BookOpen,
    },
    {
      title: "My Goals",
      description:
        "My goal is to become a highly skilled Software Engineer. I am preparing to contribute at top tech companies with strong engineering and product thinking.",
      icon: Target,
    },
    {
      title: "My Mindset",
      description:
        "I believe in consistent growth over quick wins. Every project, bug, and review is a chance to level up my skills and engineering mindset.",
      icon: TrendingUp,
    },
    {
      title: "My Journey",
      description:
        "I am actively building projects in web development and modern technologies. Step by step, I am shaping a career grounded in curiosity and execution.",
      icon: Rocket,
    },
  ];

  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
          About Me
        </p>
        <h1 className="text-3xl font-bold leading-tight text-slate-900 dark:text-slate-100 md:text-4xl">
          Building the future, one line of code at a time.
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 md:text-lg">
          I am a passionate Computer Science student turning learning into
          execution and ideas into modern digital experiences.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {aboutCards.map((card) => (
          <article
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
              <card.icon size={20} strokeWidth={2.2} aria-hidden="true" />
            </div>
            <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
              {card.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {card.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AboutPage;
