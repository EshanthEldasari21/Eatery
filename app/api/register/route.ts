// app/api/register/route.ts
import { connectDB } from "../../lib/moongose";
import { User } from "../../models/user";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const { email, password,username } = await req.json();

  if (!email || !password || !username) {
    return new Response("Missing email or password", { status: 400 });
  }

  await connectDB();

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return new Response("User already exists", { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({ email, password: hashedPassword, username});

  return new Response("User created", { status: 201 });
}
