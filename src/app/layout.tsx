import type { Metadata } from "next";
import { Space_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { SoundProvider } from "@/components/sound-provider";
import { KonamiEasterEgg } from "@/components/konami-easter-egg";

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  variable: "--font-space-mono",
  subsets: ["latin"],
});

const pressStart2P = Press_Start_2P({
  weight: "400",
  variable: "--font-pixel",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aakshu | Portfolio",
  description: "Personal portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceMono.variable} ${pressStart2P.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SoundProvider>
            <KonamiEasterEgg />
            <Navbar />
            <main className="flex-1">{children}</main>
            <footer className="border-t-2 border-border py-6 md:py-8">
              <div className="container mx-auto flex flex-col items-center justify-center gap-4 px-4 md:flex-row md:justify-between">
                <p className="text-xs text-muted-foreground tracking-wide">
                  © {new Date().getFullYear()} AAKSHU. ALL RIGHTS RESERVED.
                </p>
              </div>
            </footer>
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
