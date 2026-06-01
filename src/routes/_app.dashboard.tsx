import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mic, FileText, TrendingUp, Trophy, Sparkles, ArrowRight, Clock, Target } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useAuth } from "@/context/AuthContext";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — PrepGPT" }, { name: "description", content: "Your interview prep dashboard." }] }),
  component: Dashboard,
});

const trendData = [
  { week: "W1", score: 62 }, { week: "W2", score: 68 }, { week: "W3", score: 71 },
  { week: "W4", score: 74 }, { week: "W5", score: 79 }, { week: "W6", score: 85 }, { week: "W7", score: 88 },
];

function Dashboard() {
  const { user } = useAuth();
  const firstName = user?.fullName?.split(" ")[0] ?? "there";

  const stats = [
    { label: "Interviews completed", value: "0", change: "Start your first interview", icon: Mic, color: "text-primary", bg: "bg-primary/10" },
    { label: "Average score", value: "—", change: "Complete an interview to see", icon: Trophy, color: "text-success", bg: "bg-success/10" },
    { label: "Confidence rating", value: "—", change: "Based on your sessions", icon: Sparkles, color: "text-accent", bg: "bg-accent/10" },
    { label: "Improvement rate", value: "—", change: "Track over time", icon: TrendingUp, color: "text-warning", bg: "bg-warning/10" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="rounded-2xl p-6 md:p-8 bg-gradient-hero text-primary-foreground shadow-elegant flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="opacity-90 text-sm">Welcome back, {firstName} 👋</p>
          <h1 className="text-2xl md:text-3xl font-bold mt-1">Ready for your next interview?</h1>
          <p className="opacity-90 mt-2 max-w-md">Practice makes perfect. Start a session to build your confidence.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/interview/setup">
            <Button size="lg" variant="secondary">
              <Mic className="w-4 h-4 mr-2" /> Start Interview
            </Button>
          </Link>
          <Link to="/resume">
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <FileText className="w-4 h-4 mr-2" /> Resume
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-5 border-border">
              <div className={`w-10 h-10 rounded-lg ${s.bg} flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              <div className="text-xs font-medium mt-2 text-muted-foreground">{s.change}</div>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Performance trend */}
        <Card className="p-6 lg:col-span-2 border-border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Performance trend</h3>
              <p className="text-xs text-muted-foreground">Your score progression over time</p>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">Sample data</Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="oklch(0.546 0.215 262.881)" />
                    <stop offset="100%" stopColor="oklch(0.623 0.214 259.815)" />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(0.929 0.013 255.508)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="week" stroke="oklch(0.554 0.046 257.417)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="oklch(0.554 0.046 257.417)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Line type="monotone" dataKey="score" stroke="url(#g1)" strokeWidth={3} dot={{ r: 4, fill: "oklch(0.546 0.215 262.881)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Quick actions */}
        <Card className="p-6 border-border">
          <h3 className="font-semibold mb-1">Quick actions</h3>
          <p className="text-xs text-muted-foreground mb-4">Jump right in</p>
          <div className="space-y-2">
            {[
              { label: "Practice DSA", icon: Target, to: "/interview/setup" },
              { label: "HR mock interview", icon: Mic, to: "/interview/setup" },
              { label: "Update resume", icon: FileText, to: "/resume" },
              { label: "View analytics", icon: TrendingUp, to: "/analytics" },
            ].map((a) => {
              const Icon = a.icon;
              return (
                <Link key={a.label} to={a.to}
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all group">
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">{a.label}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </Link>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Recent interviews — empty state */}
      <Card className="p-6 border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Recent interviews</h3>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/interview/setup">Start one</Link>
          </Button>
        </div>
        <div className="py-12 text-center text-muted-foreground">
          <Mic className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="font-medium">No interviews yet</p>
          <p className="text-sm mt-1">Complete your first mock interview to see results here.</p>
          <Link to="/interview/setup">
            <Button className="mt-4 bg-gradient-primary" size="sm">
              Start Interview <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
