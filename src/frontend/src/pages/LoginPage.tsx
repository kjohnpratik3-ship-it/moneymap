import { Button } from "@/components/ui/button";
import { BarChart3, Lock, TrendingDown } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const { login, isLoading } = useAuth();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border px-6 py-4 flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <BarChart3 className="h-4 w-4" />
        </div>
        <span className="font-display font-bold text-lg tracking-tight text-foreground">
          BudgetFlow
        </span>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md space-y-8 text-center">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
                <TrendingDown className="h-10 w-10 text-primary" />
              </div>
              <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-foreground border-2 border-background">
                <Lock className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>

          {/* Headline */}
          <div className="space-y-3">
            <h1 className="font-display text-3xl font-bold text-foreground tracking-tight">
              Your money, clearly
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed max-w-sm mx-auto">
              Track every dollar, understand your spending habits, and take
              control of your budget — all in one place.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 py-4">
            {[
              { label: "Monthly summaries", icon: "📊" },
              { label: "Category breakdown", icon: "🏷️" },
              { label: "Transaction history", icon: "📋" },
            ].map((f) => (
              <div
                key={f.label}
                className="flex flex-col items-center gap-2 rounded-xl bg-card border border-border p-4"
              >
                <span className="text-2xl" role="img" aria-label={f.label}>
                  {f.icon}
                </span>
                <span className="text-xs font-medium text-muted-foreground text-center leading-tight">
                  {f.label}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="space-y-4">
            <Button
              size="lg"
              className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={login}
              disabled={isLoading}
              data-ocid="login-btn"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                  Connecting…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Sign in with Internet Identity
                </span>
              )}
            </Button>
            <p className="text-xs text-muted-foreground">
              Secured by{" "}
              <a
                href="https://identity.ic0.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Internet Identity
              </a>{" "}
              — no password required.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-muted/40 border-t border-border px-6 py-4">
        <p className="text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
