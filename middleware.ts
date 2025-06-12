import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Simply continue with the request
  return NextResponse.next()
}

export const config = {
  // Match most paths but exclude api routes, static files, etc.
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
