import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Sun, Moon, Monitor, Shield, Bell, User } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { ChangePasswordModal } from "@/components/modals/ChangePasswordModal";
import { DeleteAccountModal } from "@/components/modals/DeleteAccountModal";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/settings")({
  head: () => ({ meta: [{ title: "Settings — PrepGPT" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    interviewReminders: true,
    marketingEmails: false,
  });

  const toggleNotif = (key: keyof typeof notifications) => {
    setNotifications((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      toast.success("Notification preference saved");
      return next;
    });
  };

  const themeOptions = [
    { value: "light" as const, label: "Light", icon: Sun },
    { value: "dark" as const, label: "Dark", icon: Moon },
    { value: "system" as const, label: "System", icon: Monitor },
  ];

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your preferences and account settings.</p>
      </div>

      {/* Appearance */}
      <Card className="p-6 border-border space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Sun className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Appearance</h3>
        </div>
        <p className="text-sm text-muted-foreground">Choose how PrepGPT looks on your device.</p>
        <div className="grid grid-cols-3 gap-3">
          {themeOptions.map((opt) => {
            const Icon = opt.icon;
            const active = theme === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => { setTheme(opt.value); toast.success(`Theme set to ${opt.label}`); }}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                  active ? "border-primary bg-primary/5 shadow-elegant" : "border-border hover:border-primary/50"
                }`}
              >
                <Icon className={`w-6 h-6 ${active ? "text-primary" : "text-muted-foreground"}`} />
                <span className={`text-sm font-medium ${active ? "text-primary" : ""}`}>{opt.label}</span>
                {active && <span className="text-xs text-primary">Active</span>}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Notifications */}
      <Card className="p-6 border-border space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Notifications</h3>
        </div>
        {[
          { key: "emailNotifications" as const, label: "Email notifications", desc: "Receive updates and reports via email" },
          { key: "interviewReminders" as const, label: "Interview reminders", desc: "Get reminded before scheduled sessions" },
          { key: "marketingEmails" as const, label: "Marketing emails", desc: "Tips, product updates, and promotions" },
        ].map((item) => (
          <div key={item.key} className="flex items-center justify-between py-2 border-b border-border last:border-0">
            <div>
              <Label htmlFor={item.key} className="font-medium text-sm cursor-pointer">{item.label}</Label>
              <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
            </div>
            <Switch
              id={item.key}
              checked={notifications[item.key]}
              onCheckedChange={() => toggleNotif(item.key)}
            />
          </div>
        ))}
      </Card>

      {/* Account */}
      <Card className="p-6 border-border space-y-3">
        <div className="flex items-center gap-2 mb-2">
          <User className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Account</h3>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div>
            <div className="font-medium text-sm">Change password</div>
            <div className="text-xs text-muted-foreground">Update your login password</div>
          </div>
          <Button variant="outline" size="sm" onClick={() => setShowPasswordModal(true)}>Change</Button>
        </div>
        <div className="flex items-center justify-between py-2">
          <div>
            <div className="font-medium text-sm text-destructive">Delete account</div>
            <div className="text-xs text-muted-foreground">Permanently remove your account</div>
          </div>
          <Button variant="destructive" size="sm" onClick={() => setShowDeleteModal(true)}>Delete</Button>
        </div>
      </Card>

      {/* Privacy */}
      <Card className="p-6 border-border space-y-3">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Privacy</h3>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div>
            <div className="font-medium text-sm">Download my data</div>
            <div className="text-xs text-muted-foreground">Export all your interviews and reports</div>
          </div>
          <Button variant="outline" size="sm" onClick={() => toast.info("Data export coming soon")}>Download</Button>
        </div>
        <div className="flex items-center justify-between py-2">
          <div>
            <div className="font-medium text-sm">Account visibility</div>
            <div className="text-xs text-muted-foreground">Control who can see your profile</div>
          </div>
          <Button variant="outline" size="sm" onClick={() => toast.info("Visibility settings coming soon")}>Manage</Button>
        </div>
      </Card>

      <ChangePasswordModal open={showPasswordModal} onClose={() => setShowPasswordModal(false)} />
      <DeleteAccountModal open={showDeleteModal} onClose={() => setShowDeleteModal(false)} />
    </div>
  );
}
