import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Item, Reveal, Stagger, fadeRight } from './motion.jsx';
import Lightbox from './Lightbox.jsx';
import logoIse from '../assets/logo-ise-444x272-1.png';
import { GALLERY, TELEFONES, WHATSAPP } from '../data.js';

export default function Atendimentos({ showGallery = true }) {
  const [aberta, setAberta] = useState(null);
  const fotos = GALLERY.map(g => ({ src: g.src, alt: 'Clínica ISE' }));

  return (
    <section id="atendimentos" className="container atendimentos">
      <Reveal className="atendimentos-topo">
        <div className="coluna" style={{ gap: 18 }}>
          <h2 className="h2" style={{ color: '#1E8540' }}>Atendimentos</h2>
          <div className="endereco">
            <img src={logoIse} alt="ISE – Instituto de Saúde Especializado" className="logo-ise" style={{ height: 84, borderRadius: 16, padding: 8 }} />
            <p className="texto" style={{ lineHeight: 1.5 }}>Av. Casemiro Perez, 180,<br />Vila Harmonia, Araraquara – SP</p>
          </div>
        </div>
        <Reveal className="agendamentos" variants={fadeRight} delay={0.15}>
          <h3>Agendamentos</h3>
          <p className="texto" style={{ lineHeight: 1.5 }}>{TELEFONES}</p>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="pill pill-branco">Chamar no WhatsApp</a>
        </Reveal>
      </Reveal>
      {showGallery && (
        <Stagger className="galeria" gap={0.08}>
          {GALLERY.map((g, k) => (
            <Item
              as="a"
              key={g.src}
              whileHover={{ y: -6, rotate: k % 2 ? 1 : -1 }}
              whileTap={{ scale: 0.97 }}
              href={g.src}
              aria-label={`Ampliar foto ${k + 1}`}
              style={{ borderColor: g.color, background: g.color }}
              onClick={e => { e.preventDefault(); setAberta(k); }}
            >
              <img src={g.src} alt="Clínica ISE" loading="lazy" />
            </Item>
          ))}
        </Stagger>
      )}
      <AnimatePresence>
        {aberta !== null && (
          <Lightbox key="lightbox" items={fotos} index={aberta} onChange={setAberta} onClose={() => setAberta(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
