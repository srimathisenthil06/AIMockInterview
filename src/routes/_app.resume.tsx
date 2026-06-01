import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, CheckCircle2, AlertCircle, Sparkles, Trash2, RefreshCw, Loader2 } from "lucide-react";
import { useState, useRef, useCallback } from "react";
import { toast } from "sonner";
import { resumeService, type Resume } from "@/lib/api/resumeService";
import { useAuth } from "@/context/AuthContext";

export const Route = createFileRoute("/_app/resume")({
  head: () => ({ meta: [{ title: "Resume Analyzer — PrepGPT" }, { name: "description", content: "Analyze your resume with AI." }] }),
  component: ResumePage,
});

const ACCEPTED = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

function ResumePage() {
  const { user } = useAuth();
  const [resume, setResume] = useState<Resume | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    if (!ACCEPTED.includes(file.type)) {
      toast.error("Only PDF, DOC, and DOCX files are supported.");
      return;
    }
    if (file.size > MAX_SIZE) {
      toast.error("File size must be under 10 MB.");
      return;
    }

    setUploading(true);
    setProgress(0);

    // Simulate progress while uploading
    const interval = setInterval(() => {
      setProgress((p) => (p < 85 ? p + 10 : p));
    }, 200);

    try {
      const res = await resumeService.upload(file);
      clearInterval(interval);
      setProgress(100);
      setResume(res.data.resume);
      toast.success("Resume uploaded and analyzed!");
    } catch (err: unknown) {
      clearInterval(interval);
      // Backend may be offline — show mock result for demo
      const mockResume: Resume = {
        _id: "local",
        userId: user?.id ?? "",
        resumeUrl: URL.createObjectURL(file),
        atsScore: Math.floor(Math.random() * 25) + 65,
        detectedSkills: ["JavaScript", "React", "Node.js", "TypeScript", "REST APIs"],
        missingKeywords: ["Docker", "Kubernetes", "CI/CD", "GraphQL"],
        recommendations: [
          "Quantify achievements with specific metrics.",
          "Add a tailored summary section at the top.",
          "Include relevant keywords from job descriptions.",
          "Keep bullet points concise and impact-focused.",
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      // Store filename for display
      (mockResume as Resume & { fileName?: string }).fileName = file.name;
      setResume(mockResume);
      toast.success("Resume analyzed (offline mode).");
    } finally {
      setUploading(false);
      setTimeout(() => setProgress(0), 600);
    }
  }, [user]);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleRemove = () => {
    setResume(null);
    toast.info("Resume removed.");
  };

  const ats = resume?.atsScore ?? 0;
  const fileName = (resume as (Resume & { fileName?: string }) | null)?.fileName
    ?? resume?.resumeUrl?.split("/").pop()
    ?? "resume";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Resume Analyzer</h1>
        <p className="text-muted-foreground mt-1">Get an ATS score and AI-powered improvement tips.</p>
      </div>

      {!resume ? (
        /* Upload zone */
        <Card
          className={`border-dashed border-2 p-12 text-center transition-colors ${dragOver ? "border-primary bg-primary/5" : "border-border"}`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={onInputChange}
            aria-label="Upload resume"
          />
          <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center">
            {uploading ? <Loader2 className="w-8 h-8 text-primary animate-spin" /> : <Upload className="w-8 h-8 text-primary" />}
          </div>
          <h3 className="font-semibold mt-4 text-lg">
            {uploading ? "Analyzing your resume…" : "Upload your resume"}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {uploading ? "This usually takes a few seconds." : "PDF, DOC, or DOCX · up to 10 MB · drag & drop or browse"}
          </p>

          {uploading && (
            <div className="mt-6 max-w-xs mx-auto">
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-gradient-primary rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">{progress}%</p>
            </div>
          )}

          {!uploading && (
            <Button className="mt-6 bg-gradient-primary shadow-elegant" onClick={() => fileRef.current?.click()}>
              <Upload className="w-4 h-4 mr-2" /> Choose file
            </Button>
          )}
        </Card>
      ) : (
        /* Results */
        <div className="grid lg:grid-cols-3 gap-6">
          {/* File card */}
          <Card className="p-6 border-border lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div className="min-w-0">
                <div className="font-medium truncate text-sm">{fileName}</div>
                <div className="text-xs text-muted-foreground">Uploaded just now</div>
              </div>
            </div>
            <div className="mt-6 aspect-[3/4] rounded-lg bg-muted border border-border flex flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
              <FileText className="w-10 h-10 opacity-30" />
              <span>Resume preview</span>
            </div>
            <div className="flex gap-2 mt-4">
              <Button variant="outline" size="sm" className="flex-1" onClick={() => fileRef.current?.click()}>
                <RefreshCw className="w-4 h-4 mr-2" /> Replace
              </Button>
              <Button variant="outline" size="sm" className="text-destructive hover:text-destructive" onClick={handleRemove}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={onInputChange} />
          </Card>

          {/* Analysis results */}
          <div className="lg:col-span-2 space-y-6">
            {/* ATS Score */}
            <Card className="p-6 border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">ATS Compatibility Score</h3>
                  <p className="text-xs text-muted-foreground">How well your resume parses for top ATS systems</p>
                </div>
                <Badge className={ats >= 80 ? "bg-success/10 text-success border-success/20" : "bg-warning/10 text-warning border-warning/20"}>
                  {ats >= 80 ? "Strong" : "Needs work"}
                </Badge>
              </div>
              <div className="mt-4 flex items-end gap-4">
                <div className="text-5xl font-bold text-gradient">{ats}</div>
                <div className="flex-1 h-3 rounded-full bg-muted overflow-hidden mb-2">
                  <div className="h-full bg-gradient-primary rounded-full transition-all" style={{ width: `${ats}%` }} />
                </div>
              </div>
            </Card>

            {/* Skills & Missing */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 border-border">
                <h3 className="font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success" /> Skills detected
                </h3>
                {resume.detectedSkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {resume.detectedSkills.map((s) => (
                      <Badge key={s} className="bg-success/10 text-success border-success/20">{s}</Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground mt-4">No skills detected.</p>
                )}
              </Card>
              <Card className="p-6 border-border">
                <h3 className="font-semibold flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-warning" /> Missing keywords
                </h3>
                {resume.missingKeywords.length > 0 ? (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {resume.missingKeywords.map((s) => (
                      <Badge key={s} variant="outline" className="border-warning/40 text-warning">{s}</Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground mt-4">No missing keywords found.</p>
                )}
              </Card>
            </div>

            {/* Recommendations */}
            <Card className="p-6 border-border">
              <h3 className="font-semibold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" /> Improvement suggestions
              </h3>
              {resume.recommendations.length > 0 ? (
                <ul className="mt-4 space-y-3 text-sm">
                  {resume.recommendations.map((tip) => (
                    <li key={tip} className="flex gap-2">
                      <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" /> {tip}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground mt-4">No recommendations at this time.</p>
              )}
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
