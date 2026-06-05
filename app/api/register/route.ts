// app/api/register/route.ts
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { connectDB } from "@/lib/mongodb"
import User from "@/models/User"

// app/api/register/route.ts
export async function POST(req: Request) {
  try {
    console.log("MONGODB_URI:", process.env.MONGODB_URI) 
    await connectDB()
    console.log("Connected successfully!")
    console.log("1. Register route hit")

    const { username, email, password } = await req.json()
    console.log("2. Body received:", username, email)

    await connectDB()
    console.log("3. DB connected")

    const existingUser = await User.findOne({ email })
    console.log("4. Existing user check done")

    const hashedPassword = await bcrypt.hash(password, 10)
    console.log("5. Password hashed")

    await User.create({ username, email, password: hashedPassword })
    console.log("6. User created")

    return NextResponse.json({ message: "User created successfully" }, { status: 201 })
  } catch (error) {
    console.log("Error:", error)   // ← this will show the exact problem
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 })
  }
}