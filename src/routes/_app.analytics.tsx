import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell,
} from "recharts";

export const Route = createFileRoute("/_app/analytics")({
  head: () => ({ meta: [{ title: "Analytics — PrepGPT" }, { name: "description", content: "Detailed analytics of your interview performance." }] }),
  component: Analytics,
});

const weekly = [
  { day: "Mon", score: 72 }, { day: "Tue", score: 78 }, { day: "Wed", score: 75 },
  { day: "Thu", score: 84 }, { day: "Fri", score: 81 }, { day: "Sat", score: 88 }, { day: "Sun", score: 91 },
];
const monthly = [
  { month: "Jan", score: 62 }, { month: "Feb", score: 67 }, { month: "Mar", score: 71 },
  { month: "Apr", score: 74 }, { month: "May", score: 80 }, { month: "Jun", score: 86 },
];
const skills = [
  { skill: "DSA", value: 88 }, { skill: "Web", value: 76 }, { skill: "Systems", value: 70 },
  { skill: "ML", value: 65 }, { skill: "Cloud", value: 72 }, { skill: "Comm.", value: 84 },
];
const success = [
  { name: "Passed", value: 18, color: "oklch(0.696 0.17 162.48)" },
  { name: "Borderline", value: 4, color: "oklch(0.769 0.188 70.08)" },
  { name: "Failed", value: 2, color: "oklch(0.637 0.237 25.331)" },
];

function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground mt-1">Understand your progress and where to focus next.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6 border-border">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-semibold">Weekly progress</h3>
              <p className="text-xs text-muted-foreground">Daily average score this week</p>
            </div>
            <Badge className="bg-success/10 text-success border-success/20">+12%</Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={weekly}>
                <defs>
                  <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.546 0.215 262.881)" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="oklch(0.546 0.215 262.881)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(0.929 0.013 255.508)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" stroke="oklch(0.554 0.046 257.417)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="oklch(0.554 0.046 257.417)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="score" stroke="oklch(0.546 0.215 262.881)" strokeWidth={3} fill="url(#ga)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 border-border">
          <h3 className="font-semibold">Monthly progress</h3>
          <p className="text-xs text-muted-foreground mb-4">Average score per month</p>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={monthly}>
                <CartesianGrid stroke="oklch(0.929 0.013 255.508)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke="oklch(0.554 0.046 257.417)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="oklch(0.554 0.046 257.417)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Bar dataKey="score" radius={[8, 8, 0, 0]} fill="oklch(0.623 0.214 259.815)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 border-border">
          <h3 className="font-semibold">Skill performance</h3>
          <p className="text-xs text-muted-foreground mb-4">Across all interviews</p>
          <div className="h-64">
            <ResponsiveContainer>
              <RadarChart data={skills}>
                <PolarGrid stroke="oklch(0.929 0.013 255.508)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "oklch(0.554 0.046 257.417)", fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar dataKey="value" stroke="oklch(0.546 0.215 262.881)" fill="oklch(0.546 0.215 262.881)" fillOpacity={0.3} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 border-border">
          <h3 className="font-semibold">Interview success rate</h3>
          <p className="text-xs text-muted-foreground mb-4">Last 24 mock interviews</p>
          <div className="h-64 flex items-center">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={success} dataKey="value" innerRadius={60} outerRadius={90} paddingAngle={3}>
                  {success.map((s) => <Cell key={s.name} fill={s.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 pr-4">
              {success.map((s) => (
                <div key={s.name} className="flex items-center gap-2 text-sm">
                  <span className="w-3 h-3 rounded-sm" style={{ background: s.color }} />
                  <span className="font-medium">{s.name}</span>
                  <span className="text-muted-foreground">({s.value})</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
