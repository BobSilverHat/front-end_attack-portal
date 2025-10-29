import { Switch, Route, Link, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import RunStudio from "@/pages/RunStudio";
import Analytics from "@/pages/Analytics";
import NotFound from "@/pages/not-found";
import Brackets from "@/components/ui/brackets";
import ThemeToggle from "@/components/ThemeToggle";
import { Shield, BarChart3, Play } from "lucide-react";

function Navigation() {
  const [location] = useLocation();
  
  return (
    <header className="relative glass-purple glass-glow border-b border-accent/20">
      <Brackets />
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="p-2 glass border-accent/20 text-accent-light">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-base font-bold font-mono uppercase tracking-wide text-primary">SALT SECURITY</h1>
            <p className="text-[10px] text-muted uppercase tracking-[0.3em]">Red Team Attack Simulator</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <nav className="flex items-center gap-2">
            <Link href="/">
              <a className={`relative px-4 py-2 text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-2 font-mono ${
                location === "/" 
                  ? "glass-purple border border-accent/30 text-primary" 
                  : "glass glass-hover border border-accent/10 text-secondary hover:text-primary"
              }`} data-testid="nav-run-studio">
                <Brackets />
                <Play size={14} />
                <span>Run Studio</span>
              </a>
            </Link>
            
            <Link href="/analytics">
              <a className={`relative px-4 py-2 text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-2 font-mono ${
                location === "/analytics" 
                  ? "glass-purple border border-accent/30 text-primary" 
                  : "glass glass-hover border border-accent/10 text-secondary hover:text-primary"
              }`} data-testid="nav-analytics">
                <Brackets />
                <BarChart3 size={14} />
                <span>Analytics</span>
              </a>
            </Link>
          </nav>
          
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={RunStudio} />
      <Route path="/analytics" component={Analytics} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-primary">
            <Navigation />
            <Router />
          </div>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
