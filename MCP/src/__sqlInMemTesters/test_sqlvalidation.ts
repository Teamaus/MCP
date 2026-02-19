import { Parser } from "node-sql-parser";

const parser = new Parser();

/**
 * Policy: allow ONLY a single SELECT statement.
 * Blocks INSERT/UPDATE/DELETE and any non-SELECT statements.
 */
export function validateSelectOnly(sql: string): { ok: true; sql: string } | { ok: false; reason: string } {
  const cleaned = sql.trim().replace(/;+\s*$/, "");
  if (!cleaned) return { ok: false, reason: "Empty SQL." };

  let ast: any;
  try {
    ast = parser.astify(cleaned);
  } catch {
    return { ok: false, reason: "Invalid SQL syntax." };
  }

  // Multiple statements are not allowed
  if (Array.isArray(ast)) {
    return { ok: false, reason: "Only one statement is allowed." };
  }

  // Allow only SELECT
  if (ast.type !== "select") {
    return { ok: false, reason: "Only SELECT queries are allowed." };
  }

  return { ok: true, sql: cleaned };
}
const tests = [
  "SELECT * FROM stocks;",
  "DELETE FROM stocks;",
  "UPDATE stocks SET rsi=50;",
  "INSERT INTO stocks VALUES ('AAPL', 80);"
];

for (const q of tests) {
  const res = validateSelectOnly(q);
  console.log(q, "=>", res.ok ? "✅ allowed" : `❌ blocked: ${res.reason}`);
}
