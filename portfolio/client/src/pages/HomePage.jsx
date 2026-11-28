import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { useState } from "react";
import SectionWrapper from "../components/SectionWrapper";
import profilePhoto from "../../profile.jpg";

function HomePage() {
  const [photoError, setPhotoError] = useState(false);
  const RESUME_VIEW_URL = "https://drive.google.com/file/d/1HlBtwbvCKDzh424E02RxHXaH2m0UIrQU/view?usp=drive_link";
  const GITHUB_USERNAME = "MadhavGaikwad9";
  const LEETCODE_USERNAME = "GaikwadMadhav";

  const githubStatsUrl = `https://github-profile-summary-cards.vercel.app/api/cards/stats?username=${GITHUB_USERNAME}&theme=github_dark`;
  const githubTopLangUrl = `https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=${GITHUB_USERNAME}&theme=github_dark`;
  const leetcodeStatsUrl = `https://leetcard.jacoblin.cool/${LEETCODE_USERNAME}?theme=dark&font=Karma&ext=heatmap`;

  return (
    <>
      <Helmet>
        <title>Home |GAIKWAD MADHAV</title>
      </Helmet>
      <SectionWrapper title="Hi, I'm Madhav">
        <div className="mb-8 flex justify-center">
          <div className="relative h-48 w-48 rounded-full bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-blue-500 p-1 shadow-[0_0_35px_rgba(34,211,238,0.65)]">
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-slate-900">
              {!photoError ? (
                <img
                  src={profilePhoto}
                  alt="Madhav Gaikwad"
                  className="h-full w-full object-cover"
                  onError={() => setPhotoError(true)}
                />
              ) : (
                <span className="text-5xl font-bold tracking-wide text-cyan-300">
                  MG
                </span>
              )}
            </div>
          </div>
        </div>
        <h2 className="mb-3 text-center text-3xl font-bold text-slate-900 dark:text-slate-100">
        GAIKWAD MADHAV
        </h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="mb-6 text-xl text-slate-700 dark:text-slate-300"
        >
          Mern Stack Developer | Java & DSA Enthusiast
        </motion.p>
        <div className="mb-8 flex flex-wrap gap-3">
          <Link to="/projects" className="rounded-lg bg-brand px-4 py-2 text-white">
            View Projects
          </Link>
          <a
            href={RESUME_VIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border px-4 py-2"
          >
            View Resume
          </a>
          <Link to="/contact" className="rounded-lg border px-4 py-2">
            Contact Me
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border p-4">
            <h3 className="mb-3 font-semibold">GitHub Stats</h3>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <img
                src={githubStatsUrl}
                alt={`${GITHUB_USERNAME} GitHub stats`}
                className="mb-3 w-full rounded-lg border border-slate-200 dark:border-slate-700"
              />
              <img
                src={githubTopLangUrl}
                alt={`${GITHUB_USERNAME} top languages`}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700"
              />
            </a>
          </div>
          <div className="rounded-xl border p-4">
            <h3 className="mb-3 font-semibold">LeetCode Stats</h3>
            <a
              href={`https://leetcode.com/${LEETCODE_USERNAME}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <img
                src={leetcodeStatsUrl}
                alt={`${LEETCODE_USERNAME} LeetCode stats`}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700"
              />
            </a>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}

export default HomePage;
