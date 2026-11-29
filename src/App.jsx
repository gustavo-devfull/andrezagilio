import { LazyMotion, MotionConfig } from 'framer-motion';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Faixas from './components/Faixas.jsx';
import Sobre from './components/Sobre.jsx';
import CtaBar from './components/CtaBar.jsx';
import Especialidade from './components/Especialidade.jsx';
import Areas from './components/Areas.jsx';
import Atendimentos from './components/Atendimentos.jsx';
import Contato from './components/Contato.jsx';
import Footer from './components/Footer.jsx';

// Recursos do Framer Motion carregados à parte, para não pesar o bundle inicial.
const carregarAnimacoes = () => import('./motion-features.js').then(r => r.default);

export default function App({ heroInterval = 3, showGallery = true }) {
  return (
    <LazyMotion features={carregarAnimacoes} strict>
      <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero interval={heroInterval} />
        <Faixas />
        <Sobre />
        <CtaBar />
        <Especialidade />
        <Areas />
        <Atendimentos showGallery={showGallery} />
        <Contato />
      </main>
      <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
