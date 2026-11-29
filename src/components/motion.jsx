import { m as motion } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, amount: 0.2 };

const comDelay = (t, d) => (d ? { ...t, delay: d } : t);

/** Sobe e aparece. `custom` = atraso em segundos. */
export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: d => ({ opacity: 1, y: 0, transition: comDelay({ duration: 0.7, ease: EASE }, d) }),
};

export const fadeLeft = {
  hidden: { opacity: 0, x: -48 },
  show: d => ({ opacity: 1, x: 0, transition: comDelay({ duration: 0.8, ease: EASE }, d) }),
};

export const fadeRight = {
  hidden: { opacity: 0, x: 48 },
  show: d => ({ opacity: 1, x: 0, transition: comDelay({ duration: 0.8, ease: EASE }, d) }),
};

export const popIn = {
  hidden: { opacity: 0, scale: 0.4 },
  show: d => ({ opacity: 1, scale: 1, transition: comDelay({ type: 'spring', stiffness: 260, damping: 18 }, d) }),
};

/** Elemento que anima ao entrar na tela. */
export function Reveal({ as = 'div', variants = fadeUp, delay = 0, ...props }) {
  const Comp = motion[as];
  return <Comp initial="hidden" whileInView="show" viewport={VIEWPORT} variants={variants} custom={delay} {...props} />;
}

/** Container que revela os filhos (Item) um após o outro. */
export function Stagger({ as = 'div', gap = 0.12, delay = 0, ...props }) {
  const Comp = motion[as];
  const variants = { hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } };
  return <Comp initial="hidden" whileInView="show" viewport={VIEWPORT} variants={variants} {...props} />;
}

export function Item({ as = 'div', variants = fadeUp, ...props }) {
  const Comp = motion[as];
  return <Comp variants={variants} {...props} />;
}
