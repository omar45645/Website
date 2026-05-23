import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"

const DEMO_USERS = [
  {
    id: "1",
    email: "admin@alphaomega.com",
    password: "admin123",
    name: "Ahmed Al-Rashid",
    role: "admin",
    avatar: "AR",
  },
  {
    id: "2",
    email: "user@alphaomega.com",
    password: "user123",
    name: "Sara Mansour",
    role: "user",
    avatar: "SM",
  },
]

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const user = DEMO_USERS.find(
          (u) =>
            u.email === credentials.email &&
            u.password === credentials.password
        )
        if (!user) return null
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          role: user.role as any,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          avatar: user.avatar as any,
        }
      },
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        token.role = (user as any).role
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        token.avatar = (user as any).avatar
      }
      return token
    },
    session: async ({ session, token }) => {
      if (session.user) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ;(session.user as any).role = token.role
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ;(session.user as any).avatar = token.avatar
      }
      return session
    },
  },
  secret:
    process.env.NEXTAUTH_SECRET ??
    "alpha-omega-dev-secret-change-in-production",
})
