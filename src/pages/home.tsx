import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Button} from '@astryxdesign/core/Button';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Text';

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
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Fabián Ramírez, inicio"><span>FR</span><span>Fabián Ramírez</span></a>
        <nav aria-label="Navegación principal"><a href="#muestras">Muestras</a><a href="#servicios">Servicios</a><a href="#proceso">Proceso</a><a className="nav-cta" href={mail}>Hablemos <span aria-hidden="true">↗</span></a></nav>
      </header>

      <main id="inicio">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <Heading level={1} type="display-1">Tu negocio merece una <em>buena web.</em></Heading>
            <p className="lead">Presenta lo que vendes, recibe consultas y abre la puerta a nuevos pedidos con un sitio hecho para tu negocio.</p>
            <div className="hero-actions"><Button label="Escríbeme" variant="primary" href={mail} style={{color: '#ffffff'}}/><a className="text-link" href="#muestras">Ver muestras <span aria-hidden="true">↓</span></a></div>
          </div>
          <div className="hero-art" aria-label="Vista previa de sitios web para negocios">
            <div className="art-stamp"><span>DISEÑO</span><span>WEB</span><span>LOCAL</span></div>
            <figure className="hero-browser"><figcaption><span>tu-negocio.mx</span><span aria-hidden="true">•••</span></figcaption><img src="portfolio-assets/demo-bodega.png" alt="Vista previa de una tienda de vinos como ejemplo de diseño" /></figure>
            <div className="art-note"><span className="note-star" aria-hidden="true">✳</span><span>Claro, útil<br/>y hecho para ti</span></div>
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
            {packages.map((item, index) => <article className={`price-card${item.featured ? ' featured' : ''}`} key={item.name}><div className="price-top"><p className="plan-index">0{index + 1} / PLAN</p>{item.featured && <span className="popular-tag">Más elegido</span>}</div><h3>{item.name}</h3><p className="price"><strong>{item.price}</strong><span> MXN</span><small> desde</small></p><p className="plan-description">{item.description}</p><ul>{item.items.map(text => <li key={text}><span aria-hidden="true">↗</span>{text}</li>)}</ul><a className="card-cta" href={`${mail}&body=${encodeURIComponent(`Hola, me interesa el plan ${item.name}. Quiero platicarte sobre mi negocio.`)}`}>Platicar sobre este plan <span aria-hidden="true">↗</span></a></article>)}
          </Grid>
          <p className="price-footnote">Dominio y hospedaje desde $999 MXN al año, sujeto a cotización. Mantenimiento opcional desde $199 MXN al mes. Comisiones, licencias y servicios de terceros se cotizan por separado.</p>
        </section>

        <section className="manifesto section-wrap" id="proceso">
          <div className="manifesto-mark" aria-hidden="true">✳</div><div className="manifesto-copy"><p className="eyebrow">03 / De la idea al sitio</p><Heading level={2}>Un proceso claro, <em>paso a paso.</em></Heading><ol className="process-list"><li><span>01</span><div><h3>Platicamos</h3><p>Me cuentas qué haces y qué quieres que logren tus visitantes.</p></div></li><li><span>02</span><div><h3>Definimos</h3><p>Acordamos alcance, precio, materiales y tiempos en una cotización.</p></div></li><li><span>03</span><div><h3>Diseñamos</h3><p>Revisas la propuesta y afinamos el contenido antes de publicarlo.</p></div></li><li><span>04</span><div><h3>Publicamos</h3><p>Recibes el sitio y acordamos dominio, hospedaje y soporte.</p></div></li></ol><Button label="Empezar una conversación" variant="primary" href={mail}/></div>
        </section>

        <section className="about section-wrap" id="sobre-mi"><div className="about-photo"><img src="profile.jpg" alt="Retrato ilustrado de Fabián Ramírez"/><span className="photo-caption">DESDE LA IDEA<br/>HASTA LA WEB</span></div><div className="about-copy"><p className="eyebrow">04 / Quién está detrás</p><Heading level={2}>Hola, soy <em>Fabián.</em></Heading><p className="lead">Desarrollador independiente y estudiante de Ciencia de Datos. Me gusta convertir ideas en herramientas útiles, con especial interés en la web y el software abierto.</p><p>Trabajo contigo para encontrar una estructura sencilla, explicar las decisiones y dejar claro qué incluye cada entrega.</p><a className="text-link" href="https://github.com/FyrmzDevMx" target="_blank" rel="noreferrer">Conoce mis proyectos en GitHub <span aria-hidden="true">↗</span></a><div className="skill-tags" id="skills" aria-label="Habilidades"><span>Diseño y desarrollo web</span><span>Linux y software abierto</span><span>Aplicaciones web progresivas</span><span>Python · Java · JavaScript</span><span>React · Node · SQL</span></div></div></section>

        <section className="contact section-wrap" id="contacto"><p className="eyebrow">05 / ¿Lo hacemos?</p><Heading level={2}>¿Hablamos de <em>tu negocio?</em></Heading><p>Escríbeme qué ofreces y qué te gustaría que las personas pudieran hacer en tu sitio. Con eso preparo el siguiente paso.</p><a className="contact-email" href={mail}>fabianyaelramirez@gmail.com ↗</a></section>
      </main>

      <footer className="site-footer"><a className="brand" href="#inicio"><span>FR</span><span>Fabián Ramírez</span></a><p>Diseño y desarrollo web independiente · México</p><div className="footer-links"><a href="#sobre-mi">Sobre mí</a><a href="#proyectos">Proyectos</a><a href="#skills">Habilidades</a><a href="mailto:fabianyaelramirez@gmail.com">Correo</a><a href="https://github.com/FyrmzDevMx/spenblet" target="_blank" rel="noreferrer">Spenblet ↗</a><a href="https://github.com/FyrmzDevMx/portafolio-fabian" target="_blank" rel="noreferrer">Portafolio ↗</a><a href="https://github.com/FyrmzDevMx?tab=repositories" target="_blank" rel="noreferrer">Repositorios ↗</a><a href="https://github.com/FyrmzDevMx" target="_blank" rel="noreferrer">GitHub ↗</a><a href="activacion-licencias/">Activación de licencias</a><a href="https://zorin.com/os/" target="_blank" rel="noreferrer">Zorin OS ↗</a><a href="https://www.instagram.com/elte_juino/" target="_blank" rel="noreferrer">Crédito del avatar ↗</a></div><small>© {new Date().getFullYear()} Fabián Ramírez</small></footer>
    </>
  );
}
