import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lahari Mutyala - Full-Stack Web Developer | Portfolio",
  description: "AI & ML student and Certified Full-Stack Web Developer passionate about building beautiful, responsive web applications. Explore my projects and skills in React, JavaScript, HTML, CSS, and more.",
  keywords: ["Full Stack Developer", "Web Developer", "Frontend Developer", "React", "JavaScript", "HTML", "CSS", "Bootstrap", "AI & ML", "Portfolio"],
  authors: [{ name: "Lahari Mutyala" }],
  creator: "Lahari Mutyala",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lahari-portfolio.vercel.app",
    title: "Lahari Mutyala - Full-Stack Web Developer",
    description: "Certified Full-Stack Web Developer passionate about creating engaging web experiences",
    siteName: "Lahari Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lahari Mutyala - Full-Stack Web Developer",
    description: "Certified Full-Stack Web Developer passionate about creating engaging web experiences",
    creator: "@lahari_dev",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-[#0f172a] text-slate-200">{children}</body>
    </html>
  );
}
