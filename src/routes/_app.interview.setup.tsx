import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Code, Users, Briefcase, Database, Globe, Brain, Cloud, Shield, ArrowRight, Clock } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/_app/interview/setup")({
  head: () => ({ meta: [{ title: "New Interview — PrepGPT" }, { name: "description", content: "Configure your AI mock interview." }] }),
  component: SetupPage,
});

const types = [
  { id: "technical", label: "Technical", icon: Code, desc: "Coding and theory questions" },
  { id: "hr", label: "HR", icon: Users, desc: "Personality and culture fit" },
  { id: "behavioral", label: "Behavioral", icon: Briefcase, desc: "Situation-based questions" },
];
const domains = [
  { id: "dsa", label: "Data Structures & Algorithms", icon: Database },
  { id: "web", label: "Web Development", icon: Globe },
  { id: "ds", label: "Data Science", icon: Brain },
  { id: "ml", label: "Machine Learning", icon: Brain },
  { id: "cloud", label: "Cloud Computing", icon: Cloud },
  { id: "sec", label: "Cyber Security", icon: Shield },
];
const difficulties = ["Beginner", "Intermediate", "Advanced"];
const durations = [15, 30, 45, 60];

function SetupPage() {
  const navigate = useNavigate();
  const [type, setType] = useState("technical");
  const [domain, setDomain] = useState("dsa");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [duration, setDuration] = useState(30);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold">Set up your interview</h1>
        <p className="text-muted-foreground mt-1">Customize the experience to match your prep goals.</p>
      </div>

      <Section title="Interview type">
        <div className="grid sm:grid-cols-3 gap-3">
          {types.map((t) => {
            const Icon = t.icon;
            const active = type === t.id;
            return (
              <motion.button key={t.id} onClick={() => setType(t.id)} whileTap={{ scale: 0.98 }}
                className={`p-5 rounded-xl border text-left transition-all ${active ? "border-primary bg-primary/5 shadow-elegant" : "border-border hover:border-primary/50"}`}>
                <Icon className={`w-6 h-6 mb-3 ${active ? "text-primary" : "text-muted-foreground"}`} />
                <div className="font-semibold">{t.label}</div>
                <div className="text-xs text-muted-foreground mt-1">{t.desc}</div>
              </motion.button>
            );
          })}
        </div>
      </Section>

      <Section title="Domain">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {domains.map((d) => {
            const Icon = d.icon;
            const active = domain === d.id;
            return (
              <button key={d.id} onClick={() => setDomain(d.id)}
                className={`p-4 rounded-xl border flex items-center gap-3 text-left transition-all ${active ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm">{d.label}</span>
              </button>
            );
          })}
        </div>
      </Section>

      <div className="grid md:grid-cols-2 gap-6">
        <Section title="Difficulty">
          <div className="grid grid-cols-3 gap-2">
            {difficulties.map((d) => (
              <button key={d} onClick={() => setDifficulty(d)}
                className={`py-3 rounded-lg border font-medium text-sm transition-all ${difficulty === d ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/50"}`}>
                {d}
              </button>
            ))}
          </div>
        </Section>
        <Section title="Duration">
          <div className="grid grid-cols-4 gap-2">
            {durations.map((d) => (
              <button key={d} onClick={() => setDuration(d)}
                className={`py-3 rounded-lg border font-medium text-sm transition-all ${duration === d ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/50"}`}>
                {d}m
              </button>
            ))}
          </div>
        </Section>
      </div>

      <Card className="p-6 border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-xs text-muted-foreground">Summary</div>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="secondary">{types.find(t => t.id === type)?.label}</Badge>
            <Badge variant="secondary">{domains.find(d => d.id === domain)?.label}</Badge>
            <Badge variant="secondary">{difficulty}</Badge>
            <Badge variant="secondary"><Clock className="w-3 h-3 mr-1" />{duration} min</Badge>
          </div>
        </div>
        <Button size="lg" className="bg-gradient-primary shadow-elegant" onClick={() => navigate({ to: "/interview/room" })}>
          Start Interview <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </Card>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-semibold mb-3">{title}</h2>
      {children}
    </div>
  );
}
