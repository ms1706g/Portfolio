import { motion } from "framer-motion";
import { ArrowRight, Download, ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { profile, projects, roleSignals, stats } from "../data/profile";
import { ProjectCard } from "../components/ProjectCard";
import { Badge, Card } from "../components/ui";

const roles = ["Software Engineering", "Data Analytics", "Business Analytics", "Machine Learning"];

export default function Home() {
  return (
    <>
      <section className="hero-shell">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-24">
          <div className="relative z-10">
            <Badge>Open to internships</Badge>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight text-foreground sm:text-6xl">
              {profile.name}
              <span className="block text-primary">builds analytics products recruiters can verify.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{profile.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {roles.map((role) => (
                <Badge key={role}>{role}</Badge>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="button-primary" href={profile.resume} download>
                <Download size={17} />
                Download Resume
              </a>
              <Link className="button-outline" to="/projects">
                <ArrowRight size={17} />
                View Projects
              </Link>
              <a className="button-outline" href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} />
                GitHub
              </a>
            </div>
          </div>
          <motion.div className="relative z-10" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Recruiter snapshot</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-md border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-md border border-white/10 bg-[#071018] p-4">
                <p className="text-sm text-muted-foreground">Current role</p>
                <p className="mt-1 font-semibold">AI Engineer Intern at Floin AI</p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">Python data preparation, AI/ML feature evaluation, debugging, and documentation for Terminus and Sentinel.</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
      <section className="section">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {roleSignals.map((signal) => (
            <Card key={signal.title}>
              <signal.icon size={22} className="text-primary" />
              <h2 className="mt-4 text-lg font-semibold">{signal.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{signal.text}</p>
            </Card>
          ))}
        </div>
      </section>
      <section className="section pt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Selected work</p>
              <h2 className="mt-3 text-3xl font-bold">Live demos and repositories</h2>
            </div>
            <Link className="button-outline" to="/projects">
              All Projects
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Card className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-primary">Fast verification</p>
              <h2 className="mt-2 text-2xl font-bold">Every project has direct proof.</h2>
              <p className="mt-2 text-muted-foreground">Recruiters can open demos, inspect GitHub repositories, and download the resume in one click.</p>
            </div>
            <a className="button-primary" href={projects[0].live} target="_blank" rel="noreferrer">
              <ExternalLink size={16} />
              Open strongest demo
            </a>
          </Card>
        </div>
      </section>
    </>
  );
}
