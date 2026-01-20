"use client"

import BlurText from "./ui/BlurText"
import { Button } from "@/src/components/ui/button"

export default function HeroContent() {

  return (
    <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
      {/* 🔹 Badge */}
      <div className="mb-6 flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-sm text-white backdrop-blur-md">
        <span className="rounded-full bg-purple-600 px-2 py-0.5 text-xs font-medium">
          New
        </span>
        <span className="opacity-80">Automated Lead Generation</span>
      </div>

      {/* 🔹 Heading */}
      <BlurText
        text="Find Your Perfect Team"
        animateBy="words"
        direction="top"
        delay={80}
        className="text-4xl font-bold tracking-tight text-white md:text-6xl"
      />

      <BlurText
        text="Build Your Vision"
        animateBy="words"
        direction="top"
        delay={140}
        className="mt-2 text-4xl font-bold tracking-tight text-white md:text-6xl"
      />

      {/* 🔹 Subheading */}
      <BlurText
        text="Connect with skilled professionals, collaborate on meaningful projects, and build what matters."
        animateBy="words"
        direction="bottom"
        delay={200}
        className="mt-6 max-w-2xl text-base text-white/70 md:text-lg"
      />

      {/* 🔹 CTA Buttons */}
      <div className="mt-10 flex gap-4">
        <Button>Get Started</Button>
        <Button variant="outline">Learn More</Button>
      </div>
    </div>
  )
}



// const logos = [
//     {
//       src: "/react.png",
//       alt: "React",
//       href: "https://react.dev",
//     },
//     {
//       src: "/nextjs.png",
//       alt: "Next.js",
//       href: "https://nextjs.org",
//     },
//     {
//       src: "/typescript.png",
//       alt: "TypeScript",
//       href: "https://www.typescriptlang.org",
//     },
//     {
//       src: "/tailwind.png",
//       alt: "Tailwind CSS",
//       href: "https://tailwindcss.com",
//     },
//   ]


//   <div className=" w-full max-w-4xl">
//     <LogoLoop
//       logos={logos}
//       speed={120}
//       direction="left"
//       logoHeight={40}
//       gap={48}
//       hoverSpeed={0}
//       scaleOnHover
//       fadeOut
//       fadeOutColor="#000000"
//       ariaLabel="Technology partners"
//     />
//   </div>