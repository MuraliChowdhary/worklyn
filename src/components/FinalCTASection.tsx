"use client"

import { Button } from "@/src/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"

export default function FinalCTASection() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 opacity-90" />

      <div className="relative mx-auto max-w-4xl px-6 text-center text-white">
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-4xl font-bold tracking-tight sm:text-5xl"
        >
          Ready to Build Something Amazing?
        </motion.h2>

        <p className="mt-6 text-lg text-white/90">
          Join 10,000+ professionals already collaborating on Worklyn.
          Your next great project starts here.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/signup">Get Started Free</Link>
          </Button>

          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
            <Link href="/projects">Explore Projects</Link>
          </Button>
        </div>

        <p className="mt-6 text-sm text-white/80">
          No credit card required • Set up in under 2 minutes
        </p>
      </div>
    </section>
  )
}
