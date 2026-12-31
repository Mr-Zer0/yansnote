import Hero from "./_components/hero";
import AboutMe from "./_components/aboutme";
import Skill from "./_components/skill";

export default function Home() {
  return (
    <main className="space-y-25">
      <Hero />
      <AboutMe />
      <Skill />
    </main>
  );
}
