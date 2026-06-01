import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MarketingNavbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Sparkles, Brain, Mic, BarChart3, FileText, Camera, Shield, Zap,
  Check, ArrowRight, Star, Users, Trophy, Target,
} from "lucide-react";
import { useState } from "react";
import { PricingModal } from "@/components/modals/PricingModal";
import { useAuth } from "@/context/AuthContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PrepGPT — Ace your next interview with AI-powered practice" },
      { name: "description", content: "Realistic AI mock interviews, instant feedback, and resume analysis to help you land your dream job." },
      { property: "og:title", content: "PrepGPT — AI Mock Interview Platform" },
      { property: "og:description", content: "Realistic AI mock interviews, instant feedback, and resume analysis to help you land your dream job." },
    ],
  }),
  component: LandingPage,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNavbar />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/10 mb-6">
            <Sparkles className="w-3 h-3 mr-1" /> Powered by advanced AI
          </Badge>
        </motion.div>
        <motion.h1
          initial="hidden" animate="show" variants={fadeUp} transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl mx-auto"
        >
          Ace your next interview with{" "}
          <span className="text-gradient">AI-powered practice</span>
        </motion.h1>
        <motion.p
          initial="hidden" animate="show" variants={fadeUp} transition={{ delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          Realistic mock interviews, instant AI feedback, and resume analysis built for
          students and job seekers preparing for top tech roles.
        </motion.p>
        <motion.div
          initial="hidden" animate="show" variants={fadeUp} transition={{ delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link to="/interview/setup">
            <Button size="lg" className="bg-gradient-primary shadow-elegant hover:opacity-90 h-12 px-7">
              Start Interview <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
          <Link to="/resume">
            <Button size="lg" variant="outline" className="h-12 px-7">
              <FileText className="mr-2 w-4 h-4" /> Analyze Resume
            </Button>
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 relative max-w-5xl mx-auto"
        >
          <div className="glass rounded-2xl shadow-glow overflow-hidden border border-border">
            <div className="bg-secondary/5 p-2 flex items-center gap-1.5 border-b border-border">
              <div className="w-3 h-3 rounded-full bg-destructive/70" />
              <div className="w-3 h-3 rounded-full bg-warning/70" />
              <div className="w-3 h-3 rounded-full bg-success/70" />
            </div>
            <div className="p-8 bg-card grid md:grid-cols-3 gap-6 text-left">
              <div className="md:col-span-2 space-y-4">
                <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                  ● Recording
                </Badge>
                <h3 className="text-2xl font-semibold">
                  Explain the difference between a stack and a queue with a real-world example.
                </h3>
                <div className="flex gap-2 pt-4">
                  <div className="h-2 flex-1 rounded-full bg-muted overflow-hidden">
                    <div className="h-full w-2/3 bg-gradient-primary rounded-full" />
                  </div>
                  <span className="text-xs text-muted-foreground">Q 4 / 6</span>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Technical", value: 92, color: "bg-primary" },
                  { label: "Communication", value: 88, color: "bg-accent" },
                  { label: "Confidence", value: 81, color: "bg-success" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">{s.label}</span>
                      <span className="font-semibold">{s.value}</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: "120K+", label: "Interviews completed", icon: Mic },
    { value: "94%", label: "Users feel more confident", icon: Trophy },
    { value: "45K+", label: "Active learners", icon: Users },
    { value: "4.9/5", label: "Average rating", icon: Star },
  ];
  return (
    <section className="py-20 border-y border-border bg-card">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="text-center">
              <div className="inline-flex w-12 h-12 rounded-xl bg-primary/10 items-center justify-center mb-3">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl font-bold">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { icon: Brain, title: "AI Interviewer", desc: "Adaptive questions for technical, HR, and behavioral rounds across 6+ domains." },
    { icon: Mic, title: "Voice & Text Answers", desc: "Reply by typing or speaking. Real-time speech-to-text built in." },
    { icon: Camera, title: "Confidence Detection", desc: "Webcam-based body language and confidence indicators." },
    { icon: FileText, title: "Resume Analyzer", desc: "ATS score, skill gap detection, and tailored improvement tips." },
    { icon: BarChart3, title: "Deep Analytics", desc: "Track skills, scores, and progress over weeks and months." },
    { icon: Shield, title: "Private & Secure", desc: "Your data is encrypted and never shared with third parties." },
  ];
  return (
    <section id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">Features</Badge>
          <h2 className="text-4xl md:text-5xl font-bold">Everything you need to prepare</h2>
          <p className="text-muted-foreground mt-4 text-lg">
            A complete toolkit for interview prep — from first practice question to final feedback report.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="p-6 h-full hover:shadow-elegant transition-all hover:-translate-y-1 border-border">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg">{f.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{f.desc}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: Target, title: "Choose your interview", desc: "Pick a domain, difficulty, and duration." },
    { icon: Mic, title: "Practice with AI", desc: "Answer realistic questions by voice or text." },
    { icon: BarChart3, title: "Get instant feedback", desc: "Detailed scores, strengths, and growth areas." },
  ];
  return (
    <section id="how" className="py-24 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge className="mb-4 bg-success/10 text-success border-success/20">How it works</Badge>
          <h2 className="text-4xl md:text-5xl font-bold">Start in under a minute</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="relative text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-primary text-primary-foreground mx-auto flex items-center justify-center text-xl font-bold shadow-elegant">
                  <Icon className="w-7 h-7" />
                </div>
                <div className="mt-2 text-xs font-medium text-muted-foreground">STEP {i + 1}</div>
                <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { name: "Priya S.", role: "SWE @ Microsoft", text: "PrepGPT's feedback was scary accurate. I landed my dream offer 6 weeks later." },
    { name: "Daniel K.", role: "Data Scientist", text: "The AI catches things human mock partners miss — pacing, filler words, structure." },
    { name: "Aisha M.", role: "CS Senior", text: "I went from anxious to confident. The analytics keep you accountable every week." },
  ];
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge className="mb-4">Loved by learners</Badge>
          <h2 className="text-4xl md:text-5xl font-bold">Trusted by 45,000+ candidates</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t) => (
            <Card key={t.name} className="p-6 border-border">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed">"{t.text}"</p>
              <div className="mt-4 flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [yearly, setYearly] = useState(false);
  const [pricingModal, setPricingModal] = useState<"pro" | "career" | null>(null);

  const tiers = [
    {
      id: "starter",
      name: "Starter",
      monthlyPrice: 0,
      yearlyPrice: 0,
      desc: "Try it out",
      features: ["3 mock interviews / month", "Basic feedback", "Resume scan"],
      cta: "Get started",
      highlight: false,
    },
    {
      id: "pro",
      name: "Pro",
      monthlyPrice: 19,
      yearlyPrice: 15,
      desc: "Most popular",
      features: ["Unlimited interviews", "Full AI feedback", "Voice + camera analysis", "Analytics dashboard", "PDF reports"],
      cta: "Start Pro",
      highlight: true,
    },
    {
      id: "career",
      name: "Career",
      monthlyPrice: 39,
      yearlyPrice: 31,
      desc: "For job hunting",
      features: ["Everything in Pro", "1:1 coach session", "Priority support", "Resume rewrite"],
      cta: "Go Career",
      highlight: false,
    },
  ];

  const savings = Math.round(((19 - 15) / 19) * 100);

  const handleCta = (id: string) => {
    if (id === "starter") {
      if (user) navigate({ to: "/dashboard" });
      else navigate({ to: "/register" });
    } else if (id === "pro") {
      setPricingModal("pro");
    } else if (id === "career") {
      setPricingModal("career");
    }
  };

  return (
    <section id="pricing" className="py-24 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge className="mb-4 bg-warning/10 text-warning border-warning/20">Pricing</Badge>
          <h2 className="text-4xl md:text-5xl font-bold">Simple, transparent pricing</h2>
        </div>

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <button
            onClick={() => setYearly(false)}
            className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors ${!yearly ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setYearly(true)}
            className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${yearly ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            Yearly
            <Badge className="bg-success/20 text-success border-success/30 text-xs">Save {savings}%</Badge>
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map((t) => {
            const price = yearly ? t.yearlyPrice : t.monthlyPrice;
            return (
              <Card
                key={t.name}
                className={`p-8 relative ${t.highlight ? "border-primary border-2 shadow-elegant scale-[1.02]" : "border-border"}`}
              >
                {t.highlight && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary">
                    Most Popular
                  </Badge>
                )}
                <div className="text-sm font-medium text-muted-foreground">{t.name}</div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{price === 0 ? "Free" : `$${price}`}</span>
                  {price > 0 && <span className="text-muted-foreground text-sm">/month</span>}
                </div>
                {yearly && price > 0 && (
                  <div className="text-xs text-success mt-1">Billed as ${price * 12}/year</div>
                )}
                <div className="text-sm text-muted-foreground mt-1">{t.desc}</div>
                <ul className="mt-6 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-success shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full mt-8 ${t.highlight ? "bg-gradient-primary" : ""}`}
                  variant={t.highlight ? "default" : "outline"}
                  onClick={() => handleCta(t.id)}
                >
                  {t.cta}
                </Button>
              </Card>
            );
          })}
        </div>
      </div>

      {pricingModal && (
        <PricingModal open={!!pricingModal} onClose={() => setPricingModal(null)} plan={pricingModal} />
      )}
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "Is PrepGPT free to start?", a: "Yes — the Starter plan gives you 3 free mock interviews every month, no credit card required." },
    { q: "Which domains are supported?", a: "DSA, web development, data science, machine learning, cloud, cybersecurity, plus HR and behavioral interviews." },
    { q: "How accurate is the AI feedback?", a: "Our model is fine-tuned on thousands of real interview transcripts and rubrics from top tech employers." },
    { q: "Can I use voice answers?", a: "Yes, you can answer by voice with live speech-to-text or by typing — whichever you prefer." },
    { q: "Is my data private?", a: "Absolutely. All sessions are encrypted and never shared. You can delete your data at any time." },
  ];
  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <Badge className="mb-4">FAQ</Badge>
          <h2 className="text-4xl md:text-5xl font-bold">Questions, answered</h2>
        </div>
        <Accordion type="single" collapsible className="space-y-2">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border border-border rounded-xl px-5 bg-card">
              <AccordionTrigger className="text-left font-medium">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="rounded-3xl bg-gradient-hero p-12 md:p-16 text-center shadow-glow relative overflow-hidden">
          <Zap className="w-12 h-12 text-primary-foreground mx-auto mb-4" />
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground">
            Your dream offer is one interview away
          </h2>
          <p className="mt-4 text-primary-foreground/90 max-w-xl mx-auto">
            Join thousands of candidates leveling up with AI-powered practice.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/register">
              <Button size="lg" variant="secondary" className="h-12 px-8">
                Start free <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
