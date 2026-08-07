import { certifications, education, experiences, profile } from "../data/profile";
import { Badge, Card, SectionHeading } from "../components/ui";

export default function About() {
  return (
    <section className="section">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="A CSE student focused on practical analytics systems"
          text="Manan works at the intersection of software, analytics, automation, and business problem-solving. His resume shows a clear pattern: take raw operational or product data, clean it, model it, and ship interfaces that make decisions easier."
        />
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <h2 className="text-xl font-semibold">Professional story</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              {profile.name} is pursuing Computer Science and Engineering at IIIT Kota while building recruiter-verifiable analytics products with SQL, Python, SQLite, Power BI, Streamlit, and Pandas. His projects emphasize measurable impact: delivery cost intelligence across 60K+ orders, pricing experimentation across 40K visitor sessions, and product growth analytics across a 900-user behavioral dataset.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              His internship experience adds production context through Python-based data preparation, AI/ML feature evaluation, workflow debugging, and technical documentation for internal AI initiatives.
            </p>
          </Card>
          <div className="grid gap-5">
            {education.map((item) => (
              <Card key={item.school}>
                <item.icon size={24} className="text-primary" />
                <h2 className="mt-4 text-lg font-semibold">{item.school}</h2>
                <p className="mt-2 text-muted-foreground">{item.degree}</p>
                <Badge className="mt-4">{item.period}</Badge>
              </Card>
            ))}
            <Card>
              <h2 className="text-lg font-semibold">Certification</h2>
              {certifications.map((cert) => (
                <a key={cert.title} href={cert.href} target="_blank" rel="noreferrer" className="mt-4 block rounded-md border border-white/10 p-4 transition hover:border-primary/40">
                  <p className="font-semibold">{cert.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}, {cert.year}</p>
                </a>
              ))}
            </Card>
          </div>
        </div>
        <Card className="mt-5">
          <h2 className="text-xl font-semibold">Career goals</h2>
          <p className="mt-4 leading-8 text-muted-foreground">
            Internship target roles: Software Engineering, Data Analytics, Business Analytics, and Machine Learning. The strongest fit is for teams that value SQL/Python problem-solving, dashboard storytelling, automation, experimental thinking, and clear technical documentation.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {experiences.map((experience) => (
              <Badge key={experience.title}>{experience.type}: {experience.title}</Badge>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
