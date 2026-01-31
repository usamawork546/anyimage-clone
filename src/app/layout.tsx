import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from 'react-hot-toast'
import { SessionProvider } from '@/components/SessionProvider'

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AnyImage Clone - Turn Images into Clickable Links",
  description: "Create beautiful social cards from any image with custom links",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider>
          {children}
          <Toaster position="top-center" />
        </SessionProvider>
      </body>
    </html>
  )
}
