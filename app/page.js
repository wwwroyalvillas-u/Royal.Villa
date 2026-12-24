import { Effects, Nav, Enquiry, Crest, ScrollTop } from '../components/Client'
import ProjectCard from '../components/ProjectCard'
import SiteFooter from '../components/Footer'
import { SITE, NAME, PHONE, TEL, EMAIL, HERO, FAQ_IMG, RETREAT, INDIA_GATE, villas, amenities, distances, faqs } from '../lib/data'
import { listingsFor, otherProjects } from '../lib/projects'

// Map built from image tiles (no iframe), centred on 28.7265, 77.5498 at zoom 13
const TILES = [-2, -1, 0, 1, 2].flatMap((dy) => [-3, -2, -1, 0, 1, 2, 3].map((dx) => ({
  src: `https://tile.openstreetmap.org/13/${5860 + dx}/${3413 + dy}.png`,
  left: `calc(50% + ${(dx - 0.689) * 256}px)`,
  top: `calc(50% + ${(dy - 0.07) * 256}px)`,
})))
const DIRECTIONS = 'https://www.google.com/maps/search/?api=1&query=28.7265,77.5498'

const ld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'RealEstateAgent', name: NAME, url: SITE, telephone: TEL, email: EMAIL, image: HERO, areaServed: ['Ghaziabad', 'Delhi NCR'] },
  { '@type': 'ItemList', itemListElement: villas.map((v, i) => ({ '@type': 'ListItem', position: i + 1,
    item: { '@type': 'Product', name: `${v.name}, ${v.size} villa`, image: v.img, description: v.text,
      ...(v.value && { offers: { '@type': 'Offer', price: v.value, priceCurrency: 'INR' } }) } })) },
  { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
] }

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Effects /><Nav /><ScrollTop />
      <main id="top">
        <section className="hero">
          <img src={HERO} alt="Luxury villa estate in Ghaziabad, artistic impression" fetchPriority="high" />
          <div className="hero-in">
            <div className="hero-copy">
              <h1><span>Luxury Villas</span><span className="sub">770 – 5,680 Sq. Yd.</span></h1>
              <p>Private estates on the Delhi–Meerut Expressway, from ₹2.61 Cr.</p>
              <a href="#enquire" className="btn">Book a private viewing</a>
            </div>
            <aside className="hero-form" aria-label="Enquiry form">
              <h2>Book a private visit</h2>
              <p>Leave your details and we will call you.</p>
              <Enquiry />
            </aside>
          </div>
        </section>

        <section className="intro" data-r>
          <Crest />
          <h2>450 acres. Only 471 villas.</h2>
          <p>Royal Villa offers customisable villas with private gardens in one of Delhi NCR’s low-density estates. A golf course, a grand club house, a lake and a proposed 5-star hotel are planned within its grounds.</p>
          <ul className="stats"><li><b>450</b>acres of estate</li><li><b>471</b>villas in all</li><li><b>5,682</b>Sq. Yd. at the largest</li></ul>
        </section>

        <section id="advantage" className="advantage" aria-label="Location advantage">
          <div className="adv-copy" data-r>
            <p className="eyebrow">Location advantage</p>
            <h2>Best in Delhi NCR</h2>
            <p className="adv-time"><b>40</b><span>minutes from India Gate, New Delhi</span></p>
            <p>Royal Villa sits on the Delhi–Meerut Expressway, so the heart of the capital is a short drive away, while Noida, Ghaziabad and Meerut stay close at hand.</p>
            <ul className="adv-points">
              <li><b>25 min</b><small>Akshardham Metro Station</small></li>
              <li><b>30 min</b><small>Hindon Airport</small></li>
              <li><b>15 min</b><small>Sector 62, Noida</small></li>
            </ul>
            <a href="#location" className="btn">Explore the location</a>
          </div>
          <figure className="adv-art" data-r>
            <img src={INDIA_GATE} alt="Illustration of India Gate, New Delhi" loading="lazy" />
          </figure>
        </section>

        <section id="villas" className="cards" aria-label="Villa collection">
          {villas.map((v, i) => (
            <a key={v.id} href={`#${v.id}`} className="card" data-r style={{ transitionDelay: `${i * 120}ms` }}>
              <img src={v.img} alt={`${v.name}, ${v.size} luxury villa in Ghaziabad`} loading="lazy" />
              <div>
                <h3>{v.name}</h3>
                <p>{v.text}</p>
                <div className="card-meta">
                  <div><small>Plot size</small><b>{v.size}</b></div>
                  <div><small>Starting price</small><b>{v.price}</b></div>
                </div>
                <span className="card-cta">Explore villa →</span>
              </div>
            </a>
          ))}
        </section>

        {villas.map((v) => (
          <article key={v.id} id={v.id} className="detail">
            <div className="copy" data-r>
              <h2>{v.name}</h2><p>{v.text}</p>
              <dl><div><dt>Plot size</dt><dd>{v.size}</dd></div><div><dt>Starting price</dt><dd>{v.price}</dd></div><div><dt>Design</dt><dd>Customisable</dd></div></dl>
              <a href="#enquire" className="btn">Enquire about {v.name}</a>
            </div>
            <div className="collage" data-r>
              <img src={v.img} alt={`Exterior impression of ${v.name}`} loading="lazy" />
              <img src={v.img2} alt={`Lifestyle view at ${v.name}, Royal Villa`} loading="lazy" />
            </div>
            <div className="listings" data-r>
              <p className="eyebrow">Residences in {v.name}</p>
              <div className="pgrid">
                {listingsFor(v.id).map((p) => <ProjectCard key={p.slug} p={p} />)}
              </div>
            </div>
          </article>
        ))}

        <section id="amenities" className="dark">
          <h2 data-r>Life within the grounds</h2>
          <div className="grid">{amenities.map(([n, src]) => (
            <figure key={n} data-r><img src={src} alt={`${n} at Royal Villa, Ghaziabad`} loading="lazy" /><figcaption>{n}</figcaption></figure>
          ))}</div>
        </section>

        <section id="projects" className="projects" aria-label="Other projects">
          <div className="projects-head" data-r>
            <p className="eyebrow">Our portfolio</p>
            <h2>Other projects</h2>
            <p>More addresses from the Royal Villa family, planned with the same care and attention to detail.</p>
          </div>
          <div className="pgrid pgrid-4" data-r>
            {otherProjects.map((p) => <ProjectCard key={p.slug} p={p} label="View details" />)}
          </div>
        </section>

        <section id="location" className="split">
          <div data-r><h2>On the Delhi–Meerut Expressway</h2>
            <p>Direct links to Delhi, Noida, Ghaziabad and Meerut, with the NH-24 corridor close by.</p>
            <ul>{distances.map(([p, d]) => <li key={p}><span>{p}</span><b>{d}</b></li>)}</ul></div>
          <div className="map" style={{ overflow: 'hidden', isolation: 'isolate' }}>
            <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer" aria-label="Open Royal Villa location in Google Maps"
              style={{ position: 'absolute', inset: 0, display: 'block' }}>
              {TILES.map((t) => (
                <img key={t.src} src={t.src} alt="" width="256" height="256"
                  style={{ position: 'absolute', left: t.left, top: t.top, width: 256, height: 256, maxWidth: 'none' }} />
              ))}
              <svg width="36" height="48" viewBox="0 0 24 32" aria-hidden="true"
                style={{ position: 'absolute', left: 'calc(50% - 18px)', top: 'calc(50% - 48px)' }}>
                <path fill="#d93025" d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z" />
                <circle cx="12" cy="12" r="4.5" fill="#fff" />
              </svg>
              <span style={{ position: 'absolute', left: 12, top: 12, padding: '6px 14px', background: '#fff', color: '#1b2033', fontSize: 14, fontWeight: 500, boxShadow: '0 2px 8px #0003' }}>Open in Google Maps</span>
            </a>
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer"
              style={{ position: 'absolute', right: 0, bottom: 0, padding: '0 6px', background: '#fffc', color: '#1b2033', fontSize: 11 }}>© OpenStreetMap contributors</a>
          </div>
        </section>

        <section id="faq" className="faq">
          <div className="faq-head" data-r>
            <h2>Questions, answered</h2>
            <p>Can’t find what you need? Speak with us directly.</p>
            <a href={`tel:${TEL}`} className="btn">Call {PHONE}</a>
            <figure className="faq-photo">
              <img src={FAQ_IMG} alt="Golf cart on the fairway at Royal Villa, Ghaziabad" loading="lazy" />
            </figure>
          </div>
          <div data-r>
            {faqs.map(([q, a], i) => <details key={q} name="faq" open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>

        <section id="enquire" className="enquire" style={{ backgroundImage: `url(${RETREAT})` }}>
          <div data-r>
            <Crest />
            <h2>Book a private visit</h2>
            <p>Leave your details and we will call you.</p>
            <Enquiry />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}