import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProjectCard } from "../components/ProjectCard";
import { Badge, Button, Input, SectionHeading } from "../components/ui";
import { projects } from "../data/profile";

export default function Projects() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const technologies = useMemo(() => ["All", ...Array.from(new Set(projects.flatMap((project) => project.tech))).sort()], []);
  const visible = projects.filter((project) => {
    const text = `${project.title} ${project.description} ${project.tech.join(" ")} ${project.category}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (filter === "All" || project.tech.includes(filter));
  });

  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Projects" title="Impact-first project portfolio" text="Search by problem, technology, or business area. Each card links directly to the live demo and GitHub repository when available." />
        <div className="mb-6 grid gap-3 lg:grid-cols-[1fr_auto]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-3 text-muted-foreground" size={18} />
            <Input className="pl-10" placeholder="Search projects, metrics, or tech" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <div className="flex max-w-full gap-2 overflow-x-auto pb-2">
            {technologies.map((tech) => (
              <Button key={tech} variant={filter === tech ? "primary" : "outline"} onClick={() => setFilter(tech)} className="shrink-0">
                {tech}
              </Button>
            ))}
          </div>
        </div>
        <div className="mb-6 flex flex-wrap gap-2">
          <Badge>{visible.length} matching projects</Badge>
          <Badge>Live demos prioritized</Badge>
          <Badge>GitHub linked</Badge>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
