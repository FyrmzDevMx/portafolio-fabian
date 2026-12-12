import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Button} from '@astryxdesign/core/Button';
import {FormLayout} from '@astryxdesign/core/FormLayout';
import {Grid} from '@astryxdesign/core/Grid';
import {Selector} from '@astryxdesign/core/Selector';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Heading} from '@astryxdesign/core/Text';
import {SparklesIcon} from '@heroicons/react/24/outline';
import {useState, type FormEvent} from 'react';

const mail = 'mailto:fabianyaelramirez@gmail.com?subject=Quiero%20una%20cotizaci%C3%B3n%20para%20mi%20sitio';

const samples = [
  {title: 'Bodega', type: 'Catálogo de productos', image: 'portfolio-assets/demo-bodega.png', alt: 'Muestra conceptual de una bodega, con catálogo de productos'},
  {title: 'Veterinaria', type: 'Servicios y contacto', image: 'portfolio-assets/demo-veterinaria.png', alt: 'Muestra conceptual de un sitio para una clínica veterinaria'},
  {title: 'Hotel', type: 'Reservaciones y espacios', image: 'portfolio-assets/demo-hotel.png', alt: 'Muestra conceptual de un hotel con información de habitaciones'},
];

const packages = [
  {name: 'Básica', price: '$1,499', description: 'Una página clara para presentar tu negocio y facilitar el contacto.', items: ['Diseño personalizado y adaptable', 'Información, servicios o productos', 'Datos de contacto y botón a WhatsApp']},
  {name: 'Negocio', price: '$2,999', description: 'Secciones ordenadas y un catálogo para mostrar mejor lo que ofreces.', items: ['Todo lo de la página Básica', 'Secciones y categorías organizadas', 'Catálogo con fotos y descripciones', 'Formulario de contacto y WhatsApp'], featured: true},
  {name: 'Tienda en línea', price: '$5,499', description: 'Un flujo para publicar productos y recibir pedidos desde tu sitio.', items: ['Catálogo con precios y fichas', 'Carrito o flujo para pedidos', 'Carga inicial de productos', 'Integración de pago según proveedor']},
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
        <a className="brand" href="#inicio" aria-label="Fabián Ramírez, inicio"><span>FR</span><span>Fabián Ramírez</span></a>
        <nav aria-label="Navegación principal"><a href="#muestras">Muestras</a><a href="#servicios">Servicios</a><a href="#proceso">Proceso</a><a className="nav-cta" href="#cotizar">Cotizar <span aria-hidden="true">↗</span></a></nav>
      </header>

      <main id="inicio">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <Heading level={1} type="display-1">Páginas web para <em>negocios.</em></Heading>
            <p className="lead">Presenta servicios, recibe consultas o vende en línea con tu sitio.</p>
            <div className="hero-actions"><Button label="Cuéntame de tu sitio" variant="primary" href="#cotizar"/><a className="text-link" href="#muestras">Ver muestras <span aria-hidden="true">↓</span></a></div>
            <p className="starting-price">Planes desde <strong>$1,499 MXN</strong><span>El alcance se confirma en una cotización.</span></p>
          </div>
          <div className="hero-art" aria-label="Vista previa de sitios web para negocios">
            <div className="art-stamp"><span>Diseño</span><span>web</span><span>local</span></div>
            <figure className="hero-browser"><figcaption><span>tu-negocio.mx</span><span aria-hidden="true">•••</span></figcaption><img src="portfolio-assets/demo-bodega.png" alt="Vista previa de una tienda de vinos como ejemplo de diseño" /></figure>
            <div className="art-note"><SparklesIcon className="note-star" aria-hidden="true"/><span>Claro, útil<br/>y hecho para ti</span></div>
          </div>
          <a className="scroll-cue" href="#muestras"><span aria-hidden="true">↓</span> Explora el trabajo</a>
        </section>

        <section className="samples section-wrap" id="muestras">
          <div className="section-heading"><div><p className="eyebrow">01 / Ideas en pantalla</p><Heading level={2}>Así podría verse <em>tu negocio.</em></Heading></div><p>Diseños conceptuales para mostrar distintos estilos y tipos de sitio. Son ejemplos, no proyectos de clientes.</p></div>
          <Grid columns={{minWidth: 260, repeat: 'fit'}} gap={5}>
            {samples.map((sample, index) => <article className="sample-card" key={sample.title}><a href={`ejemplos/${['bodega','veterinaria','hotel'][index]}/`} aria-label={`Abrir muestra conceptual de ${sample.title}`}><AspectRatio ratio={1.42}><img src={sample.image} alt={sample.alt}/></AspectRatio></a><div className="sample-meta"><div><p className="sample-type">{sample.type}</p><h3>{sample.title}</h3></div><a className="sample-arrow" href={`ejemplos/${['bodega','veterinaria','hotel'][index]}/`} aria-label={`Ver muestra de ${sample.title}`}>↗</a></div></article>)}
          </Grid>
          <ul className="legacy-project-links" id="proyectos" aria-label="Otros proyectos"><li><a href="https://github.com/FyrmzDevMx/spenblet" target="_blank" rel="noreferrer">Spenblet en GitHub ↗</a></li><li><a href="https://github.com/FyrmzDevMx/portafolio-fabian" target="_blank" rel="noreferrer">Código de este portafolio ↗</a></li></ul>
        </section>

        <section className="services section-wrap" id="servicios">
          <div className="section-heading"><div><p className="eyebrow">02 / Servicios y precios</p><Heading level={2}>Un punto de partida <em>sin sorpresas.</em></Heading></div><p>El precio final se confirma en una cotización con el alcance, los materiales y los tiempos de tu proyecto.</p></div>
          <Grid columns={{minWidth: 260, repeat: 'fit'}} gap={4}>
            {packages.map((item, index) => <article className={`price-card${item.featured ? ' featured' : ''}`} key={item.name}><div className="price-top"><p className="plan-index">Plan 0{index + 1}</p>{item.featured && <span className="popular-tag">Catálogo</span>}</div><h3>{item.name}</h3><p className="price"><strong>{item.price}</strong><span> MXN</span><small> desde</small></p><p className="plan-description">{item.description}</p><ul>{item.items.map(text => <li key={text}><span aria-hidden="true">↗</span>{text}</li>)}</ul><a className="card-cta" href="#cotizar" onClick={() => setSelectedPlan(item.name)}>Pedir cotización <span aria-hidden="true">↗</span></a></article>)}
          </Grid>
          <p className="price-footnote">Dominio y hospedaje desde $999 MXN al año, sujeto a cotización. Mantenimiento opcional desde $199 MXN al mes. Comisiones, licencias y servicios de terceros se cotizan por separado.</p>
          <a className="guide-download" href="guia-servicios-web.pdf" download>Descarga la guía de compra <span>PDF, 6 páginas. Planes, tienda y costos recurrentes</span></a>
        </section>

        <section className="quote section-wrap" id="cotizar">
          <div className="quote-intro"><p className="eyebrow">03 / Siguiente paso</p><Heading level={2}>Cuéntame qué <em>necesitas.</em></Heading><p>Con estos datos puedo entender mejor tu idea y preparar una cotización con alcance, costos y tiempos acordados.</p><p className="quote-hint">Si ya tienes logo, fotos, textos o una web de referencia, puedes mencionarlo.</p></div>
          <form className="quote-form" onSubmit={prepareEmail}>
            <FormLayout>
              <TextInput label="Nombre de tu negocio o proyecto" value={businessName} onChange={setBusinessName} isRequired autoComplete="organization" placeholder="Ej. Café de Barrio" status={attemptedSubmit && !businessName.trim() ? {type: 'error', message: 'Escribe el nombre de tu negocio o proyecto.'} : undefined} />
              <Selector label="¿Qué tipo de sitio te interesa?" options={packages.map(item => item.name)} value={selectedPlan || undefined} onChange={value => setSelectedPlan(value ?? '')} placeholder="Elige una opción" htmlName="plan" description="También puedes pedir orientación si todavía no lo tienes claro." />
              <TextInput label="Tu correo para responderte" type="email" value={replyEmail} onChange={setReplyEmail} autoComplete="email" isOptional placeholder="tu@correo.com" />
              <TextArea label="¿Qué ofreces y qué quieres que hagan tus clientes en la web?" value={projectDetails} onChange={setProjectDetails} isRequired rows={4} placeholder="Cuéntame si quieres presentar servicios, mostrar un catálogo o vender productos." status={attemptedSubmit && !projectDetails.trim() ? {type: 'error', message: 'Cuéntame brevemente qué necesitas.'} : undefined} />
            </FormLayout>
            <Button label="Preparar correo de cotización" type="submit" variant="primary" />
            <p className="form-note">Se abrirá un borrador en tu aplicación de correo; podrás revisarlo antes de enviarlo. La web no guarda ni envía estos datos.</p>
          </form>
        </section>

        <section className="faq section-wrap" id="preguntas">
          <div className="section-heading"><div><p className="eyebrow">04 / Antes de empezar</p><Heading level={2}>Dudas <em>frecuentes.</em></Heading></div><p>Los detalles de cada proyecto quedan por escrito en la cotización.</p></div>
          <div className="faq-list">
            <details><summary>¿Qué necesito para pedir una cotización?</summary><p>El nombre del negocio, lo que vendes y qué quieres que las personas hagan en tu web. Si ya tienes logo, fotos, textos, horarios o una página de referencia, compártelos también.</p></details>
            <details><summary>¿Cuánto tarda en estar lista?</summary><p>El plazo se acuerda antes de empezar y depende del alcance, de cuándo estén listos los materiales y de las revisiones acordadas.</p></details>
            <details><summary>¿Cómo se confirma el precio y el pago?</summary><p>Los precios publicados son referencias iniciales. La cotización define funciones, materiales, plazo, costos y forma de pago. El anticipo de referencia es 50%; el monto y las fechas se confirman en cada cotización.</p></details>
            <details><summary>¿El dominio y el alojamiento ya están incluidos?</summary><p>Se especifica en la cotización si se incluyen, quién administra las cuentas y cuándo se renuevan. Como referencia, dominio y hospedaje parten de $999 MXN al año, según proveedor y disponibilidad.</p></details>
            <details><summary>¿Puedo pedir cambios después de publicar?</summary><p>Sí. Se puede cotizar cada cambio o revisar si corresponde al mantenimiento mensual opcional. Las tareas y la frecuencia quedan definidas en ese alcance.</p></details>
            <details><summary>¿Qué pasa con los pagos de una tienda?</summary><p>La pasarela de pago, sus requisitos, comisiones y tiempos dependen del proveedor acordado. Esos cargos de terceros se revisan aparte antes de publicar.</p></details>
          </div>
        </section>

        <section className="manifesto section-wrap" id="proceso">
          <div className="manifesto-mark" aria-hidden="true"><SparklesIcon/></div><div className="manifesto-copy"><p className="eyebrow">05 / De la idea al sitio</p><Heading level={2}>Un proceso claro, <em>paso a paso.</em></Heading><ol className="process-list"><li><span>01</span><div><h3>Platicamos</h3><p>Me cuentas qué haces y qué quieres que logren tus visitantes.</p></div></li><li><span>02</span><div><h3>Definimos</h3><p>Acordamos alcance, precio, materiales y tiempos en una cotización.</p></div></li><li><span>03</span><div><h3>Diseñamos</h3><p>Revisas la propuesta y afinamos el contenido antes de publicarlo.</p></div></li><li><span>04</span><div><h3>Publicamos</h3><p>Recibes el sitio y acordamos dominio, hospedaje y soporte.</p></div></li></ol><Button label="Pedir una cotización" variant="primary" href="#cotizar"/></div>
        </section>

        <section className="about section-wrap" id="sobre-mi"><div className="about-photo"><img src="profile.jpg" alt="Retrato ilustrado de Fabián Ramírez"/><span className="photo-caption">De la idea<br/>hasta la web</span></div><div className="about-copy"><p className="eyebrow">04 / Quién está detrás</p><Heading level={2}>Quién hace <em>tu web.</em></Heading><p className="lead">Desarrollador independiente y estudiante de Ciencia de Datos. Me gusta convertir ideas en herramientas útiles, con especial interés en la web y el software abierto.</p><p>Trabajo contigo para encontrar una estructura sencilla, explicar las decisiones y dejar claro qué incluye cada entrega.</p><a className="text-link" href="https://github.com/FyrmzDevMx" target="_blank" rel="noreferrer">Conoce mis proyectos en GitHub <span aria-hidden="true">↗</span></a><div className="skill-tags" id="skills" aria-label="Habilidades"><span>Diseño y desarrollo web</span><span>Linux y software abierto</span><span>Aplicaciones web progresivas</span><span>Python, Java y JavaScript</span><span>React, Node y SQL</span></div></div></section>

        <section className="contact section-wrap" id="contacto"><p className="eyebrow">05 / ¿Lo hacemos?</p><Heading level={2}>¿Hablamos de <em>tu negocio?</em></Heading><p>Escríbeme qué ofreces y qué te gustaría que las personas pudieran hacer en tu sitio. Con eso preparo el siguiente paso.</p><a className="contact-email" href={mail}>fabianyaelramirez@gmail.com ↗</a></section>
      </main>

      <footer className="site-footer"><a className="brand" href="#inicio"><span>FR</span><span>Fabián Ramírez</span></a><p>Diseño web independiente en México</p><div className="footer-links"><a href="#sobre-mi">Sobre mí</a><a href="#proyectos">Proyectos</a><a href="#skills">Habilidades</a><a href="mailto:fabianyaelramirez@gmail.com">Correo</a><a href="https://github.com/FyrmzDevMx/spenblet" target="_blank" rel="noreferrer">Spenblet ↗</a><a href="https://github.com/FyrmzDevMx/portafolio-fabian" target="_blank" rel="noreferrer">Portafolio ↗</a><a href="https://github.com/FyrmzDevMx?tab=repositories" target="_blank" rel="noreferrer">Repositorios ↗</a><a href="https://github.com/FyrmzDevMx" target="_blank" rel="noreferrer">GitHub ↗</a><a href="activacion-licencias/">Activación de licencias</a><a href="https://zorin.com/os/" target="_blank" rel="noreferrer">Zorin OS ↗</a><a href="https://www.instagram.com/elte_juino/" target="_blank" rel="noreferrer">Crédito del avatar ↗</a></div><small>© {new Date().getFullYear()} Fabián Ramírez</small></footer>
    </>
  );
}
