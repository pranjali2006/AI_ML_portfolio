import React, { useState } from 'react';
import { portfolioConfig } from '../../data/portfolioConfig';
import type { Blog } from '../../data/portfolioConfig';
import { BookOpen, Clock, Calendar, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Blogs: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeBlog, setActiveBlog] = useState<Blog | null>(null);

  const categories = ['All', 'Machine Learning', 'Research', 'Algorithms', 'Python'];

  const filteredBlogs = portfolioConfig.blogs.filter((b) => {
    if (selectedCategory === 'All') return true;
    return b.category === selectedCategory;
  });

  return (
    <section id="blogs" className="py-24 relative bg-slate-950 text-slate-100">
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider border border-emerald-500/30">
            <BookOpen className="w-4 h-4" /> Technical Writing & Blog Articles
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Sharing <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400">Algorithmic Insights</span>
          </h2>
          <p className="text-slate-200 text-base sm:text-lg font-medium">
            In-depth technical articles breaking down mathematical derivations, optimization code snippets, and machine learning architecture tutorials.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/40'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredBlogs.map((blog, idx) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="glass-panel glass-panel-hover rounded-2xl border border-slate-800 overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                <img
                  src={blog.coverImage}
                  alt={blog.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900/90 text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
                  {blog.category}
                </span>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-300 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {blog.publishDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {blog.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors leading-snug">
                    {blog.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-100 font-medium line-clamp-3 leading-relaxed">
                    {blog.summary}
                  </p>
                </div>

                <div className="space-y-4 pt-3 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {blog.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 text-[11px] rounded bg-slate-900 text-slate-300 border border-slate-800 font-mono"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setActiveBlog(blog)}
                    className="w-full py-2.5 text-xs font-semibold rounded-xl bg-slate-900 hover:bg-emerald-600 hover:text-white border border-slate-800 text-slate-300 transition-all flex items-center justify-center gap-1.5"
                  >
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {activeBlog && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 text-slate-100 shadow-2xl p-6 sm:p-8 space-y-6"
              >
                <button
                  onClick={() => setActiveBlog(null)}
                  className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="space-y-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {activeBlog.category}
                  </span>
                  <h2 className="text-2xl font-bold text-white">{activeBlog.title}</h2>
                  <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                    <span>Published: {activeBlog.publishDate}</span>
                    <span>•</span>
                    <span>{activeBlog.readTime}</span>
                  </div>
                </div>

                <div className="h-56 w-full rounded-xl overflow-hidden">
                  <img src={activeBlog.coverImage} alt={activeBlog.title} className="w-full h-full object-cover" />
                </div>

                <div className="text-sm text-slate-300 leading-relaxed space-y-4 font-sans">
                  <p>{activeBlog.summary}</p>
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 font-mono text-xs leading-loose">
                    {activeBlog.content}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={() => setActiveBlog(null)}
                    className="px-4 py-2 text-sm text-slate-400 hover:text-white"
                  >
                    Close Reader
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
