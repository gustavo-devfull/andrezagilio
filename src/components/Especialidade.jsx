import foto from '../assets/MG_7802-768x512-1.jpg';

import { Item, Reveal, Stagger, fadeRight } from './motion.jsx';

export default function Especialidade() {
  return (
    <section id="especialidade" className="container especialidade">
      <Stagger className="coluna" gap={0.1}>
        <Item as="span" className="tag">Especialidade</Item>
        <Item as="h2" className="h2" style={{ color: '#1E8540' }}>Sobre a Endocrinologia Pediátrica</Item>
        <Item as="p" className="especialidade-lead">Especialidade da Medicina dedicada ao cuidado da saúde de bebês, crianças, pré-adolescentes e adolescentes.</Item>
        <Item as="p" className="especialidade-texto">A endocrinologia pediátrica é uma especialidade médica que se dedica ao diagnóstico e tratamento de distúrbios hormonais em crianças. Esses distúrbios podem afetar o crescimento, desenvolvimento, metabolismo e reprodução das crianças. Algumas condições comuns tratadas pelos endocrinologistas pediátricos incluem <strong>diabetes, distúrbios de crescimento, puberdade precoce ou tardia e distúrbios da tireoide</strong>.</Item>
        <Item as="p" className="especialidade-texto">O objetivo é garantir o equilíbrio hormonal adequado para um crescimento saudável. É fundamental procurar um endocrinologista pediátrico se houver suspeita de problemas hormonais em crianças, para um diagnóstico preciso e plano de tratamento adequado. A colaboração com outras especialidades médicas é essencial para oferecer cuidados abrangentes às crianças.</Item>
      </Stagger>
      <Reveal className="especialidade-foto" variants={fadeRight}>
        <div className="deco" style={{ inset: '18px -18px -18px 18px', background: '#1E8540', borderRadius: 36 }} />
        <img src={foto} alt="Consultório infantil" />
      </Reveal>
    </section>
  );
}
