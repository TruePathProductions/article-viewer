import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: "This publication is read-only. Article creation is not available from the public app."
    },
    { status: 404 }
  );
}
