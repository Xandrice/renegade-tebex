import { NextResponse } from "next/server";
import { getClientIp } from "@/lib/client-ip";
import { createBasket } from "@/lib/tebex";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const ipAddress = getClientIp(request.headers);
  if (!ipAddress) {
    return NextResponse.json({ error: "Could not determine your IP address" }, { status: 400 });
  }

  try {
    const basket = await createBasket(ipAddress);
    return NextResponse.json({ data: basket });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create basket";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
