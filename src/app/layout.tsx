import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/src/components/auth/auth-provider'
import { Toaster } from 'sonner'
import { ThemeProvider } from '../components/ui/theme-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Worklyn - Professional Collaboration Platform',
  description: 'Connect with talented professionals and build amazing projects together',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <AuthProvider>
          {children}
          <Toaster richColors position="top-right" />
        </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}