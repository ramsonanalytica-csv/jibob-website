import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, ChevronRight,
  Clock3, Flame, GraduationCap, HardHat, Mail, MapPin, Menu, Phone,
  ShieldCheck, Siren, Truck, X, MessageCircle, ClipboardCheck, Building2,
  BadgeCheck, Search, Wrench
} from 'lucide-react';
import './styles.css';

const WA_PRIMARY = '2348078230802';
const WA_SECONDARY = '2348146076705';
const phoneLink = 'tel:+2348146076705';
const email = 'jibobventure@gmail.com';
const waLink = (message, number = WA_PRIMARY) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
const money = (n) => `₦${Number(n).toLocaleString('en-NG')}`;

const products = [
  { name: '3kg CO₂ Fire Extinguisher', price: 50000, category: 'Extinguishers', detail: 'Suitable for electrical and flammable-liquid fire risks when correctly selected.' },
  { name: '5kg CO₂ Fire Extinguisher', price: 70000, category: 'Extinguishers', detail: 'CO₂ extinguisher option for suitable commercial and equipment environments.' },
  { name: '6kg DCP Fire Extinguisher', price: 35000, category: 'Extinguishers', detail: 'Dry chemical powder extinguisher for a range of common fire risks.' },
  { name: '9kg DCP Fire Extinguisher', price: 50000, category: 'Extinguishers', detail: 'Higher-capacity DCP option for workplaces and facilities.' },
  { name: '1kg DCP Fire Extinguisher', price: 12000, category: 'Extinguishers', detail: 'Compact extinguisher for appropriate small-scale applications.' },
  { name: '25kg DCP Fire Extinguisher', price: 140000, category: 'Extinguishers', detail: 'Large-capacity unit for locations requiring a higher-volume extinguisher.' },
  { name: '50kg DCP Fire Extinguisher', price: 280000, category: 'Extinguishers', detail: 'High-capacity wheeled extinguisher for suitable industrial settings.' },
  { name: 'Fire Blanket', price: 25000, category: 'Safety Equipment', detail: 'A fire blanket for appropriate small-fire response and emergency preparedness.' },
  { name: 'Fire Ball', price: 30000, category: 'Safety Equipment', detail: 'Automatic fire suppression ball; ask us about suitability for your space.' },
  { name: 'Smoke Detector', price: 25000, category: 'Detection & Signage', detail: 'Early-warning detection equipment for suitable indoor environments.' },
  { name: 'Fire Hose Reel', price: 200000, category: 'Safety Equipment', detail: 'Fire hose reel equipment for building fire protection systems.' },
  { name: 'Exit Sign', price: 5000, category: 'Detection & Signage', detail: 'Safety signage to help identify exit routes.' },
  { name: 'Fire Notice Board', price: 10000, category: 'Detection & Signage', detail: 'Fire safety information and instruction notice board.' },
  { name: 'Assembly / Muster Point Sign', price: 10000, category: 'Detection & Signage', detail: 'Signage to identify a designated emergency assembly point.' },
];

const servicing = [
  ['3kg CO₂', 12000], ['5kg CO₂', 17000], ['6kg DCP', 7000], ['9kg DCP', 10000],
  ['1kg DCP', 3000], ['25kg DCP', 17000], ['50kg DCP', 34000], ['Smoke Detector', 6000]
];

const services = [
  { icon: ShieldCheck, title: 'Fire Certificate Processing', tag: 'Compliance support', text: 'Support with Lagos State annual fire certificate processes for business premises and facilities. Requirements and final costs depend on the facility.', price: 'From ₦40,000', note: 'Typical processing time: 3–4 weeks' },
  { icon: ClipboardCheck, title: 'Fire Permit Processing', tag: 'Permits', text: 'Guidance and processing support for fire permits. A fire permit is different from an annual fire certificate.', price: 'From ₦100,000', note: 'Final cost depends on the project' },
  { icon: Building2, title: 'Filling Station Approval', tag: 'Specialist approval', text: 'Support for fire safety approval processes for filling stations and related facilities.', price: 'From ₦700,000', note: 'Subject to facility and regulatory requirements' },
  { icon: GraduationCap, title: 'Fire Drills & Staff Training', tag: 'Training', text: 'Practical fire safety drills and staff training for organisations, with a certificate of participation.', price: '₦5,000 per person', note: 'Discounts may apply for larger groups' },
  { icon: Search, title: 'Fire Risk Assessment', tag: 'Assessment', text: 'Assessment of fire hazards and safety arrangements to help your organisation understand areas that need attention.', price: 'Quote on request', note: 'Pricing depends on the site and scope' },
  { icon: Wrench, title: 'Inspection & Equipment Servicing', tag: 'Maintenance', text: 'Inspection and servicing support for fire safety equipment. Refilling is quoted separately after checking equipment condition.', price: 'Servicing from ₦3,000', note: 'Inspection and refilling fees vary' },
];

const categories = ['All', 'Extinguishers', 'Safety Equipment', 'Detection & Signage'];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);

  const filteredProducts = useMemo(() => products.filter(p =>
    (activeCategory === 'All' || p.category === activeCategory) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  ), [activeCategory, search]);
  const visibleProducts = showAll ? filteredProducts : filteredProducts.slice(0, 8);

  const closeMenu = () => setMenuOpen(false);
  const nav = [
    ['About', '#about'], ['Products', '#products'], ['Services', '#services'],
    ['Training', '#training'], ['Contact', '#contact']
  ];

  return <>
    <div className="topline">
      <div className="container topline-inner">
        <span><Clock3 size={14}/> Available 24/7 for enquiries</span>
        <span className="topline-right"><MapPin size={14}/> Serving Lagos & beyond <i/> <a href={`mailto:${email}`}>{email}</a></span>
      </div>
    </div>
    <header className="header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="JIBOB VENTURE home">
          <span className="brand-mark"><Flame size={24} fill="currentColor"/></span>
          <span className="brand-copy"><b>JIBOB <em>VENTURE</em></b><small>FIRE & SAFETY SOLUTIONS</small></span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Get a quote <ArrowUpRight size={16}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-shade"/>
        <div className="container hero-content">
          <div className="eyebrow light"><span/> FIRE PROTECTION • SAFETY • COMPLIANCE</div>
          <h1>Protect what<br/> <span>matters most.</span></h1>
          <p className="hero-lead">Reliable fire safety equipment, compliance support and practical training for businesses, organisations and facilities.</p>
          <div className="hero-actions">
            <a className="btn btn-orange" href={waLink('Hello JIBOB VENTURE, I would like to make an enquiry about your fire and safety services.')} target="_blank" rel="noreferrer">Talk to our team <ArrowRight size={18}/></a>
            <a className="btn btn-outline" href="#products">Explore products <ChevronRight size={18}/></a>
          </div>
          <div className="hero-trust">
            <div><ShieldCheck/><span><b>Safety-focused</b><small>Equipment & support</small></span></div>
            <div><MapPin/><span><b>Lagos & beyond</b><small>Wide service coverage</small></span></div>
            <div><Clock3/><span><b>24/7 availability</b><small>Reach us anytime</small></span></div>
          </div>
        </div>
        <div className="hero-stamp"><span>SAFETY<br/>FIRST</span><ShieldCheck size={28}/></div>
      </section>

      <section className="quick-strip">
        <div className="container quick-grid">
          <div><span className="quick-icon"><Flame/></span><span><b>Fire equipment</b><small>Supply & servicing</small></span></div>
          <div><span className="quick-icon"><BadgeCheck/></span><span><b>Compliance support</b><small>Certificates & permits</small></span></div>
          <div><span className="quick-icon"><GraduationCap/></span><span><b>Safety training</b><small>Drills & staff training</small></span></div>
          <div><span className="quick-icon"><Truck/></span><span><b>Serving beyond Lagos</b><small>Contact us for coverage</small></span></div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-visual">
            <img src="https://images.unsplash.com/photo-1599708153386-62bf2f03b5f4?auto=format&fit=crop&w=1000&q=85" alt="Fire extinguisher mounted in a workplace" />
            <div className="about-badge"><b>JIBOB</b><span>Safety is our priority</span><ShieldCheck size={25}/></div>
          </div>
          <div className="about-copy">
            <div className="eyebrow"><span/> ABOUT JIBOB VENTURE</div>
            <h2>Helping you build a <span>safer workplace.</span></h2>
            <p>JIBOB VENTURE provides fire and safety equipment alongside practical support for organisations working to improve fire preparedness and meet applicable safety requirements.</p>
            <p>From equipment supply and servicing to compliance processes, inspections and staff training, we help you take the next step towards a safer facility.</p>
            <div className="check-list">
              <div><CheckCircle2/> Fire and safety equipment supply</div>
              <div><CheckCircle2/> Fire certificate and permit processing support</div>
              <div><CheckCircle2/> Fire drills and organisational training</div>
            </div>
            <div className="about-meta"><b>RC 8296657</b><span/> <span>Based in Ayobo, Lagos State</span></div>
            <a className="text-link" href="#services">Discover our services <ArrowRight size={17}/></a>
          </div>
        </div>
      </section>

      <section className="section products-section" id="products">
        <div className="container">
          <div className="section-heading centered">
            <div className="eyebrow"><span/> OUR PRODUCTS</div>
            <h2>Fire safety essentials,<br/><span>all in one place.</span></h2>
            <p>Explore our range of fire extinguishers and safety equipment. Contact us to confirm availability and delivery arrangements.</p>
          </div>
          <div className="product-controls">
            <div className="filters">{categories.map(c => <button key={c} className={activeCategory === c ? 'filter active' : 'filter'} onClick={() => {setActiveCategory(c); setShowAll(false);}}>{c}</button>)}</div>
            <label className="search-box"><Search size={17}/><input value={search} onChange={e => {setSearch(e.target.value); setShowAll(false);}} placeholder="Search products"/></label>
          </div>
          <div className="product-grid">
            {visibleProducts.map((p, i) => <article className="product-card" key={p.name}>
              <div className={`product-art art-${i % 4}`}>
                {p.category === 'Extinguishers' ? <div className="extinguisher-illustration"><span/><b/></div> : p.name.toLowerCase().includes('detector') ? <Siren size={64}/> : p.name.toLowerCase().includes('hose') ? <div className="hose-icon"><span/></div> : <ShieldCheck size={64}/>}
                <span className="product-category">{p.category}</span>
              </div>
              <div className="product-info">
                <h3>{p.name}</h3><p>{p.detail}</p>
                <div className="product-bottom"><b>{money(p.price)}</b><a href={waLink(`Hello JIBOB VENTURE, please confirm availability of ${p.name} listed at ${money(p.price)}.`)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${p.name}`}><ArrowUpRight size={19}/></a></div>
              </div>
            </article>)}
            {visibleProducts.length === 0 && <div className="empty-state">No products match that search. Try another name or category.</div>}
          </div>
          {filteredProducts.length > 8 && <div className="center-action"><button className="btn btn-dark" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show less' : 'View all products'} <ArrowRight size={17}/></button></div>}
          <p className="price-note">Prices are based on information supplied by JIBOB VENTURE and may change. Please confirm current prices and availability before payment.</p>
        </div>
      </section>

      <section className="section service-section" id="services">
        <div className="container">
          <div className="service-head">
            <div><div className="eyebrow light"><span/> WHAT WE DO</div><h2>Complete support for<br/><span>fire safety readiness.</span></h2></div>
            <p>Whether you are setting up a new facility or maintaining an existing one, speak with our team about the right service for your needs.</p>
          </div>
          <div className="service-grid">
            {services.map((s, i) => { const Icon = s.icon; return <article className="service-card" key={s.title}>
              <div className="service-top"><span className="service-icon"><Icon size={23}/></span><span className="service-number">0{i+1}</span></div>
              <span className="service-tag">{s.tag}</span><h3>{s.title}</h3><p>{s.text}</p>
              <div className="service-price">{s.price}</div><small>{s.note}</small>
              <a href={waLink(`Hello JIBOB VENTURE, I would like to enquire about ${s.title}. Please share the requirements and next steps.`)} target="_blank" rel="noreferrer">Enquire about service <ArrowUpRight size={16}/></a>
            </article>})}
          </div>
        </div>
      </section>

      <section className="section servicing-section">
        <div className="container servicing-grid">
          <div className="servicing-copy">
            <div className="eyebrow"><span/> KEEP YOUR EQUIPMENT READY</div>
            <h2>Servicing matters.<br/><span>Stay prepared.</span></h2>
            <p>Routine servicing helps keep fire safety equipment in suitable working condition. Our listed servicing prices are separate from refilling charges.</p>
            <div className="notice"><ShieldCheck size={21}/><p><b>Important:</b> These are servicing prices only, not refilling prices. Refilling cost depends on the condition of the equipment and will be confirmed after assessment.</p></div>
            <a className="btn btn-orange" href={waLink('Hello JIBOB VENTURE, I would like to arrange fire safety equipment servicing.')} target="_blank" rel="noreferrer">Arrange servicing <ArrowRight size={17}/></a>
          </div>
          <div className="service-table-wrap">
            <div className="table-title"><div><Wrench size={20}/><b>Equipment servicing rates</b></div><span>PRICE GUIDE</span></div>
            <div className="rate-list">{servicing.map(([name, price]) => <div className="rate-row" key={name}><span>{name}</span><b>{money(price)}</b></div>)}</div>
            <div className="table-foot">Need refilling? Contact us for an assessment and a separate quote.</div>
          </div>
        </div>
      </section>

      <section className="training-section" id="training">
        <div className="training-image"/>
        <div className="container training-content">
          <div className="training-panel">
            <div className="eyebrow light"><span/> BUILD A SAFER TEAM</div>
            <h2>Prepare your people.<br/><span>Protect your workplace.</span></h2>
            <p>Give your staff the knowledge and confidence to respond appropriately during a fire emergency with practical drills and training.</p>
            <div className="training-price"><b>₦5,000</b><span>per participant</span></div>
            <ul><li><CheckCircle2/> Fire safety awareness</li><li><CheckCircle2/> Practical fire drill activities</li><li><CheckCircle2/> Certificate of participation</li><li><CheckCircle2/> Group discounts may be available</li></ul>
            <a className="btn btn-orange" href={waLink('Hello JIBOB VENTURE, I would like to arrange fire drills and staff training for our organisation.')} target="_blank" rel="noreferrer">Book a training enquiry <ArrowRight size={17}/></a>
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <div className="section-heading centered"><div className="eyebrow"><span/> GET STARTED</div><h2>Getting the right support<br/><span>is straightforward.</span></h2></div>
          <div className="process-grid">
            <div><span>01</span><MessageCircle/><h3>Tell us what you need</h3><p>Send us a message about your equipment, facility or training requirements.</p></div>
            <div><span>02</span><ClipboardCheck/><h3>Get guidance & a quote</h3><p>We will discuss the scope, applicable requirements, pricing and next steps.</p></div>
            <div><span>03</span><ShieldCheck/><h3>Move towards readiness</h3><p>Proceed with the agreed supply, service or compliance support.</p></div>
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-grid">
          <div><div className="eyebrow"><span/> QUICK ANSWERS</div><h2>Frequently asked<br/><span>questions.</span></h2><p>Need help with something not covered here? Our team is available 24/7 for enquiries.</p><a className="text-link" href={waLink('Hello JIBOB VENTURE, I have a question about your services.')} target="_blank" rel="noreferrer">Ask us on WhatsApp <ArrowRight size={17}/></a></div>
          <div className="faq-list">
            {[
              ['Do you serve customers outside Lagos?', 'Yes. JIBOB VENTURE serves customers in Lagos and outside Lagos. Contact us with your location so we can discuss coverage and arrangements.'],
              ['How long does annual fire certificate processing take?', 'The estimated timeline provided is about three to four weeks. Actual timelines may vary depending on the facility, documentation and applicable authority processes.'],
              ['Is a fire permit the same as an annual fire certificate?', 'No. They are different processes and may have different requirements and costs. Contact us to discuss which one applies to your facility.'],
              ['Does the servicing price include refilling?', 'No. The listed rates are for servicing only. Refilling is priced separately after the equipment condition has been assessed.'],
              ['Can you train a large group of employees?', 'Yes. Fire drills and training are available for organisations. Group discounts may be available depending on the number of participants.']
            ].map(([q, a], i) => <div className={faqOpen === i ? 'faq-item active' : 'faq-item'} key={q}>
              <button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}><span>{q}</span><ChevronDown size={19}/></button>
              {faqOpen === i && <p>{a}</p>}
            </div>)}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-grid">
          <div className="contact-copy">
            <div className="eyebrow light"><span/> LET'S TALK SAFETY</div>
            <h2>Have a project<br/>or enquiry?</h2>
            <p>Tell us what your organisation needs. We are ready to help you take the next step.</p>
            <div className="contact-detail"><MapPin/><span><b>Visit our office</b><small>30 Candos Street, Amule Bus Stop, Opaja, Ayobo, Lagos State</small></span></div>
            <div className="contact-detail"><Mail/><span><b>Email us</b><small><a href={`mailto:${email}`}>{email}</a></small></span></div>
            <div className="contact-detail"><Clock3/><span><b>Availability</b><small>Open for enquiries 24 hours a day, 7 days a week</small></span></div>
          </div>
          <div className="contact-card">
            <span className="contact-card-kicker">CONTACT JIBOB VENTURE</span>
            <h3>Speak with our team.</h3>
            <p>Choose your preferred contact option and send us your enquiry directly.</p>
            <a className="contact-option" href={waLink('Hello JIBOB VENTURE, I would like to make an enquiry.')} target="_blank" rel="noreferrer"><span className="contact-option-icon whatsapp"><MessageCircle/></span><span><b>WhatsApp</b><small>0807 823 0802</small></span><ArrowUpRight/></a>
            <a className="contact-option" href={waLink('Hello JIBOB VENTURE, I would like to make an enquiry.', WA_SECONDARY)} target="_blank" rel="noreferrer"><span className="contact-option-icon whatsapp"><MessageCircle/></span><span><b>WhatsApp</b><small>0814 607 6705</small></span><ArrowUpRight/></a>
            <a className="contact-option" href={phoneLink}><span className="contact-option-icon"><Phone/></span><span><b>Call us</b><small>0814 607 6705</small></span><ArrowUpRight/></a>
            <div className="contact-card-foot"><ShieldCheck size={17}/> JIBOB VENTURE · RC 8296657</div>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container footer-main">
        <a className="brand footer-brand" href="#home"><span className="brand-mark"><Flame size={23} fill="currentColor"/></span><span className="brand-copy"><b>JIBOB <em>VENTURE</em></b><small>FIRE & SAFETY SOLUTIONS</small></span></a>
        <p>Fire safety equipment, compliance support and training for safer workplaces.</p>
        <div className="footer-links"><a href="#about">About</a><a href="#products">Products</a><a href="#services">Services</a><a href="#contact">Contact</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} JIBOB VENTURE. All rights reserved.</span><span>RC 8296657 · Lagos, Nigeria</span></div>
    </footer>

    <a className="floating-wa" href={waLink('Hello JIBOB VENTURE, I would like to make an enquiry.')} target="_blank" rel="noreferrer" aria-label="Chat with JIBOB VENTURE on WhatsApp"><MessageCircle size={23}/><span>Chat with us</span></a>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);