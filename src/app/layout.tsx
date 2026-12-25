import type { Metadata } from "next";
import { Suspense } from "react";
import { Libre_Baskerville, Source_Sans_3 } from "next/font/google";
import { DeskFrame } from "@/components/desk/frame";
import { Providers } from "@/components/desk/providers";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const sans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
});

const serif = Libre_Baskerville({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "LedgerMind",
  description: "Financial intelligence desk for analysts and investment teams.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full">
        <Providers>
          <TooltipProvider>
            <Suspense fallback={<div className="min-h-screen bg-[#f4efe6] p-8 text-sm text-[#6d6256]">Loading the desk…</div>}>
              <DeskFrame>{children}</DeskFrame>
            </Suspense>
            <Toaster />
          </TooltipProvider>
        </Providers>
      </body>
    </html>
  );
}
