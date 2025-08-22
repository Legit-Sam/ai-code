import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "sonner";
import { AuthProvider } from "@/context/AuthContext"
const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "CodeCraft AI - AI-Powered Code Generation Platform",
  description: "Generate, preview, and deploy code with AI assistance. Real-time code generation with live preview.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} antialiased`}>
      <body>
        <AuthProvider>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}

        </ThemeProvider>
        <Toaster 
          position="top-right" 
          richColors 
          closeButton 
        />
        </AuthProvider>
      </body>
    </html>
  )
}
