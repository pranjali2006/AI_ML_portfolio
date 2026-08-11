import React, { useState, useEffect } from 'react';
import { portfolioConfig } from '../../data/portfolioConfig';
import { FileText, ArrowRight, Mail, Sparkles, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  const titles = [
    "Aspiring Data Scientist",
    "AI & Machine Learning Engineer",
    "AI Research Enthusiast",
    "B.Tech AI & Data Science Student (SPPU)"
  ];

  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && displayedText === currentTitle) {
      typingSpeed = 2000;
      const timeout = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(timeout);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayedText(
        isDeleting
          ? currentTitle.substring(0, displayedText.length - 1)
          : currentTitle.substring(0, displayedText.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, titleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-grid-pattern">
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-purple-600/15 dark:bg-purple-600/20 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/15 dark:bg-cyan-500/20 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 dark:bg-purple-500/15 border border-purple-500/30 text-purple-600 dark:text-purple-300 text-xs sm:text-sm font-semibold tracking-wide shadow-sm">
              <Sparkles className="w-4 h-4 text-purple-500 animate-pulse" />
              <span>Available for Machine Learning & Data Science Roles</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-300 to-emerald-300">{portfolioConfig.personalInfo.fullName}</span>
              </h1>
              <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
                <span className="text-lg sm:text-2xl font-mono text-slate-100 dark:text-slate-100 font-semibold border-r-2 border-purple-400 pr-1 animate-pulse">
                  {displayedText}
                </span>
              </div>
            </div>

            <p className="text-slate-100 dark:text-slate-100 text-base sm:text-lg font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
              "{portfolioConfig.personalInfo.tagline}"
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="px-6 py-3.5 text-sm font-bold rounded-xl text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 shadow-md shadow-purple-500/20 flex items-center gap-2 transition-all hover:scale-105"
              >
                View ML Projects <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#resume"
                className="px-6 py-3.5 text-sm font-bold rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 flex items-center gap-2 transition-all hover:scale-105 shadow-sm"
              >
                <FileText className="w-4 h-4 text-purple-400" /> Download Resume
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 text-slate-300 dark:text-slate-300">
              <span className="text-xs uppercase font-mono tracking-wider font-semibold text-slate-200 dark:text-slate-300">
                Connect:
              </span>
              <a
                href={portfolioConfig.personalInfo.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:text-purple-500 dark:hover:text-purple-400 transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={portfolioConfig.personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href={portfolioConfig.personalInfo.socialLinks.email}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                aria-label="Email Candidate"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-sm sm:max-w-md">
              <div className="absolute -inset-0.5 bg-purple-500/10 rounded-3xl blur-sm opacity-20" />

              <div className="relative rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 space-y-6 text-slate-100 shadow-md backdrop-blur-xl">
                <div className="relative mx-auto w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border border-slate-700/60 group">
                  <img
                    src={portfolioConfig.personalInfo.photoUrl}
                    alt={portfolioConfig.personalInfo.fullName}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 text-center pt-2">
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                    <span className="block text-2xl font-extrabold text-purple-400">
                      {portfolioConfig.stats.projectsCompleted}+
                    </span>
                    <span className="text-xs text-slate-200 font-medium">ML Projects</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                    <span className="block text-2xl font-extrabold text-cyan-400">
                      {portfolioConfig.stats.algorithmsImplemented}+
                    </span>
                    <span className="text-xs text-slate-200 font-medium">Algorithms Built</span>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                  {['Python', 'Pandas', 'Power BI', 'Scikit-Learn', 'NumPy', 'EDA'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-800/80 text-cyan-300 border border-slate-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        <div className="flex justify-center pt-16">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-slate-400 hover:text-purple-400 text-xs font-mono transition-colors"
          >
            <span>SCROLL TO EXPLORE</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
