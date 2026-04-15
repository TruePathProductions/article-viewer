import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: "This publication is read-only. Asset uploads are not available from the public app."
    },
    { status: 404 }
  );
}
