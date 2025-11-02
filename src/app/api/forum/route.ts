import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function GET() {
  const posts = await prisma.forumPost.findMany({
    orderBy: [{ pinned: "desc" }, { createdAt: "desc" }],
    include: { user: { select: { name: true } }, _count: { select: { replies: true } } },
  });
  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const user = await prisma.user.upsert({
    where: { email: body.userId },
    update: {},
    create: {
      email: body.userId,
      name: "Anonymous",
      role: "STUDENT",
      password: await bcrypt.hash("placeholder", 10), // ← add this
    },
  });

  const created = await prisma.forumPost.create({
    data: { ...body, userId: user.id },
  });
  return NextResponse.json(created, { status: 201 });
}