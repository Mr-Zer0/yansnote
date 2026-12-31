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

  const isActive = (link: string): boolean => {
    if (link === '/') return pathName === '/'
    return pathName === link || pathName.startsWith(link)
  }

  return (
    <header className="container mx-auto flex justify-between items-center h-20">
      <Link href="#">
        <h1 className="font-bold text-xl">Yan&apos;s Note</h1>
      </Link>

      <nav>
        <ul className="flex gap-x-3">
          {
            menu.map((item, i) => (
              <li
                key={i}
                data-active={ isActive(item.link) || undefined }
                className="border-2 border-transparent rounded-full data-active:font-bold data-active:border-(--yn-bold)"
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
