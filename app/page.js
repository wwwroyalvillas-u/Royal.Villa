import { Effects, Nav, Enquiry, Crest, ScrollTop } from '../components/Client'
import { SITE, NAME, PHONE, TEL, EMAIL, WA, HERO, FAQ_IMG, RETREAT, INDIA_GATE, villas, amenities, distances, faqs } from '../lib/data'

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
          </article>
        ))}

        <section id="amenities" className="dark">
          <h2 data-r>Life within the grounds</h2>
          <div className="grid">{amenities.map(([n, src]) => (
            <figure key={n} data-r><img src={src} alt={`${n} at Royal Villa, Ghaziabad`} loading="lazy" /><figcaption>{n}</figcaption></figure>
          ))}</div>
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
      <footer>
        <div className="foot-top">
          <h2>Come home to royalty</h2>
          <a href="#enquire" className="btn">Book a private viewing</a>
        </div>
        <div className="foot-cols">
          <div><p className="logo"><Crest />Royal Villa</p><p>Customisable luxury villas on the Delhi–Meerut Expressway, Ghaziabad.</p></div>
          <div><h3>Villas</h3>{villas.map((v) => <a key={v.id} href={`#${v.id}`}>{v.name}</a>)}</div>
          <div><h3>Explore</h3><a href="#amenities">Amenities</a><a href="#location">Location</a><a href="#faq">Questions</a></div>
          <div><h3>Contact</h3><a href={`tel:${TEL}`}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href={WA} target="_blank" rel="noopener noreferrer">WhatsApp us</a></div>
        </div>
        <small>Images are artistic impressions. Prices and availability are subject to confirmation.</small>
      </footer>
      <a className="wa" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
      </a>
    </>
  )
}