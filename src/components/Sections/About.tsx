import React from 'react';
import { portfolioConfig } from '../../data/portfolioConfig';
import { User, GraduationCap, Target, Brain, BookOpen, Award, CheckCircle2, Code2, GitCommit, FileSpreadsheet } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const statCards = [
    { label: 'Projects Completed', value: portfolioConfig.stats.projectsCompleted, icon: Code2, color: 'text-purple-400', border: 'hover:border-purple-500/50' },
    { label: 'Algorithms Implemented', value: portfolioConfig.stats.algorithmsImplemented, icon: Brain, color: 'text-cyan-400', border: 'hover:border-cyan-500/50' },
    { label: 'Research Papers Studied', value: portfolioConfig.stats.researchPapersStudied, icon: BookOpen, color: 'text-emerald-400', border: 'hover:border-emerald-500/50' },
    { label: 'Blogs Written', value: portfolioConfig.stats.blogsWritten, icon: FileSpreadsheet, color: 'text-amber-400', border: 'hover:border-amber-500/50' },
    { label: 'GitHub Contributions', value: `${portfolioConfig.stats.githubContributions}+`, icon: GitCommit, color: 'text-rose-400', border: 'hover:border-rose-500/50' },
    { label: 'Internships', value: portfolioConfig.stats.internshipsCompleted, icon: Award, color: 'text-indigo-400', border: 'hover:border-indigo-500/50' },
  ];

  return (
    <section id="about" className="py-24 relative bg-slate-900/50 dark:bg-slate-950/70 border-y border-slate-200/50 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold uppercase tracking-wider">
            <User className="w-4 h-4" /> About Me & Philosophy
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Engineering Rigor Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Statistical Curiosity</span>
          </h2>
          <p className="text-slate-200 dark:text-slate-200 text-base sm:text-lg leading-relaxed font-medium">
            I don't just use machine learning libraries as black boxes—I dissect their mathematical underpinnings, derive cost functions from scratch, and evaluate their real-world deployment trade-offs.
          </p>
        </div>

        {/* Dynamic Statistics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {statCards.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className={`glass-panel p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 text-center space-y-2 transition-all ${stat.border}`}
              >
                <div className="flex justify-center">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </div>
                <span className={`block text-2xl sm:text-3xl font-black ${stat.color}`}>
                  {stat.value}
                </span>
                <span className="text-xs font-semibold text-slate-200 dark:text-slate-200 block leading-tight">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Detail Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Current Education & Career Objective */}
          <div className="space-y-6">
            {/* Education Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <GraduationCap className="w-5 h-5 text-purple-500" /> Current Academic Pursuits
              </h3>
              {portfolioConfig.education.map((edu, i) => (
                <div key={i} className="space-y-2 text-sm text-slate-100 dark:text-slate-100">
                  <div className="flex justify-between items-start">
                    <span className="font-semibold text-slate-900 dark:text-white text-base">
                      {edu.degree}
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-slate-200 dark:text-slate-200 font-medium">{edu.institution} • CGPA: <strong className="text-purple-300">{edu.cgpa}</strong></p>
                  
                  <div className="pt-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-300 block mb-2">
                      Key Coursework:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.relevantCoursework.map((course, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2 py-1 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/60 font-mono font-medium"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Career Objective Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <Target className="w-5 h-5 text-cyan-500" /> Career Objective
              </h3>
              <p className="text-sm text-slate-100 dark:text-slate-100 font-medium leading-relaxed">
                {portfolioConfig.personalInfo.careerObjective}
              </p>
            </div>
          </div>

          {/* Philosophy & Research Mindset */}
          <div className="space-y-6">
            {/* Learning Philosophy */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <Brain className="w-5 h-5 text-emerald-500" /> First-Principles Learning Philosophy
              </h3>
              <p className="text-sm text-slate-100 dark:text-slate-100 font-medium leading-relaxed">
                {portfolioConfig.personalInfo.learningPhilosophy}
              </p>
            </div>

            {/* Research Mindset */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <BookOpen className="w-5 h-5 text-amber-500" /> Research Mindset & Professional Values
              </h3>
              <p className="text-sm text-slate-100 dark:text-slate-100 font-medium leading-relaxed">
                {portfolioConfig.personalInfo.researchMindset}
              </p>
              
              <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Reproducible ML Code
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Latency-Aware Optimization
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Thorough Model Benchmarking
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Clean Technical Writing
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
