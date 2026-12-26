import { NextResponse } from "next/server";
import { OPT_OUT_COOKIE, OPT_OUT_MAX_AGE, parseOptOut } from "@/lib/usOptOut";

/** Remembers which cookies a visitor from the USA switched off (src/lib/usOptOut.ts). `off` = "analytics.marketing"; empty forgets it. Nothing is logged or stored here. */
export async function POST(request: Request) {
  const off = parseOptOut(new URL(request.url).searchParams.get("off"));
  const response = new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
  response.cookies.set(OPT_OUT_COOKIE, off.join("."), { maxAge: off.length ? OPT_OUT_MAX_AGE : 0, path: "/", sameSite: "lax", secure: true });
  return response;
}
