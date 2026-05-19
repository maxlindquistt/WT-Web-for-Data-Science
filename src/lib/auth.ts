import NextAuth from 'next-auth'
import GitHub from 'next-auth/providers/github'

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    /**
     * Called by middleware to decide if a request is authorised.
     * Returns true if the user has a valid session.
     */
    authorized({ auth: session }) {
      return !!session?.user
    },
    /** Expose user.id on the session object (from the token sub claim). */
    session({ session, token }) {
      if (token.sub) {
        session.user.id = token.sub
      }
      return session
    },
  },
  pages: {
    signIn: '/', // redirect unauthenticated users to the landing page
  },
})
