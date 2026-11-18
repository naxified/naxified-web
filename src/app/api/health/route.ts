// Liveness probe for the Docker HEALTHCHECK and Coolify. Needs nothing but the server itself.
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ status: "ok", uptime: process.uptime() });
}
