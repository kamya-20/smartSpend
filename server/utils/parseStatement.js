const pdfParse = require("pdf-parse");
const { categorize } = require("./categorize");

const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
const DATE_RE = /^(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/;
const TIME_RE = /^(\d{1,2}):(\d{2}) (AM|PM)$/;
const TITLE_RE = /^(Paid to|Received from|Money sent to)\s*(.*)$/;
const AMOUNT_RE = /^([-+])\s*Rs\.?\s*([\d,]+(?:\.\d+)?)$/;
const STOP_RE = /^(UPI ID:|UPI Ref No:|Note:|Tag:|#|State Bank|Page )/;
const toNum = (s) => Number(s.replace(/,/g, ""));

function readPeriod(text) {
  // "18 SEP'26 - 17 OCT'26"
  const m = text.match(/(\d{1,2}) ([A-Z]{3})'(\d{2}) - (\d{1,2}) ([A-Z]{3})'(\d{2})/);
  if (!m) return null;
  const cap = (s) => s[0] + s.slice(1).toLowerCase();
  return {
    startMonth: MONTHS[cap(m[2])],
    startYear: 2000 + Number(m[3]),
    endYear: 2000 + Number(m[6]),
  };
}

function readSummary(text) {
  const paid = text.match(/-\s*Rs\.?\s*([\d,]+(?:\.\d+)?)\s*\n\s*(\d+) Payments made/);
  const got = text.match(/\+\s*Rs\.?\s*([\d,]+(?:\.\d+)?)\s*\n\s*(\d+) Payments received/);
  return {
    paidTotal: paid ? toNum(paid[1]) : null,
    paidCount: paid ? Number(paid[2]) : null,
    receivedTotal: got ? toNum(got[1]) : null,
    receivedCount: got ? Number(got[2]) : null,
  };
}

// main imp ffxn
async function parseStatement(buffer) {
  // pdfParse pdf ko read krta  h
  const { text } = await pdfParse(buffer);
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const period = readPeriod(text);
  const fallbackYear = new Date().getFullYear();

  // fallbackYear → agar period nahi mila, toh current year use karne ke liye.

  // har transaction "17 Oct" + time line se shuru hota hai
  const starts = [];
  for (let i = 0; i < lines.length - 1; i++) {
    if (DATE_RE.test(lines[i]) && TIME_RE.test(lines[i + 1])) starts.push(i);
  }

  const rows = [];
  starts.forEach((start, idx) => {
    const end = idx + 1 < starts.length ? starts[idx + 1] : lines.length;
    const block = lines.slice(start, end);

    const [, day, mon] = block[0].match(DATE_RE);
    const [, hh, mm, ap] = block[1].match(TIME_RE);
    const month = MONTHS[mon];
    const year = period ? (month >= period.startMonth ? period.startYear : period.endYear) : fallbackYear;
    const hour = (Number(hh) % 12) + (ap === "PM" ? 12 : 0);

    // naam kai lines mein wrap ho sakta hai, isliye STOP line tak jodo
    let k = 2;
    let title = "";
    while (k < block.length && !STOP_RE.test(block[k])) title += (title ? " " : "") + block[k++];
    const t = title.match(TITLE_RE);
    if (!t) return;

    const amountLine = block.find((l) => AMOUNT_RE.test(l));
    if (!amountLine) return;
    const [, sign, amt] = amountLine.match(AMOUNT_RE);

    const tagIdx = block.findIndex((l) => l === "Tag:");
    const tag = tagIdx >= 0 && block[tagIdx + 1]?.startsWith("#") ? block[tagIdx + 1].slice(1).trim() : "";

    const refLine = block.find((l) => /^UPI Ref No:/.test(l));
    const refNo = refLine ? refLine.replace("UPI Ref No:", "").trim() : "";
    const type = sign === "+" ? "income" : "expense";
    const description = t[2].trim() || t[1];
    const isTransfer = t[1] === "Money sent to";

    rows.push({
      date: new Date(year, month, Number(day), hour, Number(mm)),
      description: isTransfer ? `Sent to ${description}` : description,
      amount: toNum(amt),
      type,
      category: isTransfer && type === "expense" ? "Transfers" : categorize(description, type, tag),
      paytmTag: tag,
      refNo,
    });
  });

  // PDF ke upar likhe totals se match karke dekho
  const summary = readSummary(text);
  const spent = rows.filter((r) => r.type === "expense");
  const received = rows.filter((r) => r.type === "income");
  const sum = (a) => Math.round(a.reduce((s, r) => s + r.amount, 0) * 100) / 100;
  const check = {
    ok: summary.paidCount === spent.length && summary.receivedCount === received.length && summary.paidTotal === sum(spent) && summary.receivedTotal === sum(received),
    statement: summary,
    parsed: { paidCount: spent.length, paidTotal: sum(spent), receivedCount: received.length, receivedTotal: sum(received) },
  };

  return { rows, check };
}

module.exports = { parseStatement };
