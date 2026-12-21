import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client"

// ------------------------------------------------------------
// SQLite path resolution (local dev + Vercel serverless safe)
// ------------------------------------------------------------
// - Local dev: DATABASE_URL (file:...) or the bundled db/custom.db,
//   both writable -> use directly.
// - Vercel serverless: /var/task is READ-ONLY. The bundled
//   db/custom.db (included via outputFileTracingIncludes) is copied
//   to /tmp on cold start and used from there (writable, keeps the
//   schema + seeded rows). Writes are ephemeral per instance, which
//   is acceptable: the durable read path is localStorage and the
//   API routes swallow DB failures by design.

function isWritableFile(p: string): boolean {
  try {
    fs.accessSync(p, fs.constants.W_OK)
    return true
  } catch {
    return false
  }
}

function resolveDatabaseUrl(): string {
  const envPath = process.env.DATABASE_URL?.startsWith("file:")
    ? process.env.DATABASE_URL.slice("file:".length)
    : undefined
  const bundled = path.join(process.cwd(), "db", "custom.db")

  // 1. Explicit env var -> if the file exists and is writable, trust it (local).
  if (envPath && fs.existsSync(envPath) && isWritableFile(envPath)) {
    return `file:${envPath}`
  }

  // 2. Bundled DB next to the app (dev & standalone runtime).
  if (fs.existsSync(bundled)) {
    if (isWritableFile(bundled)) {
      return `file:${bundled}`
    }
    // Serverless read-only FS: copy to /tmp on cold start.
    try {
      const tmp = path.join("/tmp", "smartstudy-events.db")
      if (!fs.existsSync(tmp)) {
        fs.copyFileSync(bundled, tmp)
      }
      return `file:${tmp}`
    } catch {
      /* fall through */
    }
  }

  // 3. Last resort: fresh writable DB in /tmp. Schema may be missing;
  //    queries fail but every API route catches and returns ok:false.
  return "file:/tmp/smartstudy-events.db"
}

const databaseUrl = resolveDatabaseUrl()

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "production" ? ["error"] : ["query"],
    datasourceUrl: databaseUrl,
  })

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db
