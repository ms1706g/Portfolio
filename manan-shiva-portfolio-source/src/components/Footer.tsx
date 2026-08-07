import { profile, socialLinks } from "../data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>Copyright {new Date().getFullYear()} {profile.name}. Built with React.</p>
        <div className="flex items-center gap-2">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="icon-button" aria-label={link.label}>
              <link.icon size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
