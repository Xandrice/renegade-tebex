import { isIP } from "node:net";

/**
 * The visitor's IP address, or null if the request doesn't carry a valid one.
 * Vercel sets both headers itself. `next dev` fills in x-forwarded-for from the socket.
 */
export function getClientIp(headers: Headers): string | null {
  const candidates = [
    headers.get("x-real-ip"),
    headers.get("x-forwarded-for")?.split(",")[0],
  ];

  for (const candidate of candidates) {
    // Dual-stack sockets report IPv4 visitors as ::ffff:1.2.3.4
    const ip = candidate?.trim().replace(/^::ffff:(?=\d+\.)/i, "");
    if (ip && isIP(ip)) return ip;
  }

  return null;
}
