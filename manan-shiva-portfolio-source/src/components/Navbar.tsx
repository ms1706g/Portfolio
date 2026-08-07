import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Command, Download, Github, Linkedin, Menu, X } from "lucide-react";
import { profile } from "../data/profile";
import { Button } from "./ui";
import { cn } from "../lib/utils";

const navItems = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ onOpenCommand }: { onOpenCommand: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/78 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <Link to="/" className="flex items-center gap-3 font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-slate-950">MS</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "relative rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground",
                  isActive && "text-foreground after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:bg-primary",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <Button variant="ghost" aria-label="Open command palette" onClick={onOpenCommand} className="h-10 w-10 p-0">
            <Command size={18} />
          </Button>
          <a className="icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a className="icon-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a className="button-primary" href={profile.resume} download>
            <Download size={16} />
            Resume
          </a>
        </div>
        <button className="icon-button lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
          <Menu size={20} />
        </button>
      </nav>
      {open ? (
        <div className="fixed inset-0 z-[80] bg-background/95 p-4 backdrop-blur-xl lg:hidden">
          <div className="flex items-center justify-between">
            <Link to="/" className="font-bold" onClick={() => setOpen(false)}>
              {profile.name}
            </Link>
            <button className="icon-button" aria-label="Close menu" onClick={() => setOpen(false)}>
              <X size={20} />
            </button>
          </div>
          <div className="mt-8 grid gap-2">
            {navItems.map((item) => (
              <Link key={item.href} to={item.href} onClick={() => setOpen(false)} className="rounded-md border border-white/10 p-4 text-lg">
                {item.label}
              </Link>
            ))}
            <a className="button-primary mt-3" href={profile.resume} download>
              <Download size={16} />
              Download Resume
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
