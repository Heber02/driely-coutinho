import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Instagram, Menu, X, MessageCircle, ScanFace, Palette, Sparkles } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ContactButton, Eyebrow, Monogram, whatsappUrl } from '@/components/brand';
import portrait from '@/assets/driely-retrato.webp.asset.json';
import storyPortrait from '@/assets/driely-historia.jpeg.asset.json';

const title = 'Driely Coutinho | Imagem e Posicionamento';
const description = 'Imagem, estilo e posicionamento com propósito. Conheça as consultorias de imagem, análise de coloração e parcerias de Driely Coutinho. Agende pelo WhatsApp.';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Index,
});

const navigation = [{ href: '#sobre', label: 'Sobre mim' }, { href: '#servicos', label: 'Serviços' }, { href: '#como-funciona', label: 'Como funciona' }, { href: '#duvidas', label: 'Dúvidas' }];
const services = [
  { number: '01', icon: ScanFace, title: 'Consultoria de imagem', description: 'Descubra como expressar sua personalidade através de escolhas que valorizam sua identidade, estilo e presença.', detail: 'ESSÊNCIA & ESTILO' },
  { number: '02', icon: Palette, title: 'Análise de coloração', description: 'Conheça as cores que harmonizam com suas características e descubra como utilizá-las estrategicamente na sua imagem.', detail: 'CORES & HARMONIA' },
  { number: '03', icon: Sparkles, title: 'Parcerias e publicidade', description: 'Conexões entre marcas, comunicação e influência, com propostas alinhadas à identidade e ao posicionamento.', detail: 'CONEXÃO & INFLUÊNCIA' },
];
const steps = [
  { title: 'Conversa inicial', description: 'Entendimento dos seus objetivos, necessidades e expectativas.' },
  { title: 'Análise do seu estilo', description: 'Identificação de características, preferências e possibilidades para construir uma imagem coerente com sua identidade.' },
  { title: 'Plano de imagem', description: 'Orientações estratégicas para desenvolver seu estilo e fortalecer seu posicionamento.' },
];
const questions = [
  { question: 'Como funciona a consultoria de imagem?', answer: 'A consultoria começa com uma conversa para compreender seus objetivos e identificar as melhores estratégias para sua imagem e estilo.' },
  { question: 'A consultoria é indicada para qualquer pessoa?', answer: 'Sim. O trabalho considera a personalidade, o momento de vida e os objetivos de cada pessoa.' },
  { question: 'Como posso agendar uma consultoria?', answer: 'Entre em contato pelo WhatsApp para conhecer as possibilidades de atendimento.' },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return <div className="landing" data-hydrated={hydrated ? 'true' : 'false'}>
    <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <header className="site-header wrap">
      <a href="#inicio" className="brand" aria-label="Driely Coutinho — início"><Monogram /><span className="brand-wordmark">DRIELY COUTINHO<span>IMAGEM E POSICIONAMENTO</span></span></a>
      <nav className="desktop-nav" aria-label="Navegação principal">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <a className="header-contact" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Vamos conversar <ArrowUpRight size={15} aria-hidden="true" /></a>
      <button className="menu-button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegação móvel">{navigation.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={17} aria-hidden="true" /></a>)}<a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Vamos conversar<ArrowUpRight size={17} aria-hidden="true" /></a></nav>}
    </header>
    <main id="conteudo">
      <section className="hero wrap" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy">
          <Eyebrow>IMAGEM E POSICIONAMENTO</Eyebrow>
          <h1 id="hero-title">Driely<br /><span>Coutinho</span><span className="name-dot" aria-hidden="true">.</span></h1>
          <div className="hero-rule" />
          <h2>Imagem, estilo e posicionamento<br className="desktop-break" /> <em>com propósito.</em></h2>
          <p className="hero-profession">Personal Stylist <span aria-hidden="true">|</span> Influencer<br />Apresentadora de TV</p>
          <ContactButton>AGENDAR CONSULTORIA</ContactButton>
          <a className="discover-link" href="#sobre"><span className="down-icon"><ArrowDown size={14} strokeWidth={1.2} aria-hidden="true" /></span>Uma imagem que revela quem você é</a>
        </div>
        <div className="hero-visual">
          <div className="portrait-backdrop" aria-hidden="true" />
          <div className="portrait-frame"><img src={portrait.url} alt="Driely Coutinho, personal stylist, influencer e apresentadora de TV" width={1165} height={1350} fetchPriority="high" /></div>
          <span className="portrait-side-note" aria-hidden="true">ESSÊNCIA. PRESENÇA. IDENTIDADE.</span>
          <div className="portrait-signature"><span>Driely Coutinho</span><span>ESTILO QUE REVELA SUA ESSÊNCIA</span></div>
          <span className="portrait-spark" aria-hidden="true">✧</span>
        </div>
      </section>
      <div className="values-strip" aria-hidden="true"><span>IMAGEM</span><span>✧</span><span>ESTILO</span><span>✧</span><span>ESSÊNCIA</span><span>✧</span><span>POSICIONAMENTO</span></div>
      <section className="about-section section-space wrap" id="sobre" aria-labelledby="about-title" data-reveal>
        <div className="about-copy"><Eyebrow>SOBRE MIM</Eyebrow><h2 id="about-title">Muito além da imagem,<br />uma expressão de <em>identidade.</em></h2><p className="intro-text">Acredito que a imagem comunica, conecta e revela muito sobre quem somos.</p><p>Meu trabalho é ajudar pessoas a descobrirem e expressarem sua identidade por meio do estilo, da imagem e do posicionamento, respeitando sua essência e seus objetivos.</p><p>Cada pessoa possui uma história única. Minha proposta é transformar essa história em uma imagem autêntica, elegante e coerente.</p><a className="text-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Vamos descobrir a sua essência <ArrowUpRight size={17} aria-hidden="true" /></a></div>
      </section>
      <section className="services-section section-space" id="servicos" aria-labelledby="services-title">
        <div className="wrap" data-reveal><div className="section-heading"><Eyebrow>COMO POSSO TE AJUDAR</Eyebrow><h2 id="services-title">Imagem que comunica.<br /><em>Posicionamento que transforma.</em></h2><p>Um olhar cuidadoso para a sua essência.<br />Uma estratégia única para a sua presença.</p></div>
          <div className="services-grid">{services.map(({ number, icon: Icon, title: serviceTitle, description: serviceDescription, detail }) => <article className={`service service-${number}`} key={number}><div className="service-top"><Icon size={30} strokeWidth={1} aria-hidden="true" /><span>{number}</span></div><p className="service-detail">{detail}</p><h3>{serviceTitle}</h3><p>{serviceDescription}</p><a className="service-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={`Saiba mais sobre ${serviceTitle.toLowerCase()}`}>Saiba mais<ArrowUpRight size={17} strokeWidth={1.3} aria-hidden="true" /></a></article>)}</div>
        </div>
      </section>
      <section className="process-section section-space wrap" id="como-funciona" aria-labelledby="process-title" data-reveal><div className="process-heading"><div><Eyebrow>UM CAMINHO COM PROPÓSITO</Eyebrow><h2 id="process-title">Sua transformação começa<br />com <em>uma conversa.</em></h2></div><p>Um processo leve, personalizado<br />e pensado para você.</p></div><div className="steps-grid">{steps.map((step, index) => <article className="step" key={step.title}><div className="step-number"><span>0{index + 1}</span><span className="step-line" /><ArrowUpRight size={18} strokeWidth={1} aria-hidden="true" /></div><h3>{step.title}</h3><p>{step.description}</p></article>)}</div></section>
      <section className="faq-section section-space" id="duvidas" aria-labelledby="faq-title"><div className="faq-inner wrap" data-reveal><div className="faq-heading"><Eyebrow>PERGUNTAS FREQUENTES</Eyebrow><h2 id="faq-title">Para começar<br />com <em>confiança.</em></h2><p>Cada jornada é única.<br />Vamos esclarecer as suas dúvidas?</p><a className="text-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Tenho outra dúvida<ArrowUpRight size={17} aria-hidden="true" /></a></div><Accordion type="single" collapsible className="faq-accordion">{questions.map((item, index) => <AccordionItem key={item.question} value={`question-${index}`}><AccordionTrigger className="faq-trigger"><span className="faq-number">0{index + 1}</span><span className="faq-question">{item.question}</span></AccordionTrigger><AccordionContent className="faq-answer">{item.answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>
      <section className="final-section" id="contato" aria-labelledby="contact-title"><div className="wrap final-inner" data-reveal><div className="about-visual"><div className="about-photo"><img src={storyPortrait.url} alt="Driely Coutinho vestindo amarelo" loading="lazy" width={1165} height={1350} /></div><div className="about-caption"><Monogram /><span>O seu estilo começa<br />com quem você é.</span></div></div><div className="final-copy"><span className="final-spark" aria-hidden="true">✧</span><Eyebrow>O PRÓXIMO CAPÍTULO É SEU</Eyebrow><h2 id="contact-title">Sua imagem também<br />conta a <em>sua história.</em></h2><p>Descubra como construir uma presença que represente<br className="desktop-break" /> sua essência e comunique seus objetivos.</p><ContactButton>FALAR NO WHATSAPP</ContactButton><span className="final-watermark" aria-hidden="true">DC</span></div></div></section>
    </main>
    <footer className="site-footer wrap"><div className="footer-main"><a className="footer-brand" href="#inicio" aria-label="Driely Coutinho — voltar ao início"><Monogram /><span>Driely Coutinho<small>IMAGEM E POSICIONAMENTO</small></span></a><p>Autenticidade é a forma mais<br />elegante de se apresentar.</p><div className="social-links"><a href="https://www.instagram.com/driely_coutinho/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Driely Coutinho"><Instagram size={19} strokeWidth={1.3} /></a><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp de Driely Coutinho"><MessageCircle size={19} strokeWidth={1.3} /></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Driely Coutinho. Todos os direitos reservados.</span><span>FEITO PARA REVELAR ESSÊNCIAS.</span></div></footer>
    <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Conversar com Driely no WhatsApp"><MessageCircle size={22} strokeWidth={1.5} /></a>
  </div>;
}
