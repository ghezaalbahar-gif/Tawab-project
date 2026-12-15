import { ArrowUpRight, Briefcase, Globe2, GraduationCap, Mail, MapPin, Target } from 'lucide-react';
import { contact, goals, profile, requestHref } from '@/lib/profile';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { SpotlightCard } from '@/components/spotlight-card';
import { Magnetic } from '@/components/motion';

const goalFocus = [
  'Power system stability',
  'Renewable integration',
  'Advanced power electronics',
  'Microgrid optimization',
];

const chapterStyles = [
  { icon: GraduationCap, tone: 'border-primary/25 bg-primary/10 text-primary', bar: 'bg-primary/50' },
  { icon: Briefcase, tone: 'border-primary/25 bg-primary/10 text-primary', bar: 'bg-primary/50' },
  { icon: Globe2, tone: 'border-primary/25 bg-primary/10 text-primary', bar: 'bg-primary/50' },
];

const goalChapters = goals.slice(1).map((chapter, index) => ({
  ...chapter,
  ...chapterStyles[index],
}));

export function Goals() {
  return (
    <section id="goals" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-24 size-[34rem] -translate-x-1/2 rounded-full bg-success/[0.06] blur-3xl" />
      </div>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="// goals"
          title="Goals"
          description="A research-driven plan for the next stage: advanced power-system expertise, resilient infrastructure, and knowledge transfer."
        />

        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-success/12 via-card to-card p-7 md:p-10">
            <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-40" />
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-28 size-72 rounded-full bg-success/10 blur-3xl"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl border border-success/25 bg-success/10 text-success">
                    <Target className="size-5" aria-hidden="true" />
                  </span>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-success">// objective</p>
                </div>
                <h3 className="mt-6 max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-[2.75rem] md:leading-[1.1]">
                  A reliable, interconnected, and sustainable{' '}
                  <span className="text-success">electricity infrastructure</span> for Afghanistan.
                </h3>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/50 p-5 backdrop-blur">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Intended focus
                </p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {goalFocus.map((item, i) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-foreground/90">
                      <span className="font-mono text-[10px] text-success/80">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true" className="h-px flex-1 bg-border" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-5">
          <figure className="relative overflow-hidden rounded-[1.75rem] border border-border bg-card p-7 md:p-10">
            <span
              aria-hidden="true"
              className="absolute -left-3 -top-8 select-none font-serif text-[9rem] leading-none text-success/10"
            >
              &ldquo;
            </span>
            <blockquote className="relative max-w-4xl text-pretty text-lg leading-relaxed text-foreground md:text-2xl md:leading-relaxed">
              {goals[0].paragraphs[0]}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              <MapPin className="size-3.5" aria-hidden="true" />
              {profile.location}
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {goalChapters.map((chapter, i) => {
            const Icon = chapter.icon;
            return (
              <Reveal key={chapter.title} delay={i * 90} className="h-full">
                <SpotlightCard className="relative flex h-full flex-col gap-4 overflow-hidden p-6">
                  <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-0.5 ${chapter.bar}`} />
                  <div className="flex items-start gap-3">
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${chapter.tone}`}
                    >
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <h4 className="text-balance text-lg font-semibold leading-snug">{chapter.title}</h4>
                  </div>
                    <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                      {chapter.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <SpotlightCard tilt={false} className="overflow-hidden p-8 md:p-14">
            <div aria-hidden="true" className="absolute -right-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr]">
              <div className="flex flex-col gap-6">
                <p className="font-mono text-sm text-primary">// contact and CV</p>
                <h2 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
                  Let&apos;s build <span className="text-gradient">resilient power</span> together.
                </h2>
                <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                  Open to research collaboration, power-system engineering roles, and conversations about renewable integration,
                  storage, and grid reliability.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Magnetic>
                    <a
                      href={profile.cvFile ?? requestHref('CV request — Ahmad Tawab Faqiri')}
                      {...(profile.cvFile ? { download: true } : {})}
                      className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_8px_30px_-6px] shadow-primary/50 transition-transform hover:-translate-y-0.5"
                    >
                      Request CV
                      <ArrowUpRight
                        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </Magnetic>
                  <a
                    href={`mailto:${contact.emails[0]}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-muted"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    Email me
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-8">
                <div>
                  <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Email</h3>
                  <ul className="flex flex-col gap-2">
                    {contact.emails.map((email) => (
                      <li key={email}>
                        <a href={`mailto:${email}`} className="break-all text-lg hover:text-primary">
                          {email}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Profiles</h3>
                  <ul className="flex flex-col divide-y divide-border border-y border-border">
                    {contact.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-4 py-3"
                        >
                          <span className="font-medium">{link.label}</span>
                          <span className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-primary">
                            {link.value ?? ''}
                            <ArrowUpRight className="size-4" aria-hidden="true" />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
