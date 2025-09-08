import Link from "next/link";

export default function Home() {
  return (
    <section className="space-y-6">
      <div className="card">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
          Hej, jag är Johan – systemutvecklare.
        </h1>
        <p className="mt-3 text-white/80">
          Jag bygger pålitliga, eleganta lösningar med fokus på säkerhet,
          prestanda och enkelhet. Här hittar du ett urval av mina projekt och en kort
          presentation av mig.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/projekt" className="btn no-underline">Se projekt</Link>
          <Link href="/om-mig" className="btn no-underline">Om mig</Link>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card">
          <h2 className="font-semibold">Snabb</h2>
          <p className="text-white/80 text-sm mt-1">
            Bygger responsiva gränssnitt som laddar snabbt och känns snärtiga.
          </p>
        </div>
        <div className="card">
          <h2 className="font-semibold">Säker</h2>
          <p className="text-white/80 text-sm mt-1">
            Fokuserar på god arkitektur, testbarhet och säkra standarder.
          </p>
        </div>
        <div className="card">
          <h2 className="font-semibold">Skalbar</h2>
          <p className="text-white/80 text-sm mt-1">
            Lösningar som är enkla att underhålla och växa med.
          </p>
        </div>
      </div>
    </section>
  );
}
