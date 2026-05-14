import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Mail, Phone, Linkedin, ArrowUpRight, Download,
  Users, Search, ClipboardCheck, BarChart3, Briefcase, GraduationCap,
  Award, Sparkles,
} from "lucide-react";
import portrait from "@/assets/kiran-portrait.jpeg";
import certRecruit from "@/assets/cert-recruitment.jpeg";
import certAnalytics from "@/assets/cert-analytics.jpeg";
import certPayroll from "@/assets/cert-payroll.jpeg";
import certExcel from "@/assets/cert-excel.jpeg";
import certInterview from "@/assets/cert-interview.jpeg";
import letterRec from "@/assets/letter-recommendation.jpeg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Kiran Thalapati — HR Professional & Talent Acquisition Specialist" },
      { name: "description", content: "Kiran Thalapati — Certified HR Professional with 3+ years in Talent Acquisition, Recruitment Operations, HR Analytics and Payroll. Based in Hyderabad." },
    ],
  }),
});

const certs = [
  { img: certRecruit, title: "Recruitment + AI Training", id: "26CFRTC15611", desc: "End-to-end recruitment lifecycle augmented with AI sourcing, boolean search, and resume parsing tools to accelerate hiring decisions." },
  { img: certAnalytics, title: "HR Analytics + AI Tools", id: "26CFATC15611", desc: "People analytics, hiring funnel metrics, attrition modelling and AI-driven dashboards for data-backed HR decisions." },
  { img: certPayroll, title: "Payroll & HR Generalist", id: "26CFGPT15611", desc: "Payroll cycles, statutory compliance (PF/ESI/PT), salary structures and full HR generalist operations." },
  { img: certExcel, title: "Advanced MS Excel + AI", id: "26CFMSE15611", desc: "Pivot tables, lookups, dashboards and AI-assisted formulas for HR reporting and recruitment trackers." },
  { img: certInterview, title: "Interview Cracking Skills", id: "26CFICS15611", desc: "Behavioural interviewing, candidate evaluation frameworks and structured assessment techniques." },
];

const expertise = [
  { icon: Search, title: "Talent Sourcing", desc: "Naukri, LinkedIn, referrals & AI-powered sourcing for IT and Non-IT mandates." },
  { icon: ClipboardCheck, title: "End-to-End Recruitment", desc: "Screening, interview coordination, offer negotiation, onboarding." },
  { icon: Users, title: "HR Operations", desc: "Documentation, attendance, engagement and employee lifecycle." },
  { icon: BarChart3, title: "HR Analytics & Payroll", desc: "Data-driven hiring metrics, payroll support and reporting." },
];

function Index() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : ""}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <a href="#top" className="font-display text-xl font-semibold tracking-tight">
            Kiran<span className="text-gold">.</span>
          </a>
          <nav className="hidden md:flex gap-8 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition">About</a>
            <a href="#expertise" className="hover:text-foreground transition">Expertise</a>
            <a href="#experience" className="hover:text-foreground transition">Experience</a>
            <a href="#certifications" className="hover:text-foreground transition">Credentials</a>
            <a href="#contact" className="hover:text-foreground transition">Contact</a>
          </nav>
          <a href="/Kiran_Thalapati_Resume.pdf" download className="inline-flex items-center gap-2 text-sm bg-primary text-primary-foreground px-4 py-2 rounded-sm hover:bg-primary/90 transition">
            Resume <Download className="size-3.5" />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative pt-28 pb-20 md:pt-36 md:pb-28 px-6 md:px-10 overflow-hidden">
        <div className="blob bg-gold/40 size-72 top-10 -left-10" />
        <div className="blob bg-primary/30 size-96 -bottom-20 right-0" style={{ animationDelay: "-6s" }} />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-12 md:mb-16 fade-up">
            <h1 className="font-display font-light leading-[0.9] text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              <span className="welcome-shine">Welcome</span>{" "}
              <span className="italic">to my Portfolio</span>
              <span className="text-gold">.</span>
            </h1>
          </div>
          <div className="grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7 fade-up">
            <div className="flex items-center gap-3 mb-8 text-sm text-muted-foreground">
              <span className="size-2 rounded-full bg-gold animate-pulse" />
              Open to new opportunities · Hyderabad, India
            </div>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] font-light">
              Kiran<br />
              <span className="italic font-normal">Thalapati</span>
              <span className="text-gold">.</span>
            </h1>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              HR Professional & Talent Acquisition Specialist. I help companies build the teams that build their future — with{" "}
              <span className="text-foreground font-medium">3+ years</span> of end-to-end recruitment across IT and Non-IT mandates.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-sm hover:bg-primary/90 transition group">
                Get in touch
                <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </a>
              <a href="#experience" className="inline-flex items-center gap-2 border border-foreground/20 px-6 py-3 rounded-sm hover:bg-foreground/5 transition">
                View experience
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <a href="mailto:thalapati4kiran@gmail.com" className="inline-flex items-center gap-2 hover:text-foreground transition">
                <Mail className="size-4" /> thalapati4kiran@gmail.com
              </a>
              <a href="tel:+919281466280" className="inline-flex items-center gap-2 hover:text-foreground transition">
                <Phone className="size-4" /> +91 92814 66280
              </a>
              <a href="https://www.linkedin.com/in/kiran-thalapati" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-foreground transition">
                <Linkedin className="size-4" /> LinkedIn
              </a>
            </div>
          </div>
          <div className="md:col-span-5 fade-up">
            <div className="relative max-w-sm mx-auto">
              <div className="absolute -inset-3 bg-gradient-to-br from-gold/30 to-primary/20 rounded-sm -z-10" />
              <img src={portrait} alt="Kiran Thalapati portrait" className="w-full aspect-[4/5] object-cover rounded-sm grayscale-[20%] shadow-2xl" />
              <div className="absolute -bottom-6 -left-6 bg-background border border-border px-5 py-4 rounded-sm shadow-lg">
                <div className="text-3xl font-display font-semibold">3+</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Years HR</div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-border bg-primary text-primary-foreground py-6 overflow-hidden">
        <div className="flex marquee whitespace-nowrap gap-12 text-2xl md:text-3xl font-display italic">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-12 shrink-0">
              <span>Talent Acquisition</span><span className="text-gold">✦</span>
              <span>HR Operations</span><span className="text-gold">✦</span>
              <span>Recruitment + AI</span><span className="text-gold">✦</span>
              <span>HR Analytics</span><span className="text-gold">✦</span>
              <span>Payroll & Onboarding</span><span className="text-gold">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="text-sm uppercase tracking-[0.2em] text-gold mb-4">About</div>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              People-first<br /><span className="italic">recruitment</span>, powered by AI.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              I'm a Certified HR Professional based in Hyderabad with hands-on experience across <span className="text-foreground">Talent Acquisition, Recruitment Operations, HR Coordination,</span> and <span className="text-foreground">Employee Management</span>.
            </p>
            <p>
              From understanding client requirements to identifying mandatory skills, sourcing through Naukri & LinkedIn, screening, scheduling interviews, and managing onboarding — I run the full recruitment lifecycle. I'm equally comfortable with HR analytics, payroll support, and AI-powered sourcing techniques.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
              <div>
                <div className="font-display text-3xl text-foreground">100%</div>
                <div className="text-sm">Hiring targets met</div>
              </div>
              <div>
                <div className="font-display text-3xl text-foreground">IT + Non-IT</div>
                <div className="text-sm">Recruitment scope</div>
              </div>
              <div>
                <div className="font-display text-3xl text-foreground">3</div>
                <div className="text-sm">Languages spoken</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section id="expertise" className="py-24 md:py-32 px-6 md:px-10 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
            <div>
              <div className="text-sm uppercase tracking-[0.2em] text-gold mb-4">Expertise</div>
              <h2 className="font-display text-4xl md:text-5xl">What I do best.</h2>
            </div>
            <p className="max-w-md text-muted-foreground">A blend of traditional HR craft and modern AI tooling — to source faster, screen smarter, and hire better.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((e, i) => (
              <div key={i} className="group bg-background border border-border p-8 rounded-sm hover:border-gold transition-all hover:-translate-y-1">
                <div className="size-12 rounded-sm bg-primary text-primary-foreground flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-ink transition">
                  <e.icon className="size-5" />
                </div>
                <h3 className="font-display text-xl mb-2">{e.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="mt-20 grid md:grid-cols-3 gap-10">
            {[
              { h: "Recruitment", items: ["End-to-End Recruitment", "Talent Acquisition", "IT & Non-IT Hiring", "Resume Screening", "Interview Coordination", "Client Coordination"] },
              { h: "HR Operations", items: ["Employee Onboarding", "Payroll Support", "Documentation", "Attendance Management", "Engagement", "HR Analytics"] },
              { h: "Tools & Platforms", items: ["Naukri Portal", "LinkedIn Recruiter", "MS Excel (Advanced)", "Google Sheets", "ATS Tools", "AI Sourcing Tools"] },
            ].map((g, i) => (
              <div key={i}>
                <h4 className="font-display text-2xl mb-5 flex items-center gap-2">
                  <Sparkles className="size-4 text-gold" /> {g.h}
                </h4>
                <ul className="space-y-2">
                  {g.items.map((it) => (
                    <li key={it} className="text-muted-foreground border-b border-border/60 py-2 text-sm">{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-sm uppercase tracking-[0.2em] text-gold mb-4">Experience</div>
          <h2 className="font-display text-4xl md:text-5xl mb-16">A track record of <span className="italic">delivery</span>.</h2>

          <div className="space-y-12">
            {[
              {
                role: "HR Executive",
                co: "Infogine Solutions Pvt Ltd",
                date: "Nov 2025 — Present",
                bullets: [
                  "Managing end-to-end recruitment for IT and Non-IT positions; identifying mandatory skills from client requirements.",
                  "Sourcing through Naukri, LinkedIn, referrals & internal databases; conducting HR screening interviews.",
                  "Coordinating technical and managerial interview rounds; managing follow-ups on feedback and joining status.",
                  "Onboarding, employee documentation, recruitment trackers, payroll & HR administrative support.",
                ],
              },
              {
                role: "HR Recruiter",
                co: "Frontline Source",
                date: "June 2023 — Oct 2025",
                bullets: [
                  "Handled multiple IT and Non-IT recruitment requirements across diverse client portfolios.",
                  "Resume screening, profile shortlisting, preliminary HR interviews and candidate evaluations.",
                  "Scheduled interviews with technical panels and clients; maintained recruitment trackers.",
                  "Managed offer negotiation and onboarding; consistently achieved hiring targets within deadlines.",
                ],
              },
            ].map((j, i) => (
              <div key={i} className="grid md:grid-cols-12 gap-6 pb-12 border-b border-border last:border-0">
                <div className="md:col-span-3">
                  <div className="text-sm text-muted-foreground">{j.date}</div>
                  <div className="mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold">
                    <Briefcase className="size-3.5" /> Role
                  </div>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-3xl">{j.role}</h3>
                  <div className="text-lg text-muted-foreground mt-1 mb-5">{j.co}</div>
                  <ul className="space-y-3">
                    {j.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-muted-foreground">
                        <span className="text-gold mt-2 shrink-0">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="py-24 md:py-32 px-6 md:px-10 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
            <div>
              <div className="text-sm uppercase tracking-[0.2em] text-gold mb-4">Credentials</div>
              <h2 className="font-display text-4xl md:text-5xl">Certified by <span className="italic">Tareeqa</span>.</h2>
            </div>
            <p className="max-w-md opacity-80">ISO 9001:2015 certified training across the modern HR tech stack — from recruitment to analytics.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certs.map((c) => (
              <a key={c.id} href={c.img} target="_blank" rel="noreferrer" className="tilt-card group block bg-background/5 border border-primary-foreground/10 rounded-sm overflow-hidden hover:border-gold transition">
                <div className="aspect-[4/3] overflow-hidden bg-background">
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-display text-lg leading-tight">{c.title}</div>
                      <div className="text-xs opacity-70 mt-1">#{c.id}</div>
                    </div>
                    <Award className="size-5 text-gold shrink-0" />
                  </div>
                  <p className="text-sm opacity-80 mt-3 leading-relaxed">{c.desc}</p>
                </div>
              </a>
            ))}
            <a href={letterRec} target="_blank" rel="noreferrer" className="group block bg-gold text-ink rounded-sm overflow-hidden hover:opacity-90 transition">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={letterRec} alt="Letter of Recommendation" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-5 flex items-center justify-between">
                <div>
                  <div className="font-display text-lg">Letter of Recommendation</div>
                  <div className="text-xs opacity-70 mt-1">Tareeqa Global Solution</div>
                </div>
                <ArrowUpRight className="size-5" />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <div className="text-sm uppercase tracking-[0.2em] text-gold mb-4">Education</div>
            <h2 className="font-display text-4xl md:text-5xl">Foundations.</h2>
          </div>
          <div className="md:col-span-8 space-y-1">
            {[
              { d: "Bachelor of Arts (BA)", y: "2023", g: "7.3 CGPA" },
              { d: "Intermediate — MPA", y: "2020", g: "7.3 CGPA" },
              { d: "SSC (Class X)", y: "2018", g: "9.3 CGPA" },
            ].map((e) => (
              <div key={e.d} className="grid grid-cols-12 items-center py-6 border-b border-border">
                <GraduationCap className="size-5 text-gold col-span-1" />
                <div className="col-span-7 font-display text-xl md:text-2xl">{e.d}</div>
                <div className="col-span-2 text-muted-foreground">{e.y}</div>
                <div className="col-span-2 text-right font-display text-xl">{e.g}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 md:py-32 px-6 md:px-10 border-t border-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 lg:gap-20">
          {/* LEFT */}
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-gold mb-6">
              <span className="h-px w-10 bg-gold" /> Contact
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] mb-6">
              Let's build something <span className="text-gold italic">great</span> together
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-10 max-w-md">
              Open to HR roles, talent acquisition mandates, recruitment partnerships and consulting collaborations across IT and Non-IT domains.
            </p>

            <div className="space-y-4">
              {[
                { icon: Mail, label: "thalapati4kiran@gmail.com", href: "mailto:thalapati4kiran@gmail.com" },
                { icon: Phone, label: "+91 92814 66280", href: "tel:+919281466280" },
                { icon: Linkedin, label: "linkedin.com/in/kiran-thalapati", href: "https://www.linkedin.com/in/kiran-thalapati" },
              ].map((c) => (
                <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                  className="group flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:border-gold hover:-translate-y-0.5 transition-all">
                  <span className="size-10 rounded-md bg-background border border-border flex items-center justify-center text-gold shrink-0">
                    <c.icon className="size-4" />
                  </span>
                  <span className="text-sm md:text-base group-hover:text-gold transition">{c.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — FORM */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const name = String(fd.get("name") || "").slice(0, 100);
              const email = String(fd.get("email") || "").slice(0, 255);
              const subject = String(fd.get("subject") || "").slice(0, 150);
              const message = String(fd.get("message") || "").slice(0, 1000);
              const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
              window.location.href = `mailto:thalapati4kiran@gmail.com?subject=${encodeURIComponent(subject || "Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
            }}
            className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">Name</label>
                <input name="name" required maxLength={100} placeholder="Your name"
                  className="w-full bg-background border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-gold transition" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">Email</label>
                <input name="email" type="email" required maxLength={255} placeholder="your@email.com"
                  className="w-full bg-background border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-gold transition" />
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">Subject</label>
              <input name="subject" maxLength={150} placeholder="What's this about?"
                className="w-full bg-background border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-gold transition" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">Message</label>
              <textarea name="message" required maxLength={1000} rows={5} placeholder="Tell me about the role or opportunity..."
                className="w-full bg-background border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-gold transition resize-none" />
            </div>
            <button type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-medium px-6 py-4 rounded-full hover:bg-primary/90 transition group">
              Send Message
              <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border px-6 md:px-10 py-10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="font-display text-2xl font-semibold tracking-tight">
            Kiran<span className="text-gold">.</span>
          </div>
          <div className="text-sm text-muted-foreground font-mono">
            © {new Date().getFullYear()} Kiran Thalapati · Designed &amp; built with care
          </div>
        </div>
      </footer>
    </div>
  );
}
