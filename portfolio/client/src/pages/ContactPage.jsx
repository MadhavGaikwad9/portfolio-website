import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import SectionWrapper from "../components/SectionWrapper";

const contactMethods = [
  {
    id: "email",
    label: "Email",
    value: "madhavgaikwad98476@gmail.com",
    href: "mailto:madhav.gaikwad.dev@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M4 7.5 10.94 12a1.9 1.9 0 0 0 2.12 0L20 7.5M5.6 19h12.8A1.6 1.6 0 0 0 20 17.4V6.6A1.6 1.6 0 0 0 18.4 5H5.6A1.6 1.6 0 0 0 4 6.6v10.8A1.6 1.6 0 0 0 5.6 19Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value:"madhavgaikwad9",
    href:"https://www.linkedin.com/in/madhavgaikwad9/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M7.2 9.2v8.4M7.2 6.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM11.6 17.6V9.2h4.2a2.8 2.8 0 0 1 2.8 2.8v5.6M11.6 12.8A3.6 3.6 0 0 1 15.2 9.2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@_its_madhav_980",
    href: "https://www.instagram.com/_its_madhav_980/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect
          x="4.5"
          y="4.5"
          width="15"
          height="15"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="16.7" cy="7.4" r="0.7" fill="currentColor" />
      </svg>
    ),
  },
];

const initialFormData = {
  fullName: "",
  email: "",
  message: "",
};

function ContactPage() {
  const [formData, setFormData] = useState(initialFormData);
  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const errors = useMemo(() => {
    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email.";
    }
    if (!formData.message.trim()) {
      nextErrors.message = "Please add a short message.";
    } else if (formData.message.trim().length < 20) {
      nextErrors.message = "Message should be at least 20 characters.";
    }

    return nextErrors;
  }, [formData]);

  const hasErrors = Object.keys(errors).length > 0;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({
      fullName: true,
      email: true,
      message: true,
    });

    if (hasErrors) {
      setIsSubmitted(false);
      return;
    }

    setIsSubmitted(true);
    setFormData(initialFormData);
    setTouched({});
  };

  const inputBaseClass =
    "w-full rounded-xl border bg-white/70 px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:ring-4 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-500";

  return (
    <>
      <Helmet>
        <title>Contact | GAIKWAD MADHAV</title>
      </Helmet>

      <SectionWrapper title="Let's Connect">
        <p className="max-w-2xl text-slate-600 dark:text-slate-300">
          Open to collaboration, freelance projects, and thoughtful tech
          conversations around MERN, product engineering, and scalable web apps.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.id}
              href={method.href}
              target={method.id === "email" ? undefined : "_blank"}
              rel={method.id === "email" ? undefined : "noopener noreferrer"}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="group rounded-2xl border border-white/70 bg-white/60 p-4 shadow-[0_8px_28px_rgba(15,23,42,0.08)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_34px_rgba(14,165,233,0.22)] dark:border-slate-700/70 dark:bg-slate-900/60"
            >
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600 transition-colors group-hover:bg-cyan-500 group-hover:text-white dark:bg-cyan-500/20 dark:text-cyan-300">
                {method.icon}
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {method.label}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {method.value}
              </p>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-white/70 bg-white/60 p-5 shadow-[0_10px_35px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/60"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Share your idea, role, or project details.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Your full name"
                  className={`${inputBaseClass} ${
                    touched.fullName && errors.fullName
                      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
                      : "border-slate-200 focus:border-cyan-500 focus:ring-cyan-500/20 dark:border-slate-700"
                  }`}
                />
                {touched.fullName && errors.fullName && (
                  <p className="mt-1 text-xs text-rose-500">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="you@example.com"
                  className={`${inputBaseClass} ${
                    touched.email && errors.email
                      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
                      : "border-slate-200 focus:border-cyan-500 focus:ring-cyan-500/20 dark:border-slate-700"
                  }`}
                />
                {touched.email && errors.email && (
                  <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Tell me about your project, opportunity, or idea..."
                  className={`${inputBaseClass} resize-none ${
                    touched.message && errors.message
                      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
                      : "border-slate-200 focus:border-cyan-500 focus:ring-cyan-500/20 dark:border-slate-700"
                  }`}
                />
                {touched.message && errors.message && (
                  <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex items-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_10px_28px_rgba(14,165,233,0.4)]"
            >
              Send Message
            </button>

            {isSubmitted && (
              <p className="mt-3 text-sm text-emerald-600 dark:text-emerald-400">
                Thanks for reaching out. I will get back to you shortly.
              </p>
            )}
          </form>

          <aside className="rounded-2xl border border-white/70 bg-white/60 p-5 shadow-[0_10px_35px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/60">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Availability
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <li className="rounded-lg border border-emerald-300/60 bg-emerald-500/10 px-3 py-2 text-emerald-700 dark:border-emerald-700/60 dark:bg-emerald-500/10 dark:text-emerald-300">
                Currently open for opportunities
              </li>
              <li className="rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700">
                Location: Hyderabad, India
              </li>
              <li className="rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700">
                Response time: Usually responds within 24 hours
              </li>
            </ul>
          </aside>
        </div>

        <p className="mt-8 border-t border-slate-200/70 pt-4 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
          Feel free to reach out - I am always open to discussing new ideas,
          collaborations, or opportunities.
        </p>
      </SectionWrapper>
    </>
  );
}

export default ContactPage;
