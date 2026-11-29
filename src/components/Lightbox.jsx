import { useEffect, useState } from 'react';
import { AnimatePresence, m as motion } from 'framer-motion';

const slide = {
  enter: dir => ({ opacity: 0, x: dir * 80, scale: 0.96 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: dir => ({ opacity: 0, x: dir * -80, scale: 0.96 }),
};

export default function Lightbox({ items, index, onClose, onChange }) {
  const total = items.length;
  const [dir, setDir] = useState(0);
  const prev = () => { setDir(-1); onChange((index - 1 + total) % total); };
  const next = () => { setDir(1); onChange((index + 1) % total); };

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = overflow; };
  }, []);

  const item = items[index];
  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Galeria de fotos"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <figure className="lightbox-figura" onClick={e => e.stopPropagation()}>
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.img
            key={item.src}
            src={item.src}
            alt={item.alt}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) next();
              else if (info.offset.x > 60) prev();
            }}
          />
        </AnimatePresence>
        <figcaption>{index + 1} / {total}</figcaption>
      </figure>
      <button className="unset lightbox-btn lightbox-fechar" aria-label="Fechar" onClick={onClose}>×</button>
      {total > 1 && (
        <>
          <button className="unset lightbox-btn lightbox-ant" aria-label="Foto anterior" onClick={e => { e.stopPropagation(); prev(); }}>‹</button>
          <button className="unset lightbox-btn lightbox-prox" aria-label="Próxima foto" onClick={e => { e.stopPropagation(); next(); }}>›</button>
        </>
      )}
    </motion.div>
  );
}
