// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SupabaseProvider from "@/context/AuthContext"; // <-- Import
import { Toaster } from "sonner";
import QueryProvider from "@/context/QueryProvider"; // <-- Import
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "next-themes";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "AI Learning Platform",
    description: "Your personal AI-powered study partner",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <SupabaseProvider>
                        <QueryProvider>
                            <Navbar /> {/* <-- Add the Navbar here */}
                            <main>{children}</main>{" "}
                            {/* <-- Wrap children in <main> */}
                            <Toaster richColors position="top-right" />
                        </QueryProvider>
                    </SupabaseProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
