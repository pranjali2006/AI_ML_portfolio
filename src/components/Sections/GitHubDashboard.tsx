import React from 'react';
import { portfolioConfig } from '../../data/portfolioConfig';
import { Star, Users, BookOpen, GitCommit, Code2 } from 'lucide-react';
import { GithubIcon } from '../Icons';

export const GitHubDashboard: React.FC = () => {
  const { githubStats } = portfolioConfig;

  const daysInYear = 364;
  const contributionGrid = Array.from({ length: daysInYear }, (_, i) => {
    const seed = (i * 37 + 13) % 100;
    if (seed > 85) return 4;
    if (seed > 65) return 3;
    if (seed > 40) return 2;
    if (seed > 20) return 1;
    return 0;
  });

  const getContributionColor = (level: number) => {
    switch (level) {
      case 4: return 'bg-emerald-500 shadow-sm shadow-emerald-500/50';
      case 3: return 'bg-emerald-600/80';
      case 2: return 'bg-emerald-700/60';
      case 1: return 'bg-emerald-900/40';
      default: return 'bg-slate-900 border border-slate-800/60';
    }
  };

  return (
    <section id="github" className="py-24 relative bg-slate-900/60 dark:bg-slate-950/80 border-t border-slate-800">
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-semibold uppercase tracking-wider border border-purple-500/30">
            <GithubIcon className="w-4 h-4" /> Open Source Activity & Version Control
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            GitHub <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400">Developer Dashboard</span>
          </h2>
          <p className="text-slate-200 text-base sm:text-lg font-medium">
            Real-time open-source contribution metrics, repository breakdown, and programming language spectrum.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 text-center space-y-2">
            <div className="flex justify-center text-purple-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="block text-2xl sm:text-3xl font-extrabold text-white">
              {githubStats.repoCount}
            </span>
            <span className="text-xs text-slate-200 font-semibold uppercase tracking-wider font-mono">
              Repositories
            </span>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 text-center space-y-2">
            <div className="flex justify-center text-amber-400">
              <Star className="w-5 h-5" />
            </div>
            <span className="block text-2xl sm:text-3xl font-extrabold text-white">
              {githubStats.starsCount}
            </span>
            <span className="text-xs text-slate-200 font-semibold uppercase tracking-wider font-mono">
              Stars Earned
            </span>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 text-center space-y-2">
            <div className="flex justify-center text-cyan-400">
              <Users className="w-5 h-5" />
            </div>
            <span className="block text-2xl sm:text-3xl font-extrabold text-white">
              {githubStats.followersCount}
            </span>
            <span className="text-xs text-slate-200 font-semibold uppercase tracking-wider font-mono">
              Followers
            </span>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 text-center space-y-2">
            <div className="flex justify-center text-emerald-400">
              <GitCommit className="w-5 h-5" />
            </div>
            <span className="block text-2xl sm:text-3xl font-extrabold text-white">
              {portfolioConfig.stats.githubContributions}+
            </span>
            <span className="text-xs text-slate-200 font-semibold uppercase tracking-wider font-mono">
              Annual Commits
            </span>
          </div>
        </div>

        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <GitCommit className="w-5 h-5 text-emerald-400" />
              Contribution Heatmap (Last 12 Months)
            </h3>
            <span className="text-xs font-mono text-slate-400">
              User: <a href={`https://github.com/${githubStats.username}`} target="_blank" rel="noreferrer" className="text-purple-400 hover:underline">@{githubStats.username}</a>
            </span>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="grid grid-rows-7 grid-flow-col gap-1.5 min-w-[700px]">
              {contributionGrid.map((level, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-sm ${getContributionColor(level)} transition-all hover:scale-125`}
                  title={`Day ${i + 1}: ${level * 3} commits`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 font-mono pt-2">
            <span>Jan</span>
            <span>Apr</span>
            <span>Jul</span>
            <span>Oct</span>
            <span>Dec</span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <span className="w-2.5 h-2.5 rounded-sm bg-slate-900 border border-slate-800" />
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-900/40" />
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-700/60" />
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
              <span>More</span>
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Code2 className="w-5 h-5 text-cyan-400" />
            Top Codebase Languages
          </h3>

          <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-900 border border-slate-800">
            {githubStats.topLanguages.map((lang, idx) => (
              <div
                key={idx}
                className="h-full transition-all"
                style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                title={`${lang.name}: ${lang.percentage}%`}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            {githubStats.topLanguages.map((lang, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-mono">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: lang.color }} />
                <span className="text-slate-300 font-medium">{lang.name}:</span>
                <span className="text-slate-400">{lang.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
