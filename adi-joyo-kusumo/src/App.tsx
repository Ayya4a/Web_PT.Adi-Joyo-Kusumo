/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import About from './components/About.tsx';
import Services from './components/Services.tsx';
import Portofolio from './components/Portofolio.tsx';
import Stats from './components/Stats.tsx';
import Gallery from './components/Gallery.tsx';
import FAQ from './components/FAQ.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';
import WhatsAppFloat from './components/WhatsAppFloat.tsx';

// --- Main App ---

export default function App() {
  return (
    <div className="selection:bg-accent-yellow selection:text-primary-blue">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portofolio />
        <Stats />
        <Gallery />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
