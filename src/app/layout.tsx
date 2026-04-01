import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PromptUI - AI-Powered UI Prompt Generator",
  description: "Generate stunning UI prompts instantly with AI. Create beautiful websites and apps with our intelligent prompt generator and marketplace.",
  keywords: ["UI prompts", "AI", "SaaS", "Design", "Templates", "Landing pages", "Dashboards"],
  authors: [{ name: "PromptUI Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "PromptUI - AI-Powered UI Prompt Generator",
    description: "Generate stunning UI prompts instantly with AI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
