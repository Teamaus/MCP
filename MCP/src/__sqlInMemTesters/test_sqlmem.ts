import initSqlJs, { Database } from "sql.js";

// Helper: convert sql.js result to JS objects
function toObjects(res: any[]) {
  if (!res[0]) return [];

  const { columns, values } = res[0];

  return values.map((row: any[]) =>
    Object.fromEntries(
      row.map((val, i) => [columns[i], val])
    )
  );
}

async function main() {
  // 1) Init SQLite (WASM)
  const SQL = await initSqlJs();
  const db: Database = new SQL.Database();

  // 2) Example dataset (JS array)
  const stocks = [
    { symbol: "AAPL", rsi: 82.5, sector: "Tech", volume: 120000 },
    { symbol: "MSFT", rsi: 75.2, sector: "Tech", volume: 98000 },
    { symbol: "GOOG", rsi: 68.1, sector: "Tech", volume: 150000 },
    { symbol: "JPM",  rsi: 61.4, sector: "Finance", volume: 110000 },
    { symbol: "XOM",  rsi: 55.8, sector: "Energy", volume: 87000 }
  ];

  console.log("Dataset:", stocks);

  // 3) Create table
  db.run(`
    CREATE TABLE stocks (
      symbol TEXT,
      rsi REAL,
      sector TEXT,
      volume INTEGER
    );
  `);

  // 4) Insert rows
  const stmt = db.prepare(
    "INSERT INTO stocks VALUES (?, ?, ?, ?)"
  );

  for (const s of stocks) {
    stmt.run([
      s.symbol,
      s.rsi,
      s.sector,
      s.volume
    ]);
  }

  stmt.free();

  // 5) Test queries
  const queries = [
    {
      name: "All stocks",
      sql: "SELECT * FROM stocks"
    },
    {
      name: "RSI > 70",
      sql: "SELECT symbol, rsi FROM stocks WHERE rsi > 70"
    },
    {
      name: "Average RSI per sector",
      sql: `
        SELECT sector, AVG(rsi) AS avg_rsi
        FROM stocks
        GROUP BY sector
      `
    },
    {
      name: "Top by volume",
      sql: `
        SELECT symbol, volume
        FROM stocks
        ORDER BY volume DESC
        LIMIT 3
      `
    }
  ];

  // 6) Run queries
  for (const q of queries) {
    console.log("\n---", q.name, "---");

    try {
      // Optional: validate with EXPLAIN
      db.exec("EXPLAIN " + q.sql);

      // Execute
      const res = db.exec(q.sql);

      // Convert
      const out = toObjects(res);

      console.table(out);

    } catch (err: any) {
      console.error("Query failed:", err.message);
    }
  }

  // 7) Close DB
  db.close();
}

main();
