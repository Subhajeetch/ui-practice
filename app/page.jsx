import Image from "next/image";
import Social from "@/components/HomepageDock";
import { Particles } from "@/components/ui/particles"
import { BlurFade } from "@/components/ui/blur-fade"
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button"
import Link from "next/link";
import ProjectsGrid from "@/components/ProjectsGrid";

export default function Home() {
  return (
    <main className="container mx-auto px-6">
      <Particles
        className="absolute inset-0 z-0"
        quantity={100}
        ease={80}
        refresh
      />
      <header className="h-20 w-full flex items-center justify-between">
        <div className="border px-4 py-2 rounded-full flex items-center gap-2 bg-background">
          <p className="text-[26px] font-bold">Subhajeetch.</p>
        </div>

        <div>
          <Social />
        </div>
      </header>

      <section className="flex flex-col justify-center items-center gap-6 min-h-[calc(100vh-15rem)]">
        <div>
          <BlurFade delay={0.25} inView>
            <h1 className="lg:text-8xl md:text-6xl text-5xl font-extrabold font-mono text-center">UI Practice</h1>
          </BlurFade>
        </div>
        <div>
          <BlurFade delay={0.25 * 2} inView>
            <p className="text-center max-w-2xl font-semibold font-mono">
              I practiced building various web landing pages and layouts from
              popular design platform Figma. You can access the designs by clicking the button below.
            </p>
          </BlurFade>
        </div>
        <div>
          <BlurFade delay={0.25 * 3} inView>
            <Link href="https://www.figma.com/design/Q5rPygRP53j56WCLav8LXG/TOP-50-WEBSITES--Community-?node-id=0-1&p=f&t=O0KZmRMEsIk6s1s2-0" target="_blank" rel="noopener noreferrer">
              <InteractiveHoverButton>View Figma Designs</InteractiveHoverButton>
            </Link>
          </BlurFade>
        </div>
      </section>

      <ProjectsGrid />

    </main>
  );
}
