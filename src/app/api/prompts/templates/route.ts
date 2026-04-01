import { NextRequest, NextResponse } from "next/server";

// Mock data for templates
const templates = [
  {
    id: "1",
    title: "SaaS Landing Page",
    category: "Landing Pages",
    style: "startup",
    description: "Complete landing page for SaaS products with hero, features, testimonials, and pricing sections",
    prompt: "Create a comprehensive SaaS landing page with: 1) A hero section with gradient background, animated headline, subheadline, and dual CTA buttons, 2) A features grid with icon cards and hover effects, 3) A testimonials carousel with avatars and quotes, 4) A three-tier pricing table with highlighted popular plan, 5) An FAQ accordion section, 6) A footer with links and newsletter signup. Use a modern color scheme with purple/indigo accents.",
    uses: 1234,
  },
  {
    id: "2",
    title: "Analytics Dashboard",
    category: "Dashboards",
    style: "dark-saas",
    description: "Data-rich dashboard with charts, metrics, and real-time updates",
    prompt: "Design an analytics dashboard with: 1) A collapsible sidebar with navigation icons and tooltips, 2) A top bar with search, notifications, and user menu, 3) KPI summary cards with sparkline mini-charts, 4) A main chart area with line/bar charts and date range selector, 5) A data table with sorting, filtering, and pagination, 6) A sidebar widget showing recent activity. Dark theme with accent colors.",
    uses: 987,
  },
  {
    id: "3",
    title: "Pricing Section",
    category: "Pricing",
    style: "corporate",
    description: "Three-tier pricing table with toggle and highlighted popular plan",
    prompt: "Create a pricing section with: 1) A header explaining pricing philosophy, 2) A monthly/yearly toggle with savings indicator, 3) Three pricing cards with the middle one highlighted as 'Most Popular', 4) Feature lists with check marks and tooltips, 5) CTA buttons with hover effects, 6) A 'Contact Sales' option for enterprise, 7) FAQ section below. Clean, professional design.",
    uses: 756,
  },
  {
    id: "4",
    title: "Login/Signup Flow",
    category: "Auth Pages",
    style: "glassmorphism",
    description: "Beautiful authentication pages with social login options",
    prompt: "Design authentication pages with: 1) A split layout with form on one side and decorative image/pattern on the other, 2) Glassmorphic form cards with blur effects, 3) Floating labels and validation states, 4) Social login buttons (Google, GitHub, Apple), 5) Password strength indicator, 6) Remember me and forgot password links, 7) Smooth transitions between login/signup states.",
    uses: 654,
  },
  {
    id: "5",
    title: "Mobile App Home",
    category: "Mobile UI",
    style: "minimal",
    description: "Mobile-first home screen with bottom navigation and cards",
    prompt: "Create a mobile app home screen with: 1) A header with search bar and user avatar, 2) A horizontal scrolling stories/highlights section, 3) A main content feed with card layout, 4) Pull-to-refresh animation, 5) Floating action button for quick actions, 6) Bottom tab navigation with icons and labels, 7) Proper safe area handling for notched devices.",
    uses: 543,
  },
  {
    id: "6",
    title: "Feature Showcase",
    category: "Landing Pages",
    style: "minimal",
    description: "Grid layout for showcasing product features with icons",
    prompt: "Design a feature showcase section with: 1) A section header with title and description, 2) A 3-column grid of feature cards, 3) Each card with an icon, title, and description, 4) Subtle hover animations, 5) Alternating background for visual interest, 6) Optional icons with gradient fills, 7) A 'Learn More' link on each card.",
    uses: 432,
  },
  {
    id: "7",
    title: "User Profile",
    category: "Dashboards",
    style: "dark-saas",
    description: "User profile page with settings, activity, and stats",
    prompt: "Create a user profile page with: 1) A profile header with avatar, name, and bio, 2) Stats section showing followers, posts, likes, 3) Tab navigation for Posts, Likes, Settings, 4) A settings panel with form fields, 5) Activity feed section, 6) Connected accounts section, 7) Danger zone for account deletion. Dark theme with subtle borders.",
    uses: 321,
  },
  {
    id: "8",
    title: "Checkout Flow",
    category: "E-commerce",
    style: "corporate",
    description: "Streamlined checkout with progress indicator and payment form",
    prompt: "Design a checkout flow with: 1) A progress indicator showing steps, 2) Order summary sidebar that's sticky, 3) Shipping address form with autocomplete, 4) Shipping options with radio buttons, 5) Payment form with card input and validation, 6) Apply coupon section, 7) Order review before confirmation, 8) Success confirmation with order number.",
    uses: 234,
  },
  {
    id: "9",
    title: "Documentation Page",
    category: "Landing Pages",
    style: "minimal",
    description: "Technical documentation layout with sidebar navigation",
    prompt: "Create a documentation page with: 1) A fixed sidebar with search and navigation tree, 2) Main content area with typography optimized for reading, 3) Code blocks with syntax highlighting, 4) Copy button for code snippets, 5) Table of contents on the right, 6) Previous/Next navigation at bottom, 7) Breadcrumb navigation, 8) Dark mode toggle.",
    uses: 189,
  },
  {
    id: "10",
    title: "Settings Panel",
    category: "Dashboards",
    style: "dark-saas",
    description: "Comprehensive settings with tabs and form controls",
    prompt: "Design a settings panel with: 1) A sidebar with settings categories, 2) Account settings with profile form, 3) Notification preferences with toggles, 4) Security section with 2FA option, 5) Connected integrations list, 6) Billing and subscription section, 7) Danger zone for account actions, 8) Save/Cancel buttons at the bottom.",
    uses: 167,
  },
  {
    id: "11",
    title: "Chat Interface",
    category: "Mobile UI",
    style: "minimal",
    description: "Messaging app UI with conversation list and chat view",
    prompt: "Create a chat interface with: 1) A conversation list with avatars, names, and message previews, 2) Unread message indicators, 3) Search bar for conversations, 4) Individual chat view with message bubbles, 5) Timestamps and read receipts, 6) Message input with emoji picker and attachment button, 7) Typing indicator animation, 8) Online status indicators.",
    uses: 145,
  },
  {
    id: "12",
    title: "Error Pages",
    category: "Auth Pages",
    style: "startup",
    description: "404, 500, and maintenance pages with illustrations",
    prompt: "Design error pages with: 1) A large, friendly illustration or animation, 2) Clear error message and code, 3) Suggestions for what to do next, 4) A prominent 'Go Home' button, 5) A search bar to find what they're looking for, 6) Contact support link, 7) Minimal navigation to avoid confusion. Make it feel less frustrating for users.",
    uses: 98,
  },
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get("category");

  let filtered = [...templates];

  // Filter by category
  if (category && category !== "all") {
    filtered = filtered.filter(
      (item) => item.category.toLowerCase().replace(" ", "") === category.toLowerCase().replace(" ", "")
    );
  }

  // Sort by uses
  filtered.sort((a, b) => b.uses - a.uses);

  return NextResponse.json({
    success: true,
    templates: filtered,
    total: filtered.length,
  });
}
