"use client"

import { motion } from "framer-motion"
import {
  Zap,
  Users,
  Globe,
  Shield,
  TrendingUp,
  Heart,
} from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "Lightning-Fast Matching",
    description:
      "Find the perfect teammate in minutes, not months. Our smart algorithm connects you with professionals who complement your skills and share your vision.",
  },
  {
    icon: Users,
    title: "Quality Over Quantity",
    description:
      "Every member is verified. We maintain a high-quality community of serious professionals, students, and entrepreneurs committed to building great projects.",
  },
  {
    icon: Globe,
    title: "Work From Anywhere",
    description:
      "Collaborate with talent worldwide or find local teammates. Time zones and locations are never a barrier to building something amazing.",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description:
      "Your ideas, code, and conversations are protected. Control project visibility and decide who sees what at every stage.",
  },
  {
    icon: TrendingUp,
    title: "Build Your Reputation",
    description:
      "Every project adds to your portfolio. Get endorsed by teammates, showcase your work, and become more discoverable for future opportunities.",
  },
  {
    icon: Heart,
    title: "Free to Start",
    description:
      "Create your profile, discover projects, and connect with professionals at no cost. Upgrade only when you need advanced features.",
  },
]

export default function BenefitsSection() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why Professionals Choose Worklyn
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Built to remove friction from collaboration and help you focus on
            what matters—building great work.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: "easeOut",
              }}
              className="flex flex-col gap-5 rounded-2xl border border-border bg-muted/30 p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600/10 text-purple-600">
                <benefit.icon className="h-6 w-6" />
              </div>

              <h3 className="text-lg font-semibold">
                {benefit.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
