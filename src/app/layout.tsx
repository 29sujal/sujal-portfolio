
import type { Metadata } from "next";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  title: {
    default: "Sujal Yadav | Full Stack Developer",
    template: "%s | Sujal Yadav",
  },
  metadataBase: new URL(
    process.env.SITE_URL || "http://localhost:3000"
  ),

  description:
    "Sujal Yadav is a Full Stack Developer specializing in React.js, Next.js, JavaScript, Node.js, Express.js and MongoDB. Explore his projects, technical skills and web development portfolio.",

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

  authors: [{ name: "Sujal Yadav" }],
  creator: "Sujal Yadav",
  publisher: "Sujal Yadav",

  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Sujal Yadav | Full Stack Developer",
    description:
      "Explore the portfolio of Sujal Yadav, a Full Stack Developer building modern web applications with React.js, Next.js and the MERN stack.",
    siteName: "Sujal Yadav Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sujal Yadav | Full Stack Developer",
    description:
      "Full Stack Developer specializing in React.js, Next.js and MERN stack development. Explore my work and projects.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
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

