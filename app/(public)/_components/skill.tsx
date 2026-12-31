import PHP from "./skills/php"
import Javascript from "./skills/javascript"
import Rust from "./skills/rust"
import Node from "./skills/node"
import Docker from "./skills/docker"
import Dynamics from "./skills/dynamics"
import More from "./skills/more"

const skills = [
  {
    name: 'PHP',
    color: '--yn-teal',
    icon: PHP
  },
  {
    name: 'Javascript',
    color: '--yn-yellow',
    icon: Javascript
  },
  {
    name: 'Rust',
    color: '--yn-orange',
    icon: Rust
  },
  {
    name: 'Nodejs',
    color: '--yn-teal',
    icon: Node
  },
  {
    name: 'Docker',
    color: '--yn-blue',
    icon: Docker
  },
  {
    name: 'Dynamics365',
    color: '--yn-teal',
    icon: Dynamics
  },
  {
    name: 'More',
    color: '--yn-yellow',
    icon: More
  },
]

export default function Skill() {
  return (
    <section className="container mx-auto mb-20 space-y-5">
      <h2 className="text-2xl font-bold">Skills & Technology</h2>
      <div className="grid grid-cols-7 gap-4">
        {
          skills.map(({ name, color, icon: Icon }) => (
            <div
              key={name}
              className="flex flex-col gap-4 py-8 items-center border-(--yn-bold) border-2 rounded-lg"
              style={{ background: `var(${color})` }}
            >
              <Icon size={48} style={{ color: "var(--yn-bold)" }} />
              <span>{name}</span>
            </div>
          ))
        }
      </div>
    </section>
  )
}
