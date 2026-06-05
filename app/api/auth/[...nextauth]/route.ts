// app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { connectDB } from "@/lib/mongodb"
import User from "@/models/User"

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        await connectDB()

        // Find user in MongoDB
        const user = await User.findOne({ username: credentials?.username })
        if (!user) return null

        // Compare password
        const isValid = await bcrypt.compare(credentials?.password!, user.password)
        if (!isValid) return null

        return { id: user._id.toString(), name: user.username, email: user.email }
      }
    })
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",   // your custom login page
  }
})

export { handler as GET, handler as POST }