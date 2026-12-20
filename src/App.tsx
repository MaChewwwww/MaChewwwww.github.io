import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TechStackSection } from './components/TechStackSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactFooter } from './components/ContactFooter';

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-canvas text-ink antialiased selection:bg-indigo-500/20">
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <TechStackSection />
            <ProjectsSection />
            <CredentialsSection />
          </main>
          <ContactFooter />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
