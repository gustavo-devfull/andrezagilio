import { useEffect, useState } from 'react';
import logo from '../assets/Group-1.svg';
import { WHATSAPP } from '../data.js';

const LINKS = [
  ['#sobre', 'Sobre'],
  ['#especialidade', 'Especialidade'],
  ['#areas', 'Áreas de atuação'],
  ['#atendimentos', 'Atendimentos'],
];

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  useEffect(() => {
    if (!aberto) return;
    const onKey = e => e.key === 'Escape' && fechar();
    const onResize = () => window.innerWidth > 900 && fechar();
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [aberto]);

  return (
    <header className={`header${aberto ? ' menu-aberto' : ''}`}>
      <div className="container header-inner">
        <a href="#topo" className="header-logo" onClick={fechar}>
          <img src={logo} alt="Dra. Andreza Gilio" />
        </a>
        <nav id="menu-principal" className="nav" aria-label="Menu principal">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="nav-link" onClick={fechar}>{label}</a>
          ))}
        </nav>
        <div className="header-acoes">
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="pill pill-verde">
            Agendar<span className="so-desktop"> consulta</span>
          </a>
          <button
            className="unset menu-btn"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={aberto}
            aria-controls="menu-principal"
            onClick={() => setAberto(a => !a)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
