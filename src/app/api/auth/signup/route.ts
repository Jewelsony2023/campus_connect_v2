import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SEC = "campus_demo_key"; // change in production

export async function POST(req: NextRequest) {
  const { username, email, password } = await req.json();
  if (!username || !email || !password)
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: username, password: hashed, role: "STUDENT" },
  });

  const token = jwt.sign({ id: user.id, email, role: user.role }, JWT_SEC, { expiresIn: "7d" });
  return NextResponse.json({ id: user.id, username: user.name, email, role: user.role, accessToken: token });
}