import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// Mock data for marketplace
const marketplaceItems = [
  {
    id: "1",
    title: "SaaS Dashboard Pro",
    category: "dashboard",
    style: "dark-saas",
    prompt: "Create a professional SaaS dashboard with a dark theme featuring a sleek sidebar navigation with icon tooltips, real-time analytics cards with gradient backgrounds and animated counters, and a comprehensive data table with sorting, filtering, and pagination capabilities. Include subtle hover effects and smooth transitions throughout.",
    likes: 234,
    saves: 156,
    author: "Alex Chen",
    authorAvatar: "AC",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    title: "Startup Landing Page",
    category: "landing",
    style: "startup",
    prompt: "Design a modern startup landing page with an attention-grabbing hero section featuring animated gradient text and a prominent CTA button. Include a features showcase with icon cards, a testimonials carousel, pricing comparison table, and a newsletter signup form with validation feedback.",
    likes: 189,
    saves: 98,
    author: "Sarah Kim",
    authorAvatar: "SK",
    createdAt: new Date("2024-01-10"),
  },
  {
    id: "3",
    title: "Mobile Banking App",
    category: "mobile",
    style: "minimal",
    prompt: "Create a secure mobile banking interface with a clean, minimalist design. Include a dashboard showing account balances and recent transactions, quick action buttons for transfers and payments, biometric authentication UI, and detailed transaction history with search and filters.",
    likes: 312,
    saves: 201,
    author: "Mike Ross",
    authorAvatar: "MR",
    createdAt: new Date("2024-01-08"),
  },
  {
    id: "4",
    title: "Auth Flow Glassmorphism",
    category: "auth",
    style: "glassmorphism",
    prompt: "Design beautiful authentication pages using glassmorphism effects. Create login, signup, and password reset forms with frosted glass cards, subtle animations, floating labels, social login buttons, and seamless transitions between states. Include password strength indicator and email verification UI.",
    likes: 156,
    saves: 89,
    author: "Emma Liu",
    authorAvatar: "EL",
    createdAt: new Date("2024-01-05"),
  },
  {
    id: "5",
    title: "Enterprise Pricing Table",
    category: "pricing",
    style: "corporate",
    prompt: "Build a professional enterprise pricing section with three tiers, feature comparison table, and toggle for monthly/yearly billing. Include a highlighted recommended plan, tooltip explanations for features, and contact sales modal for enterprise inquiries.",
    likes: 98,
    saves: 67,
    author: "John Doe",
    authorAvatar: "JD",
    createdAt: new Date("2024-01-03"),
  },
  {
    id: "6",
    title: "E-commerce Homepage",
    category: "landing",
    style: "minimal",
    prompt: "Create a clean e-commerce homepage with a hero banner slider, featured products grid with hover effects, category navigation with mega menu, promotional banners, and a personalized recommendations section. Include quick view modals and add to cart animations.",
    likes: 267,
    saves: 178,
    author: "Lisa Wang",
    authorAvatar: "LW",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "7",
    title: "Admin Dashboard",
    category: "dashboard",
    style: "dark-saas",
    prompt: "Design a comprehensive admin dashboard with a collapsible sidebar, top navigation with search and notifications, KPI summary cards with sparkline charts, detailed analytics section with date range filters, user management table with bulk actions, and system settings panels.",
    likes: 445,
    saves: 289,
    author: "David Chen",
    authorAvatar: "DC",
    createdAt: new Date("2023-12-28"),
  },
  {
    id: "8",
    title: "Portfolio Website",
    category: "landing",
    style: "minimal",
    prompt: "Create a stunning portfolio website for a creative professional with a full-screen hero section, project gallery with filtering and lightbox, about section with timeline, skills visualization, contact form with map integration, and smooth scroll animations.",
    likes: 198,
    saves: 134,
    author: "Amy Zhang",
    authorAvatar: "AZ",
    createdAt: new Date("2023-12-25"),
  },
  {
    id: "9",
    title: "Social App Mobile UI",
    category: "mobile",
    style: "startup",
    prompt: "Design a social networking mobile app with a feed of posts, stories section at the top, bottom navigation, create post interface with media upload, user profile page with tabs, notifications panel, and direct messaging UI with real-time indicators.",
    likes: 276,
    saves: 187,
    author: "Chris Park",
    authorAvatar: "CP",
    createdAt: new Date("2023-12-22"),
  },
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get("category");
  const style = searchParams.get("style");
  const search = searchParams.get("search");
  const sort = searchParams.get("sort") || "popular";

  let filtered = [...marketplaceItems];

  // Filter by category
  if (category && category !== "all") {
    filtered = filtered.filter((item) => item.category === category);
  }

  // Filter by style
  if (style && style !== "all") {
    filtered = filtered.filter((item) => item.style === style);
  }

  // Search filter
  if (search) {
    const searchLower = search.toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.title.toLowerCase().includes(searchLower) ||
        item.prompt.toLowerCase().includes(searchLower) ||
        item.author.toLowerCase().includes(searchLower)
    );
  }

  // Sort
  if (sort === "popular") {
    filtered.sort((a, b) => b.likes - a.likes);
  } else if (sort === "new") {
    filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  return NextResponse.json({
    success: true,
    items: filtered,
    total: filtered.length,
  });
}
