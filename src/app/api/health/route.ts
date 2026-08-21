import { NextResponse } from "next/server";
import { properties } from "@/lib/properties";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "development",
    region: process.env.VERCEL_REGION ?? "local",
    listingsIndexed: properties.length,
  });
}
