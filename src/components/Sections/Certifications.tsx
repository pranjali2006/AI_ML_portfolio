import React from 'react';
import { portfolioConfig } from '../../data/portfolioConfig';
import { Award, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 relative bg-slate-950 text-slate-100">
      {/* Background glow */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider border border-cyan-500/30">
            <Award className="w-4 h-4" /> Credentials & Verified Badges
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Industry <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400">Certifications</span>
          </h2>
          <p className="text-slate-200 text-base sm:text-lg font-medium">
            Verified course specializations and professional credentials from leading AI education institutions.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioConfig.certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-slate-800 space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                    {cert.category}
                  </span>
                  <span className="text-xs font-mono text-slate-300 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-300" /> {cert.issueDate}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 shrink-0">
                    <Award className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white leading-snug">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-slate-200 font-semibold pt-1">
                      {cert.provider}
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs font-mono text-slate-300 space-y-1">
                  <div>Credential ID: <span className="text-slate-100 font-semibold">{cert.credentialId}</span></div>
                  <div className="flex items-center gap-1 text-emerald-400 pt-0.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified Completion
                  </div>
                </div>
              </div>

              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 text-xs font-semibold rounded-xl bg-slate-900 hover:bg-purple-600 hover:text-white border border-slate-800 text-slate-300 transition-all flex items-center justify-center gap-1.5"
              >
                Verify Credential <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
