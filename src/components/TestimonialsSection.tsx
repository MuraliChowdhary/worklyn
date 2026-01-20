"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "I found my co-founder on Worklyn within two weeks. We've now raised our seed round and are building something incredible together. This platform changed my life.",
    name: "Sarah Chen",
    title: "Co-founder at TechFlow",
    initials: "SC",
  },
  {
    quote:
      "As a student, Worklyn helped me find teammates for my thesis project and connect with industry professionals. The collaboration tools made remote work seamless.",
    name: "Michael Rodriguez",
    title: "Computer Science Student, MIT",
    initials: "MR",
  },
  {
    quote:
      "The quality of professionals on Worklyn is outstanding. I've built three successful projects here and expanded my freelance network significantly.",
    name: "Priya Sharma",
    title: "Senior Product Designer",
    initials: "PS",
  },
  {
    quote:
      "Worklyn's team matching algorithm is incredibly accurate. It suggested collaborators I would never have found myself, and they've become long-term partners.",
    name: "James Wilson",
    title: "Full-Stack Developer",
    initials: "JW",
  },
  {
    quote:
      "I love how easy it is to showcase my work and get endorsements. My profile has opened doors to opportunities I never thought possible.",
    name: "Emma Thompson",
    title: "UX Researcher",
    initials: "ET",
  },
  {
    quote:
      "Finally, a platform that understands what professional collaboration actually needs. The milestone tracking and communication tools are exactly what we needed.",
    name: "David Park",
    title: "Startup Founder",
    initials: "DP",
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-28 bg-muted/20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            What Our Community Says
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Thousands of professionals trust Worklyn to find collaborators and
            build meaningful projects.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: "easeOut",
              }}
              className="flex flex-col gap-6 rounded-2xl border border-border bg-background p-8"
            >
              {/* Stars */}
              <div className="flex gap-1 text-yellow-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-muted-foreground leading-relaxed">
                “{t.quote}”
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-sm font-semibold text-white">
                  {t.initials}
                </div>
                <div>
                  <div className="font-medium">{t.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {t.title}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
