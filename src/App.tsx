import { useEffect } from 'react';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Problem from './sections/Problem';
import About from './sections/About';
import HowWeWork from './sections/HowWeWork';
import Services from './sections/Services';
import FAQ from './sections/FAQ';
import Footer from './sections/Footer';
import WhatsAppButton from './sections/WhatsAppButton';

export default function App() {
  // Disable right-click
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };
    document.addEventListener('contextmenu', handleContextMenu);
    return () => document.removeEventListener('contextmenu', handleContextMenu);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Problem />
      <About />
      <HowWeWork />
      <Services />
      <FAQ />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
