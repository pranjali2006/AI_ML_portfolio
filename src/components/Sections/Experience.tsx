import React from 'react';
import { portfolioConfig } from '../../data/portfolioConfig';
import { Briefcase, Calendar, CheckCircle2, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative bg-slate-900/60 dark:bg-slate-950/80 border-t border-slate-800">
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-semibold uppercase tracking-wider border border-purple-500/30">
            <Briefcase className="w-4 h-4" /> Professional Experience & Leadership
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Industry & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400">Research Timeline</span>
          </h2>
          <p className="text-slate-200 text-base sm:text-lg font-medium">
            Hands-on data analytics and machine learning internship experience across data science teams, AI development projects, and automated reporting.
          </p>
        </div>

        <div className="space-y-8 relative border-l-2 border-slate-800 ml-4 sm:ml-8 md:ml-24">
          {portfolioConfig.experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="relative pl-6 sm:pl-8 group"
            >
              <div className="absolute -left-[13px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-purple-500 flex items-center justify-center shadow-md">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
              </div>

              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 hover:border-purple-500/40 transition-all space-y-4">
                
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30 inline-block mb-1">
                      {exp.type}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-cyan-400">
                      {exp.organization} • <span className="text-slate-300 font-normal">{exp.location}</span>
                    </p>
                  </div>

                  <span className="text-xs font-mono px-3 py-1 rounded-xl bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-purple-400" /> {exp.period}
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Key Responsibilities:
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-100 font-medium">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2 leading-relaxed">
                        <span className="text-purple-400 mt-1">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {exp.achievements.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1.5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" /> High-Impact Accomplishments
                    </h4>
                    <ul className="space-y-1 text-xs text-slate-100 font-medium">
                      {exp.achievements.map((ach, aIdx) => (
                        <li key={aIdx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 text-xs rounded-md bg-slate-900 text-cyan-300 border border-slate-800 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
