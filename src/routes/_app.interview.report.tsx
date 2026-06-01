import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, CheckCircle2, AlertTriangle, Sparkles, BookOpen, ArrowRight } from "lucide-react";
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from "recharts";

export const Route = createFileRoute("/_app/interview/report")({
  head: () => ({ meta: [{ title: "Interview Report — PrepGPT" }, { name: "description", content: "Detailed AI feedback report." }] }),
  component: Report,
});

const scores = [
  { label: "Technical", value: 88, color: "oklch(0.546 0.215 262.881)" },
  { label: "Communication", value: 84, color: "oklch(0.623 0.214 259.815)" },
  { label: "Confidence", value: 79, color: "oklch(0.696 0.17 162.48)" },
  { label: "Problem Solving", value: 91, color: "oklch(0.769 0.188 70.08)" },
];

function Report() {
  const overall = Math.round(scores.reduce((a, b) => a + b.value, 0) / scores.length);
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <Badge className="bg-success/10 text-success border-success/20 mb-2">Interview complete</Badge>
          <h1 className="text-3xl font-bold">Your performance report</h1>
          <p className="text-muted-foreground mt-1">Technical · DSA · Intermediate · 30 minutes</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Download className="w-4 h-4 mr-2" /> Download PDF</Button>
          <Link to="/interview/setup"><Button className="bg-gradient-primary">Try another</Button></Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="p-6 border-border lg:col-span-1 text-center">
          <div className="text-sm text-muted-foreground">Overall score</div>
          <div className="relative h-44 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="80%" outerRadius="100%" data={[{ value: overall }]} startAngle={90} endAngle={-270}>
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar dataKey="value" cornerRadius={20} fill="oklch(0.546 0.215 262.881)" background={{ fill: "oklch(0.929 0.013 255.508)" }} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-4xl font-bold">{overall}</div>
              <div className="text-xs text-muted-foreground">out of 100</div>
            </div>
          </div>
          <Badge className="mt-2 bg-success/10 text-success border-success/20">Top 15% in your domain</Badge>
        </Card>

        <Card className="p-6 border-border lg:col-span-2">
          <h3 className="font-semibold mb-4">Score breakdown</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {scores.map((s) => (
              <div key={s.label} className="flex items-center gap-4 p-3 rounded-lg bg-muted/40">
                <div className="relative w-16 h-16 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ value: s.value }]} startAngle={90} endAngle={-270}>
                      <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                      <RadialBar dataKey="value" cornerRadius={10} fill={s.color} background={{ fill: "oklch(0.929 0.013 255.508)" }} />
                    </RadialBarChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center text-sm font-bold">{s.value}</div>
                </div>
                <div>
                  <div className="font-medium text-sm">{s.label}</div>
                  <div className="text-xs text-muted-foreground">Strong performance</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 border-border">
          <h3 className="font-semibold flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-success" /> Strengths</h3>
          <ul className="mt-4 space-y-3">
            {[
              "Clear, structured explanations with concrete examples.",
              "Strong grasp of time complexity tradeoffs.",
              "Good vocal pacing and minimal filler words.",
            ].map((s) => (
              <li key={s} className="text-sm flex gap-2"><CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" /> {s}</li>
            ))}
          </ul>
        </Card>
        <Card className="p-6 border-border">
          <h3 className="font-semibold flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-warning" /> Areas to improve</h3>
          <ul className="mt-4 space-y-3">
            {[
              "Slow down when introducing edge cases — sometimes rushed.",
              "Try to verbalize the final answer once you converge.",
              "Pause briefly to think before launching into solutions.",
            ].map((s) => (
              <li key={s} className="text-sm flex gap-2"><AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" /> {s}</li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="p-6 border-border">
        <h3 className="font-semibold flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary" /> AI recommendations</h3>
        <p className="text-sm text-muted-foreground mt-2">
          You're performing above the average for Intermediate DSA. Focus next on advanced graph problems and design-pattern reasoning to break into Advanced tier.
        </p>
      </Card>

      <Card className="p-6 border-border">
        <h3 className="font-semibold flex items-center gap-2"><BookOpen className="w-5 h-5 text-accent" /> Suggested learning path</h3>
        <div className="grid sm:grid-cols-3 gap-3 mt-4">
          {["Advanced Graph Algorithms", "System Design Foundations", "Mock HR Round Practice"].map((m) => (
            <div key={m} className="p-4 rounded-lg border border-border hover:border-primary transition-colors">
              <div className="font-medium text-sm">{m}</div>
              <Button variant="link" size="sm" className="px-0 mt-1">
                Start module <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
