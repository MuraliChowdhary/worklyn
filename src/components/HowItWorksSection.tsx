"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "Create Your Profile",
    description:
      "Sign up in seconds and build your professional profile. Add your skills, experience, portfolio, and what you're looking to build or contribute to.",
    visual:
      "Profile setup • Skill selection • Simple onboarding",
  },
  {
    number: "02",
    title: "Discover & Connect",
    description:
      "Browse innovative projects looking for collaborators or search for talented professionals to join your team. Send connection requests and start conversations.",
    visual:
      "Project discovery • Smart search • Connection requests",
  },
  {
    number: "03",
    title: "Collaborate & Build",
    description:
      "Work together using our built-in collaboration tools. Share files, track milestones, communicate in real-time, and bring your projects to life.",
    visual:
      "Team workspace • Real-time chat • Milestone tracking",
  },
  {
    number: "04",
    title: "Grow & Succeed",
    description:
      "Complete projects, earn endorsements, and build your reputation. Each successful collaboration opens doors to bigger opportunities and a stronger network.",
    visual:
      "Completed projects • Network growth • Achievements",
  },
]

export default function HowItWorksSection() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Start Collaborating in Minutes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A simple, guided flow to help you find collaborators and start
            building meaningful projects—fast.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-20 grid gap-16 md:grid-cols-2">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="relative flex flex-col gap-6 rounded-2xl border border-border bg-muted/30 p-8"
            >
              {/* Step Number */}
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-purple-600">
                  {step.number}
                </span>
                <h3 className="text-xl font-semibold">
                  {step.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>

              {/* Visual Placeholder */}
              <div className="rounded-xl border border-border bg-background/60 p-4 text-sm text-muted-foreground">
                {step.visual}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
