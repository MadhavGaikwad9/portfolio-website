import { motion } from "framer-motion";

function SectionWrapper({ title, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
    >
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      {children}
    </motion.section>
  );
}

export default SectionWrapper;
