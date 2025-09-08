export default function ProjectCard({ p }) {
  return (
    <article className="card">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg md:text-xl font-semibold">{p.namn}</h3>
        <div className="flex gap-2 flex-wrap">
          {p.tekniker?.map((t) => (
            <span key={t} className="badge">{t}</span>
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm md:text-base text-white/80">{p.beskrivning}</p>

      <div className="mt-5 flex gap-3 flex-wrap">
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn no-underline">
            GitHub
          </a>
        )}
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn no-underline">
            Demo
          </a>
        )}
      </div>
    </article>
  );
}
