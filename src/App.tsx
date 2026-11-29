import { MotionConfig } from 'framer-motion';
import { useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { BackToTop, CursorGlow, Loader, ScrollProgress } from './components/layout/Overlays';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Education } from './components/sections/Education';
import { Experience } from './components/sections/Experience';
import { GithubActivity } from './components/sections/GithubActivity';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/projects/Projects';
import { Skills } from './components/sections/Skills';
import { TechMarquee } from './components/sections/TechMarquee';

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Loader onDone={() => setReady(true)} />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main id="main" className="relative">
        <Hero ready={ready} />
        <TechMarquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <GithubActivity />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
