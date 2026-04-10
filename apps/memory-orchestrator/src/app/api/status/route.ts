/**
 * GET /api/status — Memory System Health Check
 *
 * Returns current memory stats and integration health.
 */

import { NextResponse } from "next/server";
import { getMemoryStats } from "../../../memory/vault-memory.js";
import { checkIntegrationHealth } from "../../../integrations/index.js";

export async function GET() {
  try {
    const [stats, health] = await Promise.all([
      getMemoryStats(),
      Promise.resolve(checkIntegrationHealth()),
    ]);

    return NextResponse.json({
      memory: stats,
      integrations: health,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { error: String(error) },
      { status: 500 }
    );
  }
}
