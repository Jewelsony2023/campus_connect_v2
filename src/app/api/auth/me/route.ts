import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SEC = "campus_demo_key";

export async function GET(req: NextRequest) {
  const hdr = req.headers.get("authorization");
  if (!hdr) return NextResponse.json({ error: "No token" }, { status: 401 });

  try {
    const payload = jwt.verify(hdr.replace("Bearer ", ""), JWT_SEC) as any;
    return NextResponse.json({ id: payload.id, email: payload.email, role: payload.role });
  } catch {
    return NextResponse.json({ error: "Bad token" }, { status: 401 });
  }
}