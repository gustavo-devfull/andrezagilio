import { useState } from 'react';
import { Item, Reveal, Stagger } from './motion.jsx';
import { AREAS, WHATSAPP } from '../data.js';

function AreaCard({ area }) {
  const [aberto, setAberto] = useState(false);
  return (
    <Item as="article" className="card" whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
      <div style={{ background: area.color }}>
        <img src={area.img} alt={area.title} />
      </div>
      <div className="card-body" style={{ borderTopColor: area.color }}>
        <h3>{area.title}</h3>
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
