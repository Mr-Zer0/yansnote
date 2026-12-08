import Link from "next/link"

const menu = [
  { name: 'Overview', link: '/' },
  { name: 'Notes', link: '#' },
  { name: 'Works', link: '#' },
  { name: 'Me', link: '#' }
]

export default function TopBar() {
  return (
    <header className="container mx-auto">
      <Link href="#"><h1>Yan&apos;s Note</h1></Link>

      <nav>
        <ul>
          {
            menu.map((item, i) => (
              <li key={i}>
                <Link href={item.link}>{ item.name }</Link>
              </li>
            ))
          }
        </ul>
      </nav>
    </header>
  )
}
