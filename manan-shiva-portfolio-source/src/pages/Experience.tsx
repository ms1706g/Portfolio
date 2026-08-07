import { experiences } from "../data/profile";
import { Card, SectionHeading } from "../components/ui";

export default function Experience() {
  return (
    <section className="section">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Experience" title="Internship and leadership timeline" text="Work that combines technical implementation, analytics thinking, documentation, and measurable stakeholder outcomes." />
        <div className="relative border-l border-white/10 pl-6">
          {experiences.map((experience) => (
            <div key={experience.title} className="relative mb-8">
              <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-primary" />
              <Card>
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">{experience.type}</p>
                    <h2 className="mt-2 text-2xl font-bold">{experience.title}</h2>
                    <p className="mt-1 text-muted-foreground">{experience.organization} - {experience.location}</p>
                  </div>
                  <p className="rounded-md border border-white/10 px-3 py-2 text-sm text-muted-foreground">{experience.period}</p>
                </div>
                <ul className="mt-5 space-y-3 text-muted-foreground">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet} className="leading-7">{bullet}</li>
                  ))}
                </ul>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
