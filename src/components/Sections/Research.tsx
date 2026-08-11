import React, { useState } from 'react';
import { portfolioConfig } from '../../data/portfolioConfig';
import type { ResearchPaper } from '../../data/portfolioConfig';
import { ResearchModal } from '../Modals/ResearchModal';
import { BookOpen, Award, FileText, Brain } from 'lucide-react';
import { GithubIcon } from '../Icons';
import { motion } from 'framer-motion';

export const Research: React.FC = () => {
  const [selectedPaper, setSelectedPaper] = useState<ResearchPaper | null>(null);

  return (
    <section id="research" className="py-24 relative bg-slate-900/60 dark:bg-slate-950/80 border-t border-slate-800">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider border border-cyan-500/30">
            <BookOpen className="w-4 h-4" /> Academic Research & Paper Studies
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Research Paper <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400">Deconstructions & Implementations</span>
          </h2>
          <p className="text-slate-200 text-base sm:text-lg font-medium">
            Critical analysis of foundational machine learning literature—deconstructing decision tree induction, mathematical split criteria (Gini Impurity, Information Gain), and algorithm implementation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {portfolioConfig.researchPapers.map((paper, idx) => (
            <motion.div
              key={paper.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-slate-800 space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" /> {paper.journalOrConf}
                  </span>
                  <span className="text-xs font-mono text-slate-300">{paper.publicationYear}</span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug hover:text-cyan-300 transition-colors">
                  {paper.title}
                </h3>

                <p className="text-xs text-slate-300 font-mono line-clamp-1">
                  {paper.authors}
                </p>

                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 flex items-center gap-1">
                    <Brain className="w-3.5 h-3.5" /> Core Innovation
                  </span>
                  <p className="text-xs text-slate-100 line-clamp-3 leading-relaxed">
                    {paper.coreIdea}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    My Analysis:
                  </span>
                  <p className="text-xs text-slate-200 line-clamp-2 italic">
                    "{paper.myUnderstanding}"
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedPaper(paper)}
                  className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all flex items-center gap-1.5"
                >
                  <FileText className="w-4 h-4" /> Full Paper Breakdown
                </button>

                {paper.codeRepoUrl && (
                  <a
                    href={paper.codeRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
                    aria-label="Code Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <ResearchModal
          paper={selectedPaper}
          onClose={() => setSelectedPaper(null)}
        />

      </div>
    </section>
  );
};
