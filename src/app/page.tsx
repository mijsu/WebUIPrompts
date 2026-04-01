"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeProvider, useTheme } from "next-themes";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sparkles,
  Wand2,
  Copy,
  Heart,
  Search,
  ArrowRight,
  Check,
  Star,
  Zap,
  Layers,
  Palette,
  Monitor,
  Moon,
  Sun,
  Upload,
  X,
  ExternalLink,
  RefreshCw,
  TrendingUp,
  Clock,
  Users,
  ChevronLeft,
  ChevronRight,
  Menu,
  Code2,
  Layout,
  CreditCard,
  Menu as MenuIcon,
  Loader2,
} from "lucide-react";

// Navbar Component
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Templates", href: "#templates" },
    { label: "Marketplace", href: "#marketplace" },
    { label: "Pricing", href: "#pricing" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="container-narrow">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">PromptUI</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="hidden md:flex"
            >
              <Sun className="w-4 h-4 dark:hidden" />
              <Moon className="w-4 h-4 hidden dark:block" />
            </Button>
            <Button variant="ghost" className="hidden md:inline-flex text-sm">
              Log in
            </Button>
            <Button className="btn-gradient text-sm hidden md:inline-flex">
              Sign up free
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <MenuIcon className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-card rounded-lg mb-4 overflow-hidden"
            >
              <div className="p-4 space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <Separator />
                <Button variant="ghost" className="w-full justify-start text-sm">
                  Log in
                </Button>
                <Button className="btn-gradient w-full text-sm">
                  Sign up free
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}

// Hero Section
function HeroSection() {
  const [prompt, setPrompt] = useState("");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-pattern" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />
      <div className="absolute inset-0 radial-gradient" />

      <div className="container-narrow relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Badge
              variant="outline"
              className="px-4 py-1.5 text-sm border-purple-500/30 bg-purple-500/10 text-purple-300"
            >
              <Zap className="w-3 h-3 mr-1.5" />
              Powered by AI • 10,000+ prompts generated
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
          >
            Generate Stunning
            <br />
            <span className="gradient-text">UI Prompts</span> Instantly
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Transform your ideas into beautiful UI designs with AI-powered prompt generation.
            Browse templates, explore the marketplace, and create stunning interfaces.
          </motion.p>

          {/* Input Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-10 max-w-2xl mx-auto"
          >
            <div className="glass-card rounded-2xl p-2 glow-sm">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your UI... e.g., 'Modern SaaS dashboard with dark theme, analytics cards, and user metrics'"
                className="min-h-[100px] bg-transparent border-0 text-base resize-none focus-visible:ring-0 placeholder:text-muted-foreground/50"
              />
              <div className="flex flex-col sm:flex-row gap-2 mt-2 p-2 border-t border-white/5">
                <Button className="flex-1 btn-gradient group">
                  <Wand2 className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                  Generate UI
                </Button>
                <Button variant="outline" className="flex-1 border-white/10 hover:bg-white/5">
                  <Layers className="w-4 h-4 mr-2" />
                  Explore Templates
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 flex flex-wrap justify-center gap-2"
          >
            {[
              "Landing Page",
              "Dashboard",
              "Pricing",
              "Auth Page",
              "Mobile UI",
            ].map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="cursor-pointer hover:bg-purple-500/20 hover:text-purple-300 transition-colors px-3 py-1"
              >
                {tag}
              </Badge>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            {[
              { value: "10K+", label: "Prompts Generated" },
              { value: "5K+", label: "Active Users" },
              { value: "500+", label: "Templates" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-2.5 rounded-full bg-purple-500"
          />
        </div>
      </motion.div>
    </section>
  );
}

// Style Selector Card
const styleOptions = [
  { id: "academia", label: "Academia", theme: "light", description: "Scholarly & refined" },
  { id: "art-deco", label: "Art Deco", theme: "dark", description: "Glamorous geometric" },
  { id: "bauhaus", label: "Bauhaus", theme: "light", description: "Form follows function" },
  { id: "bold-typography", label: "Bold Typography", theme: "dark", description: "Statement fonts" },
  { id: "botanical", label: "Botanical", theme: "light", description: "Nature-inspired" },
  { id: "claymorphism", label: "Claymorphism", theme: "light", description: "Soft clay shapes" },
  { id: "cyberpunk", label: "Cyberpunk", theme: "dark", description: "Futuristic neon" },
  { id: "enterprise", label: "Enterprise", theme: "light", description: "Corporate polish" },
  { id: "flat-design", label: "Flat Design", theme: "light", description: "Minimal depth" },
  { id: "industrial", label: "Industrial", theme: "light", description: "Raw & utilitarian" },
  { id: "kinetic", label: "Kinetic", theme: "dark", description: "Dynamic motion" },
  { id: "luxury", label: "Luxury", theme: "light", description: "Premium elegance" },
  { id: "material-design", label: "Material Design", theme: "light", description: "Google's system" },
  { id: "maximalism", label: "Maximalism", theme: "light", description: "Bold & vibrant" },
  { id: "minimal-dark", label: "Minimal Dark", theme: "dark", description: "Dark simplicity" },
  { id: "modern-dark", label: "Modern Dark", theme: "dark", description: "Contemporary dark" },
  { id: "monochrome", label: "Monochrome", theme: "light", description: "Black & white" },
  { id: "neo-brutalism", label: "Neo Brutalism", theme: "light", description: "Bold & raw" },
  { id: "neumorphism", label: "Neumorphism", theme: "light", description: "Soft UI shadows" },
  { id: "newsprint", label: "Newsprint", theme: "light", description: "Editorial style" },
  { id: "organic", label: "Organic", theme: "light", description: "Natural curves" },
  { id: "playful-geometric", label: "Playful Geometric", theme: "light", description: "Fun shapes" },
  { id: "professional", label: "Professional", theme: "light", description: "Clean business" },
  { id: "retro", label: "Retro", theme: "light", description: "Vintage charm" },
  { id: "saas", label: "SaaS", theme: "light", description: "Modern software" },
  { id: "sketch", label: "Sketch", theme: "light", description: "Hand-drawn feel" },
  { id: "swiss-minimalist", label: "Swiss Minimalist", theme: "light", description: "Grid-based clean" },
  { id: "terminal", label: "Terminal", theme: "dark", description: "Code aesthetic" },
  { id: "vaporwave", label: "Vaporwave", theme: "dark", description: "80s nostalgia" },
  { id: "web3", label: "Web3", theme: "dark", description: "Decentralized future" },
];

// Prompt Generator Section
function PromptGeneratorSection() {
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("modern-dark");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [generatedPrompts, setGeneratedPrompts] = useState<Array<{
    id: string;
    title: string;
    prompt: string;
    tags: string[];
  }>>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    try {
      const response = await fetch("/api/prompts/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, style: selectedStyle }),
      });
      
      const data = await response.json();
      if (data.success && data.prompts) {
        setGeneratedPrompts(data.prompts);
      }
    } catch (error) {
      console.error("Generation error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEnhance = async () => {
    if (!prompt.trim()) return;
    
    setIsEnhancing(true);
    try {
      const response = await fetch("/api/prompts/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      
      const data = await response.json();
      if (data.success && data.enhancedPrompt) {
        setPrompt(data.enhancedPrompt);
      }
    } catch (error) {
      console.error("Enhance error:", error);
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setUploadedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="features" className="section-padding relative">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-purple-500/30 text-purple-300">
            <Wand2 className="w-3 h-3 mr-1.5" />
            Prompt Generator
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">
            Create <span className="gradient-text">Perfect UI Prompts</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Describe your vision and let AI generate optimized prompts for stunning UI designs
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-6 md:p-8 glow">
            {/* Image Upload */}
            <div className="mb-6">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Reference Image (Optional)
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-white/10 rounded-xl p-6 text-center cursor-pointer hover:border-purple-500/50 transition-colors"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                {uploadedImage ? (
                  <div className="relative inline-block">
                    <img
                      src={uploadedImage}
                      alt="Uploaded"
                      className="max-h-40 rounded-lg"
                    />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute -top-2 -right-2 h-6 w-6"
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadedImage(null);
                      }}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 mx-auto text-muted-foreground/50" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      Drag & drop or click to upload
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Prompt Input */}
            <div className="mb-6">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Describe Your UI
              </label>
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A modern analytics dashboard with a dark theme, featuring real-time metrics, interactive charts, and a clean navigation sidebar..."
                className="min-h-[150px] bg-background/50 border-white/10 focus:border-purple-500/50 text-base"
              />
              <div className="flex justify-end mt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleEnhance}
                  disabled={isEnhancing || !prompt.trim()}
                  className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                >
                  {isEnhancing ? (
                    <>
                      <Loader2 className="w-3 h-3 mr-1.5 animate-spin" />
                      Enhancing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3 h-3 mr-1.5" />
                      Enhance Prompt with AI
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Style Selector */}
            <div className="mb-8">
              <label className="text-sm font-medium text-muted-foreground mb-3 block">
                Select Style (30 styles available)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {styleOptions.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`p-3 rounded-xl border transition-all text-left relative ${
                      selectedStyle === style.id
                        ? "border-purple-500 bg-purple-500/10 glow-sm"
                        : "border-white/10 hover:border-white/20 bg-background/30"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs px-1.5 py-0.5 rounded ${
                        style.theme === "dark" 
                          ? "bg-gray-800 text-gray-300" 
                          : "bg-gray-100 text-gray-700"
                      }`}>
                        {style.theme}
                      </span>
                      {selectedStyle === style.id && (
                        <Check className="w-3 h-3 text-purple-400" />
                      )}
                    </div>
                    <div className="text-sm font-medium truncate">{style.label}</div>
                    <div className="text-xs text-muted-foreground truncate">{style.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt}
              className="w-full btn-gradient h-12 text-base group"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Generating Variations...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                  Generate UI Prompts
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Results Section
function ResultsSection() {
  const [copied, setCopied] = useState<string | null>(null);

  const results = [
    {
      id: "1",
      title: "Modern SaaS Dashboard",
      preview: "/images/dashboard.png",
      tags: ["dark", "clean", "minimal"],
      prompt: "Create a modern SaaS dashboard with a dark theme featuring a sidebar navigation, real-time analytics cards with gradient backgrounds, and a data table with sorting capabilities...",
    },
    {
      id: "2",
      title: "Startup Landing Page",
      preview: "/images/landing.png",
      tags: ["startup", "modern", "gradient"],
      prompt: "Design a startup landing page with an attention-grabbing hero section, gradient backgrounds, bold typography, and prominent CTA buttons...",
    },
    {
      id: "3",
      title: "Mobile App Interface",
      preview: "/images/mobile.png",
      tags: ["mobile", "responsive", "touch"],
      prompt: "Build a mobile-first application UI with bottom navigation, swipeable cards, and touch-optimized interactions. Dark theme with accent colors...",
    },
    {
      id: "4",
      title: "Pricing Section",
      preview: "/images/pricing.png",
      tags: ["pricing", "corporate", "clean"],
      prompt: "Create a professional pricing section with three tiers, feature comparison, and highlighted popular plan...",
    },
    {
      id: "5",
      title: "Analytics Dashboard",
      preview: "/images/dashboard.png",
      tags: ["analytics", "charts", "data"],
      prompt: "Design an analytics dashboard with real-time metrics, interactive charts, and data visualization components...",
    },
    {
      id: "6",
      title: "E-commerce Interface",
      preview: "/images/landing.png",
      tags: ["e-commerce", "modern", "responsive"],
      prompt: "Create a modern e-commerce product page with image galleries, pricing cards, and add-to-cart animations...",
    },
  ];

  const handleCopy = (id: string, prompt: string) => {
    navigator.clipboard.writeText(prompt);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section className="section-padding relative bg-gradient-to-b from-transparent via-purple-500/5 to-transparent">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-purple-500/30 text-purple-300">
            <Layers className="w-3 h-3 mr-1.5" />
            Generated Results
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">
            Choose Your <span className="gradient-text">Perfect Variation</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            AI-generated UI prompts tailored to your description
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((result, index) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Card className="glass-card card-hover overflow-hidden">
                {/* Preview Image */}
                <div className="relative aspect-video bg-gradient-to-br from-purple-500/20 via-indigo-500/20 to-cyan-500/20 overflow-hidden">
                  <Image
                    src={result.preview}
                    alt={result.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1">
                    {result.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs bg-background/50 backdrop-blur-sm"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{result.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {result.prompt}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleCopy(result.id, result.prompt)}
                      className="flex-1 btn-gradient"
                    >
                      {copied === result.id ? (
                        <>
                          <Check className="w-3 h-3 mr-1.5" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 mr-1.5" />
                          Copy Prompt
                        </>
                      )}
                    </Button>
                    <Button size="sm" variant="outline" className="border-white/10">
                      <ExternalLink className="w-3 h-3" />
                    </Button>
                    <Button size="sm" variant="outline" className="border-white/10">
                      <Heart className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Compare Button */}
        <div className="mt-8 text-center">
          <Button variant="outline" className="border-purple-500/30 hover:bg-purple-500/10">
            <Layers className="w-4 h-4 mr-2" />
            Compare All Variants
          </Button>
        </div>
      </div>
    </section>
  );
}

// Marketplace Section
function MarketplaceSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeStyle, setActiveStyle] = useState("all");

  const categories = [
    { id: "all", label: "All" },
    { id: "landing", label: "Landing Pages" },
    { id: "dashboard", label: "Dashboards" },
    { id: "mobile", label: "Mobile UI" },
    { id: "auth", label: "Auth Pages" },
    { id: "pricing", label: "Pricing" },
  ];

  const marketplaceItems = [
    {
      id: "1",
      title: "SaaS Dashboard Pro",
      category: "dashboard",
      style: "dark-saas",
      prompt: "Professional SaaS dashboard with dark theme...",
      likes: 234,
      saves: 156,
      author: "Alex Chen",
    },
    {
      id: "2",
      title: "Startup Landing",
      category: "landing",
      style: "startup",
      prompt: "Modern startup landing page with hero section...",
      likes: 189,
      saves: 98,
      author: "Sarah Kim",
    },
    {
      id: "3",
      title: "Mobile Banking App",
      category: "mobile",
      style: "minimal",
      prompt: "Secure mobile banking interface with...",
      likes: 312,
      saves: 201,
      author: "Mike Ross",
    },
    {
      id: "4",
      title: "Auth Flow",
      category: "auth",
      style: "glassmorphism",
      prompt: "Beautiful authentication pages with glassmorphism...",
      likes: 156,
      saves: 89,
      author: "Emma Liu",
    },
    {
      id: "5",
      title: "Pricing Table",
      category: "pricing",
      style: "corporate",
      prompt: "Professional pricing section with three tiers...",
      likes: 98,
      saves: 67,
      author: "John Doe",
    },
    {
      id: "6",
      title: "E-commerce Home",
      category: "landing",
      style: "minimal",
      prompt: "Clean e-commerce homepage with featured products...",
      likes: 267,
      saves: 178,
      author: "Lisa Wang",
    },
  ];

  const filteredItems = marketplaceItems.filter((item) => {
    if (activeCategory !== "all" && item.category !== activeCategory) return false;
    if (activeStyle !== "all" && item.style !== activeStyle) return false;
    return true;
  });

  return (
    <section id="marketplace" className="section-padding relative">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-purple-500/30 text-purple-300">
            <TrendingUp className="w-3 h-3 mr-1.5" />
            Community Marketplace
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">
            Discover <span className="gradient-text">Community Prompts</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Browse and use prompts created by our community of designers and developers
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search prompts..."
              className="pl-10 bg-background/50 border-white/10 focus:border-purple-500/50"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={activeCategory === cat.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(cat.id)}
                className={activeCategory === cat.id ? "btn-gradient" : "border-white/10"}
              >
                {cat.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card card-hover overflow-hidden">
                <div className="relative aspect-video bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 flex items-center justify-center">
                  <Layout className="w-12 h-12 text-muted-foreground/30" />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {item.prompt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <span>by {item.author}</span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        {item.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        {item.saves}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 btn-gradient">
                      <Copy className="w-3 h-3 mr-1.5" />
                      Use Prompt
                    </Button>
                    <Button size="sm" variant="outline" className="border-white/10">
                      <Heart className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <Button variant="outline" className="border-purple-500/30 hover:bg-purple-500/10">
            Load More Prompts
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}

// Templates Section
function TemplatesSection() {
  const templates = [
    {
      id: "1",
      title: "SaaS Landing Page",
      category: "Landing Pages",
      description: "Complete landing page for SaaS products with hero, features, testimonials",
      uses: 1234,
    },
    {
      id: "2",
      title: "Analytics Dashboard",
      category: "Dashboards",
      description: "Data-rich dashboard with charts, metrics, and real-time updates",
      uses: 987,
    },
    {
      id: "3",
      title: "Pricing Section",
      category: "Pricing",
      description: "Three-tier pricing table with toggle and highlighted popular plan",
      uses: 756,
    },
    {
      id: "4",
      title: "Login/Signup Flow",
      category: "Auth Pages",
      description: "Beautiful authentication pages with social login options",
      uses: 654,
    },
    {
      id: "5",
      title: "Mobile App Home",
      category: "Mobile UI",
      description: "Mobile-first home screen with bottom navigation and cards",
      uses: 543,
    },
    {
      id: "6",
      title: "Feature Showcase",
      category: "Landing Pages",
      description: "Grid layout for showcasing product features with icons",
      uses: 432,
    },
    {
      id: "7",
      title: "User Profile",
      category: "Dashboards",
      description: "User profile page with settings, activity, and stats",
      uses: 321,
    },
    {
      id: "8",
      title: "Checkout Flow",
      category: "E-commerce",
      description: "Streamlined checkout with progress indicator and payment form",
      uses: 234,
    },
  ];

  return (
    <section id="templates" className="section-padding relative bg-gradient-to-b from-transparent via-purple-500/5 to-transparent">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-purple-500/30 text-purple-300">
            <Layout className="w-3 h-3 mr-1.5" />
            Template Library
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">
            Start with <span className="gradient-text">Pre-built Templates</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Jump-start your UI design with our collection of professional templates
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="flex flex-wrap justify-center gap-2 mb-8 bg-transparent h-auto p-0">
            <TabsTrigger
              value="all"
              className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300"
            >
              All
            </TabsTrigger>
            <TabsTrigger
              value="landing"
              className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300"
            >
              Landing Pages
            </TabsTrigger>
            <TabsTrigger
              value="dashboards"
              className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300"
            >
              Dashboards
            </TabsTrigger>
            <TabsTrigger
              value="pricing"
              className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300"
            >
              Pricing
            </TabsTrigger>
            <TabsTrigger
              value="auth"
              className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300"
            >
              Auth Pages
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {templates.map((template, index) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="glass-card card-hover overflow-hidden group cursor-pointer">
                    <div className="relative aspect-video bg-gradient-to-br from-purple-500/10 via-indigo-500/10 to-cyan-500/10 flex items-center justify-center">
                      <Layout className="w-8 h-8 text-muted-foreground/30" />
                      <div className="absolute inset-0 bg-purple-500/0 group-hover:bg-purple-500/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <Button size="sm" className="btn-gradient">
                          <Wand2 className="w-3 h-3 mr-1.5" />
                          Use Template
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-3">
                      <Badge variant="secondary" className="text-xs mb-2">
                        {template.category}
                      </Badge>
                      <h3 className="font-medium text-sm mb-1">{template.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {template.description}
                      </p>
                      <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                        <Users className="w-3 h-3" />
                        {template.uses.toLocaleString()} uses
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {["landing", "dashboards", "pricing", "auth"].map((tab) => (
            <TabsContent key={tab} value={tab}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {templates
                  .filter((t) => t.category.toLowerCase().includes(tab))
                  .map((template, index) => (
                    <motion.div
                      key={template.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card className="glass-card card-hover overflow-hidden group cursor-pointer">
                        <div className="relative aspect-video bg-gradient-to-br from-purple-500/10 via-indigo-500/10 to-cyan-500/10 flex items-center justify-center">
                          <Layout className="w-8 h-8 text-muted-foreground/30" />
                        </div>
                        <CardContent className="p-3">
                          <Badge variant="secondary" className="text-xs mb-2">
                            {template.category}
                          </Badge>
                          <h3 className="font-medium text-sm mb-1">{template.title}</h3>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {template.description}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

// Pricing Section
function PricingSection() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for trying out PromptUI",
      features: [
        "10 prompts per month",
        "Basic styles",
        "Community templates",
        "Standard support",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Pro",
      price: "$19",
      period: "per month",
      description: "For individuals and small teams",
      features: [
        "100 prompts per month",
        "All styles & themes",
        "Priority templates",
        "AI prompt enhancer",
        "Export to code",
        "Priority support",
      ],
      cta: "Start Pro Trial",
      popular: true,
    },
    {
      name: "Premium",
      price: "$49",
      period: "per month",
      description: "For teams and agencies",
      features: [
        "Unlimited prompts",
        "Custom styles",
        "Private templates",
        "Team collaboration",
        "API access",
        "White-label option",
        "Dedicated support",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="section-padding relative">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-purple-500/30 text-purple-300">
            <CreditCard className="w-3 h-3 mr-1.5" />
            Pricing
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">
            Simple, <span className="gradient-text">Transparent Pricing</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={plan.popular ? "md:-mt-4 md:mb-4" : ""}
            >
              <Card
                className={`relative glass-card h-full ${
                  plan.popular ? "border-purple-500/50 glow" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="btn-gradient">Most Popular</Badge>
                  </div>
                )}
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-semibold">{plan.name}</h3>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground text-sm ml-1">/{plan.period}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                  </div>
                  <Separator className="mb-6" />
                  <ul className="space-y-3 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full mt-6 ${plan.popular ? "btn-gradient" : ""}`}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const testimonials = [
    {
      id: "1",
      content:
        "PromptUI has completely transformed how I design interfaces. The AI-generated prompts are incredibly accurate and save me hours of work.",
      author: "Sarah Chen",
      role: "Product Designer @ Stripe",
      avatar: "SC",
    },
    {
      id: "2",
      content:
        "The marketplace is a goldmine. I've discovered so many creative approaches I wouldn't have thought of myself. Highly recommend!",
      author: "Marcus Johnson",
      role: "Frontend Developer @ Vercel",
      avatar: "MJ",
    },
    {
      id: "3",
      content:
        "As a startup founder, speed is everything. PromptUI helps me prototype ideas in minutes instead of days. It's become essential to our workflow.",
      author: "Emily Rodriguez",
      role: "CEO @ TechFlow",
      avatar: "ER",
    },
    {
      id: "4",
      content:
        "The dark SaaS style is exactly what I was looking for. Clean, professional, and the prompts generate pixel-perfect results every time.",
      author: "Alex Kim",
      role: "UI/UX Lead @ Linear",
      avatar: "AK",
    },
    {
      id: "5",
      content:
        "I was skeptical about AI-generated prompts at first, but PromptUI blew me away. The quality is consistent and the variety is impressive.",
      author: "Jordan Taylor",
      role: "Creative Director @ Agency",
      avatar: "JT",
    },
    {
      id: "6",
      content:
        "The template library alone is worth the subscription. It's like having a senior designer sitting next to you, guiding your work.",
      author: "Nina Patel",
      role: "Freelance Designer",
      avatar: "NP",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="section-padding relative bg-gradient-to-b from-transparent via-purple-500/5 to-transparent">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-purple-500/30 text-purple-300">
            <Star className="w-3 h-3 mr-1.5" />
            Testimonials
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">
            Loved by <span className="gradient-text">Designers & Developers</span>
          </h2>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {testimonials.slice(0, 6).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card h-full">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-500 text-yellow-500"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-sm font-medium">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{testimonial.author}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-500 text-yellow-500"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    &ldquo;{testimonials[currentIndex].content}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-sm font-medium">
                      {testimonials[currentIndex].avatar}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{testimonials[currentIndex].author}</div>
                      <div className="text-xs text-muted-foreground">
                        {testimonials[currentIndex].role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === currentIndex ? "bg-purple-500" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Trending Section
function TrendingSection() {
  const trending = [
    { id: "1", title: "Dark Mode Dashboard", searches: "2.4K searches", trend: "+15%" },
    { id: "2", title: "Glassmorphism UI", searches: "1.8K searches", trend: "+23%" },
    { id: "3", title: "AI Chat Interface", searches: "1.5K searches", trend: "+45%" },
    { id: "4", title: "Minimal Landing Page", searches: "1.2K searches", trend: "+8%" },
    { id: "5", title: "E-commerce Checkout", searches: "980 searches", trend: "+12%" },
  ];

  return (
    <section className="section-padding relative">
      <div className="container-narrow">
        <div className="glass-card rounded-2xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-semibold">Trending Prompts</h3>
            </div>
            <Badge variant="outline" className="border-purple-500/30 text-purple-300">
              <Clock className="w-3 h-3 mr-1" />
              Last 24 hours
            </Badge>
          </div>
          <div className="space-y-3">
            {trending.map((item, index) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 rounded-lg bg-background/30 hover:bg-background/50 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-muted-foreground w-6">
                    {index + 1}
                  </span>
                  <span className="font-medium group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-muted-foreground">{item.searches}</span>
                  <span className="text-green-500 font-medium">{item.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  const footerLinks = {
    Product: ["Features", "Templates", "Pricing", "API"],
    Company: ["About", "Blog", "Careers", "Contact"],
    Resources: ["Documentation", "Tutorials", "Community", "Support"],
    Legal: ["Privacy", "Terms", "Cookies", "License"],
  };

  return (
    <footer className="border-t border-white/5 pt-16 pb-8">
      <div className="container-narrow">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold">PromptUI</span>
            </a>
            <p className="text-sm text-muted-foreground mb-4">
              Generate stunning UI prompts instantly with AI.
            </p>
            <div className="flex gap-3">
              {["twitter", "github", "discord"].map((social) => (
                <Button key={social} variant="ghost" size="icon" className="h-8 w-8">
                  <div className="w-4 h-4 rounded bg-muted-foreground/30" />
                </Button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 PromptUI. All rights reserved.</p>
          <p>Made with ❤️ for designers and developers worldwide</p>
        </div>
      </div>
    </footer>
  );
}

// Main Page
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PromptGeneratorSection />
        <ResultsSection />
        <MarketplaceSection />
        <TemplatesSection />
        <TrendingSection />
        <PricingSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
