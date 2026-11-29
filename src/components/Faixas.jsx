const FAIXAS = [
  ['Crescimento', '#1E8540', '#fff'],
  ['Puberdade', '#2B6E93', '#fff'],
  ['Diabetes', '#F2B33D', '#1E2A3A'],
  ['Tireoide', '#EE97A6', '#1E2A3A'],
];

import { Item, Stagger } from './motion.jsx';

export default function Faixas() {
  return (
    <Stagger className="faixas" gap={0.08}>
      {FAIXAS.map(([label, bg, fg]) => (
        <Item key={label} className="faixa" style={{ background: bg, color: fg }}>{label}</Item>
      ))}
    </Stagger>
  );
}
