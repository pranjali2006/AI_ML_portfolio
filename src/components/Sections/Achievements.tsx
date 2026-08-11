import React from 'react';
import { portfolioConfig } from '../../data/portfolioConfig';
import { Sparkles, Shield, Palette, Music, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

export const Achievements: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Sparkles': return Sparkles;
      case 'Shield': return Shield;
      case 'Palette': return Palette;
      case 'Music': return Music;
      default: return Compass;
    }
  };

  return (
    <section id="achievements" className="py-24 relative bg-slate-950 text-slate-100">
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-semibold uppercase tracking-wider border border-purple-500/30">
            <Sparkles className="w-4 h-4" /> Personal Passions & Discipline
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Extracurricular <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400">Activities & Creative Arts</span>
          </h2>
          <p className="text-slate-200 text-base sm:text-lg font-medium">
            Beyond technology, I cultivate focus, tactical discipline, fine artistic detail, and rhythmic precision through classical dance, martial arts, resin art, and music.
          </p>
        </div>

        {/* Extracurricular Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioConfig.extracurriculars.map((extra, idx) => {
            const IconComponent = getIcon(extra.iconName);
            return (
              <motion.div
                key={extra.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="glass-panel glass-panel-hover p-6 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-slate-900 text-cyan-300 border border-slate-800">
                      {extra.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {extra.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
                    {extra.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
