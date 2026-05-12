/**
 * NextAuth edge middleware.
 * Protects all routes under /dashboard — unauthenticated requests are
 * redirected to the sign-in page (configured as '/' in src/lib/auth.ts).
 */
import { auth } from '@/lib/auth'

export default auth

export const config = {
  matcher: ['/dashboard/:path*'],
}
