import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SEC = "campus_demo_key";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

const user = await prisma.user.findUnique({ where: { email }, select: { id:true, name:true, email:true, password:true, role:true } });  if (!user || !user.password) return NextResponse.json({ error: "Bad credentials" }, { status: 401 });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return NextResponse.json({ error: "Bad credentials" }, { status: 401 });

  const token = jwt.sign({ id: user.id, email, role: user.role }, JWT_SEC, { expiresIn: "7d" });
  return NextResponse.json({ id: user.id, username: user.name, email, role: user.role, accessToken: token });
}