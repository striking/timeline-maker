import { NextResponse } from "next/server";
import { addWaitlistEntry, getWaitlistCount } from "@/lib/waitlist-store";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const rawEmail = typeof body?.email === "string" ? body.email : "";
  const email = rawEmail.trim();

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      {
        success: false,
        message: "Please provide a valid email address."
      },
      { status: 400 }
    );
  }

  const result = addWaitlistEntry(email);

  console.info("[waitlist] signup", {
    email: result.entry.email,
    createdAt: result.entry.createdAt,
    duplicate: result.duplicate
  });

  return NextResponse.json({
    success: true,
    duplicate: result.duplicate,
    count: result.total
  });
}

export async function GET() {
  return NextResponse.json({
    success: true,
    count: getWaitlistCount()
  });
}
