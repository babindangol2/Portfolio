import { useEffect, useState } from 'react';
import { Navigation, Hero, SocialLinks, About, Projects, Resume, SplashScreen, CursorFollower, SmoothScroll } from './components';
import portfolioData from './data/portfolio';
import './App.css';

type Theme = 'dark' | 'light';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    return savedTheme === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const handleSplashComplete = () => {
    setShowSplash(false);
    setShowContent(true);
  };

  const toggleTheme = () => {
    setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      <CursorFollower />
      <SmoothScroll />
      {showSplash && <SplashScreen name={portfolioData.hero.name} onComplete={handleSplashComplete} />}
      
      <div className={`relative min-h-screen noise-bg ${showContent ? 'content-visible' : 'content-hidden'}`}>
      {/* Navigation */}
      <Navigation items={portfolioData.navigation} theme={theme} onThemeToggle={toggleTheme} />
      
      {/* Social Links Panel */}
      <SocialLinks links={portfolioData.socials} />
      
      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero Section */}
        <Hero content={portfolioData.hero} projects={portfolioData.projects} />
        
        {/* About Section */}
        <About content={portfolioData.about} />
        
        {/* Projects Section */}
        <Projects projects={portfolioData.projects} />
        
        {/* Resume Section */}
        <Resume experience={portfolioData.experience} />
        
        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <p className="footer-copyright">
              © {new Date().getFullYear()} {portfolioData.hero.name}. Built with React & TypeScript.
            </p>
            <p className="footer-note">
              Designed & developed with precision.
            </p>
          </div>
        </footer>
      </main>
    </div>
    </>
  );
}

export default App;
