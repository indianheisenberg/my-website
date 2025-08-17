import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Ashish - Personal Website",
  description:
    "Personal website showcasing projects, blogs, and professional journey",
  keywords: ["Ashish", "developer", "web development", "projects", "blog"],
  authors: [{ name: "Ashish" }],
  creator: "Ashish",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ashish.dev",
    title: "Ashish - Personal Website",
    description:
      "Personal website showcasing projects, blogs, and professional journey",
    siteName: "Ashish Personal Website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashish - Personal Website",
    description:
      "Personal website showcasing projects, blogs, and professional journey",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 pt-16">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
