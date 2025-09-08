export const metadata = { title: "Om mig · Johan Lund" };

export default function OmMig() {
  return (
    <section className="prose prose-invert max-w-none">
      <h1>Om mig</h1>
      <p>
        Jag heter Johan Lund och arbetar som mjukvaruutvecklare. Jag gillar att skapa
        robust mjukvara med tydlig struktur och bra användarupplevelse.
      </p>
      <p>
        Min verktygslåda innehåller bland annat React/Next.js, Node.js, Java, SQL
        och molnplattformar. Jag är särskilt intresserad av informationssäkerhet
        och hur man bygger hållbara system i praktiken.
      </p>
      <h2>Vad jag kan hjälpa till med</h2>
      <ul>
        <li>Webbapplikationer (frontend & backend)</li>
        <li>API:er och datamodellering</li>
        <li>Prestanda, testning och CI/CD</li>
        <li>Rådgivning inom säker utveckling</li>
      </ul>
    </section>
  );
}
