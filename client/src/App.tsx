import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { WalletProvider } from "@/components/wallet-context";
import { SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppSidebar } from "@/components/app-sidebar";
import { TickerBar } from "@/components/ticker-bar";
import Home from "@/pages/home";
import Create from "@/pages/create";
import Tokens from "@/pages/tokens";
import TokenDetail from "@/pages/token-detail";
import Analytics from "@/pages/analytics";
import CreatorConsole from "@/pages/creator-console";
import Staking from "@/pages/staking";
import Leaderboard from "@/pages/leaderboard";
import HowItWorks from "@/pages/how-it-works";
import Portfolio from "@/pages/portfolio";
import Docs from "@/pages/docs";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/create" component={Create} />
      <Route path="/tokens" component={Tokens} />
      <Route path="/token/:mint" component={TokenDetail} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/console" component={CreatorConsole} />
      <Route path="/staking" component={Staking} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route path="/portfolio" component={Portfolio} />
      <Route path="/docs" component={Docs} />
      <Route component={NotFound} />
    </Switch>
  );
}

function MenuButton() {
  const { toggleSidebar } = useSidebar();
  
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleSidebar}
      className="shrink-0"
      data-testid="button-sidebar-toggle"
    >
      <Menu className="w-5 h-5" />
    </Button>
  );
}

function AppContent() {
  return (
    <div className="flex h-screen w-full bg-background">
      <AppSidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <header className="flex items-center gap-2 h-12 px-3 border-b border-border bg-background shrink-0">
          <MenuButton />
          <div className="w-px h-5 bg-border" />
          <div className="flex-1 overflow-hidden">
            <TickerBar />
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          <Router />
        </main>
      </div>
    </div>
  );
}

function App() {
  const sidebarStyle = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="pympfun-theme">
        <WalletProvider>
          <TooltipProvider>
            <SidebarProvider style={sidebarStyle as React.CSSProperties}>
              <AppContent />
            </SidebarProvider>
            <Toaster />
          </TooltipProvider>
        </WalletProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
