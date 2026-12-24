
import type { Metadata } from "next";
import "./globals.css";
import StructuredData from "@/components/StructuredData";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: "%s | Sujal Yadav",
  },

  metadataBase: new URL(siteConfig.url),
  verification: {
    google: "-aTh7unEo_i08-G45O_XoPQuKnqfqn-4PpD2N644Q8c",
  },

  description: siteConfig.description,


  alternates: {
    canonical: "/",
  },

  keywords: [
    "Sujal Yadav",
    "Sujal Yadav Developer",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React.js Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "Node.js Developer",
    "Frontend Developer",
    "Web Developer Portfolio",
  ],

  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    title: siteConfig.title,
    description:
      "Explore the portfolio of Sujal Yadav, a Full Stack Developer building modern web applications with React.js, Next.js and the MERN stack.",
    siteName: "Sujal Yadav Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description:
      "Full Stack Developer specializing in React.js, Next.js and MERN stack development. Explore my work and projects.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
