import Link from 'next/link'

export default function ProjectCard({ p, label = 'More details' }) {
  const href = `/project/${p.slug}`
  return (
    <article className="pcard">
      <Link href={href} className="pcard-img" aria-label={`${p.name}: ${label}`} tabIndex={-1}>
        <img src={p.img} alt={`${p.name}, ${p.tag}`} loading="lazy" />
        <span className="pcard-badge">{p.tag}</span>
      </Link>
      <div className="pcard-body">
        <h3>{p.name}</h3>
        <span className="pcard-line" />
        <p>{p.text}</p>
        <div className="pcard-specs">
          {p.specs.slice(0, 3).map(([k, v]) => (
            <div key={k}><small>{k}</small><b>{v}</b></div>
          ))}
        </div>
        <Link href={href} className="btn">{label}</Link>
      </div>
    </article>
  )
}