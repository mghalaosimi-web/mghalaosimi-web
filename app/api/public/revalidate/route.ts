import { getDatabasePool } from "@/lib/mghal-api-runtime.mjs";
import { handleRevalidateRequest } from "@/lib/public-invalidation.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<Response> {
  return handleRevalidateRequest(request, { getPool: getDatabasePool });
}
