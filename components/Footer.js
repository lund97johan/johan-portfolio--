export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="container py-6 text-sm text-white/70">
        © {new Date().getFullYear()} Johan Lund · Byggd med Next.js & Vercel
      </div>
    </footer>
  );
}
