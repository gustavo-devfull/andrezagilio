import { useEffect } from 'react';

export default function Lightbox({ items, index, onClose, onChange }) {
  const total = items.length;
  const prev = () => onChange((index - 1 + total) % total);
  const next = () => onChange((index + 1) % total);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  });

  const item = items[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galeria de fotos" onClick={onClose}>
      <figure className="lightbox-figura" onClick={e => e.stopPropagation()}>
        <img key={item.src} src={item.src} alt={item.alt} />
        <figcaption>{index + 1} / {total}</figcaption>
      </figure>
      <button className="unset lightbox-btn lightbox-fechar" aria-label="Fechar" onClick={onClose}>×</button>
      {total > 1 && (
        <>
          <button className="unset lightbox-btn lightbox-ant" aria-label="Foto anterior" onClick={e => { e.stopPropagation(); prev(); }}>‹</button>
          <button className="unset lightbox-btn lightbox-prox" aria-label="Próxima foto" onClick={e => { e.stopPropagation(); next(); }}>›</button>
        </>
      )}
    </div>
  );
}
