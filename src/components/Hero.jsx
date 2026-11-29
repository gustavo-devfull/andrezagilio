import { useCallback, useEffect, useRef, useState } from 'react';
import { m as motion } from 'framer-motion';
import { SLIDES } from '../data.js';
import { EASE } from './motion.jsx';

const texto = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const linha = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export default function Hero({ interval = 3 }) {
  const [i, setI] = useState(0);
  const timer = useRef();

  const start = useCallback(() => {
    clearInterval(timer.current);
    const ms = interval * 1000;
    if (ms > 0) timer.current = setInterval(() => setI(n => (n + 1) % SLIDES.length), ms);
  }, [interval]);

  useEffect(() => {
    start();
    return () => clearInterval(timer.current);
  }, [start]);

  const select = k => { setI(k); start(); };
  const atual = SLIDES[i];

  return (
    <motion.section
      id="topo"
      className="hero"
      initial={false}
      animate={{ backgroundColor: atual.bg }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      <div className="hero-media">
        {SLIDES.map((s, k) => (
          <picture key={s.q}>
            <source media="(max-width: 900px)" srcSet={s.imgMobile} />
            <motion.img
              src={s.img}
              alt=""
              initial={false}
              animate={k === i ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.06 }}
              transition={{ opacity: { duration: 0.8 }, scale: { duration: 3.6, ease: 'easeOut' } }}
            />
          </picture>
        ))}
      </div>
      <div className="hero-content">
        <motion.div
          className="hero-text"
          variants={texto}
          initial="hidden"
          animate="show"
          style={{ color: atual.fg }}
        >
          <div className="hero-perguntas">
            {SLIDES.map((s, k) => (
              <motion.button
                key={s.q}
                variants={linha}
                className="unset hero-pergunta"
                onClick={() => select(k)}
              >
                <motion.span
                  initial={false}
                  animate={{ opacity: k === i ? 1 : 0.4, x: k === i ? 8 : 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  style={{ display: 'inline-block' }}
                >
                  {s.q}
                </motion.span>
              </motion.button>
            ))}
          </div>
          <motion.h1 variants={linha} className="hero-titulo">O que fazer?</motion.h1>
          <motion.a
            variants={linha}
            href="#areas"
            className="pill hero-cta"
            whileHover={{ y: -3, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Clique aqui
          </motion.a>
        </motion.div>
      </div>
      <div className="hero-dots">
        {SLIDES.map((s, k) => (
          <motion.button
            key={s.q}
            aria-label={s.q}
            className="unset hero-dot"
            initial={false}
            animate={{ width: k === i ? 34 : 10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            onClick={() => select(k)}
          />
        ))}
      </div>
    </motion.section>
  );
}
