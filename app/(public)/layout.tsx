import { Metadata } from "next"
import { Space_Mono } from "next/font/google"
import "./public.css"

import TopBar from "./_components/topbar"

const monoFont = Space_Mono({
  weight: ['400', '700'],
  fallback: ['Courier New', 'Consolas']
})

export const metadata: Metadata = {
  title: "Yan\'s Note",
  description: "Personal portfolio website."
}

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={monoFont.className} suppressHydrationWarning>
        <TopBar />
        {children}
      </body>
    </html>
  )
}
