import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import SectionWrapper from "../components/SectionWrapper";
import edubridgeGenerativeAiFile from "../assets/certifications/edubridge-generative-ai.jpg.jpg";
import hpAiBusinessFile from "../assets/certifications/hp-ai-business.jpg.jpg";
import adobeDesignFundamentalsAiFile from "../assets/certifications/adobe-design-fundamentals-ai.jpg.jpg";
import canvaMillionaireTrackFile from "../assets/certifications/canva-millionaire-track.jpg.jpg";
import simplilearnFrontendFile from "../assets/certifications/simplilearn-frontend.jpg.jpg";
import microsoftCopilotDreamDestinationFile from "../assets/certifications/microsoft-copilot-dream-destination.jpg.jpg";
import tcsGaikwadMadhavFile from "../assets/certifications/TCS-Gaikwad-madhav.jpg";

const certifications = [
  {
    id: "edubridge-generative-ai",
    title: "Edubridge Certified Learn Generative AI",
    issuer: "Edubridge",
    year: "2025",
    details:
      "Completed practical learning in Generative AI concepts and applications.",
    credentialUrl: "#",
    image: edubridgeGenerativeAiFile,
  },
  {
    id: "hp-ai-business",
    title: "HP Certified AI for Business Professionals",
    issuer: "HP",
    year: "2025",
    details:
      "Learned AI use-cases, strategy, and business-oriented implementation.",
    credentialUrl: "#",
    image: hpAiBusinessFile,
  },
  {
    id: "adobe-design-fundamentals-ai",
    title: "Adobe Certificate Design Fundamentals with AI",
    issuer: "Adobe",
    year: "2025",
    details:
      "Covered core design principles and AI-assisted creative workflows.",
    credentialUrl: "#",
    image: adobeDesignFundamentalsAiFile,
  },
  {
    id: "canva-millionaire-track",
    title: "Millionaire Track Canva",
    issuer: "Canva",
    year: "2025",
    details:
      "Completed advanced Canva track focused on design and content creation.",
    credentialUrl: "#",
    image: canvaMillionaireTrackFile,
  },
  {
    id: "simplilearn-frontend",
    title: "Simplilearn Front End Development",
    issuer: "Simplilearn",
    year: "2025",
    details:
      "Learned modern front-end fundamentals including responsive UI development.",
    credentialUrl: "#",
    image: simplilearnFrontendFile,
  },
  {
    id: "microsoft-copilot-dream-destination",
    title: "Design Dream Destination using Microsoft Copilot",
    issuer: "Microsoft",
    year: "2025",
    details:
      "Built AI-assisted creative outputs using Microsoft Copilot tools.",
    credentialUrl: "#",
    image: microsoftCopilotDreamDestinationFile,
  },
  {
    id: "TCS-Gaikwad-madhav",
    title: "TCS iON Career Edge - AI Foundation",
    issuer: "TCS",
    year: "2026",
    details:
      "Learned Generative Ai and machine learning.",
    credentialUrl: "#",
    image: tcsGaikwadMadhavFile,
  },
];

function CertificationsPage() {
  const mediaFitClass = "object-cover"; // use "object-contain" to show full border

  return (
    <>
      <Helmet>
        <title>Certifications | GAIKWAD MADHAV</title>
      </Helmet>

      <SectionWrapper title="Certifications">
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Verified learning milestones that reflect continuous upskilling in
          full-stack development, problem solving, and software engineering
          best practices.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certification, index) => (
            <motion.article
              key={certification.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="overflow-hidden rounded-2xl border border-white/70 bg-white/60 p-5 shadow-[0_8px_26px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/60"
            >
              <div className="relative mb-3 h-56 w-full overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700">
                <img
                  src={certification.image}
                  alt={`${certification.title} certificate`}
                  className={`h-full w-full ${mediaFitClass}`}
                  loading="lazy"
                />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                {certification.issuer}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {certification.title}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Issued in {certification.year}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {certification.details}
              </p>
              <a
                href={certification.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
              >
                View Credential
              </a>
            </motion.article>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}

export default CertificationsPage;
