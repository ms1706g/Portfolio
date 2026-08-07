import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, Search } from "lucide-react";
import { profile, projects } from "../data/profile";
import { Input } from "./ui";

const pages = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [query, setQuery] = useState("");
  const normalized = query.toLowerCase();
  const filteredPages = pages.filter((page) => page.label.toLowerCase().includes(normalized));
  const filteredProjects = projects.filter((project) => project.title.toLowerCase().includes(normalized) || project.tech.join(" ").toLowerCase().includes(normalized));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOpenChange]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div className="fixed inset-0 z-[90] bg-black/55 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => onOpenChange(false)}>
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="mx-auto mt-20 max-w-2xl rounded-lg border border-white/10 bg-[#0b121a] p-4 shadow-2xl"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <Search size={18} className="text-primary" />
              <Input autoFocus placeholder="Search pages, projects, or tech" value={query} onChange={(event) => setQuery(event.target.value)} />
            </div>
            <div className="mt-4 max-h-[55vh] overflow-auto">
              <p className="px-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Pages</p>
              <div className="mt-2 grid gap-1">
                {filteredPages.map((page) => (
                  <Link key={page.href} to={page.href} onClick={() => onOpenChange(false)} className="rounded-md px-3 py-2 text-sm hover:bg-white/[0.06]">
                    {page.label}
                  </Link>
                ))}
              </div>
              <p className="mt-5 px-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Proof points</p>
              <div className="mt-2 grid gap-1">
                {filteredProjects.map((project) => (
                  <a key={project.title} href={project.live ?? project.github} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-white/[0.06]">
                    <span>{project.title}</span>
                    <ExternalLink size={15} />
                  </a>
                ))}
                <a href={profile.resume} download className="flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-white/[0.06]">
                  <span>Download resume</span>
                  <Download size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
