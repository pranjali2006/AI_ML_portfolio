import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Sections
import { Hero } from './components/Sections/Hero';
import { About } from './components/Sections/About';
import { Skills } from './components/Sections/Skills';
import { MLRoadmap } from './components/Sections/MLRoadmap';
import { Projects } from './components/Sections/Projects';
import { Research } from './components/Sections/Research';
import { Blogs } from './components/Sections/Blogs';
import { Experience } from './components/Sections/Experience';
import { Certifications } from './components/Sections/Certifications';
import { GitHubDashboard } from './components/Sections/GitHubDashboard';
import { Achievements } from './components/Sections/Achievements';
import { ResumeSection } from './components/Sections/ResumeSection';
import { Contact } from './components/Sections/Contact';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500 selection:text-white transition-colors duration-300">
        {/* Sticky Header Navigation */}
        <Navbar />

        {/* Main Section Content Stack */}
        <main className="space-y-0">
          <Hero />
          <About />
          <Skills />
          <MLRoadmap />
          <Projects />
          <Research />
          <Blogs />
          <Experience />
          <Certifications />
          <GitHubDashboard />
          <Achievements />
          <ResumeSection />
          <Contact />
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;
