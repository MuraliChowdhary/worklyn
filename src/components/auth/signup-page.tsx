"use client"
 
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/src/components/ui/field"
import { Input } from "@/src/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { cn } from "@/src/lib/utils"
import { Button } from "../ui/button"

const ACCOUNT_TYPES = [
  { value: "STUDENT", label: "Student" },
  { value: "PROFESSIONAL", label: "Professional" },
  { value: "FREELANCER", label: "Freelancer" },
  { value: "ENTREPRENEUR", label: "Entrepreneur" },
  { value: "CREATOR", label: "Creator" },
  { value: "COMMUNITY", label: "Community" },
] as const

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    accountType: "STUDENT" as typeof ACCOUNT_TYPES[number]["value"],
  })

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long")
      return
    }

    if (!formData.email || !formData.username || !formData.firstName || !formData.lastName) {
      setError("Please fill in all required fields")
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch("http://localhost:3000/api/v1/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: 'include',
        body: JSON.stringify({
          email: formData.email,
          username: formData.username,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          accountType: formData.accountType,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Signup failed")
      }
      toast.success("Account created successfully!")
      // Success - redirect to login or dashboard
      router.push("/dashboard?signup=success")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred during signup")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form className={cn("flex flex-col gap-4", className)} {...props} onSubmit={handleSubmit}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-muted-foreground text-sm text-balance">
            Fill in the form below to create your account
          </p>
        </div>

        {error && (
          <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Name Fields - 2 Column Grid */}
        <div className="grid grid-cols-2 gap-3">
          <Field>
            <FieldLabel htmlFor="firstName" className="text-sm">First Name</FieldLabel>
            <Input
              id="firstName"
              type="text"
              placeholder="Sarah"
              required
              value={formData.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              className="h-9"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="lastName" className="text-sm">Last Name</FieldLabel>
            <Input
              id="lastName"
              type="text"
              placeholder="Johnson"
              required
              value={formData.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              className="h-9"
            />
          </Field>
        </div>

        {/* Username & Email - 2 Column Grid */}
        <div className="grid grid-cols-2 gap-3">
          <Field>
            <FieldLabel htmlFor="username" className="text-sm">Username</FieldLabel>
            <Input
              id="username"
              type="text"
              placeholder="sarahdev"
              required
              value={formData.username}
              onChange={(e) => handleChange("username", e.target.value)}
              className="h-9"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="email" className="text-sm">Email</FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              required
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="h-9"
            />
          </Field>
        </div>

        {/* Account Type - Full Width */}
        <Field>
          <FieldLabel htmlFor="accountType" className="text-sm">Account Type</FieldLabel>
          <Select
            value={formData.accountType}
            onValueChange={(value) => handleChange("accountType", value)}
          >
            <SelectTrigger id="accountType" className="h-9">
              <SelectValue placeholder="Select account type" />
            </SelectTrigger>
            <SelectContent>
              {ACCOUNT_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        {/* Password Fields - 2 Column Grid */}
        <div className="grid grid-cols-2 gap-3">
          <Field>
            <FieldLabel htmlFor="password" className="text-sm">Password</FieldLabel>
            <Input
              id="password"
              type="password"
              required
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className="h-9"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="confirm-password" className="text-sm">Confirm Password</FieldLabel>
            <Input
              id="confirm-password"
              type="password"
              required
              value={formData.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              className="h-9"
            />
          </Field>
        </div>

        <FieldDescription className="text-xs -mt-2">
          Password must be at least 8 characters long.
        </FieldDescription>

        <Field>
          <Button type="submit" className="w-full h-9" disabled={isLoading}>
            {isLoading ? "Creating Account..." : "Create Account"}
          </Button>
        </Field>

        <FieldSeparator className="my-2">Or continue with</FieldSeparator>

        <Field>
          <Button variant="outline" type="button" disabled={isLoading} className="w-full h-9">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4">
              <path
                d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
                fill="currentColor"
              />
            </svg>
            Sign up with GitHub
          </Button>
          <FieldDescription className="text-center text-xs">
            Already have an account?{" "}
            <a href="/login" className="underline underline-offset-4 hover:text-primary">
              Sign in
            </a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}