const fs = require("fs");

const BASE = "http://localhost:5000/api";
const pdfPath = process.argv[2];

async function run() {
  // 1. Server zinda hai?
  const health = await fetch(`${BASE}/health`).then((r) => r.json());
  console.log("1. Health:", health);

  // 2. PDF bhejo, preview lo
  const form = new FormData();
  form.append("file", new Blob([fs.readFileSync(pdfPath)], { type: "application/pdf" }), "statement.pdf");
  const res = await fetch(`${BASE}/import/pdf`, { method: "POST", body: form });
  const preview = await res.json();
  if (!res.ok) return console.log("2. Parse FAILED:", preview);

  console.log("2. Parse OK:", preview.rows.length, "rows");
  console.log("   Totals match statement:", preview.check.ok);
  console.log("   Already in DB:", preview.rows.filter((r) => r.alreadyImported).length);
  console.log("   Sample:", preview.rows[0].description, preview.rows[0].amount, preview.rows[0].category);

  // 3. Confirm karo (DB mein save)
  const save1 = await fetch(`${BASE}/import/confirm`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rows: preview.rows }),
  }).then((r) => r.json());
  console.log("3. First confirm:", save1);

  // 4. Wahi PDF dobara: duplicates rukne chahiye
  const res2 = await fetch(`${BASE}/import/pdf`, { method: "POST", body: form });
  const preview2 = await res2.json();
  console.log("4. Re-upload, already in DB:", preview2.rows.filter((r) => r.alreadyImported).length);

  const save2 = await fetch(`${BASE}/import/confirm`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rows: preview2.rows }),
  }).then((r) => r.json());
  console.log("   Second confirm:", save2);
}

run().catch((e) => console.error("Test crashed:", e.message));
