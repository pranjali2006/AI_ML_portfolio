import React from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
import { Cpu, Mail, Heart, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 text-slate-400 border-t border-slate-800/80 pt-16 pb-12 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-xl font-bold text-white">
              <div className="p-2 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 text-white shadow-md">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="font-mono">{portfolioConfig.personalInfo.fullName}</span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              {portfolioConfig.personalInfo.tagline}
            </p>
            <div className="flex items-center gap-3 pt-2">
              {portfolioConfig.personalInfo.socialLinks.github && (
                <a
                  href={portfolioConfig.personalInfo.socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-purple-600 hover:text-white border border-slate-800 text-slate-400 transition-colors"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
              {portfolioConfig.personalInfo.socialLinks.linkedin && (
                <a
                  href={portfolioConfig.personalInfo.socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-cyan-600 hover:text-white border border-slate-800 text-slate-400 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              )}
              {portfolioConfig.personalInfo.socialLinks.email && (
                <a
                  href={portfolioConfig.personalInfo.socialLinks.email}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-purple-600 hover:text-white border border-slate-800 text-slate-400 transition-colors"
                  aria-label="Email candidate"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#about" className="hover:text-purple-400 transition-colors">About Me</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-purple-400 transition-colors">Skill Matrix</a>
              </li>
              <li>
                <a href="#journey" className="hover:text-purple-400 transition-colors">ML Roadmap</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-purple-400 transition-colors">Projects & Code</a>
              </li>
              <li>
                <a href="#research" className="hover:text-purple-400 transition-colors">Research Papers</a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
              Current Status
            </h4>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {portfolioConfig.personalInfo.availability}
            </div>
            <p className="text-xs text-slate-400 pt-2">
              Based in {portfolioConfig.personalInfo.location}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-slate-500">
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> using React, TypeScript & Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} {portfolioConfig.personalInfo.fullName}. All rights reserved.</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-purple-500 text-slate-300 hover:text-white transition-all"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
