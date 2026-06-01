import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertTriangle, Loader2 } from "lucide-react";
import { userService } from "@/lib/api/userService";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function DeleteAccountModal({ open, onClose }: Props) {
  const navigate = useNavigate();
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);

  const isConfirmed = confirmation === "DELETE";

  const handleDelete = async () => {
    if (!isConfirmed) return;
    setLoading(true);
    try {
      await userService.deleteAccount();
      localStorage.removeItem("token");
      toast.success("Account deleted successfully");
      onClose();
      navigate({ to: "/login" });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to delete account";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setConfirmation("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-destructive" />
            </div>
            <DialogTitle className="text-destructive">Delete account</DialogTitle>
          </div>
          <DialogDescription>
            This action is permanent and cannot be undone. All your interviews, reports, and data
            will be deleted forever.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          <div className="rounded-lg bg-destructive/5 border border-destructive/20 p-4 text-sm text-destructive">
            You will lose all your interview history, analytics, and saved data.
          </div>

          <div className="space-y-2">
            <Label htmlFor="deleteConfirm">
              Type <span className="font-mono font-bold">DELETE</span> to confirm
            </Label>
            <Input
              id="deleteConfirm"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              placeholder="DELETE"
              className="font-mono"
              aria-describedby="delete-hint"
            />
            <p id="delete-hint" className="text-xs text-muted-foreground">
              This must match exactly (case-sensitive).
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={handleClose} disabled={loading}>
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={!isConfirmed || loading}
              onClick={handleDelete}
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Delete my account"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
