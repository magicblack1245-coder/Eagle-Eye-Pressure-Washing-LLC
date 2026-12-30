import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleCheck,
  Droplets,
  ExternalLink,
  Facebook,
  Hammer,
  House,
  Instagram,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Paintbrush,
  Phone,
  ShieldCheck,
  Sparkles,
  Waves,
  Wrench,
  X,
} from 'lucide-react';
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

type Service = {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
  eyebrow: string;
};

type GalleryItem = {
  title: string;
  category: 'Pressure washing' | 'Home improvement';
  image: string;
};

const logo = '/eagle-eye-logo.webp';
const phone = '941-920-0638';
const phoneLink = 'tel:+19419200638';
const email = 'cobra89851@yahoo.com';
const emailLink = 'mailto:cobra89851@yahoo.com';
const address = '808 68th Ave W, Bradenton, FL 34207';

const photos = {
  house: 'https://cdn.builder.io/api/v1/image/assets%2F8fb5c69eaf5b4a829f8a5100c8454b02%2F4e894e76409345e5803724f2eb9db2d5?format=webp&width=800&height=1200',
  worker: 'https://cdn.builder.io/api/v1/image/assets%2F8fb5c69eaf5b4a829f8a5100c8454b02%2Fc98af2fa04d24574be5a6e8677de2bb1?format=webp&width=800&height=1200',
  painting: 'https://cdn.builder.io/api/v1/image/assets%2F8fb5c69eaf5b4a829f8a5100c8454b02%2Ffd855490afd747ebabe6256dc35c10dd?format=webp&width=800&height=1200',
  flooring: 'https://cdn.builder.io/api/v1/image/assets%2F8fb5c69eaf5b4a829f8a5100c8454b02%2F5d425e0203b8434b9345296d1a5b6a1f?format=webp&width=800&height=1200',
  plumbing: 'https://cdn.builder.io/api/v1/image/assets%2F8fb5c69eaf5b4a829f8a5100c8454b02%2F5da8c98b95974edb94819d9ec3e9df9c?format=webp&width=800&height=1200',
  drywall: 'https://cdn.builder.io/api/v1/image/assets%2F8fb5c69eaf5b4a829f8a5100c8454b02%2F3fe754a2fe6048cab0740bc8f34da475?format=webp&width=800&height=1200',
  driveway: 'https://cdn.builder.io/api/v1/image/assets%2F8fb5c69eaf5b4a829f8a5100c8454b02%2Fb47775cb901442bb94414a074e2d6b4a?format=webp&width=800&height=1200',
  driveAfter: 'https://cdn.builder.io/api/v1/image/assets%2F8fb5c69eaf5b4a829f8a5100c8454b02%2Fc60f6212f65e459a84800ce1037c37c2?format=webp&width=800&height=1200',
  walkAfter: 'https://cdn.builder.io/api/v1/image/assets%2F8fb5c69eaf5b4a829f8a5100c8454b02%2F2a2fb62ff23f46b8b7ae68738f2befbd?format=webp&width=800&height=1200',
};

const services: Service[] = [
  {
    title: 'Pressure Washing',
    eyebrow: 'Exterior care',
    description: 'House washing and surface cleaning that gives your property a sharper, brighter first impression.',
    image: photos.house,
    icon: Droplets,
  },
  {
    title: 'Plumbing',
    eyebrow: 'Home improvement',
    description: 'Practical plumbing support for the home projects that keep your space working as it should.',
    image: photos.plumbing,
    icon: Wrench,
  },
  {
    title: 'Painting',
    eyebrow: 'Home improvement',
    description: 'Fresh color and careful finishing for interiors and spaces that are ready for a new chapter.',
    image: photos.painting,
    icon: Paintbrush,
  },
  {
    title: 'Flooring',
    eyebrow: 'Home improvement',
    description: 'A considered foundation for your rooms, from refreshed surfaces to finished interior spaces.',
    image: photos.flooring,
    icon: Layers3,
  },
  {
    title: 'Drywall',
    eyebrow: 'Home improvement',
    description: 'Clean, finished surfaces for repairs, updates, and the details that make a room feel complete.',
    image: photos.drywall,
    icon: Hammer,
  },
];

const galleryItems: GalleryItem[] = [
  { title: 'Driveway transformation', category: 'Pressure washing', image: photos.driveAfter },
  { title: 'Walkway refresh', category: 'Pressure washing', image: photos.walkAfter },
  { title: 'Clean concrete finish', category: 'Pressure washing', image: photos.drywall },
  { title: 'Residential exterior care', category: 'Pressure washing', image: photos.house },
  { title: 'On-site service', category: 'Pressure washing', image: photos.worker },
  { title: 'Finished interior', category: 'Home improvement', image: photos.flooring },
  { title: 'Interior painting', category: 'Home improvement', image: photos.painting },
  { title: 'Plumbing support', category: 'Home improvement', image: photos.plumbing },
];

const faqs = [
  ['What areas do you serve?', 'Eagle Eye Pressure Washing LLC is based in Bradenton, Florida. Contact the team with your address and project details to discuss your service area.'],
  ['Can I request more than one service?', 'Yes. Pressure washing, plumbing, painting, flooring, and drywall can be discussed together when you request a quote.'],
  ['How do I get started?', 'Call 941-920-0638 or use the quote form. Share the property address, the service you need, and any useful project details.'],
  ['Do you provide estimates?', 'The best next step is to request a quote so the team can learn about the property and your specific project.'],
];

function routeFromPath(pathname: string): string {
  const path = pathname.replace(/\/$/, '') || '/';
  return path === '/' ? 'home' : path.slice(1);
}

function navigate(path: string): void {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function App() {
  const [route, setRoute] = useState<string>(() => routeFromPath(window.location.pathname));
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => setRoute(routeFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    const timer = window.setTimeout(() => setLoading(false), 1150);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    document.title = route === 'home' ? 'Eagle Eye Pressure Washing | Bradenton, FL' : `${pageTitle(route)} | Eagle Eye Pressure Washing`;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', pageDescription(route));
  }, [route]);

  const goTo = (path: string) => {
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <div className="site-shell">
      {loading && <Loader />}
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} onNavigate={goTo} />
      <main key={route} className="page-transition">
        {route === 'home' && <HomePage onNavigate={goTo} />}
        {route === 'about' && <AboutPage onNavigate={goTo} />}
        {(route === 'pressure-washing' || route === 'services') && <PressurePage onNavigate={goTo} />}
        {(route === 'home-improvement' || route === 'improvement') && <ImprovementPage onNavigate={goTo} />}
        {route === 'gallery' && <GalleryPage />}
        {route === 'contact' && <ContactPage />}
        {route === 'privacy' && <PrivacyPage onNavigate={goTo} />}
        {!['home', 'about', 'pressure-washing', 'services', 'home-improvement', 'improvement', 'gallery', 'contact', 'privacy'].includes(route) && <HomePage onNavigate={goTo} />}
      </main>
      <Footer onNavigate={goTo} />
      <BackToTop />
    </div>
  );
}

function pageTitle(route: string): string {
  const titles: Record<string, string> = {
    about: 'About Us',
    'pressure-washing': 'Pressure Washing',
    services: 'Pressure Washing',
    'home-improvement': 'Home Improvement',
    improvement: 'Home Improvement',
    gallery: 'Project Gallery',
    contact: 'Contact',
    privacy: 'Privacy Policy',
  };
  return titles[route] ?? 'Bradenton, FL';
}

function pageDescription(route: string): string {
  const descriptions: Record<string, string> = {
    home: 'Professional pressure washing and home improvement services in Bradenton, Florida.',
    about: 'Learn about Eagle Eye Pressure Washing LLC and the services available in Bradenton, Florida.',
    'pressure-washing': 'House washing, driveway cleaning, fence washing, patio cleaning, and more in Bradenton, Florida.',
    'home-improvement': 'Plumbing, painting, flooring, and drywall services for Bradenton homes.',
    gallery: 'Browse pressure washing and home improvement project imagery from Eagle Eye.',
    contact: 'Request a quote from Eagle Eye Pressure Washing LLC in Bradenton, Florida.',
    privacy: 'Privacy policy for Eagle Eye Pressure Washing LLC.',
  };
  return descriptions[route] ?? descriptions.home;
}

function Loader() {
  return (
    <div className="loader" aria-label="Loading Eagle Eye Pressure Washing">
      <div className="loader-ring" />
      <img src={logo} alt="Eagle Eye Pressure Washing LLC" />
      <span>Preparing your property refresh</span>
    </div>
  );
}

function Header({ menuOpen, setMenuOpen, onNavigate }: { menuOpen: boolean; setMenuOpen: (open: boolean) => void; onNavigate: (path: string) => void }) {
  const links = [
    ['About', '/about'],
    ['Pressure Washing', '/pressure-washing'],
    ['Home Improvement', '/home-improvement'],
    ['Gallery', '/gallery'],
    ['Contact', '/contact'],
  ];
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={scrolled || menuOpen ? 'site-header is-solid' : 'site-header'}>
      <div className="container header-inner">
        <button className="brand" onClick={() => onNavigate('/')} aria-label="Go to homepage">
          <img src={logo} alt="Eagle Eye Pressure Washing LLC" />
          <span><strong>EAGLE EYE</strong><small>PRESSURE WASHING LLC</small></span>
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Primary navigation">
          <button onClick={() => onNavigate('/')}>Home</button>
          {links.map(([label, path]) => <button key={path} onClick={() => onNavigate(path)}>{label}</button>)}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={phoneLink}><Phone size={15} /> <span>{phone}</span></a>
          <button className="button button-blue button-small" onClick={() => onNavigate('/contact')}>Get a quote <ArrowUpRight size={16} /></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <img src={logo} alt="Eagle Eye Pressure Washing LLC" />
          <p>Strong service. Sharp results. Proudly serving Bradenton, Florida with exterior cleaning and home improvement support.</p>
          <div className="socials"><a href="https://www.facebook.com" aria-label="Facebook"><Facebook size={17} /></a><a href="https://www.instagram.com" aria-label="Instagram"><Instagram size={17} /></a></div>
        </div>
        <div className="footer-column"><h4>Explore</h4><button onClick={() => onNavigate('/about')}>About us</button><button onClick={() => onNavigate('/pressure-washing')}>Pressure washing</button><button onClick={() => onNavigate('/home-improvement')}>Home improvement</button><button onClick={() => onNavigate('/gallery')}>Gallery</button></div>
        <div className="footer-column"><h4>Contact</h4><a href={phoneLink}><Phone size={14} /> {phone}</a><a href={emailLink}><Mail size={14} /> {email}</a><span><MapPin size={14} /> {address}</span></div>
        <div className="footer-column footer-cta"><span className="eyebrow">Ready when you are</span><h3>Let’s make your property stand out.</h3><button className="text-link" onClick={() => onNavigate('/contact')}>Request a quote <ArrowRight size={16} /></button></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 Eagle Eye Pressure Washing LLC. All Rights Reserved.</span><button onClick={() => onNavigate('/privacy')}>Privacy Policy</button><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions <ExternalLink size={12} /></a></div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 540);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return visible ? <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowRight size={18} /></button> : null;
}

function HomePage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return <>
    <section className="hero hero-home">
      <div className="hero-swell" /><Leaf className="leaf-hero-a" /><Leaf className="leaf-hero-b" />
      <div className="container hero-grid">
        <div className="hero-copy"><span className="eyebrow eyebrow-blue"><span className="eyebrow-dot" /> Bradenton, Florida · Local service</span><h1>Make your property <em>look its best.</em></h1><p>Professional pressure washing and thoughtful home improvement services from a team that treats every surface like it matters.</p><div className="hero-buttons"><button className="button button-blue" onClick={() => onNavigate('/contact')}>Request a free quote <ArrowUpRight size={17} /></button><a className="button button-ghost" href={phoneLink}>Call {phone} <Phone size={16} /></a></div><div className="hero-trust"><div className="trust-avatars"><span>E</span><span>EE</span><span>FL</span></div><span><strong>Built for the details.</strong><br />Serving homes across Bradenton.</span></div></div>
        <div className="hero-visual"><div className="hero-image-frame"><img src={photos.house} alt="Professional exterior cleaning at a Florida home" /></div><div className="hero-badge"><Droplets size={19} /><span><strong>Clean start.</strong><small>Visible difference</small></span></div><div className="hero-stat"><span>01</span><b>Exterior care<br />with intention</b></div></div>
      </div>
      <div className="hero-marquee"><span>HOUSE WASHING</span><i /> <span>DRIVEWAY CLEANING</span><i /> <span>HOME IMPROVEMENT</span><i /> <span>BRADENTON, FL</span></div>
      <Wave />
    </section>
    <section className="section section-light services-preview"><Leaf className="leaf-left" /><Leaf className="leaf-right" /><div className="container"><SectionIntro eyebrow="One reliable team" title={<>A cleaner outside.<br /><span>A better home inside.</span></>} copy="From the first look at your driveway to the last detail inside your home, Eagle Eye brings a practical, polished approach to the work that keeps your property feeling cared for." /><div className="service-grid">{services.map((service, index) => <ServiceCard service={service} index={index} key={service.title} onNavigate={onNavigate} />)}</div></div></section>
    <section className="section section-navy showcase"><Leaf className="leaf-left" /><Leaf className="leaf-right" /><div className="container"><SectionIntro dark eyebrow="The Eagle Eye standard" title={<>Clean surfaces. <span>Clear difference.</span></>} copy="Pressure washing should do more than remove buildup. It should make the whole property feel more considered." /><div className="before-after"><div className="ba-image"><img src={photos.driveway} alt="Driveway before professional cleaning" /><span>Before</span></div><div className="ba-image"><img src={photos.driveAfter} alt="Driveway after professional cleaning" /><span>After</span></div><div className="ba-center"><Waves size={18} /><b>Surface<br />refresh</b><small>Driveway care</small></div></div><button className="button button-outline-light centered-button" onClick={() => onNavigate('/gallery')}>Explore the project gallery <ArrowRight size={16} /></button></div></section>
    <section className="section section-light split-section"><div className="container split-grid"><div className="split-copy"><span className="eyebrow">Why Eagle Eye</span><h2>A steady hand for the <span>big picture.</span></h2><p>Exterior cleaning and home improvement are connected by one thing: attention. We keep the process clear, the communication direct, and the result focused on your property.</p><ul className="check-list"><li><CircleCheck size={18} /> Multiple property maintenance services</li><li><CircleCheck size={18} /> Local Bradenton service and support</li><li><CircleCheck size={18} /> Clear next steps from quote to project</li></ul><button className="text-link" onClick={() => onNavigate('/about')}>Learn more about Eagle Eye <ArrowRight size={16} /></button></div><div className="split-visual"><img src={photos.walkAfter} alt="Clean residential walkway after service" /><div className="image-note"><span>02</span><strong>Details make<br />the difference.</strong></div></div></div></section>
    <Process onNavigate={onNavigate} /><FAQ />
    <CTA onNavigate={onNavigate} />
  </>;
}

function AboutPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return <><PageHero eyebrow="Who we are" title={<>A local team with an eye<br /><span>for the finish.</span></>} copy="Eagle Eye Pressure Washing LLC helps Bradenton property owners maintain, clean, and improve the places they call home." image={photos.worker} /><section className="section section-light"><div className="container story-grid"><div><span className="eyebrow">About Eagle Eye</span><h2>Practical work. <span>Visible results.</span></h2></div><div><p className="lead">Based in Bradenton, Florida, Eagle Eye Pressure Washing LLC brings exterior cleaning and additional home improvement services under one roof.</p><p>Pressure washing is at the heart of what we do, from house washing and concrete cleaning to fences, walkways, patios, and sidewalks. For the rest of the home, our team also supports plumbing, painting, flooring, and drywall projects.</p><button className="button button-blue" onClick={() => onNavigate('/contact')}>Contact our team <ArrowUpRight size={16} /></button></div></div></section><section className="section section-navy about-values"><div className="container"><SectionIntro dark eyebrow="What matters to us" title={<>Service that feels <span>straightforward.</span></>} copy="We keep the experience grounded in the fundamentals: communicate clearly, respect the property, and focus on the result in front of us." /><div className="value-grid"><Value icon={ShieldCheck} title="Clear communication" copy="Know what comes next and how to get in touch." /><Value icon={Sparkles} title="Care in the details" copy="Thoughtful work makes a visible difference." /><Value icon={House} title="One home at a time" copy="A local perspective on the spaces we serve." /></div></div></section><FAQ /><CTA onNavigate={onNavigate} /></>;
}

function PressurePage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const items = [
    ['House washing', 'Refresh suitable exterior surfaces and give your home a cleaner, brighter first impression.', photos.house, '01'],
    ['Driveway cleaning', 'Bring new clarity to concrete driveways by lifting away visible dirt and buildup.', photos.driveAfter, '02'],
    ['Fence washing', 'A clean fence helps the whole yard feel more maintained and cared for.', photos.worker, '03'],
    ['Walkway cleaning', 'Refresh the paths that welcome guests and connect the spaces around your home.', photos.walkAfter, '04'],
    ['Patio cleaning', 'Make outdoor areas feel ready for everyday living, gatherings, and Florida weather.', photos.house, '05'],
    ['Sidewalk cleaning', 'Create a sharper edge around your property with cleaner exterior concrete.', photos.driveway, '06'],
  ];
  return <><PageHero eyebrow="Pressure washing" title={<>Bring back your property’s<br /><span>clean look.</span></>} copy="Professional pressure washing solutions for the exterior surfaces that make your home feel like home." image={photos.house} /><section className="section section-light service-list-section"><div className="container"><SectionIntro eyebrow="Built around the exterior" title={<>A better first impression<br /><span>starts outside.</span></>} copy="Choose the surfaces you want to refresh. We’ll help you take the next step with a clear quote and a straightforward conversation." /><div className="service-list">{items.map(([title, copy, image, number], index) => <article className={index % 2 ? 'detail-row reverse' : 'detail-row'} key={title}><div className="detail-image"><img src={image} alt={`${title} service`} /><span>{number}</span></div><div className="detail-copy"><span className="eyebrow">0{index + 1} / Pressure washing</span><h3>{title}</h3><p>{copy}</p><button className="text-link" onClick={() => onNavigate('/contact')}>Request a pressure washing quote <ArrowRight size={16} /></button></div></article>)}</div></div></section><FAQ /><CTA onNavigate={onNavigate} /></>;
}

function ImprovementPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return <><PageHero eyebrow="More ways to improve" title={<>Build a home that<br /><span>works beautifully.</span></>} copy="Pressure washing is our focus. These additional services help you keep making progress inside the home, too." image={photos.flooring} /><section className="section section-light improvement-section"><div className="container"><SectionIntro eyebrow="Home improvement" title={<>The next project starts<br /><span>with one conversation.</span></>} copy="Tell us what you’re working toward and we’ll help you discuss the right service for the space." /><div className="improvement-grid">{services.slice(1).map((service, index) => <article className="improvement-card" key={service.title}><div className="improvement-image"><img src={service.image} alt={`${service.title} home improvement service`} /><span>0{index + 1}</span></div><div className="improvement-card-copy"><div className="icon-square"><service.icon size={20} /></div><h3>{service.title}</h3><p>{service.description}</p><button className="text-link" onClick={() => onNavigate('/contact')}>Request a quote <ArrowRight size={16} /></button></div></article>)}</div></div></section><FAQ /><CTA onNavigate={onNavigate} /></>;
}

function GalleryPage() {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const filtered = useMemo(() => filter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === filter), [filter]);
  return <><PageHero eyebrow="Project gallery" title={<>A closer look at<br /><span>what we can do.</span></>} copy="Browse a selection of pressure washing and home improvement imagery. Stock imagery is used for service context until more company project photography is available." image={photos.driveAfter} /><section className="section section-light gallery-section"><div className="container"><div className="gallery-toolbar"><div><span className="eyebrow">Selected work</span><h2>See the <span>difference.</span></h2></div><div className="filter-buttons">{(['All', 'Pressure washing', 'Home improvement'] as const).map((item) => <button className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div></div><div className="gallery-grid">{filtered.map((item, index) => <button className={index % 5 === 0 ? 'gallery-item gallery-feature' : 'gallery-item'} key={item.title} onClick={() => setSelected(item)}><img src={item.image} alt={item.title} /><span className="gallery-overlay"><small>{item.category}</small><strong>{item.title}</strong><ArrowUpRight size={18} /></span></button>)}</div></div></section>{selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image"><X size={22} /></button><img src={selected.image} alt={selected.title} onClick={(event) => event.stopPropagation()} /></div>}</>;
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setFormError('Please fill in the required fields so we can follow up with you.');
      return;
    }
    const values = new FormData(form);
    const subject = `Quote request from ${String(values.get('name') ?? '')}`;
    const body = [
      `Name: ${String(values.get('name') ?? '')}`,
      `Phone: ${String(values.get('phone') ?? '')}`,
      `Email: ${String(values.get('email') ?? '')}`,
      `Property address: ${String(values.get('address') ?? '')}`,
      `Service: ${String(values.get('service') ?? '')}`,
      `Preferred contact: ${String(values.get('contact') ?? '')}`,
      '',
      `Project details: ${String(values.get('details') ?? '')}`,
    ].join('\\n');
    window.location.href = `${emailLink}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormError('');
    setSubmitted(true);
    form.reset();
  };
  return <><PageHero eyebrow="Contact Eagle Eye" title={<>Let’s get your property<br /><span>looking its best.</span></>} copy="Tell us a little about the project. We’ll use your details to start the conversation." image={photos.worker} /><section className="section section-light contact-section"><div className="container contact-grid"><div className="contact-info"><span className="eyebrow">Start here</span><h2>Good projects begin with <span>a clear next step.</span></h2><p>Reach out by phone, email, or the form. Share the service you need and where the property is located.</p><div className="contact-details"><a href={phoneLink}><span className="contact-icon"><Phone size={18} /></span><span><small>Call us</small><strong>{phone}</strong></span></a><a href={emailLink}><span className="contact-icon"><Mail size={18} /></span><span><small>Email us</small><strong>{email}</strong></span></a><div><span className="contact-icon"><MapPin size={18} /></span><span><small>Based in Bradenton</small><strong>{address}</strong></span></div></div><div className="map-wrap"><iframe title="Eagle Eye Pressure Washing location" loading="lazy" src="https://www.google.com/maps?q=808%2068th%20Ave%20W%2C%20Bradenton%2C%20FL%2034207&output=embed" /></div></div><div className="quote-card"><span className="eyebrow eyebrow-blue">Request a free quote</span>{submitted ? <div className="form-success"><div className="success-icon"><Check size={26} /></div><h3>Thanks for reaching out.</h3><p>Your request is ready for the Eagle Eye team. We’ll be in touch using the details you shared.</p><button className="button button-blue" onClick={() => setSubmitted(false)}>Send another request <ArrowRight size={16} /></button></div> : <form onSubmit={handleSubmit}><div className="form-row"><label>Full name<input name="name" required placeholder="Your name" /></label><label>Phone number<input name="phone" required type="tel" placeholder="(941) 000-0000" /></label></div><div className="form-row"><label>Email address<input name="email" required type="email" placeholder="you@email.com" /></label><label>Property address<input name="address" required placeholder="Project address" /></label></div><label>Service needed<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>House Washing</option><option>Driveway Cleaning</option><option>Fence Washing</option><option>Walkway Cleaning</option><option>Patio Cleaning</option><option>Sidewalk Cleaning</option><option>Plumbing</option><option>Painting</option><option>Flooring</option><option>Drywall</option><option>Other</option></select></label><label>Project details<textarea name="details" rows={4} placeholder="Tell us what you have in mind" /></label><label>Preferred contact method<select name="contact" defaultValue="Phone"><option>Phone</option><option>Email</option></select></label>{formError && <p className="form-error">{formError}</p>}<button className="button button-blue form-submit" type="submit">Request my free quote <ArrowUpRight size={17} /></button><small className="form-note">We’ll only use your details to respond to this request.</small></form>}</div></div></section></>;
}

function PrivacyPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return <><PageHero eyebrow="Your privacy" title={<>Privacy, kept<br /><span>straightforward.</span></>} copy="A simple overview of how this website handles information shared through the contact form." image={photos.worker} /><section className="section section-light legal-section"><div className="container legal-copy"><span className="eyebrow">Privacy policy</span><h2>How information is used</h2><p>This website is operated by Eagle Eye Pressure Washing LLC. Information submitted through the quote form, including your name, phone number, email address, property address, and project details, is used to respond to your request.</p><h3>Contact</h3><p>For questions about this policy, contact <a href={emailLink}>{email}</a> or call <a href={phoneLink}>{phone}</a>.</p><button className="button button-blue" onClick={() => onNavigate('/contact')}>Contact Eagle Eye <ArrowUpRight size={16} /></button></div></section></>;
}

function PageHero({ eyebrow, title, copy, image }: { eyebrow: string; title: ReactNode; copy: string; image: string }) {
  return <section className="page-hero"><div className="page-hero-lines" /><div className="container page-hero-grid"><div><span className="eyebrow eyebrow-blue"><span className="eyebrow-dot" /> {eyebrow}</span><h1>{title}</h1><p>{copy}</p></div><div className="page-hero-image"><img src={image} alt="Eagle Eye service" /><div className="hero-image-label"><span>EE / 2026</span><strong>Clean work<br />for real homes.</strong></div></div></div><Leaf className="leaf-hero-b" /><Wave /></section>;
}

function Wave() {
  return (
    <svg className="wave" viewBox="0 0 1440 180" preserveAspectRatio="none" aria-hidden="true">
      <path className="wave-back" d="M0 70C170 10 330 40 500 100s330 70 520 10 300-60 420-10v80H0Z" />
      <path className="wave-front" d="M0 120C110 40 270 45 430 100s320 75 520 25 350-70 490 5v50H0Z" />
    </svg>
  );
}

function Leaf({ className }: { className: string }) {
  return <span className={`leaf ${className}`} aria-hidden="true" />;
}

function SectionIntro({ eyebrow, title, copy, dark = false }: { eyebrow: string; title: ReactNode; copy: string; dark?: boolean }) {
  return <div className={dark ? 'section-intro dark' : 'section-intro'}><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div><p>{copy}</p></div>;
}

function ServiceCard({ service, index, onNavigate }: { service: Service; index: number; onNavigate: (path: string) => void }) {
  const Icon = service.icon;
  return <article className="service-card"><div className="service-image"><img src={service.image} alt={`${service.title} service`} /><span className="service-number">0{index + 1}</span><span className="service-icon"><Icon size={18} /></span></div><div className="service-copy"><span className="eyebrow">{service.eyebrow}</span><h3>{service.title}</h3><p>{service.description}</p><button className="text-link" onClick={() => onNavigate(service.title === 'Pressure Washing' ? '/pressure-washing' : '/home-improvement')}>Learn more <ArrowRight size={15} /></button></div></article>;
}

function Process({ onNavigate }: { onNavigate: (path: string) => void }) {
  const steps = [['01', 'Contact us', 'Call or submit a quote request.'], ['02', 'Tell us about your project', 'Explain the cleaning or home improvement service you need.'], ['03', 'Discuss your project', 'Connect with the team to discuss the next steps.']];
  return <section className="section section-sand process-section"><div className="container"><SectionIntro eyebrow="Simple by design" title={<>Three steps to a <span>better next step.</span></>} copy="No complicated process. Just a clear way to get the conversation started." /><div className="process-grid">{steps.map(([number, title, copy]) => <div className="process-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div><button className="button button-dark centered-button" onClick={() => onNavigate('/contact')}>Start your project <ArrowUpRight size={16} /></button></div></section>;
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return <section className="section section-light faq-section"><div className="container faq-grid"><div><span className="eyebrow">Questions, answered</span><h2>Good to know <span>before we begin.</span></h2><p>If you don’t see your question here, use the contact form and ask away.</p></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={open === index ? 'faq-item open' : 'faq-item'} key={question}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{question}</span><ChevronDown size={18} /></button><div className="faq-answer"><p>{answer}</p></div></div>)}</div></div></section>;
}

function CTA({ onNavigate }: { onNavigate: (path: string) => void }) {
  return <section className="cta-section"><div className="cta-watermark">EE</div><div className="container cta-inner"><div><span className="eyebrow eyebrow-blue">Ready for a fresh look?</span><h2>Give your property<br /><span>the Eagle Eye treatment.</span></h2></div><div><p>Let’s talk about the next project on your list.</p><button className="button button-blue" onClick={() => onNavigate('/contact')}>Request a quote <ArrowUpRight size={17} /></button></div></div></section>;
}

function Value({ icon: Icon, title, copy }: { icon: LucideIcon; title: string; copy: string }) {
  return <div className="value-card"><Icon size={24} /><h3>{title}</h3><p>{copy}</p></div>;
}

export default App;
