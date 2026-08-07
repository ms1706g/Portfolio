import { skills } from "../data/profile";
import { Card, SectionHeading } from "../components/ui";

export default function Skills() {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Skills" title="Technical strengths by hiring signal" text="Grouped for Software Engineering, Data Analytics, Business Analytics, and Machine Learning recruiters." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <Card key={skill.group} className="h-full">
              <skill.icon size={24} className="text-primary" />
              <h2 className="mt-4 text-lg font-semibold">{skill.group}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span key={item} className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-muted-foreground">
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
