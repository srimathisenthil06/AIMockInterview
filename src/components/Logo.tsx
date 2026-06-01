import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 font-bold text-lg ${className}`}>
      <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center shadow-elegant">
        {/* GPT-inspired chat bubble icon */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
          <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.96 9.96 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" fill="currentColor" fillOpacity="0.9"/>
          <path d="M8 11h8M8 15h5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
      <span>Prep<span className="text-gradient">GPT</span></span>
    </Link>
  );
}
