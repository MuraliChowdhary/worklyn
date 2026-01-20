"use client"

import { motion } from "framer-motion"
import {
  Code,
  GraduationCap,
  Lightbulb,
  Briefcase,
} from "lucide-react"

const useCases = [
  {
    icon: Code,
    audience: "For Developers",
    title: "Build Your Next Big Project",
    description:
      "Find co-founders, technical partners, or open-source contributors. Connect with designers and product managers to complete your team.",
    stats: [
      "5,000+ developers",
      "2,000+ tech projects",
      "85+ programming languages",
    ],
  },
  {
    icon: GraduationCap,
    audience: "For Students",
    title: "Academic Collaboration Made Easy",
    description:
      "Team up with classmates on research projects, hackathons, and thesis work. Build your portfolio while still in school.",
    stats: [
      "3,000+ students",
      "500+ universities",
      "1,000+ academic projects",
    ],
  },
  {
    icon: Lightbulb,
    audience: "For Entrepreneurs",
    title: "Find Your Co-Founder",
    description:
      "Connect with talented individuals who share your vision. Build your startup team with complementary skills and shared passion.",
    stats: [
      "1,500+ entrepreneurs",
      "300+ startups launched",
      "$10M+ funding raised",
    ],
  },
  {
    icon: Briefcase,
    audience: "For Freelancers",
    title: "Expand Your Network",
    description:
      "Partner with other freelancers on larger projects. Find long-term collaborators and grow your business together.",
    stats: [
      "2,500+ freelancers",
      "1,000+ partnerships",
      "50+ creative agencies formed",
    ],
  },
]

export default function UseCasesSection() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Built for Every Type of Collaborator
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Whether you’re building software, launching a startup, or
            collaborating on academic work, Worklyn adapts to your needs.
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="mt-20 grid gap-10 sm:grid-cols-2">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.audience}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="relative flex flex-col gap-6 rounded-2xl border border-border bg-muted/30 p-8"
            >
              {/* Icon + Audience */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600/10 text-purple-600">
                  <useCase.icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {useCase.audience}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold">
                {useCase.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {useCase.description}
              </p>

              {/* Stats */}
              <ul className="mt-4 grid gap-2 text-sm">
                {useCase.stats.map((stat) => (
                  <li key={stat} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-600" />
                    {stat}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
