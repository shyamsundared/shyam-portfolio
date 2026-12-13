import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const head = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-head" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Shyam Sundar B · Full-stack and AI engineer",
  description:
    "Portfolio of Shyam Sundar B, an IIT Madras graduate building AI agents and LLM-powered features into full-stack products.",
  openGraph: {
    title: "Shyam Sundar B · Full-stack and AI engineer",
    description: "AI agents, semantic search and reliable backends. Internships, projects and skills.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
