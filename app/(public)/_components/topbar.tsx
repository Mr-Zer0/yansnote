'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"

const menu = [
  { name: 'Overview', link: '/' },
  { name: 'Notes', link: '/notes' },
  { name: 'Works', link: '/works' },
  { name: 'Me', link: '/me' }
]

export default function TopBar() {
  const pathName = usePathname()

  const isActive = (link: string) => {
    if (link === '/') return pathName === '/'
    return pathName === link || pathName.startsWith(link)
  }

  return (
    <header className="container mx-auto flex justify-between items-center h-25">
      <Link href="#">
        <h1 className="font-bold text-xl">Yan&apos;s Note</h1>
      </Link>

      <nav>
        <ul className="flex gap-x-3">
          {
            menu.map((item, i) => (
              <li
                key={i}
                className={ isActive(item.link) ? 'font-bold border-2 rounded-full border-(--yn-bold)' : 'border-2 border-transparent' }
              >
                <Link
                  href={item.link}
                  className="py-1 px-5 inline-block"
                >
                  {item.name}
                </Link>
              </li>
            ))
          }
        </ul>
      </nav>
    </header>
  )
}
