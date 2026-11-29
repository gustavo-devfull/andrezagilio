import { TELEFONES, WHATSAPP } from '../data.js';

import { m as motion } from 'framer-motion';
import { Item, Stagger } from './motion.jsx';

export default function CtaBar() {
  return (
    <section className="cta-bar">
      <Stagger className="container cta-bar-inner">
        <Item as="h2">{TELEFONES}</Item>
        <Item>
          <motion.a
            href={WHATSAPP} target="_blank" rel="noreferrer" className="pill pill-amarelo"
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
          >
            Agendar pelo WhatsApp
          </motion.a>
        </Item>
      </Stagger>
    </section>
  );
}
