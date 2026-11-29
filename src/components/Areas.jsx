import { useState } from 'react';
import { Item, Reveal, Stagger } from './motion.jsx';
import { AREAS, WHATSAPP } from '../data.js';

function AreaCard({ area }) {
  const [aberto, setAberto] = useState(false);
  // Quebra o título em 2 linhas: a última palavra vai para a segunda linha.
  const corte = area.title.lastIndexOf(' ');
  const primeira = area.title.slice(0, corte);
  const ultima = area.title.slice(corte + 1);
  return (
    <Item as="article" className="card" whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
      <div className="card-midia" style={{ background: area.color }}>
        <img src={area.img} alt="" />
        <h3 style={{ color: area.fg }}>
          {primeira}<br />{ultima}
        </h3>
      </div>
      <div className="card-body" style={{ borderTopColor: area.color }}>
        <p className={aberto ? '' : 'fechado'}>{area.text}</p>
        <div className="card-acoes">
          <button className="unset card-toggle" style={{ borderColor: area.color }} onClick={() => setAberto(a => !a)}>
            {aberto ? 'Ver menos' : 'Saiba mais'}
          </button>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="card-agendar" style={{ background: area.color, color: area.fg }}>
            Agende uma consulta
          </a>
        </div>
      </div>
    </Item>
  );
}

export default function Areas() {
  return (
    <section id="areas" className="areas">
      <div className="container areas-inner">
        <Reveal as="h2" className="h2 areas-titulo">Áreas de atuação</Reveal>
        <Stagger className="areas-grid" gap={0.15}>
          {AREAS.map(a => <AreaCard key={a.title} area={a} />)}
        </Stagger>
      </div>
    </section>
  );
}
