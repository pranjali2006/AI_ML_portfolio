import React, { useState } from 'react';
import { portfolioConfig } from '../../data/portfolioConfig';
import { Compass, CheckCircle2, Clock, Calendar, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const MLRoadmap: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const filteredNodes = portfolioConfig.mlRoadmap.filter((node) => {
    if (filterStatus === 'All') return true;
    return node.status === filterStatus;
  });

  return (
    <section id="journey" className="py-24 relative bg-slate-900 dark:bg-slate-950/90 border-t border-slate-800">
      {/* Glow Orbs */}
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider border border-emerald-500/30">
            <Compass className="w-4 h-4" /> Interactive Machine Learning Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Curriculum & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400">Skill Progression Roadmap</span>
          </h2>
          <p className="text-slate-200 text-base sm:text-lg font-medium">
            A chronological timeline tracking mastered algorithmic concepts, active deep learning endeavors, and future vision in GenAI and MLOps.
          </p>
        </div>

        {/* Status Filters */}
        <div className="flex justify-center gap-2 flex-wrap">
          {['All', 'Completed', 'In Progress', 'Upcoming Roadmap'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                filterStatus === status
                  ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-900/40'
                  : 'bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-8 md:ml-32 space-y-8 py-4">
          {filteredNodes.map((node, index) => {
            const isCompleted = node.status === 'Completed';
            const isInProgress = node.status === 'In Progress';
            
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="relative pl-6 sm:pl-8 group"
              >
                {/* Node Icon on Timeline */}
                <div className={`absolute -left-[17px] top-1.5 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                  isCompleted
                    ? 'bg-slate-950 border-emerald-500 text-emerald-400 shadow-lg shadow-emerald-950'
                    : isInProgress
                    ? 'bg-slate-950 border-cyan-400 text-cyan-400 animate-pulse'
                    : 'bg-slate-950 border-slate-700 text-slate-400'
                }`}>
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : isInProgress ? (
                    <Clock className="w-4 h-4" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                </div>

                {/* Card */}
                <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-purple-500/40 transition-all space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${
                        isCompleted
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : isInProgress
                          ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                          : 'bg-slate-800 text-slate-300 border-slate-700'
                      }`}>
                        {node.status}
                      </span>
                      <span className="text-xs font-mono text-purple-300 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-800/40">
                        {node.category}
                      </span>
                    </div>

                    {node.completedDate && (
                      <span className="text-xs text-slate-300 font-mono flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-300" /> Completed: {node.completedDate}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {node.topic}
                  </h3>

                  <p className="text-sm text-slate-100 font-medium leading-relaxed">
                    {node.description}
                  </p>

                  {/* Key Concepts Pills */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {node.keyConcepts.map((concept, cIdx) => (
                      <span
                        key={cIdx}
                        className="px-2.5 py-1 text-xs rounded-md bg-slate-950 text-slate-200 border border-slate-800 font-mono"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
