import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <FooterColumn title="Product" links={[
            "Features",
            "How It Works",
            "Projects",
            "Browse Talent",
            "Mobile App (Coming Soon)",
          ]} />

          <FooterColumn title="Use Cases" links={[
            "For Developers",
            "For Students",
            "For Entrepreneurs",
            "For Freelancers",
            "For Researchers",
          ]} />

          <FooterColumn title="Company" links={[
            "About Us",
            "Blog",
            "Careers",
            "Press Kit",
            "Contact",
          ]} />

          <FooterColumn title="Resources" links={[
            "Help Center",
            "Community Guidelines",
            "Success Stories",
            "API Documentation",
            "Status",
          ]} />

          <FooterColumn title="Legal" links={[
            "Privacy Policy",
            "Terms of Service",
            "Cookie Policy",
            "Security",
            "Data Protection",
          ]} />
        </div>

        {/* Bottom Row */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 Worklyn. All rights reserved.
          </p>

          <div className="flex gap-4 text-sm">
            <Link href="#">Twitter</Link>
            <Link href="#">LinkedIn</Link>
            <Link href="#">GitHub</Link>
            <Link href="#">Discord</Link>
            <Link href="#">Instagram</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: string[]
}) {
  return (
    <div>
      <h4 className="mb-4 font-semibold">{title}</h4>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {links.map((link) => (
          <li key={link}>
            <Link href="#">{link}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
