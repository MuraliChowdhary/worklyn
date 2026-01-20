"use client"

import { motion, useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const stats = [
  {
    value: 10000,
    suffix: "+",
    label: "Active Professionals",
    subtext: "Developers, designers, marketers, and more",
  },
  {
    value: 5000,
    suffix: "+",
    label: "Projects Launched",
    subtext: "From startups to open-source initiatives",
  },
  {
    value: 50,
    suffix: "+",
    label: "Countries",
    subtext: "Global collaboration, local impact",
  },
  {
    value: 98,
    suffix: "%",
    label: "Success Rate",
    subtext: "Projects finding the right team members",
  },
  {
    value: 2.5,
    suffix: "M+",
    label: "Messages Exchanged",
    subtext: "Real-time collaboration every day",
  },
  {
    value: 15000,
    suffix: "+",
    label: "Skills Endorsed",
    subtext: "Building professional reputation",
  },
]

function CountUp({
  value,
  suffix,
}: {
  value: number
  suffix: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    // let start = 0
    const duration = 1200
    const startTime = performance.now()

    const animate = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1)
      const current = value * progress
      setCount(current)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, value])

  const display =
    suffix.includes("M")
      ? count.toFixed(1)
      : Math.round(count).toLocaleString()

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}

export default function StatisticsSection() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            The Numbers Speak for Themselves
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Trusted by thousands of collaborators worldwide and growing every
            day.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="flex flex-col gap-2 rounded-2xl border border-border bg-muted/30 p-8 text-center"
            >
              {/* Number */}
              <div className="text-4xl font-bold text-purple-600">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </div>

              {/* Label */}
              <div className="mt-2 text-lg font-semibold">
                {stat.label}
              </div>

              {/* Subtext */}
              <p className="text-sm text-muted-foreground">
                {stat.subtext}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
