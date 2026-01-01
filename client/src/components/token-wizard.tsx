import { useState, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { GlassCard, GlassButton, GlassBadge } from "@/components/glass-card";
import { ParticleField } from "@/components/animated-card";
import { useWallet, useWalletModal } from "@/components/wallet-context";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  ArrowRight,
  ArrowLeft,
  Check,
  Upload,
  Coins,
  Layers,
  Shield,
  Gift,
  TrendingUp,
  Crown,
  Sparkles,
  AlertCircle,
  Info,
  Wallet,
  X,
} from "lucide-react";
import type { InsertToken } from "@shared/schema";

interface TokenomicsTemplate {
  id: string;
  name: string;
  description: string;
  icon: typeof Layers;
  platformFee: number;
  creatorFee: number;
  buybackFee: number;
  stakingFee: number;
  reserveFee: number;
}

const TOKENOMICS_TEMPLATES: TokenomicsTemplate[] = [
  {
    id: "balanced",
    name: "Balanced",
    description: "Equal distribution across all fee buckets",
    icon: Layers,
    platformFee: 10,
    creatorFee: 20,
    buybackFee: 40,
    stakingFee: 25,
    reserveFee: 5,
  },
  {
    id: "buyback",
    name: "Buyback Heavy",
    description: "Maximize buyback for price support",
    icon: TrendingUp,
    platformFee: 10,
    creatorFee: 15,
    buybackFee: 55,
    stakingFee: 15,
    reserveFee: 5,
  },
  {
    id: "rewards",
    name: "Holder Rewards",
    description: "Maximum rewards for stakers",
    icon: Gift,
    platformFee: 10,
    creatorFee: 15,
    buybackFee: 25,
    stakingFee: 45,
    reserveFee: 5,
  },
  {
    id: "creator",
    name: "Creator Focus",
    description: "Higher creator revenue share",
    icon: Crown,
    platformFee: 10,
    creatorFee: 40,
    buybackFee: 25,
    stakingFee: 20,
    reserveFee: 5,
  },
];

const FIXED_SUPPLY = 1000000000;

export interface PumpFunTokenData {
  metadata: {
    name: string;
    symbol: string;
    description: string;
    twitter?: string;
    telegram?: string;
    website?: string;
  };
  imageBase64?: string;
  imageMimeType?: string;
  creatorPublicKey: string;
  initialBuyAmountSol: number;
  tradingFee: number;
  platformFee: number;
  creatorFee: number;
  buybackFee: number;
  stakingFee: number;
  reserveFee: number;
  maxBuyLimit: number | null;
  graduationThreshold: number;
}

interface TokenWizardProps {
  onComplete?: (tokenData: PumpFunTokenData) => void;
  isLoading?: boolean;
}

export function TokenWizard({ onComplete, isLoading }: TokenWizardProps) {
  const { wallet } = useWallet();
  const { setVisible } = useWalletModal();
  const [step, setStep] = useState(1);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    symbol: "",
    description: "",
    twitter: "",
    telegram: "",
    website: "",
    selectedTemplate: "balanced",
    platformFee: 10,
    creatorFee: 20,
    buybackFee: 40,
    stakingFee: 25,
    reserveFee: 5,
    tradingFee: 1.0,
    enableAntiWhale: true,
    maxBuyLimit: 2,
    graduationThreshold: 69000,
    enableDevBuy: false,
    devBuyAmount: 0.1,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = [
    { number: 1, title: "Token Info", icon: Coins },
    { number: 2, title: "Tokenomics", icon: Layers },
    { number: 3, title: "Launch", icon: Rocket },
  ];

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const selectTemplate = (template: TokenomicsTemplate) => {
    setFormData((prev) => ({
      ...prev,
      selectedTemplate: template.id,
      platformFee: template.platformFee,
      creatorFee: template.creatorFee,
      buybackFee: template.buybackFee,
      stakingFee: template.stakingFee,
      reserveFee: template.reserveFee,
    }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, logo: "Logo must be less than 5MB" }));
        return;
      }
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogoPreview(null);
    setLogoFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Token name is required";
    if (formData.name.length > 32) newErrors.name = "Name must be 32 characters or less";
    if (!formData.symbol.trim()) newErrors.symbol = "Symbol is required";
    if (formData.symbol.length < 2 || formData.symbol.length > 6) {
      newErrors.symbol = "Symbol must be 2-6 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (step === 1 && !validateStep1()) return;
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    if (!wallet.connected || !wallet.address) {
      setVisible(true);
      return;
    }

    const tokenData: PumpFunTokenData = {
      metadata: {
        name: formData.name,
        symbol: formData.symbol.toUpperCase(),
        description: formData.description,
        twitter: formData.twitter || undefined,
        telegram: formData.telegram || undefined,
        website: formData.website || undefined,
      },
      imageBase64: logoPreview || undefined,
      imageMimeType: logoFile?.type,
      creatorPublicKey: wallet.address,
      initialBuyAmountSol: formData.enableDevBuy ? formData.devBuyAmount : 0,
      tradingFee: formData.tradingFee,
      platformFee: formData.platformFee,
      creatorFee: formData.creatorFee,
      buybackFee: formData.buybackFee,
      stakingFee: formData.stakingFee,
      reserveFee: formData.reserveFee,
      maxBuyLimit: formData.enableAntiWhale ? formData.maxBuyLimit : null,
      graduationThreshold: formData.graduationThreshold,
    };

    onComplete?.(tokenData);
  };

  const feeTotal = formData.platformFee + formData.creatorFee + formData.buybackFee + formData.stakingFee + formData.reserveFee;

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-white to-cyan/10 py-8">
      <ParticleField count={20} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.img
              src="/logo.png"
              alt="PympFun"
              className="w-12 h-12"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <h1 className="text-3xl sm:text-4xl font-bold">Launch Your Token</h1>
          </div>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Create your memecoin in minutes with built-in utility features. Fixed 1B supply, transparent fee splits.
          </p>
        </motion.div>

        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2 sm:gap-4 p-2 rounded-2xl glass-light">
            {steps.map((s, index) => (
              <div key={s.number} className="flex items-center gap-2 sm:gap-4">
                <motion.button
                  onClick={() => step > s.number && setStep(s.number)}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl transition-all ${
                    step === s.number
                      ? "bg-cyan text-white shadow-lg shadow-cyan/30"
                      : step > s.number
                      ? "bg-cyan/20 text-cyan cursor-pointer"
                      : "bg-transparent text-muted-foreground"
                  }`}
                  whileHover={step > s.number ? { scale: 1.05 } : {}}
                  whileTap={step > s.number ? { scale: 0.95 } : {}}
                  data-testid={`step-${s.number}`}
                >
                  {step > s.number ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <s.icon className="w-4 h-4" />
                  )}
                  <span className="hidden sm:inline text-sm font-medium">{s.title}</span>
                </motion.button>
                {index < steps.length - 1 && (
                  <div className={`w-8 sm:w-12 h-0.5 ${step > s.number ? "bg-cyan" : "bg-muted"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="p-6 sm:p-8 rounded-2xl glass-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl glass-cyan flex items-center justify-center">
                    <Coins className="w-5 h-5 text-cyan" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Token Information</h2>
                    <p className="text-sm text-muted-foreground">Basic details about your token</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="md:col-span-1">
                    <Label className="text-sm font-medium mb-2 block">Token Logo</Label>
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className={`relative w-full aspect-square rounded-2xl border-2 border-dashed transition-all cursor-pointer flex items-center justify-center overflow-hidden ${
                        logoPreview
                          ? "border-cyan bg-cyan/5"
                          : errors.logo
                          ? "border-red-500 bg-red-500/5"
                          : "border-muted hover:border-cyan/50 hover:bg-cyan/5"
                      }`}
                      data-testid="logo-upload-area"
                    >
                      {logoPreview ? (
                        <>
                          <img src={logoPreview} alt="Logo" className="w-full h-full object-cover" />
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removeLogo();
                            }}
                            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70"
                            data-testid="button-remove-logo"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <div className="text-center p-4">
                          <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">Upload Logo</p>
                          <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
                        </div>
                      )}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/gif,image/webp"
                        onChange={handleLogoUpload}
                        className="hidden"
                        data-testid="input-logo-upload"
                      />
                    </div>
                    {errors.logo && <p className="text-xs text-red-500 mt-2">{errors.logo}</p>}
                  </div>

                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <Label className="text-sm font-medium mb-2 block">Token Name *</Label>
                      <Input
                        value={formData.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder="e.g., Moon Mission"
                        className={`h-12 glass-light border-0 ${errors.name ? "ring-2 ring-red-500" : ""}`}
                        maxLength={32}
                        data-testid="input-token-name"
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <Label className="text-sm font-medium mb-2 block">Symbol *</Label>
                      <Input
                        value={formData.symbol}
                        onChange={(e) => updateField("symbol", e.target.value.toUpperCase().replace(/[^A-Z]/g, ""))}
                        placeholder="e.g., MOON"
                        className={`h-12 glass-light border-0 font-mono text-lg ${errors.symbol ? "ring-2 ring-red-500" : ""}`}
                        maxLength={6}
                        data-testid="input-token-symbol"
                      />
                      {errors.symbol && <p className="text-xs text-red-500 mt-1">{errors.symbol}</p>}
                    </div>

                    <div>
                      <Label className="text-sm font-medium mb-2 block">Description</Label>
                      <Textarea
                        value={formData.description}
                        onChange={(e) => updateField("description", e.target.value)}
                        placeholder="Tell the story of your token..."
                        className="min-h-20 glass-light border-0 resize-none"
                        maxLength={500}
                        data-testid="input-token-description"
                      />
                      <p className="text-xs text-muted-foreground text-right mt-1">
                        {formData.description.length}/500
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Twitter / X</Label>
                    <Input
                      value={formData.twitter}
                      onChange={(e) => updateField("twitter", e.target.value)}
                      placeholder="https://x.com/yourtoken"
                      className="h-10 glass-light border-0"
                      data-testid="input-twitter"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Telegram</Label>
                    <Input
                      value={formData.telegram}
                      onChange={(e) => updateField("telegram", e.target.value)}
                      placeholder="https://t.me/yourtoken"
                      className="h-10 glass-light border-0"
                      data-testid="input-telegram"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Website</Label>
                    <Input
                      value={formData.website}
                      onChange={(e) => updateField("website", e.target.value)}
                      placeholder="https://yourtoken.com"
                      className="h-10 glass-light border-0"
                      data-testid="input-website"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl glass-cyan flex items-center gap-3">
                  <Info className="w-5 h-5 text-cyan flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Live on Pump.fun</p>
                    <p className="text-xs text-muted-foreground">
                      Your token will be deployed to Pump.fun with the same name, symbol, logo, and description
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="p-6 sm:p-8 rounded-2xl glass-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl glass-cyan flex items-center justify-center">
                    <Layers className="w-5 h-5 text-cyan" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Tokenomics</h2>
                    <p className="text-sm text-muted-foreground">Configure fee distribution</p>
                  </div>
                </div>

                <div className="mb-6">
                  <Label className="text-sm font-medium mb-3 block">Select Template</Label>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {TOKENOMICS_TEMPLATES.map((template) => (
                      <motion.button
                        key={template.id}
                        onClick={() => selectTemplate(template)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-4 rounded-xl text-left transition-all ${
                          formData.selectedTemplate === template.id
                            ? "glass-cyan ring-2 ring-cyan"
                            : "glass-light hover:ring-1 hover:ring-cyan/50"
                        }`}
                        data-testid={`button-template-${template.id}`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <template.icon className={`w-5 h-5 ${formData.selectedTemplate === template.id ? "text-cyan" : "text-muted-foreground"}`} />
                          <span className="font-semibold">{template.name}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{template.description}</p>
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    {[
                      { key: "platformFee", label: "Platform Fee", min: 5, max: 15 },
                      { key: "creatorFee", label: "Creator Fee", min: 5, max: 50 },
                      { key: "buybackFee", label: "Buyback Fee", min: 10, max: 60 },
                      { key: "stakingFee", label: "Staking Fee", min: 5, max: 50 },
                      { key: "reserveFee", label: "Reserve Fee", min: 0, max: 10 },
                    ].map((fee) => (
                      <div key={fee.key}>
                        <div className="flex justify-between mb-2">
                          <Label className="text-sm">{fee.label}</Label>
                          <span className="text-sm font-mono text-cyan">{formData[fee.key as keyof typeof formData]}%</span>
                        </div>
                        <Slider
                          value={[formData[fee.key as keyof typeof formData] as number]}
                          onValueChange={([value]) => updateField(fee.key, value)}
                          min={fee.min}
                          max={fee.max}
                          step={1}
                          className="cursor-pointer"
                          data-testid={`slider-${fee.key}`}
                        />
                      </div>
                    ))}

                    <div className={`p-3 rounded-lg ${feeTotal === 100 ? "bg-green-500/10" : "bg-red-500/10"}`}>
                      <div className="flex justify-between">
                        <span className="font-medium">Total</span>
                        <span className={`font-mono font-bold ${feeTotal === 100 ? "text-green-500" : "text-red-500"}`}>
                          {feeTotal}%
                        </span>
                      </div>
                      {feeTotal !== 100 && (
                        <p className="text-xs text-red-500 mt-1">Fees must equal 100%</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl glass-light">
                      <h3 className="font-semibold mb-3">Fee Preview</h3>
                      <div className="space-y-2">
                        {[
                          { label: "Platform", value: formData.platformFee, color: "bg-cyan" },
                          { label: "Creator", value: formData.creatorFee, color: "bg-purple-500" },
                          { label: "Buyback", value: formData.buybackFee, color: "bg-green-500" },
                          { label: "Staking", value: formData.stakingFee, color: "bg-orange-500" },
                          { label: "Reserve", value: formData.reserveFee, color: "bg-blue-500" },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${item.color}`} />
                            <span className="text-sm flex-1">{item.label}</span>
                            <span className="text-sm font-mono">{item.value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl glass-light">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-cyan" />
                          <span className="font-medium">Anti-Whale</span>
                        </div>
                        <Switch
                          checked={formData.enableAntiWhale}
                          onCheckedChange={(checked) => updateField("enableAntiWhale", checked)}
                          data-testid="switch-anti-whale"
                        />
                      </div>
                      {formData.enableAntiWhale && (
                        <div>
                          <div className="flex justify-between mb-2">
                            <span className="text-sm text-muted-foreground">Max buy limit</span>
                            <span className="text-sm font-mono">{formData.maxBuyLimit}%</span>
                          </div>
                          <Slider
                            value={[formData.maxBuyLimit]}
                            onValueChange={([value]) => updateField("maxBuyLimit", value)}
                            min={0.5}
                            max={5}
                            step={0.5}
                            data-testid="slider-max-buy"
                          />
                        </div>
                      )}
                    </div>

                    <div className="p-4 rounded-xl glass-light">
                      <div className="flex items-center gap-2 mb-3">
                        <Crown className="w-4 h-4 text-cyan" />
                        <span className="font-medium">Graduation Threshold</span>
                      </div>
                      <Input
                        type="number"
                        value={formData.graduationThreshold}
                        onChange={(e) => updateField("graduationThreshold", parseInt(e.target.value) || 0)}
                        className="glass-light border-0 font-mono"
                        data-testid="input-graduation"
                      />
                      <p className="text-xs text-muted-foreground mt-2">
                        Market cap at which token graduates to AMM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="p-6 sm:p-8 rounded-2xl glass-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl glass-cyan flex items-center justify-center">
                    <Rocket className="w-5 h-5 text-cyan" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Review & Launch</h2>
                    <p className="text-sm text-muted-foreground">Confirm your token details</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="p-6 rounded-xl glass-cyan">
                    <div className="flex items-center gap-4 mb-4">
                      {logoPreview ? (
                        <img src={logoPreview} alt="Logo" className="w-16 h-16 rounded-xl object-cover" />
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan to-cyan/60 flex items-center justify-center">
                          <span className="text-white font-bold text-2xl">
                            {formData.symbol.charAt(0) || "?"}
                          </span>
                        </div>
                      )}
                      <div>
                        <h3 className="text-xl font-bold" data-testid="preview-token-name">
                          {formData.name || "Token Name"}
                        </h3>
                        <p className="text-cyan font-mono text-lg" data-testid="preview-token-symbol">
                          ${formData.symbol || "SYMBOL"}
                        </p>
                      </div>
                    </div>
                    {formData.description && (
                      <p className="text-sm text-muted-foreground">{formData.description}</p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-cyan/10">
                      <span className="text-muted-foreground">Total Supply</span>
                      <span className="font-mono font-medium">1,000,000,000</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-cyan/10">
                      <span className="text-muted-foreground">Trading Fee</span>
                      <span className="font-mono">{formData.tradingFee}%</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-cyan/10">
                      <span className="text-muted-foreground">Anti-Whale</span>
                      <span>{formData.enableAntiWhale ? `${formData.maxBuyLimit}% max` : "Off"}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-cyan/10">
                      <span className="text-muted-foreground">Graduation</span>
                      <span className="font-mono">${formData.graduationThreshold.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl glass-light mb-6">
                  <h4 className="font-semibold mb-3">Fee Distribution</h4>
                  <div className="flex h-4 rounded-full overflow-hidden mb-3">
                    <div className="bg-cyan" style={{ width: `${formData.platformFee}%` }} />
                    <div className="bg-purple-500" style={{ width: `${formData.creatorFee}%` }} />
                    <div className="bg-green-500" style={{ width: `${formData.buybackFee}%` }} />
                    <div className="bg-orange-500" style={{ width: `${formData.stakingFee}%` }} />
                    <div className="bg-blue-500" style={{ width: `${formData.reserveFee}%` }} />
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan" />Platform {formData.platformFee}%</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500" />Creator {formData.creatorFee}%</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500" />Buyback {formData.buybackFee}%</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500" />Staking {formData.stakingFee}%</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500" />Reserve {formData.reserveFee}%</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl glass-light mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Coins className="w-5 h-5 text-cyan" />
                      <div>
                        <span className="font-medium">Dev Buy (Initial Purchase)</span>
                        <p className="text-xs text-muted-foreground">Buy tokens at launch before trading opens</p>
                      </div>
                    </div>
                    <Switch
                      checked={formData.enableDevBuy}
                      onCheckedChange={(checked) => updateField("enableDevBuy", checked)}
                      data-testid="switch-dev-buy"
                    />
                  </div>
                  {formData.enableDevBuy && (
                    <div className="pt-3 border-t border-cyan/10">
                      <Label className="text-sm font-medium mb-2 block">Buy Amount (SOL)</Label>
                      <div className="flex items-center gap-4">
                        <Slider
                          className="flex-1"
                          value={[formData.devBuyAmount]}
                          onValueChange={([value]) => updateField("devBuyAmount", value)}
                          min={0.01}
                          max={10}
                          step={0.01}
                          data-testid="slider-dev-buy"
                        />
                        <span className="font-mono text-lg min-w-[80px] text-right">{formData.devBuyAmount} SOL</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Your wallet will buy tokens worth {formData.devBuyAmount} SOL at the initial bonding curve price
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 mb-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-orange-700">Risk Disclaimer</p>
                      <p className="text-sm text-orange-600 mt-1">
                        Memecoins are highly speculative. Launch parameters are immutable once deployed.
                        This token will be live on Pump.fun. PympFun is not an investment advisor.
                      </p>
                    </div>
                  </div>
                </div>

                {!wallet.connected ? (
                  <GlassButton
                    variant="cyan"
                    size="lg"
                    onClick={() => setVisible(true)}
                    className="w-full"
                    data-testid="button-connect-wallet"
                  >
                    <Wallet className="w-5 h-5" />
                    Connect Wallet to Launch
                  </GlassButton>
                ) : (
                  <GlassButton
                    variant="cyan"
                    size="lg"
                    onClick={handleSubmit}
                    disabled={feeTotal !== 100 || isLoading}
                    className="w-full"
                    data-testid="button-launch-token"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Launching on Pump.fun...
                      </>
                    ) : (
                      <>
                        <Rocket className="w-5 h-5" />
                        Launch on Pump.fun
                        <Sparkles className="w-5 h-5" />
                      </>
                    )}
                  </GlassButton>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between mt-6">
          <GlassButton
            variant="outline"
            onClick={prevStep}
            disabled={step === 1}
            className={step === 1 ? "invisible" : ""}
            data-testid="button-prev-step"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </GlassButton>

          {step < 3 && (
            <GlassButton
              variant="cyan"
              onClick={nextStep}
              disabled={step === 2 && feeTotal !== 100}
              data-testid="button-next-step"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </GlassButton>
          )}
        </div>
      </div>
    </div>
  );
}
