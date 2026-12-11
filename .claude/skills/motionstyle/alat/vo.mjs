// Olah VO ElevenLabs jadi siap pakai + cek salah ucap.
//   node vo.mjs <folder-keluaran> <url-atau-file-audio> [--naskah vo.txt] [--tempo 1.1] [--pangkas] [--tanpa-transkrip]
// Langkah: unduh (kalau URL) -> ffmpeg [buang jeda panjang] + atempo + loudnorm -> vo.wav
//          -> transkrip per kata (hyperframes transcribe, bahasa id) -> transkrip.json
//          -> bandingkan dengan naskah, cetak kata yang kemungkinan salah ucap.
// Butuh: Node 20+, ffmpeg di PATH. Transkrip memakai `npx hyperframes@0.8.203 transcribe` (diunduh otomatis).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const arg = process.argv.slice(2);
const opsi = (n, d) => { const i = arg.indexOf(n); return i < 0 ? d : arg[i + 1]; };
const ada = (n) => arg.includes(n);
const BERNILAI = ["--naskah", "--tempo"];
const [keluar, sumber] = arg.filter((a, i) => !a.startsWith("--") && !BERNILAI.includes(arg[i - 1]));
if (!keluar || !sumber) { console.error("pakai: node vo.mjs <folder-keluaran> <url|file> [--naskah vo.txt] [--tempo 1.1] [--pangkas] [--tanpa-transkrip]"); process.exit(1); }
fs.mkdirSync(keluar, { recursive: true });
// Windows: npx adalah .cmd sehingga perlu shell; argumen dikutip supaya path berspasi aman.
const WIN = process.platform === "win32";
const jalan = (cmd, a, o = {}) => {
  const sh = WIN && cmd === "npx";
  return execFileSync(sh ? `npx ${a.map((x) => `"${x}"`).join(" ")}` : cmd, sh ? [] : a, { stdio: o.tangkap ? ["ignore", "pipe", "pipe"] : "inherit", maxBuffer: 1 << 28, shell: sh });
};

// 1. unduh
let mentah = sumber;
if (/^https?:\/\//.test(sumber)) {
  mentah = path.join(keluar, "vo_raw.mp3");
  const r = await fetch(sumber);
  if (!r.ok) { console.error(`gagal unduh (${r.status}). Kalau URL-nya halaman web (bukan file audio), unduh manual dari ElevenLabs lalu jalankan ulang dengan path file.`); process.exit(1); }
  const jenis = r.headers.get("content-type") || "";
  if (jenis.includes("text/html")) { console.error("URL mengarah ke halaman web, bukan file audio. Ambil content_url dari creative_get_flow_run_status."); process.exit(1); }
  fs.writeFileSync(mentah, Buffer.from(await r.arrayBuffer()));
  console.log("diunduh:", mentah);
}

// 2. ffmpeg: [buang jeda panjang] + tempo + loudness
const tempo = Number(opsi("--tempo", "1.1"));
const filter = [
  ada("--pangkas") ? "silenceremove=stop_periods=-1:stop_duration=0.3:stop_threshold=-30dB:stop_silence=0.35" : null,
  tempo !== 1 ? `atempo=${tempo}` : null,
  "loudnorm=I=-15:TP=-1.5",
].filter(Boolean).join(",");
const wav = path.join(keluar, "vo.wav");
jalan("ffmpeg", ["-y", "-loglevel", "error", "-i", mentah, "-af", filter, "-ar", "44100", "-ac", "1", wav]);
const durasi = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav]).toString().trim();
console.log(`siap: ${wav} (${Number(durasi).toFixed(2)} dtk, filter: ${filter})`);
if (ada("--tanpa-transkrip")) process.exit(0);

// 3. transkrip per kata
const out = jalan("npx", ["--yes", "hyperframes@0.8.203", "transcribe", wav, "--model", "small", "--language", "id", "--json"], { tangkap: true }).toString();
const data = JSON.parse(out.slice(out.indexOf("{")));
const cariKata = (o) => { if (Array.isArray(o) && o.length && typeof o[0] === "object" && ("start" in o[0] || "t" in o[0])) return o; if (o && typeof o === "object") for (const v of Object.values(o)) { const r = cariKata(v); if (r) return r; } return null; };
let kata = cariKata(data) || [];
if (!kata.length && data.transcriptPath && fs.existsSync(data.transcriptPath)) kata = cariKata(JSON.parse(fs.readFileSync(data.transcriptPath, "utf8"))) || [];
kata = kata.map((w) => ({ w: String(w.text ?? w.word ?? w.w ?? "").trim(), t0: Number(w.start ?? w.t ?? 0), t1: Number(w.end ?? w.start ?? 0) })).filter((w) => w.w);
fs.writeFileSync(path.join(keluar, "transkrip.json"), JSON.stringify(kata, null, 1));
console.log(`transkrip: ${kata.length} kata -> ${path.join(keluar, "transkrip.json")}`);

// 4. cek salah ucap terhadap naskah (penjajaran LCS kata)
const naskahF = opsi("--naskah", null);
if (naskahF && fs.existsSync(naskahF)) {
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\[[^\]]*\]/g, " ").replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter(Boolean);
  const A = norm(fs.readFileSync(naskahF, "utf8")), B = kata.map((k) => norm(k.w).join(""));
  const n = A.length, m = B.length, L = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const beda = []; let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && A[i] === B[j]) { i++; j++; continue; }
    const ga = [], gb = [];
    while ((i < n || j < m) && !(i < n && j < m && A[i] === B[j])) { if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) ga.push(A[i++]); else gb.push(j++); }
    if (ga.join("") === gb.map((x) => B[x]).join("")) continue; // cuma beda spasi ("di mana"/"dimana")
    beda.push({ naskah: ga.join(" "), terdengar: gb.map((x) => B[x]).join(" "), detik: gb.length ? kata[gb[0]].t0.toFixed(2) : "-" });
  }
  const cocok = n ? Math.round((L[0][0] / n) * 100) : 0;
  console.log(`\nkecocokan naskah ↔ suara: ${cocok}% (${L[0][0]}/${n} kata)`);
  if (beda.length) { console.log("kemungkinan salah ucap (cek dengan didengar; nama asing sering cuma salah dengar transkrip):"); for (const b of beda) console.log(`  dtk ${b.detik}: naskah "${b.naskah || "—"}"  →  terdengar "${b.terdengar || "—"}"`); }
  else console.log("tidak ada beda.");
  fs.writeFileSync(path.join(keluar, "cek_ucapan.json"), JSON.stringify({ cocok, beda }, null, 1));
}
