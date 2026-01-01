import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { 
  Book, 
  Rocket, 
  Coins, 
  BarChart3, 
  Lock, 
  Shield, 
  Zap, 
  Gift, 
  Users, 
  TrendingUp,
  Code,
  Layers,
  ChevronRight,
  ChevronDown,
  Search,
  Home,
  Sparkles,
  Wallet,
  RefreshCw,
  Settings,
  Award,
  DollarSign,
  Percent,
  Target,
  CheckCircle2,
  Info,
  AlertTriangle,
  HelpCircle,
  Menu,
  X,
} from "lucide-react";
import { GlassButton } from "@/components/glass-card";
import { ParticleField, PulseGlow } from "@/components/animated-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface DocSection {
  id: string;
  title: string;
  icon: typeof Book;
  subsections: { id: string; title: string }[];
}

const docSections: DocSection[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: Rocket,
    subsections: [
      { id: "introduction", title: "Introduction" },
      { id: "quick-start", title: "Quick Start Guide" },
      { id: "connect-wallet", title: "Connecting Your Wallet" },
    ],
  },
  {
    id: "token-creation",
    title: "Token Creation",
    icon: Coins,
    subsections: [
      { id: "create-token", title: "Creating Your First Token" },
      { id: "tokenomics", title: "Configure Tokenomics" },
      { id: "launch-options", title: "Launch Options" },
      { id: "fees-structure", title: "Fee Structure" },
    ],
  },
  {
    id: "trading",
    title: "Trading & Discovery",
    icon: TrendingUp,
    subsections: [
      { id: "browse-tokens", title: "Browse Tokens" },
      { id: "bonding-curve", title: "Bonding Curve Trading" },
      { id: "token-graduation", title: "Token Graduation" },
      { id: "trading-tips", title: "Trading Tips" },
    ],
  },
  {
    id: "staking",
    title: "Staking",
    icon: Lock,
    subsections: [
      { id: "staking-overview", title: "Staking Overview" },
      { id: "stake-tokens", title: "How to Stake" },
      { id: "rewards", title: "Earning Rewards" },
      { id: "unstaking", title: "Unstaking Process" },
    ],
  },
  {
    id: "creator-tools",
    title: "Creator Tools",
    icon: Settings,
    subsections: [
      { id: "creator-console", title: "Creator Console" },
      { id: "analytics-dashboard", title: "Analytics Dashboard" },
      { id: "manage-tokens", title: "Managing Your Tokens" },
      { id: "creator-earnings", title: "Creator Earnings" },
    ],
  },
  {
    id: "security",
    title: "Safety & Security",
    icon: Shield,
    subsections: [
      { id: "anti-rug", title: "Anti-Rug Features" },
      { id: "smart-contracts", title: "Smart Contract Safety" },
      { id: "best-practices", title: "Security Best Practices" },
    ],
  },
  {
    id: "faq",
    title: "FAQ",
    icon: HelpCircle,
    subsections: [
      { id: "general-faq", title: "General Questions" },
      { id: "technical-faq", title: "Technical Questions" },
      { id: "troubleshooting", title: "Troubleshooting" },
    ],
  },
];

export default function Docs() {
  const [activeSection, setActiveSection] = useState("getting-started");
  const [activeSubsection, setActiveSubsection] = useState("introduction");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSections, setExpandedSections] = useState<string[]>(["getting-started"]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Scroll main content to top when section changes
  useEffect(() => {
    if (mainContentRef.current) {
      mainContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSection, activeSubsection]);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const navigateTo = (sectionId: string, subsectionId: string) => {
    setActiveSection(sectionId);
    setActiveSubsection(subsectionId);
    if (!expandedSections.includes(sectionId)) {
      setExpandedSections(prev => [...prev, sectionId]);
    }
    setMobileMenuOpen(false);
  };

  const filteredSections = docSections.filter(section => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      section.title.toLowerCase().includes(query) ||
      section.subsections.some(sub => sub.title.toLowerCase().includes(query))
    );
  });

  const renderContent = () => {
    const key = `${activeSection}-${activeSubsection}`;
    
    switch (key) {
      case "getting-started-introduction":
        return <IntroductionContent />;
      case "getting-started-quick-start":
        return <QuickStartContent />;
      case "getting-started-connect-wallet":
        return <ConnectWalletContent />;
      case "token-creation-create-token":
        return <CreateTokenContent />;
      case "token-creation-tokenomics":
        return <TokenomicsContent />;
      case "token-creation-launch-options":
        return <LaunchOptionsContent />;
      case "token-creation-fees-structure":
        return <FeesStructureContent />;
      case "trading-browse-tokens":
        return <BrowseTokensContent />;
      case "trading-bonding-curve":
        return <BondingCurveContent />;
      case "trading-token-graduation":
        return <TokenGraduationContent />;
      case "trading-trading-tips":
        return <TradingTipsContent />;
      case "staking-staking-overview":
        return <StakingOverviewContent />;
      case "staking-stake-tokens":
        return <StakeTokensContent />;
      case "staking-rewards":
        return <RewardsContent />;
      case "staking-unstaking":
        return <UnstakingContent />;
      case "creator-tools-creator-console":
        return <CreatorConsoleContent />;
      case "creator-tools-analytics-dashboard":
        return <AnalyticsDashboardContent />;
      case "creator-tools-manage-tokens":
        return <ManageTokensContent />;
      case "creator-tools-creator-earnings":
        return <CreatorEarningsContent />;
      case "security-anti-rug":
        return <AntiRugContent />;
      case "security-smart-contracts":
        return <SmartContractsContent />;
      case "security-best-practices":
        return <BestPracticesContent />;
      case "faq-general-faq":
        return <GeneralFAQContent />;
      case "faq-technical-faq":
        return <TechnicalFAQContent />;
      case "faq-troubleshooting":
        return <TroubleshootingContent />;
      default:
        return <IntroductionContent />;
    }
  };

  const Sidebar = () => (
    <div className="w-full h-full flex flex-col">
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search docs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-slate-100/80 border-slate-200 focus:border-cyan focus:ring-cyan/20"
            data-testid="input-docs-search"
          />
        </div>
      </div>
      
      <ScrollArea className="flex-1 px-2">
        <nav className="space-y-1 pb-4">
          {filteredSections.map((section) => (
            <div key={section.id}>
              <button
                onClick={() => toggleSection(section.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                  activeSection === section.id
                    ? "text-cyan bg-gradient-to-r from-cyan/15 to-cyan/5 shadow-sm"
                    : "text-slate-700 hover:bg-slate-100/80"
                )}
                data-testid={`docs-section-${section.id}`}
              >
                <section.icon className={cn(
                  "w-4 h-4 flex-shrink-0",
                  activeSection === section.id ? "text-cyan" : "text-slate-500"
                )} />
                <span className="flex-1 text-left">{section.title}</span>
                {expandedSections.includes(section.id) ? (
                  <ChevronDown className="w-4 h-4 flex-shrink-0 text-slate-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 flex-shrink-0 text-slate-400" />
                )}
              </button>
              
              <AnimatePresence>
                {expandedSections.includes(section.id) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="ml-6 mt-1 space-y-0.5 border-l-2 border-slate-200 pl-3">
                      {section.subsections.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => navigateTo(section.id, sub.id)}
                          className={cn(
                            "w-full text-left px-3 py-2 rounded-md text-sm transition-all",
                            activeSection === section.id && activeSubsection === sub.id
                              ? "text-cyan bg-cyan/10 font-medium border-l-2 border-cyan -ml-[3px] pl-[14px]"
                              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/60"
                          )}
                          data-testid={`docs-subsection-${sub.id}`}
                        >
                          {sub.title}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>
      </ScrollArea>
      
      <div className="p-4 border-t border-slate-200">
        <Link href="/">
          <Button variant="outline" className="w-full bg-white/50 border-slate-200 text-slate-700 hover:bg-slate-50" data-testid="button-back-home">
            <Home className="w-4 h-4" />
            Back to App
          </Button>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-cyan/5 relative overflow-hidden">
      <ParticleField count={15} />
      <PulseGlow className="w-[400px] h-[400px] top-0 right-0 -translate-y-1/4 translate-x-1/4" />
      
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="PympFun" className="w-8 h-8" />
            <span className="font-bold">
              <span className="text-slate-800">Pymp</span>
              <span className="text-cyan">Fun</span>
              <span className="text-slate-500 ml-1 text-sm">Docs</span>
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-600 hover:text-slate-900"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>
      
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="lg:hidden fixed left-0 top-14 bottom-0 w-80 max-w-[85vw] bg-white/95 backdrop-blur-xl z-50 border-r border-slate-200 shadow-2xl"
            >
              <Sidebar />
            </motion.div>
          </>
        )}
      </AnimatePresence>
      
      <div className="flex flex-1 relative overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col w-72 h-full bg-white/70 backdrop-blur-xl border-r border-slate-200">
          <div className="p-4 border-b border-slate-200">
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer" data-testid="docs-logo">
                <img src="/logo.png" alt="PympFun" className="w-8 h-8" />
                <span className="font-bold">
                  <span className="text-slate-800">Pymp</span>
                  <span className="text-cyan">Fun</span>
                  <span className="text-slate-500 ml-1 text-sm">Docs</span>
                </span>
              </div>
            </Link>
          </div>
          <Sidebar />
        </aside>
        
        {/* Main Content */}
        <main 
          ref={mainContentRef}
          className="flex-1 min-w-0 overflow-y-auto"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            <motion.div
              key={`${activeSection}-${activeSubsection}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}

// Documentation Content Components

function DocSection({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("space-y-6", className)}>{children}</div>;
}

function DocTitle({ icon: Icon, children }: { icon: typeof Book; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan/20 to-cyan/5 shadow-sm">
        <Icon className="w-6 h-6 text-cyan" />
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900" data-testid="text-doc-title">{children}</h1>
    </div>
  );
}

function DocSubtitle({ children }: { children: React.ReactNode }) {
  return <p className="text-slate-600 text-lg">{children}</p>;
}

function DocParagraph({ children }: { children: React.ReactNode }) {
  return <p className="text-slate-700 leading-relaxed">{children}</p>;
}

function DocHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800">{children}</h2>;
}

function DocSubheading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-medium mt-6 mb-3 text-slate-800">{children}</h3>;
}

function DocList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 my-4">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-cyan flex-shrink-0 mt-0.5" />
          <span className="text-slate-700">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DocCard({ icon: Icon, title, children }: { icon: typeof Book; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-5 sm:p-6 border border-slate-200/60 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-5 h-5 text-cyan" />
        <h3 className="font-semibold text-slate-800">{title}</h3>
      </div>
      <div className="text-slate-600 text-sm leading-relaxed">{children}</div>
    </div>
  );
}

function DocNote({ type = "info", children }: { type?: "info" | "warning" | "tip"; children: React.ReactNode }) {
  const config = {
    info: { icon: Info, bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-600 dark:text-blue-400" },
    warning: { icon: AlertTriangle, bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-600 dark:text-amber-400" },
    tip: { icon: Sparkles, bg: "bg-cyan/10", border: "border-cyan/30", text: "text-cyan" },
  };
  const { icon: Icon, bg, border, text } = config[type];
  
  return (
    <div className={cn("rounded-lg p-4 border my-4", bg, border)}>
      <div className={cn("flex items-start gap-3", text)}>
        <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <div className="text-sm">{children}</div>
      </div>
    </div>
  );
}

function StepList({ steps }: { steps: { title: string; description: string }[] }) {
  return (
    <div className="space-y-5 my-6">
      {steps.map((step, index) => (
        <div key={index} className="flex gap-4">
          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-cyan to-cyan/70 flex items-center justify-center text-white font-bold text-sm shadow-sm">
            {index + 1}
          </div>
          <div className="flex-1 min-w-0 pt-1">
            <h4 className="font-semibold text-slate-800 mb-1">{step.title}</h4>
            <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// Content Components

function IntroductionContent() {
  return (
    <DocSection>
      <DocTitle icon={Book}>Introduction to PympFun</DocTitle>
      <DocSubtitle>
        The next-generation Solana memecoin launchpad with real utility for creators and holders.
      </DocSubtitle>
      
      <DocParagraph>
        PympFun is a Solana-native launchpad that combines the simplicity of one-click token creation 
        with powerful, verifiable utility features. Whether you're a creator looking to launch your 
        memecoin or a trader seeking new opportunities, PympFun provides the tools you need.
      </DocParagraph>
      
      <DocHeading>What Makes PympFun Different?</DocHeading>
      
      <div className="grid sm:grid-cols-2 gap-4">
        <DocCard icon={Rocket} title="Instant Launch">
          Create and launch your memecoin in seconds with no coding required. Our intuitive wizard 
          guides you through the entire process.
        </DocCard>
        <DocCard icon={Shield} title="Built-in Safety">
          Anti-rug features, transparent fee structures, and audit-ready smart contracts protect 
          both creators and holders.
        </DocCard>
        <DocCard icon={Gift} title="Holder Rewards">
          Staking pools allow token holders to earn rewards, creating long-term value and community engagement.
        </DocCard>
        <DocCard icon={TrendingUp} title="Real Utility">
          Automated buyback & burn, fee splits, and AMM migration provide actual utility beyond speculation.
        </DocCard>
      </div>
      
      <DocHeading>Key Features</DocHeading>
      <DocList items={[
        "One-click token creation with no code required",
        "Configurable tokenomics and fee structures",
        "Bonding curve trading with automatic graduation to AMM",
        "Staking pools for holder rewards",
        "Automated buyback and burn mechanisms",
        "Creator console for token management",
        "Real-time analytics and leaderboards",
        "Anti-rug guardrails and safety features",
      ]} />
      
      <DocNote type="tip">
        New to PympFun? Start with our <strong>Quick Start Guide</strong> to launch your first token in minutes!
      </DocNote>
    </DocSection>
  );
}

function QuickStartContent() {
  return (
    <DocSection>
      <DocTitle icon={Zap}>Quick Start Guide</DocTitle>
      <DocSubtitle>Launch your first token in under 5 minutes.</DocSubtitle>
      
      <DocParagraph>
        Follow these simple steps to create and launch your memecoin on PympFun. 
        No coding or technical knowledge required!
      </DocParagraph>
      
      <StepList steps={[
        {
          title: "Connect Your Wallet",
          description: "Click the 'Connect Wallet' button and select your Solana wallet (Phantom, Solflare, etc.). Make sure you have some SOL for transaction fees."
        },
        {
          title: "Navigate to Launch Coin",
          description: "Click on 'Launch Coin' in the sidebar or the 'Create Your Token' button on the homepage."
        },
        {
          title: "Enter Token Details",
          description: "Provide your token name, symbol, description, and upload a logo. Choose a memorable name that represents your project."
        },
        {
          title: "Configure Tokenomics",
          description: "Set your initial supply, fee percentages, and any special features like buyback & burn or staking rewards."
        },
        {
          title: "Review and Launch",
          description: "Review all details, pay the creation fee, and confirm the transaction in your wallet. Your token is now live!"
        },
      ]} />
      
      <DocNote type="info">
        The creation process requires a small amount of SOL for the transaction fee. 
        Make sure your wallet is funded before starting.
      </DocNote>
      
      <DocHeading>After Launch</DocHeading>
      <DocParagraph>
        Once your token is live, it enters the bonding curve phase. During this phase:
      </DocParagraph>
      <DocList items={[
        "Traders can buy and sell using the bonding curve",
        "Price increases with each purchase",
        "Monitor progress in your Creator Console",
        "Engage with your community to drive adoption",
        "Once graduation threshold is met, liquidity migrates to AMM",
      ]} />
    </DocSection>
  );
}

function ConnectWalletContent() {
  return (
    <DocSection>
      <DocTitle icon={Wallet}>Connecting Your Wallet</DocTitle>
      <DocSubtitle>Set up your Solana wallet to interact with PympFun.</DocSubtitle>
      
      <DocHeading>Supported Wallets</DocHeading>
      <DocParagraph>
        PympFun supports all major Solana wallets:
      </DocParagraph>
      <DocList items={[
        "Phantom (Recommended)",
        "Solflare",
        "Backpack",
        "Glow",
        "Trust Wallet",
        "Ledger (via supported wallet apps)",
      ]} />
      
      <DocHeading>How to Connect</DocHeading>
      <StepList steps={[
        {
          title: "Install a Wallet",
          description: "If you don't have a Solana wallet, download Phantom from phantom.app or Solflare from solflare.com."
        },
        {
          title: "Create or Import Account",
          description: "Follow the wallet setup to create a new account or import an existing one using your seed phrase."
        },
        {
          title: "Fund Your Wallet",
          description: "Transfer SOL to your wallet from an exchange or another wallet. You'll need SOL for transaction fees."
        },
        {
          title: "Connect to PympFun",
          description: "Click 'Connect Wallet' on PympFun and select your wallet. Approve the connection in your wallet app."
        },
      ]} />
      
      <DocNote type="warning">
        Never share your seed phrase or private keys with anyone. PympFun will never ask for this information.
      </DocNote>
    </DocSection>
  );
}

function CreateTokenContent() {
  return (
    <DocSection>
      <DocTitle icon={Coins}>Creating Your First Token</DocTitle>
      <DocSubtitle>Step-by-step guide to launching your memecoin.</DocSubtitle>
      
      <DocParagraph>
        PympFun makes token creation simple and accessible. Our intuitive token creation wizard 
        guides you through each step, from naming your token to configuring advanced features.
      </DocParagraph>
      
      <DocHeading>Token Details</DocHeading>
      <DocSubheading>Name</DocSubheading>
      <DocParagraph>
        Choose a memorable, unique name for your token. This will be displayed everywhere your token appears.
        Keep it short, catchy, and easy to remember.
      </DocParagraph>
      
      <DocSubheading>Symbol</DocSubheading>
      <DocParagraph>
        The ticker symbol (e.g., BTC, ETH, SOL). Usually 3-5 characters in uppercase. 
        This appears alongside prices and in trading interfaces.
      </DocParagraph>
      
      <DocSubheading>Description</DocSubheading>
      <DocParagraph>
        Describe your token's purpose, utility, or theme. A good description helps potential 
        holders understand what makes your token special.
      </DocParagraph>
      
      <DocSubheading>Logo</DocSubheading>
      <DocParagraph>
        Upload a square image (recommended 400x400px or larger) that represents your token. 
        This will appear in listings, charts, and wallets.
      </DocParagraph>
      
      <DocNote type="tip">
        A professional-looking logo and clear description can significantly increase interest in your token!
      </DocNote>
    </DocSection>
  );
}

function TokenomicsContent() {
  return (
    <DocSection>
      <DocTitle icon={BarChart3}>Configure Tokenomics</DocTitle>
      <DocSubtitle>Customize your token's economic structure.</DocSubtitle>
      
      <DocHeading>Supply Settings</DocHeading>
      <DocParagraph>
        PympFun uses a standard supply model that ensures fair distribution:
      </DocParagraph>
      <DocList items={[
        "Total Supply: 1,000,000,000 tokens (1 billion)",
        "All tokens are available for trading from launch",
        "No team allocation or hidden reserves",
        "Fair launch with bonding curve pricing",
      ]} />
      
      <DocHeading>Fee Configuration</DocHeading>
      <DocParagraph>
        Configure how fees are distributed on each transaction:
      </DocParagraph>
      
      <div className="grid sm:grid-cols-2 gap-4 my-4">
        <DocCard icon={DollarSign} title="Creator Fee">
          Percentage that goes to you as the creator. Use this to fund development, marketing, or community rewards.
        </DocCard>
        <DocCard icon={RefreshCw} title="Buyback & Burn">
          Automatically purchases and burns tokens, reducing supply and potentially increasing value over time.
        </DocCard>
        <DocCard icon={Gift} title="Holder Rewards">
          Portion distributed to staking pools for holders who stake their tokens.
        </DocCard>
        <DocCard icon={Layers} title="Liquidity Pool">
          Reserved for the eventual AMM liquidity pool after graduation.
        </DocCard>
      </div>
      
      <DocNote type="info">
        Total fees are capped to ensure traders aren't overcharged. Balance fees carefully to attract traders while generating sustainable revenue.
      </DocNote>
    </DocSection>
  );
}

function LaunchOptionsContent() {
  return (
    <DocSection>
      <DocTitle icon={Rocket}>Launch Options</DocTitle>
      <DocSubtitle>Choose how your token launches and operates.</DocSubtitle>
      
      <DocHeading>Bonding Curve</DocHeading>
      <DocParagraph>
        All tokens launch on a bonding curve, which provides instant liquidity and fair price discovery:
      </DocParagraph>
      <DocList items={[
        "Price starts low and increases with each purchase",
        "Instant buy/sell without traditional order books",
        "Mathematical formula ensures fair pricing",
        "Progress toward graduation is visible to all traders",
      ]} />
      
      <DocHeading>Graduation Threshold</DocHeading>
      <DocParagraph>
        When your token reaches the graduation threshold (typically $69,000 market cap), 
        it automatically migrates to a full AMM with locked liquidity:
      </DocParagraph>
      <DocList items={[
        "Liquidity is locked for security",
        "Trading moves to standard AMM pools",
        "Token gains wider accessibility",
        "Creator rewards continue as configured",
      ]} />
      
      <DocNote type="tip">
        Engage your community during the bonding phase to accelerate graduation!
      </DocNote>
    </DocSection>
  );
}

function FeesStructureContent() {
  return (
    <DocSection>
      <DocTitle icon={Percent}>Fee Structure</DocTitle>
      <DocSubtitle>Understanding PympFun's transparent fee system.</DocSubtitle>
      
      <DocHeading>Platform Fees</DocHeading>
      <DocParagraph>
        PympFun charges minimal platform fees to maintain the service:
      </DocParagraph>
      <DocList items={[
        "Token Creation: Small SOL fee for on-chain deployment",
        "Trading Fee: 1% per transaction (split between platform and creator)",
        "No hidden fees or charges",
      ]} />
      
      <DocHeading>Creator-Configured Fees</DocHeading>
      <DocParagraph>
        As a creator, you can configure how transaction fees are distributed:
      </DocParagraph>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm my-4">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-4">Fee Type</th>
              <th className="text-left py-2 px-4">Range</th>
              <th className="text-left py-2 px-4">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border">
              <td className="py-2 px-4">Creator Fee</td>
              <td className="py-2 px-4">0-5%</td>
              <td className="py-2 px-4">Direct earnings to creator wallet</td>
            </tr>
            <tr className="border-b border-border">
              <td className="py-2 px-4">Buyback</td>
              <td className="py-2 px-4">0-3%</td>
              <td className="py-2 px-4">Automated token buyback and burn</td>
            </tr>
            <tr className="border-b border-border">
              <td className="py-2 px-4">Staking Rewards</td>
              <td className="py-2 px-4">0-5%</td>
              <td className="py-2 px-4">Distributed to staking pools</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <DocNote type="info">
        All fees are visible on-chain and can be verified by anyone. Transparency is core to PympFun.
      </DocNote>
    </DocSection>
  );
}

function BrowseTokensContent() {
  return (
    <DocSection>
      <DocTitle icon={Search}>Browse Tokens</DocTitle>
      <DocSubtitle>Discover new tokens and trading opportunities.</DocSubtitle>
      
      <DocHeading>Token Discovery</DocHeading>
      <DocParagraph>
        The Pulse page provides real-time access to all tokens on PympFun:
      </DocParagraph>
      
      <DocSubheading>Filters</DocSubheading>
      <DocList items={[
        "All: View every token on the platform",
        "Trending: Highest volume and activity",
        "Bonding: Tokens still in bonding curve phase",
        "Graduated: Tokens that have reached AMM",
        "New: Recently launched tokens",
      ]} />
      
      <DocSubheading>Sorting Options</DocSubheading>
      <DocList items={[
        "Market Cap: Highest to lowest value",
        "Liquidity: Most liquid tokens first",
        "Bonding Progress: Closest to graduation",
      ]} />
      
      <DocHeading>Token Cards</DocHeading>
      <DocParagraph>
        Each token card displays key information at a glance:
      </DocParagraph>
      <DocList items={[
        "Token name, symbol, and logo",
        "Current price and 24h change",
        "Market cap and liquidity",
        "Bonding progress (if applicable)",
        "Graduation status",
      ]} />
      
      <DocNote type="tip">
        Click on any token card to view detailed information, charts, and trading interface.
      </DocNote>
    </DocSection>
  );
}

function BondingCurveContent() {
  return (
    <DocSection>
      <DocTitle icon={TrendingUp}>Bonding Curve Trading</DocTitle>
      <DocSubtitle>How PympFun's bonding curve mechanism works.</DocSubtitle>
      
      <DocHeading>What is a Bonding Curve?</DocHeading>
      <DocParagraph>
        A bonding curve is a mathematical formula that determines token price based on supply. 
        As more tokens are bought, the price increases; as tokens are sold, the price decreases.
      </DocParagraph>
      
      <DocHeading>Key Benefits</DocHeading>
      <DocList items={[
        "Instant Liquidity: Buy and sell anytime without waiting for counterparties",
        "Fair Pricing: Mathematical formula ensures consistent, predictable pricing",
        "No Front-Running: Price is determined by the curve, not order manipulation",
        "Transparent Progress: Everyone can see how close to graduation",
      ]} />
      
      <DocHeading>How It Works</DocHeading>
      <StepList steps={[
        {
          title: "Token Launches",
          description: "Token starts at the beginning of the curve with a low initial price."
        },
        {
          title: "Buying Increases Price",
          description: "Each purchase moves the price up along the curve. Earlier buyers get lower prices."
        },
        {
          title: "Selling Decreases Price",
          description: "Selling tokens moves the price back down the curve, providing liquidity."
        },
        {
          title: "Graduation",
          description: "When market cap reaches threshold, liquidity is locked and moves to AMM."
        },
      ]} />
      
      <DocNote type="warning">
        Bonding curves can be volatile. Early buyers benefit from lower prices but take more risk. 
        Always do your own research before investing.
      </DocNote>
    </DocSection>
  );
}

function TokenGraduationContent() {
  return (
    <DocSection>
      <DocTitle icon={Award}>Token Graduation</DocTitle>
      <DocSubtitle>What happens when a token graduates to AMM.</DocSubtitle>
      
      <DocHeading>Graduation Process</DocHeading>
      <DocParagraph>
        When a token reaches its graduation threshold (typically $69,000 market cap), 
        it automatically migrates from the bonding curve to a decentralized AMM.
      </DocParagraph>
      
      <DocHeading>What Changes</DocHeading>
      <DocList items={[
        "Liquidity is locked and added to AMM pools (Raydium/Orca)",
        "Trading continues on standard DEX interfaces",
        "Token becomes accessible on any Solana DEX aggregator",
        "Price is now determined by market supply/demand",
        "Creator rewards continue based on configured fees",
      ]} />
      
      <DocHeading>Benefits of Graduation</DocHeading>
      <DocList items={[
        "Wider accessibility and visibility",
        "Integration with DEX aggregators",
        "Locked liquidity provides holder security",
        "Potential for listing on centralized exchanges",
      ]} />
    </DocSection>
  );
}

function TradingTipsContent() {
  return (
    <DocSection>
      <DocTitle icon={Target}>Trading Tips</DocTitle>
      <DocSubtitle>Best practices for trading on PympFun.</DocSubtitle>
      
      <DocHeading>Research First</DocHeading>
      <DocList items={[
        "Check the token's description and creator information",
        "Review social links and community activity",
        "Look at holder distribution for whale concentration",
        "Understand the tokenomics and fee structure",
      ]} />
      
      <DocHeading>Risk Management</DocHeading>
      <DocList items={[
        "Only invest what you can afford to lose",
        "Diversify across multiple tokens",
        "Set profit targets and stick to them",
        "Be aware of slippage on large trades",
      ]} />
      
      <DocHeading>Timing Considerations</DocHeading>
      <DocList items={[
        "Early bonding curve positions have highest risk/reward",
        "Near-graduation tokens have more established communities",
        "Watch for social momentum and community activity",
        "Consider market conditions and overall sentiment",
      ]} />
      
      <DocNote type="warning">
        Memecoins are highly speculative and volatile. Many tokens lose significant value. 
        Never invest more than you can afford to lose completely.
      </DocNote>
    </DocSection>
  );
}

function StakingOverviewContent() {
  return (
    <DocSection>
      <DocTitle icon={Lock}>Staking Overview</DocTitle>
      <DocSubtitle>Earn rewards by staking your tokens.</DocSubtitle>
      
      <DocHeading>How Staking Works</DocHeading>
      <DocParagraph>
        Token creators can enable staking pools that reward long-term holders. 
        When you stake your tokens, you lock them for a period and earn rewards from transaction fees.
      </DocParagraph>
      
      <DocHeading>Benefits of Staking</DocHeading>
      <DocList items={[
        "Earn passive income from transaction fees",
        "Support the token ecosystem",
        "Reduce circulating supply (potential price support)",
        "Access to exclusive holder benefits (if enabled)",
      ]} />
      
      <DocHeading>Staking Requirements</DocHeading>
      <DocList items={[
        "Hold tokens in your connected wallet",
        "Token must have staking enabled by creator",
        "Minimum stake amount may apply",
        "Gas fees required for staking/unstaking transactions",
      ]} />
      
      <DocNote type="info">
        Staking features are currently being rolled out. Check individual token pages for availability.
      </DocNote>
    </DocSection>
  );
}

function StakeTokensContent() {
  return (
    <DocSection>
      <DocTitle icon={Lock}>How to Stake</DocTitle>
      <DocSubtitle>Step-by-step guide to staking your tokens.</DocSubtitle>
      
      <StepList steps={[
        {
          title: "Navigate to Staking",
          description: "Go to the Staking page from the sidebar or visit the token's detail page."
        },
        {
          title: "Select Token",
          description: "Choose which token you want to stake from your available holdings."
        },
        {
          title: "Enter Amount",
          description: "Specify how many tokens you want to stake. Check minimum requirements."
        },
        {
          title: "Choose Lock Period",
          description: "Select your staking duration. Longer periods often earn higher rewards."
        },
        {
          title: "Confirm Transaction",
          description: "Approve the staking transaction in your wallet. Tokens are now staked!"
        },
      ]} />
      
      <DocNote type="tip">
        You can view your staked positions and accumulated rewards in your Portfolio.
      </DocNote>
    </DocSection>
  );
}

function RewardsContent() {
  return (
    <DocSection>
      <DocTitle icon={Gift}>Earning Rewards</DocTitle>
      <DocSubtitle>Understanding how staking rewards work.</DocSubtitle>
      
      <DocHeading>Reward Sources</DocHeading>
      <DocParagraph>
        Staking rewards come from transaction fees configured by the token creator:
      </DocParagraph>
      <DocList items={[
        "Trading Fees: Portion of buy/sell transaction fees",
        "Creator Distributions: Optional additional rewards from creators",
        "Platform Incentives: Occasional bonus programs",
      ]} />
      
      <DocHeading>Reward Distribution</DocHeading>
      <DocParagraph>
        Rewards are distributed proportionally based on:
      </DocParagraph>
      <DocList items={[
        "Your staked amount relative to total staked",
        "Duration of your stake",
        "Token's trading activity and volume",
      ]} />
      
      <DocHeading>Claiming Rewards</DocHeading>
      <DocParagraph>
        Accumulated rewards can be claimed anytime from your Portfolio or the Staking page. 
        Claiming requires a small gas fee.
      </DocParagraph>
    </DocSection>
  );
}

function UnstakingContent() {
  return (
    <DocSection>
      <DocTitle icon={RefreshCw}>Unstaking Process</DocTitle>
      <DocSubtitle>How to withdraw your staked tokens.</DocSubtitle>
      
      <DocHeading>Unstaking Steps</DocHeading>
      <StepList steps={[
        {
          title: "Go to Your Staking Position",
          description: "Navigate to Portfolio or Staking page and find your staked position."
        },
        {
          title: "Click Unstake",
          description: "Select the position you want to unstake and click the unstake button."
        },
        {
          title: "Confirm Amount",
          description: "Enter how many tokens to unstake (partial or full withdrawal)."
        },
        {
          title: "Approve Transaction",
          description: "Confirm the unstaking transaction in your wallet."
        },
        {
          title: "Receive Tokens",
          description: "Your tokens return to your wallet (cooldown period may apply)."
        },
      ]} />
      
      <DocNote type="warning">
        Some staking positions have lock-up periods. Early unstaking may forfeit some rewards. 
        Check the terms before staking.
      </DocNote>
    </DocSection>
  );
}

function CreatorConsoleContent() {
  return (
    <DocSection>
      <DocTitle icon={Settings}>Creator Console</DocTitle>
      <DocSubtitle>Manage your tokens from one central dashboard.</DocSubtitle>
      
      <DocHeading>Dashboard Overview</DocHeading>
      <DocParagraph>
        The Creator Console is your command center for managing all tokens you've created:
      </DocParagraph>
      
      <DocList items={[
        "View all your created tokens at a glance",
        "Monitor real-time performance metrics",
        "Track accumulated earnings",
        "Access token-specific controls",
        "View holder analytics",
      ]} />
      
      <DocHeading>Available Actions</DocHeading>
      <div className="grid sm:grid-cols-2 gap-4 my-4">
        <DocCard icon={BarChart3} title="Analytics">
          Deep dive into trading volume, holder growth, and price trends for each token.
        </DocCard>
        <DocCard icon={DollarSign} title="Earnings">
          View and claim your accumulated creator fees across all tokens.
        </DocCard>
        <DocCard icon={Users} title="Holders">
          Analyze holder distribution and identify top supporters.
        </DocCard>
        <DocCard icon={Settings} title="Settings">
          Adjust token parameters (where allowed) and manage social links.
        </DocCard>
      </div>
    </DocSection>
  );
}

function AnalyticsDashboardContent() {
  return (
    <DocSection>
      <DocTitle icon={BarChart3}>Analytics Dashboard</DocTitle>
      <DocSubtitle>Track performance and gain insights.</DocSubtitle>
      
      <DocHeading>Key Metrics</DocHeading>
      <DocList items={[
        "Total Volume: Cumulative trading volume across all time",
        "24h Volume: Trading activity in the last 24 hours",
        "Market Cap: Current market capitalization",
        "Holder Count: Number of unique wallet addresses holding",
        "Price Change: Percentage change over various periods",
      ]} />
      
      <DocHeading>Charts & Visualizations</DocHeading>
      <DocList items={[
        "Price History: Track price movements over time",
        "Volume Analysis: Identify trading patterns and trends",
        "Holder Distribution: Pie chart showing wallet concentration",
        "Transaction History: Recent buys, sells, and their sizes",
      ]} />
      
      <DocHeading>Leaderboards</DocHeading>
      <DocParagraph>
        The Leaderboard page ranks tokens by various metrics:
      </DocParagraph>
      <DocList items={[
        "Top by Market Cap",
        "Most Volume (24h/7d)",
        "Fastest Growing",
        "Nearest to Graduation",
      ]} />
    </DocSection>
  );
}

function ManageTokensContent() {
  return (
    <DocSection>
      <DocTitle icon={Coins}>Managing Your Tokens</DocTitle>
      <DocSubtitle>Token management best practices.</DocSubtitle>
      
      <DocHeading>Post-Launch Actions</DocHeading>
      <DocList items={[
        "Share your token on social media",
        "Build and engage with your community",
        "Monitor trading activity and respond to questions",
        "Update social links and descriptions as needed",
        "Consider marketing strategies to drive adoption",
      ]} />
      
      <DocHeading>Community Building</DocHeading>
      <DocParagraph>
        Successful tokens often have strong communities. Consider:
      </DocParagraph>
      <DocList items={[
        "Creating a Telegram or Discord group",
        "Regular updates on progress and milestones",
        "Engaging content and memes",
        "Rewarding active community members",
        "Partnerships with other projects",
      ]} />
      
      <DocNote type="tip">
        Transparent communication builds trust. Keep your community informed about development and plans.
      </DocNote>
    </DocSection>
  );
}

function CreatorEarningsContent() {
  return (
    <DocSection>
      <DocTitle icon={DollarSign}>Creator Earnings</DocTitle>
      <DocSubtitle>Understanding and managing your earnings.</DocSubtitle>
      
      <DocHeading>Earning Sources</DocHeading>
      <DocList items={[
        "Creator Fee: Percentage of each transaction you configured",
        "Multiple Tokens: Earnings accumulate across all your tokens",
        "Real-time: Earnings update with each trade",
      ]} />
      
      <DocHeading>Viewing Earnings</DocHeading>
      <DocParagraph>
        Check your earnings in multiple places:
      </DocParagraph>
      <DocList items={[
        "Sidebar: Quick view of total accumulated earnings",
        "Creator Console: Detailed breakdown by token",
        "Portfolio: Comprehensive view of all positions and earnings",
      ]} />
      
      <DocHeading>Claiming Earnings</DocHeading>
      <StepList steps={[
        {
          title: "Navigate to Creator Console",
          description: "Go to 'My Tokens' in the sidebar to access your tokens."
        },
        {
          title: "Select Token",
          description: "Choose the token from which you want to claim earnings."
        },
        {
          title: "Click Claim",
          description: "Click the claim button and confirm the amount."
        },
        {
          title: "Approve Transaction",
          description: "Confirm in your wallet. Earnings are sent to your wallet."
        },
      ]} />
    </DocSection>
  );
}

function AntiRugContent() {
  return (
    <DocSection>
      <DocTitle icon={Shield}>Anti-Rug Features</DocTitle>
      <DocSubtitle>Built-in protections for traders and holders.</DocSubtitle>
      
      <DocHeading>What is a Rug Pull?</DocHeading>
      <DocParagraph>
        A "rug pull" occurs when developers abandon a project and drain liquidity, 
        leaving holders with worthless tokens. PympFun implements multiple safeguards against this.
      </DocParagraph>
      
      <DocHeading>Protection Mechanisms</DocHeading>
      <DocList items={[
        "Locked Liquidity: After graduation, liquidity is automatically locked",
        "Transparent Fee Routing: All fees are visible on-chain via PDAs",
        "No Hidden Mints: Token supply is fixed at creation",
        "Bonding Curve: Ensures there's always liquidity for selling",
        "Visible Creator: Token creator addresses are public",
      ]} />
      
      <DocHeading>What to Look For</DocHeading>
      <DocParagraph>
        Even with protections, always research before investing:
      </DocParagraph>
      <DocList items={[
        "Check holder distribution (beware of whale concentration)",
        "Verify creator history and reputation",
        "Review tokenomics for unusual fee structures",
        "Look for active community engagement",
        "Be cautious of unrealistic promises",
      ]} />
      
      <DocNote type="warning">
        No system is 100% foolproof. Always do your own research and never invest more than you can afford to lose.
      </DocNote>
    </DocSection>
  );
}

function SmartContractsContent() {
  return (
    <DocSection>
      <DocTitle icon={Code}>Smart Contract Safety</DocTitle>
      <DocSubtitle>Technical security measures.</DocSubtitle>
      
      <DocHeading>Architecture</DocHeading>
      <DocParagraph>
        PympFun is built on Solana using the Anchor framework, providing:
      </DocParagraph>
      <DocList items={[
        "Anchor Programs: Type-safe, secure smart contracts",
        "PDAs (Program Derived Addresses): Transparent fee routing",
        "CPI Integration: Safe interaction with DEXs (Raydium/Orca)",
        "Immutable Core Logic: Critical functions cannot be altered",
      ]} />
      
      <DocHeading>Security Features</DocHeading>
      <DocList items={[
        "Audit-Ready Architecture: Code designed for external audits",
        "Open Source: Contract code is publicly verifiable",
        "Rate Limiting: Protection against manipulation",
        "Access Controls: Only authorized functions for creators",
      ]} />
      
      <DocHeading>Verification</DocHeading>
      <DocParagraph>
        You can verify any token's contract on Solana explorers:
      </DocParagraph>
      <DocList items={[
        "View token mint address on Solscan or Solana Explorer",
        "Check transaction history for transparency",
        "Verify holder distribution",
        "Review program authority and upgrade status",
      ]} />
    </DocSection>
  );
}

function BestPracticesContent() {
  return (
    <DocSection>
      <DocTitle icon={Shield}>Security Best Practices</DocTitle>
      <DocSubtitle>Stay safe while using PympFun.</DocSubtitle>
      
      <DocHeading>Wallet Security</DocHeading>
      <DocList items={[
        "Never share your seed phrase with anyone",
        "Use a hardware wallet for large holdings",
        "Enable all available security features",
        "Be cautious of phishing sites and fake apps",
        "Verify URLs before connecting your wallet",
      ]} />
      
      <DocHeading>Trading Safety</DocHeading>
      <DocList items={[
        "Start with small amounts when testing new tokens",
        "Verify token contract addresses before trading",
        "Be skeptical of tokens promising guaranteed returns",
        "Check for social proof and community activity",
        "Set slippage appropriately to avoid front-running",
      ]} />
      
      <DocHeading>Red Flags to Watch</DocHeading>
      <DocList items={[
        "Extremely high fee structures",
        "No social presence or community",
        "Promises of guaranteed profits",
        "Pressure to buy quickly ('limited time')",
        "Single wallet holding majority of supply",
      ]} />
      
      <DocNote type="warning">
        If something seems too good to be true, it probably is. Always verify independently.
      </DocNote>
    </DocSection>
  );
}

function GeneralFAQContent() {
  return (
    <DocSection>
      <DocTitle icon={HelpCircle}>General Questions</DocTitle>
      <DocSubtitle>Common questions about PympFun.</DocSubtitle>
      
      <div className="space-y-6">
        <div>
          <DocSubheading>What is PympFun?</DocSubheading>
          <DocParagraph>
            PympFun is a Solana-native memecoin launchpad that allows anyone to create and launch 
            tokens with built-in utility features like staking, buyback & burn, and transparent fee structures.
          </DocParagraph>
        </div>
        
        <div>
          <DocSubheading>Do I need coding experience to create a token?</DocSubheading>
          <DocParagraph>
            No! PympFun is designed to be completely no-code. Our intuitive wizard guides you through 
            the entire process with no technical knowledge required.
          </DocParagraph>
        </div>
        
        <div>
          <DocSubheading>How much does it cost to create a token?</DocSubheading>
          <DocParagraph>
            Token creation requires a small SOL fee to cover on-chain deployment costs. 
            The exact amount may vary based on network conditions.
          </DocParagraph>
        </div>
        
        <div>
          <DocSubheading>What wallets are supported?</DocSubheading>
          <DocParagraph>
            PympFun supports all major Solana wallets including Phantom, Solflare, Backpack, 
            Glow, and hardware wallets connected through supported apps.
          </DocParagraph>
        </div>
        
        <div>
          <DocSubheading>Is PympFun safe to use?</DocSubheading>
          <DocParagraph>
            PympFun implements multiple safety features including locked liquidity, transparent 
            fee routing, and anti-rug mechanisms. However, memecoins are inherently risky investments.
          </DocParagraph>
        </div>
      </div>
    </DocSection>
  );
}

function TechnicalFAQContent() {
  return (
    <DocSection>
      <DocTitle icon={Code}>Technical Questions</DocTitle>
      <DocSubtitle>Technical details and specifications.</DocSubtitle>
      
      <div className="space-y-6">
        <div>
          <DocSubheading>What blockchain is PympFun built on?</DocSubheading>
          <DocParagraph>
            PympFun is built natively on Solana, leveraging its high speed and low transaction costs 
            for optimal trading experience.
          </DocParagraph>
        </div>
        
        <div>
          <DocSubheading>What framework are the smart contracts built with?</DocSubheading>
          <DocParagraph>
            Our smart contracts are built using the Anchor framework, which provides type-safe, 
            secure development patterns for Solana programs.
          </DocParagraph>
        </div>
        
        <div>
          <DocSubheading>How does the bonding curve work mathematically?</DocSubheading>
          <DocParagraph>
            PympFun uses a constant product bonding curve similar to AMMs. The price increases 
            as more tokens are purchased, following a deterministic formula.
          </DocParagraph>
        </div>
        
        <div>
          <DocSubheading>What DEXs does PympFun integrate with?</DocSubheading>
          <DocParagraph>
            After graduation, tokens integrate with Raydium and Orca through CPI (Cross-Program Invocation) 
            for AMM liquidity pools.
          </DocParagraph>
        </div>
        
        <div>
          <DocSubheading>Is there an API or SDK available?</DocSubheading>
          <DocParagraph>
            Yes, PympFun provides full SDK documentation with Anchor IDLs, OpenAPI indexer specs, 
            and TypeScript/Python SDKs for developers.
          </DocParagraph>
        </div>
      </div>
    </DocSection>
  );
}

function TroubleshootingContent() {
  return (
    <DocSection>
      <DocTitle icon={AlertTriangle}>Troubleshooting</DocTitle>
      <DocSubtitle>Common issues and solutions.</DocSubtitle>
      
      <div className="space-y-6">
        <div>
          <DocSubheading>My wallet won't connect</DocSubheading>
          <DocParagraph>
            Try these steps:
          </DocParagraph>
          <DocList items={[
            "Refresh the page and try again",
            "Check that your wallet extension is unlocked",
            "Clear browser cache and cookies",
            "Try a different browser",
            "Ensure you're on the official PympFun site",
          ]} />
        </div>
        
        <div>
          <DocSubheading>Transaction failed</DocSubheading>
          <DocParagraph>
            Common causes and solutions:
          </DocParagraph>
          <DocList items={[
            "Insufficient SOL for gas fees - add more SOL to your wallet",
            "Slippage too low - increase slippage tolerance",
            "Network congestion - wait and retry",
            "Token liquidity issue - try a smaller amount",
          ]} />
        </div>
        
        <div>
          <DocSubheading>My token isn't showing up</DocSubheading>
          <DocParagraph>
            After creating a token:
          </DocParagraph>
          <DocList items={[
            "Wait a few minutes for indexing",
            "Refresh the page",
            "Check the transaction on Solscan for confirmation",
            "Clear browser cache if issue persists",
          ]} />
        </div>
        
        <div>
          <DocSubheading>I can't claim my earnings</DocSubheading>
          <DocParagraph>
            Ensure:
          </DocParagraph>
          <DocList items={[
            "You have sufficient SOL for the claim transaction",
            "The minimum claim threshold is met",
            "Your wallet is connected with the correct account",
          ]} />
        </div>
      </div>
      
      <DocNote type="info">
        Still having issues? Reach out through our official X (Twitter) or GitHub for support.
      </DocNote>
    </DocSection>
  );
}
