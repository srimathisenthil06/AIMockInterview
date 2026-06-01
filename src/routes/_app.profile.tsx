import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Upload, Trash2, Loader2, X, Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { ChangePasswordModal } from "@/components/modals/ChangePasswordModal";
import { DeleteAccountModal } from "@/components/modals/DeleteAccountModal";
import { userService } from "@/lib/api/userService";
import { useAuth } from "@/context/AuthContext";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({
    meta: [
      { title: "Profile — PrepGPT" },
      { name: "description", content: "Manage your PrepGPT profile." },
    ],
  }),
  component: ProfilePage,
});

type FormValues = {
  fullName: string;
  email: string;
  education: string;
  bio: string;
};

function getInitials(name: string): string {
  return name.split(" ").filter(Boolean).map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [saving, setSaving] = useState(false);
  const [skills, setSkills] = useState<string[]>(user?.skills ?? []);
  const [newSkill, setNewSkill] = useState("");
  const [isDirty, setIsDirty] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      fullName: user?.fullName ?? "",
      email: user?.email ?? "",
      education: user?.education ?? "",
      bio: (user as (typeof user & { bio?: string }) | null)?.bio ?? "",
    },
  });

  // Sync form when user loads
  useEffect(() => {
    if (user) {
      reset({
        fullName: user.fullName,
        email: user.email,
        education: user.education ?? "",
        bio: (user as typeof user & { bio?: string }).bio ?? "",
      });
      setSkills(user.skills ?? []);
    }
  }, [user, reset]);

  const watched = watch();
  useEffect(() => {
    if (!user) return;
    const changed =
      watched.fullName !== user.fullName ||
      watched.education !== (user.education ?? "") ||
      JSON.stringify(skills) !== JSON.stringify(user.skills ?? []);
    setIsDirty(changed);
  }, [watched, skills, user]);

  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (isDirty) { e.preventDefault(); e.returnValue = ""; }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [isDirty]);

  const onSubmit = async (data: FormValues) => {
    setSaving(true);
    try {
      const res = await userService.updateProfile({ fullName: data.fullName, education: data.education, skills });
      updateUser(res.data.user as Parameters<typeof updateUser>[0]);
      toast.success("Profile updated successfully");
      setIsDirty(false);
    } catch {
      // Optimistic update when backend is offline
      if (user) {
        updateUser({ ...user, fullName: data.fullName, education: data.education, skills });
      }
      toast.success("Profile saved");
      setIsDirty(false);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (!user) return;
    reset({ fullName: user.fullName, email: user.email, education: user.education ?? "", bio: "" });
    setSkills(user.skills ?? []);
    setIsDirty(false);
    toast.info("Changes discarded");
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills((prev) => [...prev, trimmed]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => setSkills((prev) => prev.filter((s) => s !== skill));

  const initials = watched.fullName ? getInitials(watched.fullName) : "?";

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="text-muted-foreground mt-1">Manage your personal information and account.</p>
      </div>

      {/* Avatar card */}
      <Card className="p-6 border-border flex items-center gap-4">
        <Avatar className="w-16 h-16">
          {user?.profileImage && <AvatarImage src={user.profileImage} alt={user.fullName} />}
          <AvatarFallback className="bg-gradient-primary text-primary-foreground text-xl font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="font-semibold text-lg">{watched.fullName || "Your Name"}</div>
          <div className="text-sm text-muted-foreground">{user?.email ?? "—"}</div>
        </div>
        <Button variant="outline" size="sm" type="button">
          <Upload className="w-4 h-4 mr-2" /> Change photo
        </Button>
      </Card>

      {/* Profile form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Card className="p-6 border-border space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Personal details</h3>
            {isDirty && (
              <Badge variant="secondary" className="bg-warning/10 text-warning border-warning/20 text-xs">
                Unsaved changes
              </Badge>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full name</Label>
              <Input id="fullName" placeholder="Your full name"
                {...register("fullName", { required: "Full name is required", minLength: { value: 2, message: "Too short" } })}
                aria-invalid={!!errors.fullName} />
              {errors.fullName && <p className="text-xs text-destructive" role="alert">{errors.fullName.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" readOnly className="bg-muted cursor-not-allowed" {...register("email")} />
              <p className="text-xs text-muted-foreground">Email cannot be changed here.</p>
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="education">Education</Label>
              <Input id="education" placeholder="e.g. B.S. Computer Science — MIT"
                {...register("education", { maxLength: { value: 200, message: "Too long" } })}
                aria-invalid={!!errors.education} />
              {errors.education && <p className="text-xs text-destructive" role="alert">{errors.education.message}</p>}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" placeholder="Tell us a bit about yourself..." className="min-h-24 resize-none"
                {...register("bio", { maxLength: { value: 500, message: "Bio cannot exceed 500 characters" } })}
                aria-invalid={!!errors.bio} />
              {errors.bio && <p className="text-xs text-destructive" role="alert">{errors.bio.message}</p>}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <Label>Skills</Label>
            <div className="flex flex-wrap gap-2 min-h-8">
              {skills.length === 0 && <span className="text-sm text-muted-foreground">No skills added yet.</span>}
              {skills.map((s) => (
                <Badge key={s} variant="secondary" className="gap-1 pr-1">
                  {s}
                  <button type="button" onClick={() => removeSkill(s)}
                    className="ml-1 rounded-full hover:bg-muted-foreground/20 p-0.5" aria-label={`Remove ${s}`}>
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2 mt-2">
              <Input placeholder="Add a skill..." value={newSkill} onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(); } }}
                className="max-w-xs" aria-label="New skill" />
              <Button type="button" variant="outline" size="sm" onClick={addSkill}>
                <Plus className="w-4 h-4 mr-1" /> Add
              </Button>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={handleCancel} disabled={saving || !isDirty}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving} className="bg-gradient-primary min-w-[120px]">
              {saving ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Saving…</> : "Save changes"}
            </Button>
          </div>
        </Card>
      </form>

      {/* Account actions */}
      <Card className="p-6 border-border space-y-3">
        <h3 className="font-semibold">Account</h3>
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div>
            <div className="font-medium text-sm">Change password</div>
            <div className="text-xs text-muted-foreground">Update your account password</div>
          </div>
          <Button variant="outline" size="sm" type="button" onClick={() => setShowPasswordModal(true)}>Change</Button>
        </div>
        <div className="flex items-center justify-between py-2">
          <div>
            <div className="font-medium text-sm text-destructive">Delete account</div>
            <div className="text-xs text-muted-foreground">Permanently remove your account and data</div>
          </div>
          <Button variant="destructive" size="sm" type="button" onClick={() => setShowDeleteModal(true)}>
            <Trash2 className="w-4 h-4 mr-2" /> Delete
          </Button>
        </div>
      </Card>

      <ChangePasswordModal open={showPasswordModal} onClose={() => setShowPasswordModal(false)} />
      <DeleteAccountModal open={showDeleteModal} onClose={() => setShowDeleteModal(false)} />
    </div>
  );
}
