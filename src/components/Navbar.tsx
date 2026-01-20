"use client"
import * as React from "react"
import Link from "next/link"
// import { useIsMobile } from "@/hooks/use-mobile"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/src/components/ui/navigation-menu"
import { ModeToggle } from "./ModeToggle"

export function NavigationMenuDemo() {
  //   const isMobile = useIsMobile()

  return (
    <div className="flex w-full items-center justify-between">
      {/* 🔹 LEFT SIDE - Logo & Navigation */}
      <div className="flex items-center gap-8">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Worklyn
        </Link>

        <NavigationMenu className="hidden md:block">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="#features">Features</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="#projects">Projects</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="#teams">Teams</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-55 gap-3 p-4">
                  <NavItem href="/docs" title="Documentation" />
                  <NavItem href="/community" title="Community" />
                  <NavItem href="/blog" title="Blog" />
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      {/* 🔹 RIGHT SIDE - Auth Buttons */}
      <div className="flex items-center gap-4">
        <Link
          href="/login"
          className="hidden md:block text-sm text-muted-foreground hover:text-foreground transition"
        >
          Login
        </Link>
        <Link
          href="/signup"
          className="rounded-md bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:scale-105"
        >
          Get Started
        </Link>
        <ModeToggle />
      </div>
    </div>
  )
}

/* ---------- Helper ---------- */
function NavItem({ href, title }: { href: string; title: string }) {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className="block rounded-md px-2 py-1 text-sm hover:bg-muted"
        >
          {title}
        </Link>
      </NavigationMenuLink>
    </li>
  )
}