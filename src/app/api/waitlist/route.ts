import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let email = "";
    if (contentType.includes("application/json")) {
      const body = await request.json();
      email = (body?.email || "").toString();
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      const form = await request.formData();
      email = (form.get("email") || "").toString();
    } else {
      const text = await request.text();
      try {
        const parsed = JSON.parse(text);
        email = (parsed?.email || "").toString();
      } catch {
        // ignore
      }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 400 });
    }

    console.log("Waitlist signup:", email);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Unexpected error" }, { status: 500 });
  }
}


