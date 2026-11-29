import { useState } from 'react';
import calendario from '../assets/Calendar.svg';
import relogio from '../assets/Clock-1-1.svg';
import { Reveal, fadeLeft, fadeRight } from './motion.jsx';
import { WHATSAPP } from '../data.js';

export default function Contato() {
  const [enviado, setEnviado] = useState(false);

  // Igual ao original: apenas mostra a confirmação, sem enviar para nenhum servidor.
  const submit = e => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <section id="contato" className="contato">
      <div className="container contato-inner">
        <Reveal className="contato-form" variants={fadeLeft}>
          <div className="contato-cabecalho">
            <h2 className="h2">Envie sua mensagem</h2>
            <p>Tire suas dúvidas ou conte um pouco sobre o seu caso. Responderemos o quanto antes.</p>
          </div>
          {enviado ? (
            <div className="enviado">Mensagem enviada! Em breve entraremos em contato.</div>
          ) : (
            <form className="form" onSubmit={submit}>
              <div className="form-linha">
                <label className="campo">
                  <span>Nome</span>
                  <input required name="nome" autoComplete="name" placeholder="Seu nome" />
                </label>
                <label className="campo">
                  <span>E-mail</span>
                  <input required name="email" type="email" autoComplete="email" placeholder="seu@email.com" />
                </label>
              </div>
              <label className="campo">
                <span>Mensagem</span>
                <textarea required name="mensagem" rows={5} placeholder="Como podemos ajudar?" />
              </label>
              <button type="submit" className="unset form-enviar">Enviar mensagem</button>
            </form>
          )}
        </Reveal>
        <Reveal as="aside" className="marque" variants={fadeRight} delay={0.15}>
          <div className="marque-icones">
            <span><img src={calendario} alt="" /></span>
            <span><img src={relogio} alt="" /></span>
          </div>
          <h3>Marque uma consulta com a Dra. Andreza Gilio</h3>
          <p className="marque-texto">Agende pelo WhatsApp de forma rápida e escolha o melhor horário para você.</p>
          <ul className="marque-fones">
            <li><span>Telefone</span>(16) 3461-9600</li>
            <li><span>WhatsApp</span>(16) 99795-0485</li>
          </ul>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="pill pill-escuro marque-cta">Agendar pelo WhatsApp</a>
        </Reveal>
      </div>
    </section>
  );
}
