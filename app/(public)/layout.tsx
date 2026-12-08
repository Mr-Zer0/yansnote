import { Metadata } from "next"
import { Source_Code_Pro } from "next/font/google"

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
    <div className={monoFont.className}>
      { children }
    </div>
  )
}
