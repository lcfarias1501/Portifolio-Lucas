import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lucas Farias | Full Stack Developer",
  description:
    "Portfolio of Lucas Farias — Full Stack & Mobile Developer based in Lisbon, Portugal. Specialized in React, Next.js, TypeScript, Node.js, and React Native.",
  keywords: ["developer", "portfolio", "react", "nextjs", "fullstack", "lisbon", "portugal"],
  authors: [{ name: "Lucas Farias" }],
  openGraph: {
    title: "Lucas Farias | Full Stack Developer",
    description: "Full Stack & Mobile Developer based in Lisbon, Portugal.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#09090b] text-white antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
