"use client"

import {
  Users,
  MessageSquare,
  Award,
  Sparkles,
  Shield,
  TrendingUp,
} from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Discover Talent",
    description:
      "Find professionals with the exact skills you need. Search by expertise, experience, location, and interests. Connect with developers, designers, marketers, and industry experts ready to collaborate.",
    visual: "Search interface • Skill-based profiles • Advanced filters",
  },
  {
    icon: MessageSquare,
    title: "Seamless Collaboration",
    description:
      "Real-time messaging, milestone tracking, and project management tools designed for distributed teams. Stay organized with task boards, file sharing, and progress dashboards.",
    visual: "Project dashboard • Message threads • Milestone tracking",
  },
  {
    icon: Award,
    title: "Build Your Portfolio",
    description:
      "Showcase your projects, get endorsed by teammates, and build your professional reputation. Every successful collaboration strengthens your profile and opens new opportunities.",
    visual: "Project gallery • Skill endorsements • Achievement badges",
  },
  {
    icon: Sparkles,
    title: "Smart Matching",
    description:
      "Our intelligent recommendation system suggests projects and teammates based on your skills, interests, and collaboration history. Discover opportunities you never knew existed.",
    visual: "Match scores • Suggested projects • Perfect-fit indicators",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description:
      "Your data is protected with enterprise-grade security. Control who sees your profile, manage project visibility, and collaborate with confidence knowing your work is safe.",
    visual: "Privacy controls • Security badges • Access management",
  },
  {
    icon: TrendingUp,
    title: "Track Progress",
    description:
      "Monitor project milestones, track team contributions, and celebrate achievements. Built-in analytics help you measure success and improve collaboration over time.",
    visual: "Progress analytics • Timelines • Activity dashboards",
  },
]

export default function FeaturesSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything You Need to Collaborate Effectively
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            A complete platform designed to help teams form faster, work smarter,
            and build meaningful projects together.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-20 grid gap-16 sm:grid-cols-2">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="relative flex flex-col gap-6"
            >
              {/* Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600/10 text-purple-600">
                <feature.icon className="h-6 w-6" />
              </div>

              {/* Content */}
              <div>
                <h3 className="text-xl font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Visual Placeholder */}
              <div className="rounded-xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
                {feature.visual}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
