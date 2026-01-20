import { NextRequest, NextResponse } from 'next/server'

const PROTECTED_PATHS = ['/dashboard', '/profile', '/settings', '/projects', '/messages', '/network']
const AUTH_PATHS = ['/login', '/register']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Check if path is protected
  const isProtected = PROTECTED_PATHS.some(
    path => pathname === path || pathname.startsWith(path)
  )
  
  // Check if path is auth page
  const isAuthPage = AUTH_PATHS.some(
    path => pathname === path || pathname.startsWith(path)
  )

  const hasRefreshToken = request.cookies.get('refreshToken')?.value

  // Redirect authenticated users away from auth pages
  if (isAuthPage && hasRefreshToken) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Redirect unauthenticated users from protected pages
  if (isProtected && !hasRefreshToken) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('from', pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}