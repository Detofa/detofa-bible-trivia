import { getServerConfig } from "@/lib/server/config";
import { jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function GET() {
  const config = getServerConfig();
  return jsonOk({
    status: "ok",
    service: "detofa-web",
    port: config.port,
    timestamp: new Date().toISOString(),
  });
}
