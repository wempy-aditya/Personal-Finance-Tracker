import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="text-2xl font-bold">💰 FinanceTracker</div>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Take Control of Your{" "}
            <span className="text-primary">Finances</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            A simple and intuitive personal finance tracker designed for
            students and fresh graduates. Track your income, manage expenses,
            and understand your spending patterns.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <Link href="/register">
              <Button size="lg" className="text-lg px-8">
                Start Tracking Free
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-6 mt-24">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📝</span>
                Easy Recording
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Quickly add your daily income and expenses with just a few
                clicks. No complicated forms or confusing options.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📊</span>
                Visual Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                See your monthly financial summary at a glance with beautiful
                charts showing income vs expenses.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🏷️</span>
                Custom Categories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Create your own categories to organize transactions the way that
                makes sense to you.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Stats/Social Proof */}
        <div className="text-center mt-24 space-y-4">
          <h2 className="text-2xl font-semibold">
            Simple. Clean. Effective.
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Built with modern technologies like Next.js, Supabase, and Tailwind
            CSS. Fast, secure, and designed with user experience in mind.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 mt-16 border-t">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 FinanceTracker. A portfolio project.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <span>Built with Next.js</span>
            <span>•</span>
            <span>Powered by Supabase</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
