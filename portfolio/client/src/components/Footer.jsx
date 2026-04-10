function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/70 py-6 dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mx-auto max-w-6xl px-4 text-center text-sm text-slate-600 dark:text-slate-400">
        Copyright {new Date().getFullYear()} Madhav Gaikwad. Built with MERN.
      </div>
    </footer>
  );
}

export default Footer;
