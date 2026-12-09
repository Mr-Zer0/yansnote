import Image from "next/image"

export default function Hero() {
  return (
    <section className="container mx-auto flex items-center gap-5">
      <div className="space-y-6">
        <h1 className="text-5xl/[1.4] font-black">
          Building solutions<br /> that <span className="text-(--yn-yellow)">matter</span>
        </h1>
        <p className="pt-3">
          I&apos;m a software engineer with over a decade of experience in web development,
          enterprise applications, cloud technologies, and business process automation.
          I enjoy turning complex requirements into practical, reliable software solutions.
        </p>
        <div>
          <button
            className="border-2 border-(--yn-bold) rounded-lg py-3 px-6 bg-(--yn-yellow) yn-shadow font-bold cursor-pointer"
          >
            Download CV
          </button>
        </div>
      </div>
      <div className="w-4xl">
        <Image
          className="w-full"
          src="/HeroImage.svg"
          alt="Hero Image"
          width={200}
          height={300}
        />
      </div>
    </section>
  )
}
