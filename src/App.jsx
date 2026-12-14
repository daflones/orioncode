import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Partnership from './components/Partnership.jsx';
import Concepts from './components/Concepts.jsx';
import Benefits from './components/Benefits.jsx';
import Process from './components/Process.jsx';
import Application from './components/Application.jsx';
import Faq from './components/Faq.jsx';
import Footer, { FinalCta } from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Ir ao conteúdo
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Partnership />
        <Concepts />
        <Benefits />
        <Process />
        <Application />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
