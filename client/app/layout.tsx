import type { Metadata } from "next";

import { Inter } from "next/font/google";

import "./globals.css";

import { Toaster } from "react-hot-toast";

import { Providers } from "@/redux/provider";

import AppInitializer from "@/components/AppInitializer";

import { LanguageProvider } from "@/context/LanguageContext";

import { SidebarProvider } from "@/context/SidebarContext";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nagar Connect",

  description: "Community Issue Reporting Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <SidebarProvider>
            <Providers>
              <AppInitializer />

              {children}
            </Providers>
          </SidebarProvider>
        </LanguageProvider>

        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
