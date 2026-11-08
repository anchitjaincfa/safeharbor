import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "SafeHarbor — Creator business continuity", description: "Preserve creator-owned originals, understand coverage, and prepare for platform incidents." };
export default function Layout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
