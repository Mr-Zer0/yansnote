import ProblemSolver from "./personalities/problem_solver"
import DetailOriented from "./personalities/detail_oriented"
import CodeEnthusiast from "./personalities/code_enthusiast"
import AlwaysLearning from "./personalities/always_learning"
import CuriousMind from "./personalities/curious_mind"
import SystemThinker from "./personalities/system_thinker"

const personalities = [
  {
    name: "Problem Solver",
    color: "--yn-teal",
    icon: ProblemSolver
  },
  {
    name: "Detail Oriented",
    color: "--yn-yellow",
    icon: DetailOriented
  },
  {
    name: "Code Enthusiast",
    color: "--yn-orange",
    icon: CodeEnthusiast
  },
  {
    name: "Always Learning",
    color: "--yn-blue",
    icon: AlwaysLearning
  },
  {
    name: "Curious Mind",
    color: "--yn-yellow",
    icon: CuriousMind
  },
  {
    name: "System Thinker",
    color: "--yn-teal",
    icon: SystemThinker
  },
]

export default function AboutMe() {
  return (
    <section className="container mx-auto space-y-5">

      <h2 className="text-2xl font-bold">About Me</h2>
      <div className="flex gap-10 items-start">
        <p className="flex-1">
          My journey in technology started with web development and gradually expanded
          into business analysis, enterprise application development, and automation.
          Over the years, I&apos;ve worked with different technologies and teams to build
          solutions that address real business needs. I&apos;m naturally curious about technology
          and enjoy exploring how things work. I believe good software comes from
          understanding problems, making thoughtful decisions, and continuously improving
          along the way.
        </p>
        <div className="grid grid-cols-2 gap-x-5 gap-y-9">
          {
            personalities.map(({name, color, icon: Icon}) => (
              <div
                key={name}
                className="flex items-center gap-4"
              >
                <Icon style={{ color: `var(${color})` }} />
                <span>{ name }</span>
              </div>
            ))
          }
        </div>
      </div>
    </section>
  )
}
