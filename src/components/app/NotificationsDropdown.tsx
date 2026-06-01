import { useState } from "react";
import { Bell, Mic, FileText, AlertCircle, Info, CheckCheck, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Notification {
  id: string;
  type: "interview" | "resume" | "account" | "system";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const INITIAL: Notification[] = [
  { id: "1", type: "interview", title: "Interview reminder", message: "You have a scheduled mock interview in 30 minutes.", time: "30m ago", read: false },
  { id: "2", type: "resume", title: "Resume analyzed", message: "Your resume ATS score is ready to view.", time: "2h ago", read: false },
  { id: "3", type: "account", title: "Profile updated", message: "Your profile changes were saved successfully.", time: "1d ago", read: true },
  { id: "4", type: "system", title: "New feature", message: "Voice analysis is now available in interview rooms.", time: "3d ago", read: true },
];

const iconMap = {
  interview: Mic,
  resume: FileText,
  account: AlertCircle,
  system: Info,
};

const colorMap = {
  interview: "bg-primary/10 text-primary",
  resume: "bg-success/10 text-success",
  account: "bg-warning/10 text-warning",
  system: "bg-accent/10 text-accent",
};

export function NotificationsDropdown() {
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL);
  const unread = notifications.filter((n) => !n.read).length;

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const clearAll = () => setNotifications([]);

  const markRead = (id: string) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <Bell className="w-5 h-5" />
          {unread > 0 && (
            <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-[10px] bg-destructive text-destructive-foreground border-0">
              {unread}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0" sideOffset={8}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="font-semibold text-sm">Notifications</div>
          <div className="flex gap-1">
            {unread > 0 && (
              <Button variant="ghost" size="sm" className="h-7 text-xs gap-1" onClick={markAllRead}>
                <CheckCheck className="w-3 h-3" /> Mark all read
              </Button>
            )}
            {notifications.length > 0 && (
              <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-destructive hover:text-destructive" onClick={clearAll}>
                <Trash2 className="w-3 h-3" /> Clear
              </Button>
            )}
          </div>
        </div>

        {/* List */}
        <div className="max-h-80 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="py-10 text-center text-sm text-muted-foreground">
              <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
              No notifications
            </div>
          ) : (
            notifications.map((n) => {
              const Icon = iconMap[n.type];
              return (
                <button
                  key={n.id}
                  onClick={() => markRead(n.id)}
                  className={`w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-muted/50 transition-colors border-b border-border last:border-0 ${!n.read ? "bg-primary/5" : ""}`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${colorMap[n.type]}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-sm truncate">{n.title}</span>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-primary shrink-0" />}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{n.message}</p>
                    <span className="text-xs text-muted-foreground mt-1 block">{n.time}</span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
