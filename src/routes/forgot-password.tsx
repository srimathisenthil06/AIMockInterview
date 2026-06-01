import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Logo } from "@/components/Logo";
import { useState } from "react";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — PrepGPT" }, { name: "description", content: "Reset your PrepGPT password." }] }),
  component: ForgotPage,
});

function ForgotPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<{ email: string }>();
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-subtle">
      <Card className="w-full max-w-md p-8 border-border">
        <Logo />
        <h1 className="text-2xl font-bold mt-6">Forgot your password?</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Enter your email and we'll send you a reset link.
        </p>
        {sent ? (
          <div className="mt-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-success mx-auto" />
            <p className="font-medium">Check your inbox</p>
            <p className="text-sm text-muted-foreground">If an account exists, we've sent a reset link.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(() => setSent(true))} className="mt-8 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" type="email" placeholder="you@example.com" className="pl-9"
                  {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email" } })} />
              </div>
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>
            <Button type="submit" className="w-full bg-gradient-primary">Send reset link</Button>
          </form>
        )}
        <Link to="/login" className="mt-6 inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to sign in
        </Link>
      </Card>
    </div>
  );
}
