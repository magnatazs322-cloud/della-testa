import { useEffect, useState } from "react";
import {
  ArrowUpRight, Check, ChevronDown, Clock3, MapPin, Menu, MessageCircle,
  ShieldCheck, Sparkles, X
} from "lucide-react";
import { clinic, whatsappLink } from "./config";

const procedures = [
  {
    title: "Harmonização facial",
    description: "Planejamento individual para valorizar os traços do rosto, respeitando suas características.",
    detail: "Quero saber mais sobre harmonização facial"
  },
  {
    title: "Preenchimento labial",
    description: "Uma avaliação cuidadosa para conversar sobre contorno, proporção e expectativas.",
    detail: "Quero saber mais sobre preenchimento labial"
  },
  {
    title: "Botox",
    description: "Entenda as possibilidades do tratamento e se ele é indicado para o seu caso.",
    detail: "Quero saber mais sobre Botox"
  },
  {
    title: "Limpeza de pele profunda",
    description: "Cuidado facial realizado de acordo com as necessidades observadas na avaliação.",
    detail: "Quero saber mais sobre limpeza de pele profunda"
  },
  {
    title: "Bioestimuladores de colágeno",
    description: "Conheça as indicações, os cuidados e o planejamento desse tipo de procedimento.",
    detail: "Quero saber mais sobre bioestimuladores de colágeno"
  }
];

const questions = [
  {
    q: "Como funciona a primeira avaliação?",
    a: "Na avaliação, você conversa com a equipe sobre suas necessidades, histórico e expectativas. A indicação de qualquer procedimento depende dessa análise individual."
  },
  {
    q: "Os procedimentos causam dor?",
    a: "A sensação varia conforme o procedimento e a sensibilidade de cada pessoa. Durante a avaliação, a equipe explica o que esperar e quais cuidados podem ser adotados."
  },
  {
    q: "Existe tempo de recuperação?",
    a: "Depende do procedimento e das características individuais. O tempo esperado e os cuidados posteriores devem ser explicados antes de qualquer decisão."
  },
  {
    q: "Como posso saber o valor?",
    a: "O valor depende do procedimento e do plano indicado após a avaliação. Entre em contato para receber orientações sobre o atendimento."
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const booking = whatsappLink("Olá! Gostaria de agendar uma avaliação na Clínica Della Testa.");
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="reading-progress" style={{ width: `${scrollProgress}%` }} />
      <header className="site-header">
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Clínica Della Testa, início">
          <span className="brand-mark"><Sparkles size={21} strokeWidth={1.5} /></span>
          <span><strong>DELLA TESTA</strong><small>CLÍNICA</small></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Navegação principal">
          <a href="#procedimentos" onClick={closeMenu}>Procedimentos</a>
          <a href="#clinica" onClick={closeMenu}>A clínica</a>
          <a href="#duvidas" onClick={closeMenu}>Dúvidas</a>
          <a href="#localizacao" onClick={closeMenu}>Localização</a>
          <a className="nav-cta" href={booking} target="_blank" rel="noreferrer" onClick={closeMenu}>Agendar avaliação <ArrowUpRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-line" /> Cuidado com atenção aos detalhes</span>
            <h1>Cuidado médico humano, com <em>agendamento simples.</em></h1>
            <p>Escolha o procedimento que deseja conhecer, converse com nossa equipe e agende sua avaliação em Poços de Caldas.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={booking} target="_blank" rel="noreferrer">Agendar pelo WhatsApp <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#procedimentos">Conhecer procedimentos</a>
            </div>
            <div className="hero-note"><ShieldCheck size={18} /> Cada atendimento começa com uma avaliação individual.</div>
          </div>
          <div className="hero-visual" role="img" aria-label="Sala de atendimento de clínica moderna, clara e acolhedora">
            <div className="hero-image" />
            <div className="image-caption"><span className="caption-dot" /> Um espaço pensado para acolher</div>
            <div className="hero-stamp"><span>DELLA</span><span>TESTA</span><small>POÇOS DE CALDAS</small></div>
          </div>
          <div className="hero-bottom"><span>POÇOS DE CALDAS, MG</span><span>ATENDIMENTO COM HORA MARCADA</span></div>
        </section>

        <section className="intro section-wrap" id="clinica">
          <div className="intro-heading">
            <span className="eyebrow">A clínica</span>
            <h2>Seu cuidado começa com uma boa conversa.</h2>
          </div>
          <div className="intro-copy">
            <p>Na Clínica Della Testa, o primeiro passo é entender o que você procura. Nossa proposta é oferecer informações claras, escuta atenta e orientação responsável em cada etapa.</p>
            <a className="text-link" href={booking} target="_blank" rel="noreferrer">Falar com a equipe <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="procedures-section" id="procedimentos">
          <div className="section-wrap">
            <div className="section-heading">
              <div><span className="eyebrow">Nossos procedimentos</span><h2>Conheça as possibilidades<br />de cuidado facial.</h2></div>
              <p>Saiba mais sobre cada opção e converse com a equipe para entender o que faz sentido para você.</p>
            </div>
            <div className="procedure-grid">
              {procedures.map((item, index) => (
                <article className="procedure-card" key={item.title}>
                  <div className="procedure-number">0{index + 1}</div>
                  <div className="procedure-icon"><Sparkles size={21} strokeWidth={1.4} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a href={whatsappLink(item.detail)} target="_blank" rel="noreferrer" className="card-link">Quero saber mais <ArrowUpRight size={16} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="care-section">
          <div className="care-photo" role="img" aria-label="Detalhe de ambiente clínico contemporâneo" />
          <div className="care-copy">
            <span className="eyebrow">Atenção em cada etapa</span>
            <h2>Informação clara para decidir com tranquilidade.</h2>
            <p>Antes de qualquer procedimento, é importante conversar sobre objetivos, indicações, possíveis riscos e cuidados. A avaliação individual ajuda a esclarecer essas questões.</p>
            <ul className="care-list">
              <li><Check size={17} /> Orientação individual</li>
              <li><Check size={17} /> Explicação dos cuidados necessários</li>
              <li><Check size={17} /> Espaço para tirar suas dúvidas</li>
            </ul>
            <a className="button button-outline" href={booking} target="_blank" rel="noreferrer">Solicitar uma avaliação <ArrowUpRight size={17} /></a>
          </div>
        </section>

        <section className="first-visit section-wrap">
          <div className="first-visit-mark"><Sparkles size={27} /></div>
          <div><span className="eyebrow">Primeiro contato</span><h2>Primeira consulta de avaliação sem compromisso.</h2><p>Converse com nossa equipe e saiba como funciona o atendimento.</p></div>
          <a className="button button-primary" href={booking} target="_blank" rel="noreferrer">Confirmar pelo WhatsApp <ArrowUpRight size={17} /></a>
        </section>

        <section className="faq-section" id="duvidas">
          <div className="section-wrap faq-layout">
            <div><span className="eyebrow">Dúvidas frequentes</span><h2>O que você gostaria de saber?</h2><p>Se sua dúvida não estiver aqui, fale diretamente com nossa equipe.</p><a className="text-link" href={booking} target="_blank" rel="noreferrer">Enviar uma pergunta <ArrowUpRight size={16} /></a></div>
            <div className="faq-list">
              {questions.map((item, index) => (
                <div className={openFaq === index ? "faq-item active" : "faq-item"} key={item.q}>
                  <button className="faq-question" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}>
                    <span>{item.q}</span><ChevronDown size={19} />
                  </button>
                  {openFaq === index && <p className="faq-answer">{item.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="location-section" id="localizacao">
          <div className="location-copy">
            <span className="eyebrow">Onde estamos</span>
            <h2>Estamos em Poços de Caldas.</h2>
            <p className="location-address"><MapPin size={18} /> {clinic.address}</p>
            <p className="location-hours"><Clock3 size={18} /> Atendimento com horário agendado</p>
            <a className="button button-primary" href="https://www.google.com/maps/search/?api=1&query=R.+S%C3%A3o+Jo%C3%A3o+da+Boa+Vista%2C+290%2C+Po%C3%A7os+de+Caldas%2C+MG" target="_blank" rel="noreferrer">Ver rota no mapa <ArrowUpRight size={17} /></a>
          </div>
          <div className="map-frame">
            <iframe title="Mapa da Clínica Della Testa em Poços de Caldas" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=R.%20S%C3%A3o%20Jo%C3%A3o%20da%20Boa%20Vista%2C%20290%2C%20Po%C3%A7os%20de%20Caldas%2C%20MG&output=embed" />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand brand-light" href="#inicio"><span className="brand-mark"><Sparkles size={21} /></span><span><strong>DELLA TESTA</strong><small>CLÍNICA</small></span></a>
          <p>Cuidado, escuta e orientação em Poços de Caldas.</p>
          <a className="footer-cta" href={booking} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Agendar consulta</a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Clínica Della Testa. Todos os direitos reservados.</span><span>Poços de Caldas, Minas Gerais</span></div>
      </footer>

      <a className="floating-whatsapp" href={booking} target="_blank" rel="noreferrer" aria-label="Agendar pelo WhatsApp"><MessageCircle size={23} /></a>
    </>
  );
}

export default App;