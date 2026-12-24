import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Effects, Nav, Enquiry, Crest, ScrollTop } from '../../../components/Client'
import SiteFooter from '../../../components/Footer'
import ProjectCard from '../../../components/ProjectCard'
import { PHONE, TEL } from '../../../lib/data'
import { allProjects, getProject, relatedTo } from '../../../lib/projects'

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }) {
  const p = getProject(params.slug)
  if (!p) return {}
  return {
    title: `${p.name}, ${p.tag} | Royal Villa`,
    description: p.text,
    alternates: { canonical: `/project/${p.slug}` },
    openGraph: { title: `${p.name} | Royal Villa`, description: p.text, images: [p.img] },
  }
}

export default function ProjectPage({ params }) {
  const p = getProject(params.slug)
  if (!p) notFound()
  const more = relatedTo(p)

  return (
    <>
      <Effects /><Nav /><ScrollTop />
      <main id="top">
        <section className="phero">
          <img src={p.img} alt={`${p.name}, ${p.tag}`} fetchPriority="high" />
          <div className="phero-in">
            <p className="crumb"><Link href="/">Home</Link><span>/</span><Link href={p.group === 'villa' ? '/#villas' : '/#projects'}>{p.group === 'villa' ? 'Villas' : 'Projects'}</Link></p>
            <p className="eyebrow">{p.tag}</p>
            <h1>{p.name}</h1>
            <p className="phero-text">{p.text}</p>
          </div>
        </section>

        <section className="pbody">
          <div className="pmain" data-r>
            <p className="eyebrow">Overview</p>
            <h2>About {p.name}</h2>
            {p.long.map((t) => <p key={t}>{t}</p>)}

            <div className="pspecs">
              {p.specs.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}
            </div>

            <ul className="phighlights">
              {p.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>

          <aside className="pside" data-r>
            <Crest />
            <h2>Book a private visit</h2>
            <p>Leave your details and we will call you.</p>
            <Enquiry project={`${p.tag}: ${p.name}`} />
            <a href={`tel:${TEL}`} className="pcall">Or call {PHONE}</a>
          </aside>
        </section>

        <section className="pgallery" aria-label="Gallery">
          {p.gallery.map((src, i) => (
            <figure key={src + i} data-r><img src={src} alt={`${p.name}, view ${i + 1}`} loading="lazy" /></figure>
          ))}
        </section>

        {more.length > 0 && (
          <section className="pmore">
            <div className="projects-head" data-r>
              <p className="eyebrow">Continue exploring</p>
              <h2>{p.group === 'villa' ? 'More residences' : 'More projects'}</h2>
            </div>
            <div className="pgrid" data-r>
              {more.map((m) => <ProjectCard key={m.slug} p={m} />)}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  )
}