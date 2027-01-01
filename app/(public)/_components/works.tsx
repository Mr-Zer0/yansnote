import OpenExternal from "./icons/open-external"

const projects = [
  {
    name: 'myanmar-date',
    link: 'https://crates.io/crates/myanmar-date',
    description: 'A lightweight, dependency-free Rust library for converting between Gregorian and Burmese lunisolar calendar dates.',
    tech: ['Rust', 'Cargo']
  },
  {
    name: 'MyanSub',
    link: 'https://github.com/Mr-Zer0/myansub',
    description: 'A Rust-based CLI tool that uses Google Gemini to translate subtitle files into Burmese, with context-aware translation and human review.',
    tech: ['Rust', 'Cargo']
  },
  {
    name: 'Reborn CMS',
    link: 'https://github.com/reborncms/reborn',
    description: 'A PHP-based opensource content management system built on MVC architecture with modular structure.',
    tech: ['PHP', 'SQL', 'Bootstrap']
  }
]

type TechStackProps = { technologies: string[] }

function TechStack ({technologies}: TechStackProps) {
  return (
    <div className="flex gap-2">
      {
        technologies.map((item, i) => (
          <div key={i} className="text-xs space-x-2">
            {i !== 0 && <span className="text-(--yn-orange)">•</span>}

            <span>{item}</span>
          </div>
        ))
      }
    </div>
  )
}

export default function Works () {
  return (
    <section className="container mx-auto space-y-5">

      <h2 className="text-2xl font-bold">Selected Works</h2>

      <div className="grid grid-cols-3 gap-4">

        {
          projects.map(({name, link, description, tech}) => (

            <div
              key={name}
              className="flex-col border-(--yn-bold) border-2 rounded-lg bg-white py-3 px-5 space-y-5"
            >
              <div className="flex gap-3 items-center">
                <h3 className="tex-lg font-bold">{name}</h3>
                <a href={link} className="text-(--yn-orange) hover:text-(--yn-blue)"><OpenExternal className="size-4" /></a>
              </div>

              <p>{description}</p>
              <TechStack technologies={tech} />

            </div>

          ))
        }

      </div>
    </section>
  )
}
