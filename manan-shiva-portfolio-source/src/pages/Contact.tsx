import { useState } from "react";
import { Check, Copy, Mail, Phone } from "lucide-react";
import { profile, socialLinks } from "../data/profile";
import { copyToClipboard } from "../lib/utils";
import { Button, Card, SectionHeading } from "../components/ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    await copyToClipboard(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section className="section">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Contact" title="Ready for internship conversations" text="Email, LinkedIn, GitHub, and resume access are intentionally direct so recruiters can act quickly." />
        <Card className="grid gap-5 sm:grid-cols-2">
          <a href={`mailto:${profile.email}`} className="rounded-md border border-white/10 p-5 transition hover:border-primary/40">
            <Mail className="text-primary" size={23} />
            <p className="mt-4 font-semibold">Email</p>
            <p className="mt-1 break-all text-sm text-muted-foreground">{profile.email}</p>
          </a>
          <div className="rounded-md border border-white/10 p-5">
            <Phone className="text-primary" size={23} />
            <p className="mt-4 font-semibold">Phone</p>
            <p className="mt-1 text-sm text-muted-foreground">{profile.phone}</p>
          </div>
          {socialLinks.slice(1).map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="rounded-md border border-white/10 p-5 transition hover:border-primary/40">
              <link.icon className="text-primary" size={23} />
              <p className="mt-4 font-semibold">{link.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">Open profile</p>
            </a>
          ))}
        </Card>
        <div className="mt-5 flex justify-center">
          <Button onClick={onCopy}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Email copied" : "Copy email"}
          </Button>
        </div>
      </div>
    </section>
  );
}
