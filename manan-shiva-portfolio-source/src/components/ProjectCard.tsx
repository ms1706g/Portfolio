import { useState } from "react";
import type { ComponentType } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { Badge, Button, Card } from "./ui";

type Project = {
  title: string;
  category: string;
  description: string;
  tech: string[];
  metrics: string[];
  achievements: string[];
  live?: string;
  github: string;
  icon: ComponentType<{ size?: number; className?: string }>;
};

export function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const Icon = project.icon;

  return (
    <>
      <Card className="group flex h-full flex-col overflow-hidden p-0">
        <div className="dashboard-visual">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{project.category}</p>
              <p className="mt-1 font-semibold text-foreground">{project.title}</p>
            </div>
            <Icon size={22} className="text-primary" />
          </div>
          <div className="mt-5 grid grid-cols-4 items-end gap-2">
            {[42, 68, 54, 84].map((height, index) => (
              <span key={height} className="rounded-t bg-primary/70" style={{ height: `${height + index * 2}px` }} />
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap gap-2">
            {project.metrics.map((metric) => (
              <Badge key={metric}>{metric}</Badge>
            ))}
          </div>
          <p className="mt-4 flex-1 leading-7 text-muted-foreground">{project.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.slice(0, 5).map((tech) => (
              <span key={tech} className="text-xs text-muted-foreground">
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.live ? (
              <a className="button-primary" href={project.live} target="_blank" rel="noreferrer">
                <ExternalLink size={16} />
                Live Demo
              </a>
            ) : null}
            <a className="button-outline" href={project.github} target="_blank" rel="noreferrer">
              <Github size={16} />
              GitHub
            </a>
            <Button variant="ghost" onClick={() => setOpen(true)}>
              Details
            </Button>
          </div>
        </div>
      </Card>
      <AnimatePresence>
        {open ? (
          <motion.div className="fixed inset-0 z-[85] bg-black/60 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setOpen(false)}>
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${project.title} details`}
              className="mx-auto mt-12 max-w-3xl rounded-lg border border-white/10 bg-[#0b121a] p-6 shadow-2xl"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-primary">{project.category}</p>
                  <h3 className="mt-2 text-2xl font-bold">{project.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{project.description}</p>
                </div>
                <button className="icon-button shrink-0" aria-label="Close project details" onClick={() => setOpen(false)}>
                  <X size={18} />
                </button>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="font-semibold">Impact</h4>
                  <ul className="mt-3 space-y-3 text-sm leading-6 text-muted-foreground">
                    {project.achievements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold">Tech stack</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.live ? (
                      <a className="button-primary" href={project.live} target="_blank" rel="noreferrer">
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    ) : null}
                    <a className="button-outline" href={project.github} target="_blank" rel="noreferrer">
                      <Github size={16} />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
