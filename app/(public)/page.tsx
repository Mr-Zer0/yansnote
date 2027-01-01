import Hero from "./_components/hero";
import AboutMe from "./_components/aboutme";
import Skill from "./_components/skill";
import Works from "./_components/works";

export default function Home() {
  return (
    <main className="space-y-25">
      <Hero />
      <AboutMe />
      <Skill />
      <Works />
    </main>
  );
}
