import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata = { title: "Projekt · Johan Lund" };

export default function Projekt() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Projekt</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => <ProjectCard key={p.id} p={p} />)}
      </div>
      <p className="text-white/60 text-sm">
        Denna sida använder samma källa som API:t <code>/api/projects</code> för att göra det lätt
        att byta till klient-hämtning senare om det behövs.
      </p>
    </section>
  );
}
