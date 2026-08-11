import React from 'react';
import type { ResearchPaper } from '../../data/portfolioConfig';
import { X, BookOpen, FileText, CheckCircle2, Award, Brain, Terminal } from 'lucide-react';
import { GithubIcon } from '../Icons';
import { motion, AnimatePresence } from 'framer-motion';

interface ResearchModalProps {
  paper: ResearchPaper | null;
  onClose: () => void;
}

export const ResearchModal: React.FC<ResearchModalProps> = ({ paper, onClose }) => {
  if (!paper) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-700/60 bg-slate-900 text-slate-100 shadow-2xl p-6 sm:p-8 space-y-6"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="space-y-2 border-b border-slate-800 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> {paper.journalOrConf} ({paper.publicationYear})
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {paper.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-mono">
              Authors: {paper.authors}
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800 space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-400 flex items-center gap-2">
                <FileText className="w-4 h-4" /> Core Problem Addressed
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{paper.problemAddressed}</p>
            </div>

            <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-800/40 space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-purple-300 flex items-center gap-2">
                <Brain className="w-4 h-4 text-purple-400" /> Core Innovation & Architecture
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">{paper.coreIdea}</p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
              Key Contributions & Novelties
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              {paper.keyContributions.map((kc, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{kc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-cyan-400" /> My Theoretical Understanding
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {paper.myUnderstanding}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-emerald-400" /> Code Implementation Notes
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-mono">
                {paper.implementationNotes}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/10 border border-amber-800/30 space-y-1">
            <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
              💡 Key Takeaway & Lessons Learned
            </h4>
            <p className="text-xs sm:text-sm text-slate-300">{paper.lessonsLearned}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
            <div className="flex flex-wrap gap-3">
              {paper.codeRepoUrl && (
                <a
                  href={paper.codeRepoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center gap-2 border border-slate-700 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" /> Code Implementation
                </a>
              )}
              {paper.relatedBlogUrl && (
                <a
                  href={paper.relatedBlogUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-purple-600 hover:bg-purple-500 text-white flex items-center gap-2 shadow-lg transition-colors"
                >
                  <BookOpen className="w-4 h-4" /> Read Detailed Article
                </a>
              )}
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
