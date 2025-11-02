import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { body, userId } = await req.json();

  const user = await prisma.user.upsert({
    where: { email: userId },
    update: {},
    create: {
      email: userId,
      name: "Anonymous",
      role: "STUDENT",
      password: await bcrypt.hash("placeholder", 10), // ← add this
    },
  });

  const created = await prisma.forumReply.create({
    data: { body, postId: id, userId: user.id },
    include: { user: { select: { name: true } } },
  });

  return NextResponse.json(created, { status: 201 });
}