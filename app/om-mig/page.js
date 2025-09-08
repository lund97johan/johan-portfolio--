export const metadata = { 
  title: "Om mig · Johan Lund",
  description: "Systemutvecklare med fokus på säker, skalbar programvara. React/Next.js, Node.js, Java, SQL och moln."
};

export default function OmMig() {
  const tekniker = [
    "React", "Next.js", "Node.js", "Java", "Spring Boot",
    "SQL", "PostgreSQL", "Docker", "Tailwind CSS", "Vercel"
  ];

  return (
    <section className="space-y-8">
      {/* Intro-kort */}
      <div className="card flex items-start gap-5">
        <div className="w-16 h-16 rounded-full bg-white/10 shrink-0 grid place-items-center text-lg font-semibold">
          JL
        </div>
        <div className="grow">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Om mig</h1>
          <p className="text-white/80 mt-2">
            Jag heter Johan Lund och är systemutvecklare. Jag gillar att bygga robust,
            säker och lättförståelig mjukvara med fokus på prestanda och bra användarupplevelser.
          </p>
          <div className="mt-4 flex gap-3">
            <a href="/projekt" className="btn no-underline">Se projekt</a>
            <a href="mailto:din@mailadress.se" className="btn no-underline">Kontakta mig</a>
          </div>
        </div>
      </div>

      {/* Tvåkolumnslayout */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Textkolumn */}
        <div className="card md:col-span-2">
          <h2 className="text-xl font-semibold">Kort om mig</h2>
          <p className="text-white/80 mt-2">
            Min verktygslåda innehåller bland annat React/Next.js, Node.js, Java och SQL,
            samt molnplattformar för drift och CI/CD. Jag är särskilt intresserad av
            informationssäkerhet och hur man bygger hållbara system i praktiken.
          </p>

          <h3 className="text-lg font-semibold mt-6">Vad jag kan hjälpa till med</h3>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-white/80">
            <li>Webbapplikationer (frontend & backend)</li>
            <li>API:er och datamodellering</li>
            <li>Rådgivning och implementering inom informationssäkerhet</li>
          </ul>
        </div>

        {/* Snabbfakta */}
        <aside className="card">
          <h2 className="text-xl font-semibold">Snabbfakta</h2>
          <dl className="mt-3 space-y-2 text-white/80">
            <div className="flex justify-between gap-4">
              <dt className="text-white/60">Roll</dt>
              <dd className="text-right">Systemutvecklare</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-white/60">Fokus</dt>
              <dd className="text-right">Säker utveckling</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-white/60">Plattformar</dt>
              <dd className="text-right">Webb & moln</dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* Teknik-badges */}
      <div className="card">
        <h2 className="text-xl font-semibold">Tekniker jag ofta använder</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {tekniker.map((t) => (
            <span key={t} className="badge">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
