import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Button} from '@astryxdesign/core/Button';
import {FormLayout} from '@astryxdesign/core/FormLayout';
import {Grid} from '@astryxdesign/core/Grid';
import {Selector} from '@astryxdesign/core/Selector';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Heading} from '@astryxdesign/core/Text';
import {Stack} from '@astryxdesign/core/Stack';
import {SparklesIcon} from '@heroicons/react/24/outline';
import {useState, type FormEvent} from 'react';

const mail = 'mailto:fabianyaelramirez@gmail.com?subject=Quiero%20una%20cotizaci%C3%B3n%20para%20mi%20sitio';

const samples = [
  {title: 'Bodega', type: 'Catálogo de productos', image: 'portfolio-assets/demo-bodega.png', alt: 'Muestra conceptual de una bodega, con catálogo de productos'},
  {title: 'Veterinaria', type: 'Servicios y contacto', image: 'portfolio-assets/demo-veterinaria.png', alt: 'Muestra conceptual de un sitio para una clínica veterinaria'},
  {title: 'Hotel', type: 'Reservaciones y espacios', image: 'portfolio-assets/demo-hotel.png', alt: 'Muestra conceptual de un hotel con información de habitaciones'},
];

const packages = [
  {name: 'Básica', price: '$1,499', items: ['Diseño adaptable', 'Servicios y WhatsApp']},
  {name: 'Negocio', price: '$2,999', items: ['Funciones básicas', 'Catálogo por categoría', 'Formulario y WhatsApp'], featured: true},
  {name: 'Tienda en línea', price: '$5,499', items: ['Catálogo y carrito', 'Pago con proveedor']},
];

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttemptedSubmit(true);
    if (!businessName.trim() || !projectDetails.trim()) return;
    const body = [
      `Quiero hablar sobre mi proyecto web para ${businessName}.`,
      `Me interesa el plan: ${selectedPlan || 'Quiero que me recomiendes'}.`,
      replyEmail ? `Mi correo para responderme es: ${replyEmail}.` : '',
      '',
      'Sobre mi proyecto:',
      projectDetails,
    ].filter(Boolean).join('\n');
    window.location.href = `mailto:fabianyaelramirez@gmail.com?subject=${encodeURIComponent('Cotización para mi sitio web')}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Fabián Ramírez, inicio"><strong className="brand-mark" aria-hidden="true">FR</strong><strong>Fabián Ramírez</strong></a>
        <nav aria-label="Navegación principal"><a href="#muestras">Muestras</a><a href="#servicios">Servicios</a><a href="#proceso">Proceso</a><a className="nav-cta" href="#cotizar">Cotizar <b aria-hidden="true">↗</b></a></nav>
      </header>

      <main id="inicio">
        <section className="hero section-wrap">
          <Stack as="article" className="hero-copy" gap={0}>
            <Heading level={1} type="display-1">Páginas web para negocios.</Heading>
            <p className="lead">Presenta servicios, recibe consultas o vende en línea con tu sitio.</p>
            <Stack className="hero-actions" direction="horizontal" gap={3} align="center"><Button label="Cuéntame de tu sitio" variant="primary" href="#cotizar"/><a className="text-link" href="#muestras">Ver muestras <b aria-hidden="true">↓</b></a></Stack>
            <p className="starting-price">Planes desde <strong>$1,499 MXN</strong><small>El alcance se confirma en una cotización.</small></p>
          </Stack>
          <aside className="hero-art" aria-label="Vista previa de sitios web para negocios">
            <p className="art-stamp">Diseño<br/>web<br/>local</p>
            <figure className="hero-browser"><figcaption><strong>tu-negocio.mx</strong><b aria-hidden="true">•••</b></figcaption><img src="portfolio-assets/demo-bodega.png" alt="Vista previa de una tienda de vinos como ejemplo de diseño" /></figure>
            <p className="art-note"><SparklesIcon className="note-star" aria-hidden="true"/><strong>Claro, útil<br/>y hecho para ti</strong></p>
          </aside>
          <a className="scroll-cue" href="#muestras"><b aria-hidden="true">↓</b> Explora el trabajo</a>
        </section>

        <section className="samples section-wrap" id="muestras">
          <header className="section-heading"><hgroup><p className="eyebrow">01 / Ideas en pantalla</p><Heading level={2}>Así podría verse <em>tu negocio.</em></Heading></hgroup><p>Diseños conceptuales para mostrar distintos estilos y tipos de sitio. Son ejemplos, no proyectos de clientes.</p></header>
          <Grid columns={{minWidth: 260, repeat: 'fit'}} gap={5}>
            {samples.map((sample, index) => <article className="sample-card" key={sample.title}><a href={`ejemplos/${['bodega','veterinaria','hotel'][index]}/`} aria-label={`Abrir muestra conceptual de ${sample.title}`}><AspectRatio ratio={1.42}><img src={sample.image} alt={sample.alt}/></AspectRatio></a><header className="sample-meta"><hgroup><h3>{sample.title}</h3><p className="sample-type">{sample.type}</p></hgroup><a className="sample-arrow" href={`ejemplos/${['bodega','veterinaria','hotel'][index]}/`} aria-label={`Ver muestra de ${sample.title}`}>↗</a></header></article>)}
          </Grid>
          <ul className="legacy-project-links" id="proyectos" aria-label="Otros proyectos"><li><a href="https://github.com/FyrmzDevMx/spenblet" target="_blank" rel="noreferrer">Spenblet en GitHub ↗</a></li><li><a href="https://github.com/FyrmzDevMx/portafolio-fabian" target="_blank" rel="noreferrer">Código de este portafolio ↗</a></li></ul>
        </section>

        <section className="services section-wrap" id="servicios">
          <header className="section-heading"><hgroup><p className="eyebrow">02 / Planes</p><Heading level={2}>Precios desde (MXN).</Heading></hgroup></header>
          <Grid columns={{minWidth: 260, repeat: 'fit'}} gap={4}>
            {packages.map(item => <article className={`price-card${item.featured ? ' featured' : ''}`} key={item.name}><header className="price-top">{item.featured && <strong className="popular-tag">Catálogo</strong>}</header><h3>{item.name}</h3><p className="price"><strong>{item.price}</strong></p><ul>{item.items.map(text => <li key={text}><b aria-hidden="true">↗</b>{text}</li>)}</ul><a className="card-cta" href="#cotizar" onClick={() => setSelectedPlan(item.name)}>Cotizar <b aria-hidden="true">↗</b></a></article>)}
          </Grid>
          <p className="price-footnote">Dominio y hospedaje desde $999 MXN/año. Mantenimiento desde $199 MXN/mes.</p>
          <a className="guide-download" href="guia-servicios-web.pdf" download>Guía de servicios web (PDF)</a>
        </section>

        <section className="quote section-wrap" id="cotizar">
          <header className="quote-intro"><p className="eyebrow">03 / Siguiente paso</p><Heading level={2}>Cuéntame qué <em>necesitas.</em></Heading><p>Con estos datos preparo una cotización con alcance y tiempos acordados.</p><p className="quote-hint">Logo, fotos y referencias son opcionales.</p></header>
          <form className="quote-form" onSubmit={prepareEmail}>
            <FormLayout>
              <TextInput label="Negocio o proyecto" value={businessName} onChange={setBusinessName} isRequired autoComplete="organization" placeholder="Ej. Café de Barrio" status={attemptedSubmit && !businessName.trim() ? {type: 'error', message: 'Escribe el nombre de tu negocio o proyecto.'} : undefined} />
              <Selector label="Plan de sitio" options={packages.map(item => item.name)} value={selectedPlan || undefined} onChange={value => setSelectedPlan(value ?? '')} placeholder="Elige una opción" htmlName="plan" description="Si dudas, te recomiendo uno." />
              <TextInput label="Correo para responder" type="email" value={replyEmail} onChange={setReplyEmail} autoComplete="email" isOptional placeholder="tu@correo.com" />
              <TextArea label="¿Qué quieres que haga tu web?" value={projectDetails} onChange={setProjectDetails} isRequired rows={4} placeholder="Servicios, catálogo o ventas en línea." status={attemptedSubmit && !projectDetails.trim() ? {type: 'error', message: 'Cuéntame brevemente qué necesitas.'} : undefined} />
            </FormLayout>
            <Button label="Preparar correo de cotización" type="submit" variant="primary" />
            <p className="form-note">Se abrirá un borrador para que lo revises y envíes. No guardamos tus datos.</p>
          </form>
        </section>

        <section className="faq section-wrap" id="preguntas">
          <header className="section-heading"><Heading level={2}>Preguntas frecuentes sobre tu sitio web.</Heading></header>
          <Stack className="faq-list" gap={0}>
            <details><summary>¿Qué necesitas para empezar?</summary><p>Cuéntame qué ofreces y qué quieres lograr. Logo, fotos y textos pueden llegar después.</p></details>
            <details><summary>¿Qué incluye y cuánto tarda?</summary><p>La cotización fija alcance, materiales, revisiones y plazo acordados.</p></details>
            <details><summary>¿Cómo se paga?</summary><p>Anticipo de referencia: 50%; monto y fechas quedan en la cotización.</p></details>
            <details><summary>¿Incluye dominio, soporte o pagos en línea?</summary><p>Depende del alcance. Dominio y hospedaje desde $999 MXN al año; mantenimiento desde $199 MXN al mes. Costos de pasarela van aparte.</p></details>
          </Stack>
        </section>

        <section className="manifesto section-wrap" id="proceso">
          <figure className="manifesto-mark"><img src="portfolio-assets/demo-hotel.png" alt="Muestra conceptual de un hotel"/></figure><article className="manifesto-copy"><p className="eyebrow">05 / De la idea al sitio</p><Heading level={2}>Un proceso claro, <em>paso a paso.</em></Heading><ol className="process-list"><li><b aria-hidden="true">01</b><article><h3>Platicamos</h3><p>Me cuentas qué haces y qué quieres que logren tus visitantes.</p></article></li><li><b aria-hidden="true">02</b><article><h3>Definimos</h3><p>Acordamos alcance, precio, materiales y tiempos en una cotización.</p></article></li><li><b aria-hidden="true">03</b><article><h3>Diseñamos</h3><p>Revisas la propuesta y afinamos el contenido antes de publicarlo.</p></article></li><li><b aria-hidden="true">04</b><article><h3>Publicamos</h3><p>Recibes el sitio y acordamos dominio, hospedaje y soporte.</p></article></li></ol><Button label="Pedir una cotización" variant="primary" href="#cotizar"/></article>
        </section>

        <section className="about section-wrap" id="sobre-mi"><figure className="about-photo"><img src="profile.jpg" alt="Retrato ilustrado de Fabián Ramírez"/><figcaption className="photo-caption">De la idea<br/>hasta la web</figcaption></figure><article className="about-copy"><p className="eyebrow">04 / Quién está detrás</p><Heading level={2}>Quién hace <em>tu web.</em></Heading><p className="lead">Desarrollador independiente y estudiante de Ciencia de Datos. Convierto ideas en herramientas útiles para la web y el software abierto.</p><p>Trabajo contigo para definir la estructura y el alcance de cada entrega.</p><a className="text-link" href="https://github.com/FyrmzDevMx" target="_blank" rel="noreferrer">Conoce mis proyectos en GitHub <b aria-hidden="true">↗</b></a><ul className="skill-tags" id="skills" aria-label="Habilidades"><li>Diseño y desarrollo web</li><li>Aplicaciones web</li><li>Python y JavaScript</li></ul></article></section>

        <section className="contact section-wrap" id="contacto"><p className="eyebrow">05 / ¿Lo hacemos?</p><Heading level={2}>¿Hablamos de <em>tu negocio?</em></Heading><p>Escríbeme qué ofreces y qué te gustaría que las personas pudieran hacer en tu sitio. Con eso preparo el siguiente paso.</p><a className="contact-email" href={mail}>fabianyaelramirez@gmail.com ↗</a></section>
      </main>

      <footer className="site-footer"><a className="brand" href="#inicio"><strong className="brand-mark" aria-hidden="true">FR</strong><strong>Fabián Ramírez</strong></a><p>Diseño web independiente en México</p><nav className="footer-links" aria-label="Enlaces del pie de página"><a href="#sobre-mi">Sobre mí</a><a href="#proyectos">Proyectos</a><a href="#skills">Habilidades</a><a href="mailto:fabianyaelramirez@gmail.com">Correo</a><a href="https://github.com/FyrmzDevMx/spenblet" target="_blank" rel="noreferrer">Spenblet ↗</a><a href="https://github.com/FyrmzDevMx/portafolio-fabian" target="_blank" rel="noreferrer">Portafolio ↗</a><a href="https://github.com/FyrmzDevMx?tab=repositories" target="_blank" rel="noreferrer">Repositorios ↗</a><a href="https://github.com/FyrmzDevMx" target="_blank" rel="noreferrer">GitHub ↗</a><a href="activacion-licencias/">Activación de licencias</a><a href="https://zorin.com/os/" target="_blank" rel="noreferrer">Zorin OS ↗</a><a href="https://www.instagram.com/elte_juino/" target="_blank" rel="noreferrer">Crédito del avatar ↗</a></nav><small>© {new Date().getFullYear()} Fabián Ramírez</small></footer>
    </>
  );
}
