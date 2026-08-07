import { Download, ExternalLink } from "lucide-react";
import { profile } from "../data/profile";
import { Card, SectionHeading } from "../components/ui";

export default function Resume() {
  return (
    <section className="section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Resume" title="Download or review the source resume" text="The portfolio is populated from this resume and keeps recruiter actions one click away." />
        <div className="mb-5 flex flex-wrap justify-center gap-3">
          <a className="button-primary" href={profile.resume} download>
            <Download size={16} />
            Download Resume
          </a>
          <a className="button-outline" href={profile.resume} target="_blank" rel="noreferrer">
            <ExternalLink size={16} />
            Open PDF
          </a>
        </div>
        <Card className="overflow-hidden p-2">
          <object data={profile.resume} type="application/pdf" className="h-[78vh] w-full rounded-md">
            <div className="p-6 text-center text-muted-foreground">
              PDF preview is unavailable in this browser. Use the download button above.
            </div>
          </object>
        </Card>
      </div>
    </section>
  );
}
