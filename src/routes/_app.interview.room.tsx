import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Mic, MicOff, SkipForward, X, Camera, Clock, Activity } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/_app/interview/room")({
  head: () => ({ meta: [{ title: "Interview Room — PrepGPT" }, { name: "description", content: "Your live AI interview session." }] }),
  component: InterviewRoom,
});

const questions = [
  "Tell me about yourself and what got you into engineering.",
  "Explain the difference between a stack and a queue with a real-world example.",
  "Describe a time when you had to debug a particularly difficult issue. How did you approach it?",
  "What's the time and space complexity of merging two sorted arrays?",
  "How would you design a URL shortener like bit.ly?",
  "Where do you see yourself in five years?",
];

function InterviewRoom() {
  const navigate = useNavigate();
  const [idx, setIdx] = useState(0);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [answer, setAnswer] = useState("");
  const totalSec = 30 * 60;

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const fmt = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  const next = () => {
    setAnswer("");
    if (idx < questions.length - 1) setIdx(idx + 1);
    else navigate({ to: "/interview/report" });
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
            <span className="w-2 h-2 rounded-full bg-success mr-2 animate-pulse" /> Live
          </Badge>
          <span className="text-sm text-muted-foreground">Question {idx + 1} of {questions.length}</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium">
          <Clock className="w-4 h-4 text-muted-foreground" /> {fmt(seconds)} / {fmt(totalSec)}
        </div>
      </div>

      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
        <div className="h-full bg-gradient-primary transition-all" style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-8 border-border">
            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Current question</div>
            <h2 className="text-2xl md:text-3xl font-semibold leading-snug">{questions[idx]}</h2>
          </Card>

          <Card className="p-6 border-border space-y-4">
            <div className="flex items-center justify-between">
              <div className="font-medium">Your answer</div>
              <Button
                variant={recording ? "destructive" : "outline"} size="sm"
                onClick={() => setRecording((r) => !r)}
              >
                {recording ? <><MicOff className="w-4 h-4 mr-2" /> Stop recording</> : <><Mic className="w-4 h-4 mr-2" /> Start recording</>}
              </Button>
            </div>
            {recording && (
              <div className="rounded-lg bg-primary/5 border border-primary/20 p-4 flex items-center gap-3">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} className="w-1 bg-primary rounded-full animate-pulse" style={{ height: `${8 + Math.random() * 18}px`, animationDelay: `${i * 0.1}s` }} />
                  ))}
                </div>
                <span className="text-sm text-primary font-medium">Listening… speak naturally</span>
              </div>
            )}
            <Textarea
              value={answer} onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type or dictate your answer here…"
              className="min-h-40 resize-none"
            />
            <div className="flex justify-between">
              <Button variant="ghost" onClick={() => navigate({ to: "/interview/report" })}>
                <X className="w-4 h-4 mr-2" /> End interview
              </Button>
              <Button onClick={next} className="bg-gradient-primary">
                {idx === questions.length - 1 ? "Finish" : "Next question"} <SkipForward className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-4 border-border">
            <div className="flex items-center justify-between mb-3">
              <div className="font-medium text-sm flex items-center gap-2"><Camera className="w-4 h-4" /> Camera</div>
              <Badge variant="secondary" className="bg-success/10 text-success">Detected</Badge>
            </div>
            <div className="aspect-video rounded-lg bg-secondary/90 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary to-primary/40" />
              <div className="relative w-20 h-20 rounded-full bg-primary-foreground/10 backdrop-blur flex items-center justify-center text-primary-foreground font-bold text-xl">
                You
              </div>
              <div className="absolute bottom-2 left-2 right-2 flex justify-between text-xs text-primary-foreground/90">
                <span>● REC</span>
                <span>HD 720p</span>
              </div>
            </div>
          </Card>

          <Card className="p-5 border-border">
            <div className="font-medium text-sm flex items-center gap-2 mb-3">
              <Activity className="w-4 h-4" /> Live signals
            </div>
            <div className="space-y-3">
              {[
                { label: "Confidence", value: 82, color: "bg-success" },
                { label: "Clarity", value: 76, color: "bg-primary" },
                { label: "Pace", value: 68, color: "bg-warning" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">{s.label}</span>
                    <span className="font-medium">{s.value}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className={`h-full ${s.color} rounded-full transition-all`} style={{ width: `${s.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
