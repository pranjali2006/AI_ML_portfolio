import React from 'react';
import { portfolioConfig } from '../../data/portfolioConfig';
import { FileText, Download, GraduationCap } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ResumeSection: React.FC = () => {
  const handleDownload = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    window.print();
  };

  return (
    <section id="resume" className="py-24 relative bg-slate-900/60 dark:bg-slate-950/80 border-t border-slate-800">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-semibold uppercase tracking-wider border border-purple-500/30">
            <FileText className="w-4 h-4" /> Professional Resume & Credentials
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Curriculum Vitae <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400">& Document Preview</span>
          </h2>
          <p className="text-slate-200 text-base sm:text-lg font-medium">
            Download a ATS-optimized PDF resume or view candidate credentials in an interactive document frame.
          </p>
        </div>

        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-700/80 bg-slate-900 text-slate-100 shadow-2xl space-y-8 print:p-0 print:bg-white print:text-black">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-8">
            <div className="space-y-1">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {portfolioConfig.personalInfo.fullName}
              </h3>
              <p className="text-sm font-bold text-purple-300">
                {portfolioConfig.personalInfo.professionalTitle}
              </p>
              <p className="text-xs text-slate-200 font-medium pt-1">
                {portfolioConfig.personalInfo.location} • {portfolioConfig.personalInfo.email} • +91 {portfolioConfig.personalInfo.phone}
              </p>
            </div>

            <button
              onClick={handleDownload}
              className="px-6 py-3 text-sm font-bold rounded-xl text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 shadow-xl shadow-purple-900/30 flex items-center gap-2 transition-all hover:scale-105"
            >
              <Download className="w-4 h-4" /> Download / Print Resume
            </button>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">
              Executive Summary
            </h4>
            <p className="text-sm text-slate-100 font-medium leading-relaxed">
              {portfolioConfig.personalInfo.shortBio}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" /> Education
            </h4>
            {portfolioConfig.education.map((edu, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                <div className="flex justify-between items-center text-sm font-bold text-white">
                  <span>{edu.degree}</span>
                  <span className="text-xs font-mono text-purple-400">{edu.period}</span>
                </div>
                <p className="text-xs text-slate-200 font-medium">{edu.institution} — CGPA: <strong className="text-cyan-300">{edu.cgpa}</strong></p>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Core Technical Competencies
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-100 font-mono">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <strong className="text-purple-300 block mb-1">Programming & Analytics:</strong>
                Python, SQL, Excel, Power BI, NumPy, Pandas, Matplotlib, Seaborn, Scikit-Learn, EDA
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <strong className="text-cyan-300 block mb-1">Machine Learning & Ensembles:</strong>
                Linear Regression, Logistic Regression, Decision Trees, Random Forest, Ensemble Learning (Voting, Bagging, Boosting, Stacking)
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
