import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Intro from './components/Intro.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import LegalPage from './legal/LegalPage.jsx';
import ServicePage from './pages/ServicePage.jsx';
import { ServicesHub, AreaPage, AboutPage, ContactPage, QuotePage, BariPage } from './pages/Pages.jsx';
import NotFound from './pages/NotFound.jsx';
import CookieBanner from './consent/CookieBanner.jsx';
import Preloader from './components/Preloader.jsx';
import Cursor from './components/Cursor.jsx';
import { useRouter } from './router/Router.jsx';
import { headFor, applyHead } from './router/head.js';

export default function App() {
  const { route } = useRouter();

  // titolo, descrizione e lingue alternative della pagina corrente
  useEffect(() => { applyHead(headFor(route)); }, [route]);

  let page;
  switch (route.page) {
    case 'home':
      page = (
        <main>
          <Hero />
          <Intro />
          <Marquee />
          <Services />
          <About />
          <Contact />
        </main>
      );
      break;
    case 'services': page = <ServicesHub />; break;
    case 'area': page = <AreaPage key={route.path} id={route.id} />; break;
    case 'service': page = <ServicePage key={route.path} id={route.id} />; break;
    case 'about': page = <AboutPage />; break;
    case 'contact': page = <ContactPage />; break;
    case 'quote': page = <QuotePage />; break;
    case 'bari': page = <BariPage />; break;
    case 'privacy':
    case 'cookie': page = <LegalPage type={route.page} />; break;
    default: page = <NotFound />;
  }

  return (
    <>
      {route.page === 'home' && <Preloader />}
      <Cursor />
      <Header />
      {page}
      <Footer />
      <CookieBanner />
    </>
  );
}
