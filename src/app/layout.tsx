import type { Metadata } from "next";
import { profile } from "@/content/site";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/allura/latin-400.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import "@/styles/mobile.css";

export const metadata: Metadata = {
  title: profile.name + " · " + profile.role,
  description: profile.bio,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
