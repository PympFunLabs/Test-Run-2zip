import { Link, useLocation } from "wouter";
import { useWallet, useWalletModal } from "@/components/wallet-context";
import { Badge } from "@/components/ui/badge";
import { GlassButton, GlassBadge } from "@/components/glass-card";
import { motion } from "framer-motion";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Home,
  Zap,
  Rocket,
  BarChart3,
  FileText,
  Coins,
  Gift,
  Wallet,
  Trophy,
  Lock,
  Briefcase,
  BookOpen,
  ExternalLink,
} from "lucide-react";
import { SiX, SiGithub } from "react-icons/si";

const navigationItems = [
  { title: "Home", url: "/", icon: Home },
  { title: "Pulse", url: "/tokens", icon: Zap },
  { title: "Leaderboard", url: "/leaderboard", icon: Trophy },
  { title: "Staking", url: "/staking", icon: Lock },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
];

const toolItems: Array<{ title: string; url: string; icon: typeof Rocket; badge?: string }> = [
  { title: "Launch Coin", url: "/create", icon: Rocket },
  { title: "Portfolio", url: "/portfolio", icon: Briefcase },
  { title: "My Tokens", url: "/console", icon: Coins },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { wallet, disconnect } = useWallet();
  const { setVisible } = useWalletModal();
  const { setOpenMobile, isMobile } = useSidebar();

  const handleNavClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  const handleConnect = () => {
    setVisible(true);
  };

  return (
    <Sidebar className="glass-sidebar border-r-0">
      <SidebarHeader className="p-4">
        <Link href="/">
          <motion.div 
            className="flex items-center gap-2 cursor-pointer" 
            data-testid="sidebar-logo"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div 
              className="w-10 h-10 flex items-center justify-center"
              animate={{ 
                filter: [
                  "drop-shadow(0 4px 12px rgba(0, 245, 255, 0.3))",
                  "drop-shadow(0 4px 20px rgba(0, 245, 255, 0.5))",
                  "drop-shadow(0 4px 12px rgba(0, 245, 255, 0.3))",
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <img src="/logo.png" alt="PympFun" className="w-full h-full object-contain" />
            </motion.div>
            <div>
              <span className="text-xl font-bold text-foreground">Pymp</span>
              <motion.span 
                className="text-xl font-bold text-cyan"
                animate={{ 
                  textShadow: [
                    "0 0 10px rgba(0,245,255,0.3)",
                    "0 0 20px rgba(0,245,255,0.5)",
                    "0 0 10px rgba(0,245,255,0.3)",
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Fun
              </motion.span>
            </div>
          </motion.div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-4">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item, index) => {
                const isActive = location === item.url;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <SidebarMenuItem>
                      <SidebarMenuButton 
                        asChild 
                        isActive={isActive}
                        className={isActive ? "glass-cyan" : ""}
                      >
                        <Link href={item.url} onClick={handleNavClick} data-testid={`nav-${item.title.toLowerCase()}`}>
                          <item.icon className={isActive ? "text-cyan" : ""} />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </motion.div>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="bg-white/20 dark:bg-white/10" />

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-4">
            Your Tools
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {toolItems.map((item, index) => {
                const isActive = location === item.url;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <SidebarMenuItem>
                      <SidebarMenuButton 
                        asChild 
                        isActive={isActive}
                        className={isActive ? "glass-cyan" : ""}
                      >
                        <Link href={item.url} onClick={handleNavClick} data-testid={`tool-${item.title.toLowerCase().replace(' ', '-')}`}>
                          <item.icon className={isActive ? "text-cyan" : ""} />
                          <span>{item.title}</span>
                          {item.badge && (
                            <GlassBadge variant="cyan" className="ml-auto">
                              {item.badge}
                            </GlassBadge>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </motion.div>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="bg-white/20 dark:bg-white/10" />

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-4">
            Creator Rewards
          </SidebarGroupLabel>
          <SidebarGroupContent className="px-3">
            <motion.div 
              className="p-4 rounded-xl glass-cyan"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Gift className="w-4 h-4 text-cyan" />
                </motion.div>
                <span className="text-sm font-medium text-foreground">Your Earnings</span>
              </div>
              <motion.p 
                className="text-2xl font-bold text-cyan mb-1"
                animate={{ 
                  textShadow: [
                    "0 0 0 transparent",
                    "0 0 10px rgba(0,245,255,0.5)",
                    "0 0 0 transparent",
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                $0.00
              </motion.p>
              <p className="text-xs text-muted-foreground">
                {wallet.connected ? "No earnings yet" : "Connect wallet to view"}
              </p>
            </motion.div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 space-y-3">
        <SidebarSeparator className="bg-white/20 dark:bg-white/10" />
        
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-muted-foreground px-1 mb-2">Support</p>
          
          <Link href="/docs" onClick={handleNavClick}>
            <div 
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-1 py-1.5 cursor-pointer"
              data-testid="link-docs"
            >
              <FileText className="w-4 h-4" />
              <span>Docs</span>
            </div>
          </Link>
          
          <a 
            href="https://x.com/PympFunX" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-1 py-1.5"
            data-testid="link-twitter"
          >
            <SiX className="w-4 h-4" />
            <span>X (Twitter)</span>
            <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
          </a>
          
          <a 
            href="https://github.com/PympFunLabs" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-1 py-1.5"
            data-testid="link-github"
          >
            <SiGithub className="w-4 h-4" />
            <span>GitHub</span>
            <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
          </a>
          
          <Link href="/how-it-works" onClick={handleNavClick}>
            <div 
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-1 py-1.5 cursor-pointer"
              data-testid="link-how-it-works"
            >
              <BookOpen className="w-4 h-4" />
              <span>How It Works</span>
            </div>
          </Link>
        </div>
        
        <GlassButton
          onClick={wallet.connected ? disconnect : handleConnect}
          variant={wallet.connected ? "outline" : "cyan"}
          className="w-full"
          data-testid="sidebar-wallet-button"
        >
          <Wallet className="w-4 h-4" />
          {wallet.connected ? (
            <span className="font-mono text-xs">
              {wallet.address?.slice(0, 4)}...{wallet.address?.slice(-4)}
            </span>
          ) : (
            "Connect Wallet"
          )}
        </GlassButton>
      </SidebarFooter>
    </Sidebar>
  );
}
