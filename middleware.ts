import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // For Firebase client-side auth, we rely on client-side route protection
  // Just pass through all requests - AuthContext handles auth checks
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
