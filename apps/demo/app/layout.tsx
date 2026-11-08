import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SafeHarbor Demo", template: "%s · SafeHarbor Demo" },
  description: "A credential-free, synthetic preview of creator business continuity workflows.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><div className="banner"><span>DEMO · SYNTHETIC DATA · NO PROVIDER CONNECTIONS</span><Link href="/">Tour home</Link></div>{children}</body></html>;
}
