import axios from "axios";

// Ab jab bhi hum api.post() use karenge, toh automatically ye base URL add ho jayega.
const api = axios.create({ baseURL: "http://localhost:5000/api" });

// setTimeout() specified time ke baad Promise resolve karta hai.
// Promise JavaScript mein ek object hai jo represent karta hai ki koi asynchronous operation future mein complete hoga.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function processStatement(file, onProgress) {
  const form = new FormData();
  form.append("file", file);

  // server kaam karta hai tab progress bar dheere chalta rahe
  let p = 0;
  const timer = setInterval(() => {
    p = Math.min(p + 3, 90);
    onProgress(p);
  }, 150);

  try {
    const [res] = await Promise.all([api.post("/import/pdf", form), wait(2500)]);
    clearInterval(timer);
    onProgress(100);
    await wait(400);
    return res.data; // { rows, check }
  } catch (err) {
    clearInterval(timer);
    throw new Error(err.response?.data?.error || "Could not reach the server");
  }
}

export async function confirmImport(rows) {
  const { data } = await api.post("/import/confirm", { rows });
  return data; // { inserted, skipped }
}

// FormData use kiya Because hum backend ko PDF file bhej rahe hain. FormData files ko HTTP requests ke through send karne mein useful hota hai.

// api.post("/import/pdf", form) → PDF backend ko send karta hai aur response receive karta hai.
// wait(2500) → Minimum 2.5 seconds ka delay ensure karta hai.
