import { Metadata } from "next"
import { Source_Code_Pro } from "next/font/google"
import "./public.css"

import TopBar from "./_components/topbar"

const monoFont = Source_Code_Pro({
  subsets: ['latin'],
  fallback: ['Courier New', 'Consolas'],
})

export const metadata: Metadata = {
  title: "Yan\'s Note",
  description: "Personal portfolio website."
}

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={monoFont.className}>
        <TopBar />
        {children}
      </body>
    </html>
  )
}
