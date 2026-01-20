"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion"

const faqs = [
  {
    q: "Is Worklyn free to use?",
    a: "Yes! Creating a profile, discovering projects, and connecting with professionals is completely free. We offer optional premium features for advanced needs, but the core platform is free forever.",
  },
  {
    q: "Who can join Worklyn?",
    a: "Worklyn is for professionals, students, entrepreneurs, freelancers, and creators looking to collaborate on meaningful projects. Developers, designers, marketers, researchers, and more are welcome.",
  },
  {
    q: "How does the matching algorithm work?",
    a: "Our smart recommendation system analyzes your skills, interests, experience level, and collaboration history to suggest the best-fit projects and teammates. Matches improve as you use Worklyn.",
  },
  {
    q: "Is my project idea safe on Worklyn?",
    a: "Absolutely. You control project visibility at every stage. Projects can be private, shared with selected members, or public. All data is encrypted and securely stored.",
  },
  {
    q: "Can I work with remote teams?",
    a: "Yes! Worklyn is built for distributed collaboration. Work seamlessly with teammates across time zones or find collaborators locally.",
  },
  {
    q: "How do endorsements work?",
    a: "After completing a project, team members can endorse each other's skills. These endorsements appear on your profile and build your professional reputation.",
  },
  {
    q: "What types of projects can I build?",
    a: "Anything—from startups and open-source software to research papers, creative projects, learning initiatives, and social impact work.",
  },
  {
    q: "How do I get started?",
    a: "Sign up, create your profile with skills and interests, then browse projects or create your own. You can start collaborating within minutes.",
  },
]

export default function FAQSection() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-4xl px-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know before getting started.
          </p>
        </div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-16"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
