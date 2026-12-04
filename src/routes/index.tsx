import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  FileDown,
  Copy,
  Check,
  Star,
  GitFork,
  BookOpen,
  Briefcase,
  Code2,
} from "lucide-react";
import {
  PROFILE,
  EDUCATION,
  EXPERIENCE,
  PUBLICATIONS,
  PROJECTS,
  SKILLS,
  ACHIEVEMENTS,
  type Project,
  type ProjectCategory,
} from "@/lib/portfolio-data";
import {
  useLeetCode,
  useCodeforces,
  useGithub,
  useGithubRepos,
} from "@/lib/live-stats";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "stack", label: "Stack" },
  { id: "cp", label: "Competitive" },
  { id: "contact", label: "Contact" },
];

function Portfolio() {
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased">
      <BackgroundGlow />
      <Nav />
      <main className="mx-auto max-w-5xl px-6 pt-28 pb-24 sm:px-8">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Research />
        <TechStack />
        <Competitive />
        <Achievements />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- Background ---------- */
function BackgroundGlow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "radial-gradient(circle, var(--primary), transparent 60%)" }}
      />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at top, black 30%, transparent 70%)",
        }}
      />
    </div>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  const [active, setActive] = useState<string>("about");
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 flex max-w-5xl items-center justify-between rounded-full border border-border/70 bg-background/60 px-4 py-2 backdrop-blur-xl sm:px-5">
        <a href="#top" className="flex items-center gap-2 text-sm font-medium tracking-tight">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-primary/15 font-mono text-[10px] text-primary">
            PJ
          </span>
          <span className="hidden sm:inline">Pankaj Jangid</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                active === n.id
                  ? "bg-primary/12 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={PROFILE.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-secondary/60 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
        >
          Resume <ArrowUpRight size={12} />
        </a>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const reduce = useReducedMotion();
  const fadeUp = {
    initial: { opacity: 0, y: reduce ? 0 : 8 },
    animate: { opacity: 1, y: 0 },
  };
  const leet = useLeetCode();
  const gh = useGithub();

  return (
    <section id="top" className="scroll-mt-28">
      <motion.div {...fadeUp} transition={{ duration: 0.4 }}>
        <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/60 px-3 py-1 text-xs text-muted-foreground">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Available for 2027 Full-Time Software Engineering Roles &amp; Internships
        </span>
      </motion.div>

      <motion.h1
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
      >
        {PROFILE.name}
      </motion.h1>
      <motion.p
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-2 text-lg text-muted-foreground"
      >
        {PROFILE.role} · CSE @ IIIT Ranchi
      </motion.p>
      <motion.p
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground"
      >
        {PROFILE.tagline}
      </motion.p>

      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-8 flex flex-wrap items-center gap-3"
      >
        <a
          href="#projects"
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          View projects <ArrowUpRight size={14} />
        </a>
        <a
          href={PROFILE.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-surface/60 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-elevated"
        >
          <FileDown size={14} /> Download resume
        </a>
      </motion.div>

      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <MetricCard label="CGPA" value={EDUCATION.cgpa} sub="/ 10.0" />
        <MetricCard
          label="LeetCode"
          value={leet.data?.rating ? String(leet.data.rating) : "2086"}
          sub={leet.isLoading ? "loading…" : "peak · Knight"}
        />
        <MetricCard label="Problems solved" value="1,300+" sub="LC · CC · CF" />
        <MetricCard
          label="GitHub"
          value={gh.data?.repos ? String(gh.data.repos) : "—"}
          sub="public repos"
        />
      </div>
    </section>
  );
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-border/70 bg-surface/50 p-4">
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 flex items-baseline gap-1.5">
        <div className="font-mono text-2xl font-semibold text-foreground">{value}</div>
        {sub && <div className="text-xs text-muted-foreground">{sub}</div>}
      </div>
    </div>
  );
}

/* ---------- Section wrapper ---------- */
function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-28 scroll-mt-24">
      <div className="mb-8 flex items-baseline justify-between border-b border-border/60 pb-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-primary">{eyebrow}</div>
          <h2 className="mt-1 text-xl font-semibold tracking-tight">{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <Section id="about" eyebrow="01 / About" title="Engineering mindset">
      <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
        I build reliable backends and full-stack platforms that hold up under load — from reverse
        proxies and online judges to semantic AI search and in-engine analytics. Alongside
        interning at Amdox Technologies and publishing LLM prompting research at ICIIS 2026, I
        serve as a TAP Coordinator at IIIT Ranchi and compete regularly in algorithmic contests.
      </p>
      <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
        <div className="rounded-xl border border-border/70 bg-surface/50 p-4">
          <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">Education</dt>
          <dd className="mt-1 font-medium">{EDUCATION.school}</dd>
          <dd className="mt-0.5 text-xs text-muted-foreground">
            {EDUCATION.degree} · {EDUCATION.period}
          </dd>
        </div>
        <div className="rounded-xl border border-border/70 bg-surface/50 p-4">
          <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">Focus</dt>
          <dd className="mt-1 font-medium">Systems, Full-Stack &amp; AI</dd>
          <dd className="mt-0.5 text-xs text-muted-foreground">
            Node.js · React · Postgres · Redis · Docker
          </dd>
        </div>
        <div className="rounded-xl border border-border/70 bg-surface/50 p-4">
          <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">Leadership</dt>
          <dd className="mt-1 font-medium">TAP Coordinator, IIIT Ranchi</dd>
          <dd className="mt-0.5 text-xs text-muted-foreground">
            Campus drives &amp; recruiter coordination
          </dd>
        </div>
      </dl>
    </Section>
  );
}

/* ---------- Experience ---------- */
function Experience() {
  return (
    <Section id="experience" eyebrow="02 / Experience" title="Where I've worked">
      <div className="grid gap-4">
        {EXPERIENCE.map((exp) => (
          <motion.article
            key={`${exp.company}-${exp.role}`}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-border/70 bg-surface/40 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-lg border border-border/70 bg-surface text-primary">
                  <Briefcase size={15} />
                </div>
                <div>
                  <h3 className="text-base font-semibold tracking-tight">{exp.role}</h3>
                  <p className="text-xs text-muted-foreground">{exp.company}</p>
                </div>
              </div>
              <span className="rounded-full border border-border/70 bg-background/40 px-3 py-1 font-mono text-[11px] text-muted-foreground">
                {exp.period}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 sm:max-w-md">
              {exp.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-border/60 bg-background/40 px-3 py-2"
                >
                  <div className="font-mono text-sm font-semibold text-foreground">{m.value}</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {exp.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
              {exp.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-border/60 bg-background/30 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Projects ---------- */
const PROJECT_FILTERS: ("All" | ProjectCategory)[] = ["All", "Systems", "AI & ML", "Full-Stack"];

function Projects() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const visible =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <Section id="projects" eyebrow="03 / Projects" title="Selected work">
      <div className="mb-5 flex flex-wrap gap-1.5">
        {PROJECT_FILTERS.map((f) => {
          const count =
            f === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === f).length;
          const active = filter === f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                active
                  ? "border-primary/40 bg-primary/12 text-primary"
                  : "border-border/70 bg-surface/40 text-muted-foreground hover:text-foreground"
              }`}
            >
              {f} <span className="ml-1 font-mono text-[10px] opacity-75">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4 }}
      className="group rounded-2xl border border-border/70 bg-surface/40 p-5 transition-colors hover:border-border sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg border border-border/70 bg-surface font-mono text-xs text-primary">
              {project.name[0]}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-semibold tracking-tight">{project.name}</h3>
                {project.featured && (
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary">
                    Featured
                  </span>
                )}
                <span className="rounded-full border border-border/60 bg-background/40 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  {project.category}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{project.tagline}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} GitHub`}
            className="inline-flex items-center gap-1 rounded-md border border-border/70 px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github size={13} /> Code
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-surface/60 px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-surface-elevated"
            >
              Live <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-4 grid grid-cols-3 gap-2 sm:max-w-md">
        {project.metrics.map((m) => (
          <div key={m.label} className="rounded-lg border border-border/60 bg-background/40 px-3 py-2">
            <div className="font-mono text-sm font-semibold text-foreground">{m.value}</div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-md border border-border/60 bg-background/30 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
          >
            {s}
          </span>
        ))}
      </div>

      <button
        onClick={() => setOpen((v) => !v)}
        className="mt-4 text-xs font-medium text-primary hover:opacity-80"
      >
        {open ? "Hide architecture ↑" : "View architecture ↓"}
      </button>
      {open && (
        <motion.ul
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.25 }}
          className="mt-3 space-y-2 border-t border-border/60 pt-3 text-sm text-muted-foreground"
        >
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
              <span>{h}</span>
            </li>
          ))}
        </motion.ul>
      )}
    </motion.article>
  );
}

/* ---------- Research ---------- */
function Research() {
  return (
    <Section id="research" eyebrow="04 / Research" title="Publications">
      <div className="grid gap-4">
        {PUBLICATIONS.map((pub) => (
          <motion.article
            key={pub.title}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-border/70 bg-surface/40 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border/70 bg-surface text-primary">
                  <BookOpen size={15} />
                </div>
                <div>
                  <h3 className="text-base font-semibold tracking-tight">{pub.title}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Empirical study on causal LLM prompt repetition &amp; token efficiency
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] text-primary">
                {pub.venue}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 sm:max-w-md">
              {pub.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-border/60 bg-background/40 px-3 py-2"
                >
                  <div className="font-mono text-sm font-semibold text-foreground">{m.value}</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <ul className="mt-4 space-y-2 border-t border-border/60 pt-4 text-sm text-muted-foreground">
              {pub.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Stack ---------- */
function TechStack() {
  return (
    <Section id="stack" eyebrow="05 / Stack" title="Technical skills">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((s) => (
          <div key={s.category} className="rounded-xl border border-border/70 bg-surface/50 p-4">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              {s.category}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {s.items.map((i) => (
                <span
                  key={i}
                  className="rounded-md border border-border/60 bg-background/40 px-2 py-0.5 font-mono text-[11px] text-foreground/85"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Competitive ---------- */
function Competitive() {
  const leet = useLeetCode();
  const cf = useCodeforces();
  const repos = useGithubRepos();

  return (
    <Section id="cp" eyebrow="06 / Competitive" title="Live ratings & activity">
      <div className="grid gap-3 md:grid-cols-3">
        <StatCard
          title="LeetCode"
          handle={PROFILE.leetcode}
          href="https://leetcode.com/u/SherapInShadow"
          rows={[
            { k: "Peak rating", v: leet.data?.rating ? Math.max(leet.data.rating, 2086) : 2086 },
            { k: "Solved", v: leet.data?.solved ?? "700+" },
            { k: "Badge", v: "Knight (Top 1.65%)" },
          ]}
          loading={leet.isLoading}
        />
        <StatCard
          title="Codeforces"
          handle={PROFILE.codeforces}
          href="https://codeforces.com/profile/Hunterx15"
          rows={[
            { k: "Rating", v: cf.data?.rating ?? "—" },
            { k: "Max", v: cf.data?.maxRating ? Math.max(cf.data.maxRating, 1566) : 1566 },
            { k: "Rank", v: cf.data?.rank ?? "Specialist" },
          ]}
          loading={cf.isLoading}
        />
        <StatCard
          title="CodeChef"
          handle={PROFILE.codechef}
          href="https://www.codechef.com/users/sherapinshadow"
          rows={[
            { k: "Stars", v: "4★" },
            { k: "Peak rating", v: 1814 },
            { k: "Best rank", v: "98" },
          ]}
        />
      </div>

      <div className="mt-6 rounded-xl border border-border/70 bg-surface/40 p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-sm font-medium">Recent GitHub activity</div>
            <div className="text-xs text-muted-foreground">
              Top public repositories, live from GitHub API
            </div>
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs text-primary hover:opacity-80"
          >
            @{PROFILE.github} <ArrowUpRight size={12} />
          </a>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {(repos.data ?? []).map((r) => (
            <a
              key={r.name}
              href={r.html_url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-lg border border-border/60 bg-background/30 p-3 transition-colors hover:border-border"
            >
              <div className="flex items-center justify-between">
                <div className="font-mono text-sm text-foreground">{r.name}</div>
                <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Star size={11} />
                    {r.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork size={11} />
                    {r.forks_count}
                  </span>
                </div>
              </div>
              {r.description && (
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{r.description}</p>
              )}
              {r.language && (
                <div className="mt-2 font-mono text-[10px] uppercase tracking-wider text-primary/80">
                  {r.language}
                </div>
              )}
            </a>
          ))}
          {repos.isLoading &&
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-16 animate-pulse rounded-lg border border-border/60 bg-background/20"
              />
            ))}
        </div>
        <div className="mt-4 text-xs text-muted-foreground">
          Full aggregated profile on{" "}
          <a
            href={PROFILE.codolio}
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:opacity-80"
          >
            Codolio ↗
          </a>
        </div>
      </div>
    </Section>
  );
}

function StatCard({
  title,
  handle,
  href,
  rows,
  loading,
}: {
  title: string;
  handle: string;
  href: string;
  rows: { k: string; v: string | number }[];
  loading?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group block rounded-xl border border-border/70 bg-surface/50 p-4 transition-colors hover:border-border"
    >
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium">{title}</div>
        <ArrowUpRight size={14} className="text-muted-foreground group-hover:text-foreground" />
      </div>
      <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">@{handle}</div>
      <div className="mt-4 space-y-2">
        {rows.map((r) => (
          <div
            key={r.k}
            className="flex items-center justify-between border-t border-border/50 pt-2 text-sm first:border-0 first:pt-0"
          >
            <span className="text-xs text-muted-foreground">{r.k}</span>
            <span className="font-mono font-medium text-foreground">
              {loading ? <span className="text-muted-foreground">…</span> : r.v}
            </span>
          </div>
        ))}
      </div>
    </a>
  );
}

/* ---------- Achievements ---------- */
function Achievements() {
  return (
    <Section id="achievements" eyebrow="07 / Achievements & Leadership" title="Notable milestones">
      <ul className="grid gap-2 sm:grid-cols-2">
        {ACHIEVEMENTS.map((a) => (
          <li
            key={a}
            className="rounded-lg border border-border/60 bg-surface/40 p-3 text-sm text-muted-foreground"
          >
            <span className="mr-2 font-mono text-primary">→</span>
            {a}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- Resume ---------- */
function Resume() {
  return (
    <Section id="resume" eyebrow="08 / Resume" title="Full CV & details">
      <div className="rounded-2xl border border-border/70 bg-surface/40 p-6">
        <p className="max-w-xl text-sm text-muted-foreground">
          LaTeX resume covering education at IIIT Ranchi, internship at Amdox Technologies,
          distributed systems &amp; AI projects, ICIIS 2026 research, and competitive programming.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            <FileDown size={14} /> Download PDF
          </a>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-surface/60 px-3.5 py-2 text-sm hover:bg-surface-elevated"
          >
            Preview <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </Section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  return (
    <Section id="contact" eyebrow="09 / Contact" title="Get in touch">
      <div className="grid gap-3 sm:grid-cols-2">
        <ContactRow
          icon={<Mail size={14} />}
          label="Email"
          value={PROFILE.email}
          href={`mailto:${PROFILE.email}`}
          copy
        />
        <ContactRow
          icon={<Phone size={14} />}
          label="Phone"
          value={PROFILE.phone}
          href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
          copy
        />
        <ContactRow
          icon={<Linkedin size={14} />}
          label="LinkedIn"
          value="linkedin.com/in/pankaj2005"
          href={PROFILE.linkedin}
        />
        <ContactRow
          icon={<Github size={14} />}
          label="GitHub"
          value={`github.com/${PROFILE.github}`}
          href={PROFILE.githubUrl}
        />
        <ContactRow
          icon={<Code2 size={14} />}
          label="Coding Profiles"
          value="codolio.com/profile/hunterx_15"
          href={PROFILE.codolio}
        />
        <ContactRow
          icon={<FileDown size={14} />}
          label="Resume"
          value="Google Drive PDF"
          href={PROFILE.resumeUrl}
        />
      </div>
    </Section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  copy,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  copy?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between rounded-xl border border-border/70 bg-surface/50 px-4 py-3">
      <a href={href} target="_blank" rel="noreferrer" className="flex min-w-0 items-center gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border/60 bg-background/40 text-muted-foreground">
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">
            {label}
          </span>
          <span className="block truncate font-mono text-sm text-foreground">{value}</span>
        </span>
      </a>
      {copy && (
        <button
          onClick={() => {
            navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          aria-label={`Copy ${label}`}
          className="ml-2 shrink-0 rounded-md border border-border/60 p-1.5 text-muted-foreground hover:text-foreground"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
        </button>
      )}
    </div>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-6 py-6 text-xs text-muted-foreground sm:px-8">
        <div>© {new Date().getFullYear()} Pankaj Jangid</div>
        <div className="font-mono">
          Last updated{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </div>
      </div>
    </footer>
  );
}
