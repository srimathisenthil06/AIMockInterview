import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Loader2, CreditCard } from "lucide-react";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onClose: () => void;
  plan: "pro" | "career";
}

const plans = {
  pro: {
    name: "Pro",
    monthlyPrice: 19,
    yearlyPrice: 15,
    features: [
      "Unlimited mock interviews",
      "Full AI feedback & scoring",
      "Voice + camera analysis",
      "Analytics dashboard",
      "PDF report downloads",
      "Priority email support",
    ],
  },
  career: {
    name: "Career",
    monthlyPrice: 39,
    yearlyPrice: 31,
    features: [
      "Everything in Pro",
      "1:1 coach session per month",
      "Resume rewrite service",
      "LinkedIn profile review",
      "Priority support (24h)",
      "Job referral network access",
    ],
  },
};

export function PricingModal({ open, onClose, plan }: Props) {
  const [yearly, setYearly] = useState(false);
  const [loading, setLoading] = useState(false);
  const data = plans[plan];
  const price = yearly ? data.yearlyPrice : data.monthlyPrice;
  const savings = Math.round(((data.monthlyPrice - data.yearlyPrice) / data.monthlyPrice) * 100);

  const handleSubscribe = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    toast.success(`${data.name} plan activated! (Demo mode)`);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span>PrepGPT {data.name}</span>
            <Badge className="bg-gradient-primary text-primary-foreground border-0">
              {plan === "pro" ? "Most Popular" : "Best Value"}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-3 mt-2">
          <button
            onClick={() => setYearly(false)}
            className={`text-sm font-medium px-3 py-1 rounded-lg transition-colors ${!yearly ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setYearly(true)}
            className={`text-sm font-medium px-3 py-1 rounded-lg transition-colors flex items-center gap-1.5 ${yearly ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            Yearly
            <Badge className="bg-success/20 text-success border-success/30 text-[10px] px-1.5 py-0">
              Save {savings}%
            </Badge>
          </button>
        </div>

        {/* Price */}
        <div className="text-center py-4">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-5xl font-bold">${price}</span>
            <span className="text-muted-foreground">/month</span>
          </div>
          {yearly && (
            <p className="text-xs text-muted-foreground mt-1">Billed as ${price * 12}/year</p>
          )}
        </div>

        {/* Features */}
        <ul className="space-y-2 mb-4">
          {data.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-success shrink-0" /> {f}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Button onClick={handleSubscribe} disabled={loading} className="w-full bg-gradient-primary shadow-elegant">
          {loading ? (
            <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Processing…</>
          ) : (
            <><CreditCard className="w-4 h-4 mr-2" /> Subscribe to {data.name}</>
          )}
        </Button>
        <p className="text-xs text-center text-muted-foreground mt-2">
          Cancel anytime. No hidden fees.
        </p>
      </DialogContent>
    </Dialog>
  );
}
