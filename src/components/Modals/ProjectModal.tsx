import React from 'react';
import type { Project } from '../../data/portfolioConfig';
import { X, ExternalLink, BookOpen, CheckCircle2, AlertTriangle, Lightbulb, TrendingUp } from 'lucide-react';
import { GithubIcon } from '../Icons';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-700/60 bg-slate-900 text-slate-100 shadow-2xl p-6 sm:p-8 space-y-6"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="space-y-3">
            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wide uppercase rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30">
              {project.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              <strong className="text-slate-200">ML Algorithm:</strong> {project.mlAlgorithm}
            </p>
          </div>

          <div className="relative h-56 sm:h-72 w-full overflow-hidden rounded-xl border border-slate-800">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="text-center space-y-1">
                <span className="text-xs uppercase tracking-wider text-slate-400 block font-medium">
                  {m.label}
                </span>
                <span className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                  {m.value}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300">
            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800 space-y-2">
              <h3 className="flex items-center gap-2 text-base font-semibold text-purple-300">
                <AlertTriangle className="w-4 h-4 text-purple-400" />
                Problem Statement
              </h3>
              <p className="leading-relaxed text-slate-300">{project.problemStatement}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800 space-y-2">
              <h3 className="flex items-center gap-2 text-base font-semibold text-cyan-300">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                Business Objective
              </h3>
              <p className="leading-relaxed text-slate-300">{project.businessObjective}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
              Dataset & Tech Stack
            </h4>
            <p className="text-sm text-slate-300">
              <strong className="text-white">Dataset:</strong> {project.dataset}
              {project.datasetLink && (
                <a
                  href={project.datasetLink}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-2 text-cyan-400 hover:underline inline-flex items-center gap-1 text-xs"
                >
                  View Source <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 text-xs rounded-md bg-slate-800 border border-slate-700/80 text-cyan-300 font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.challenges && project.challenges.length > 0 && (
              <div className="space-y-2">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-amber-400 uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4" /> Engineering Challenges
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {project.challenges.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.keyLearnings && project.keyLearnings.length > 0 && (
              <div className="space-y-2">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-emerald-400 uppercase tracking-wider">
                  <Lightbulb className="w-4 h-4" /> Key Learnings
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {project.keyLearnings.map((k, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{k}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {project.futureImprovements && project.futureImprovements.length > 0 && (
            <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800 space-y-2">
              <h4 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">
                🚀 Future Roadmap & Improvements
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-300">
                {project.futureImprovements.map((imp, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
            <div className="flex flex-wrap gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center gap-2 border border-slate-700 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" /> GitHub Repository
                </a>
              )}
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-purple-600 hover:bg-purple-500 text-white flex items-center gap-2 shadow-lg shadow-purple-900/30 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" /> Live Application
                </a>
              )}
              {project.docsUrl && (
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center gap-2 border border-slate-700 transition-colors"
                >
                  <BookOpen className="w-4 h-4" /> Tech Docs
                </a>
              )}
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              Close Window
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
