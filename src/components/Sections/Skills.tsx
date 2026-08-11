import React, { useState } from 'react';
import { portfolioConfig } from '../../data/portfolioConfig';
import { Cpu, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...portfolioConfig.skills.map((c) => c.title)];

  const filteredSkillCategories = portfolioConfig.skills.map((cat) => {
    if (activeCategory !== 'All' && cat.title !== activeCategory) {
      return { ...cat, skills: [] };
    }
    const matchingSkills = cat.skills.filter((skill) =>
      skill.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return { ...cat, skills: matchingSkills };
  }).filter((cat) => cat.skills.length > 0);

  return (
    <section id="skills" className="py-24 relative bg-slate-950 text-slate-100">
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider border border-cyan-500/30">
            <Cpu className="w-4 h-4" /> Technical & Algorithmic Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Categorized <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400">Skills & Tech Stack</span>
          </h2>
          <p className="text-slate-200 text-base sm:text-lg font-medium">
            Structured competency matrix spanning core mathematical foundations, scientific libraries, machine learning algorithms, deep learning, and deployment frameworks.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40 font-semibold'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search skill (e.g. PyTorch)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSkillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center justify-between border-b border-slate-800 pb-3">
                  <span>{cat.title}</span>
                  <span className="text-xs font-mono text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                    {cat.skills.length} skills
                  </span>
                </h3>

                <div className="space-y-3">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-slate-100 font-semibold flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                          {skill.name}
                        </span>
                        
                        {skill.isFuture ? (
                          <span className="px-2 py-0.5 text-[10px] uppercase font-mono rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                            {skill.badge || 'Roadmap'}
                          </span>
                        ) : (
                          <span className="font-mono text-slate-300 text-xs">{skill.level}%</span>
                        )}
                      </div>

                      <div className="w-full h-1.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            skill.isFuture
                              ? 'bg-gradient-to-r from-amber-500/40 to-amber-400/80'
                              : 'bg-gradient-to-r from-purple-500 to-cyan-400'
                          }`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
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
