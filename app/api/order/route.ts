
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  // Example: { name: "Eshanth", email: "eshanth@example.com" }

  // Do something with the data, like save to DB
  return NextResponse.json({ message: "Data received", data: body }, { status: 200 });
}
