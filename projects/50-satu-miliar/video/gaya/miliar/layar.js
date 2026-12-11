// Layar HP Ep 50 (kanvas 512×1070): aplikasi bank, grup Keluarga, dan lapisan UI video call (transparan).
function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
function wrap(c, s, maxW) {
  const out = [];
  let line = "";
  for (const w of s.split(" ")) {
    const t = line ? line + " " + w : w;
    if (c.measureText(t).width > maxW && line) {
      out.push(line);
      line = w;
    } else line = t;
  }
  out.push(line);
  return out;
}
function statusBar(c, W, jam) {
  c.fillStyle = "#c9cbd6";
  c.font = "700 26px 'JetBrains Mono', monospace";
  c.textAlign = "left";
  c.fillText(jam, 30, 46);
  c.textAlign = "right";
  c.fillText("72%", W - 30, 46);
  c.textAlign = "left";
}

// s: { jam, kunci (tampilkan gembok "dikunci sampai hari ke-7"), sisa (teks hitung mundur) }
export function layarBank(c, s) {
  const W = c.canvas.width, H = c.canvas.height;
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#0d2a3f");
  g.addColorStop(1, "#08121c");
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  statusBar(c, W, s.jam);
  c.fillStyle = "#e7b623";
  c.font = "800 30px Inter, sans-serif";
  c.fillText("M-BANKING", 34, 128);
  c.fillStyle = "#8fa3b8";
  c.font = "700 24px Inter, sans-serif";
  c.fillText("Saldo rekening", 34, 250);
  c.fillStyle = "#ffd23f";
  c.font = "400 58px 'Archivo Black', sans-serif";
  c.fillText("Rp1.000.000.000", 30, 330);
  c.fillStyle = "#1b3a52";
  rr(c, 30, 380, W - 60, 150, 22);
  c.fillStyle = "#4fe08b";
  c.font = "800 26px Inter, sans-serif";
  c.fillText("+ Transfer masuk", 56, 430);
  c.fillStyle = "#dfe6ee";
  c.font = "700 24px Inter, sans-serif";
  c.fillText("Rp1.000.000.000", 56, 470);
  c.fillStyle = "#8fa3b8";
  c.font = "700 20px 'JetBrains Mono', monospace";
  c.fillText("Pengirim: tidak dicantumkan", 56, 506);
  if (s.kunci) {
    c.fillStyle = "#3a1d22";
    rr(c, 30, 570, W - 60, 190, 22);
    c.fillStyle = "#ff6b6b";
    c.font = "800 28px Inter, sans-serif";
    c.fillText("DANA DIKUNCI", 56, 624);
    c.fillStyle = "#f1d9db";
    c.font = "700 24px Inter, sans-serif";
    c.fillText("Bisa dipakai mulai hari ke-7", 56, 666);
    c.fillStyle = "#ffd23f";
    c.font = "400 40px 'Archivo Black', sans-serif";
    c.fillText(s.sisa || "4 HARI LAGI", 56, 728);
  }
}

// s: { jam, n (jumlah pesan terlihat), mengetik }
const GRUP = [
  { me: 1, text: "Doain ya. 7 hari lagi utang Ayah lunas." },
  { siapa: "Ibu", warna: "#d77e9a", text: "Ya ampun Nak... beneran?" },
  { siapa: "Ayah", warna: "#7fb4e6", text: "Makasih ya, Nak." },
];
export function layarGrup(c, s) {
  const W = c.canvas.width, H = c.canvas.height;
  c.fillStyle = "#0e0f16";
  c.fillRect(0, 0, W, H);
  statusBar(c, W, s.jam);
  c.fillStyle = "#1a1c27";
  c.fillRect(0, 70, W, 110);
  c.fillStyle = "#3c8f5a";
  c.beginPath();
  c.arc(70, 125, 34, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#f1f2f7";
  c.font = "900 34px Inter, sans-serif";
  c.textAlign = "center";
  c.fillText("K", 70, 137);
  c.textAlign = "left";
  c.font = "800 32px Inter, sans-serif";
  c.fillText("Keluarga", 122, 118);
  c.font = "700 22px 'JetBrains Mono', monospace";
  c.fillStyle = s.mengetik ? "#4fe08b" : "#8a8ea3";
  c.fillText(s.mengetik ? "Ibu sedang mengetik…" : "Ayah, Ibu, Kamu", 122, 152);
  let y = H - 380;
  const items = GRUP.slice(0, s.n).reverse();
  for (const m of items) {
    c.font = "700 29px Inter, sans-serif";
    const lines = wrap(c, m.text, W - 200);
    const nama = m.me ? 0 : 34;
    const bh = 26 + nama + lines.length * 38 + 20;
    const bw = Math.max(200, ...lines.map((l) => c.measureText(l).width)) + 44;
    const x = m.me ? W - 26 - bw : 26;
    c.fillStyle = m.me ? "#e7b623" : "#2a2d3b";
    rr(c, x, y - bh, bw, bh, 24);
    if (!m.me) {
      c.fillStyle = m.warna;
      c.font = "800 24px Inter, sans-serif";
      c.fillText(m.siapa, x + 22, y - bh + 40);
      c.font = "700 29px Inter, sans-serif";
    }
    c.fillStyle = m.me ? "#14141a" : "#f6f6fa";
    lines.forEach((l, i) => c.fillText(l, x + 22, y - bh + 52 + nama + i * 38));
    y -= bh + 20;
  }
  c.fillStyle = "#1a1c27";
  c.fillRect(0, H - 92, W, 92);
  c.fillStyle = "#2a2d3b";
  rr(c, 22, H - 74, W - 120, 56, 28);
}

// lapisan UI video call di atas gambar 3D (latar transparan). s: { detik }
export function layarVcall(c, s) {
  const W = c.canvas.width, H = c.canvas.height;
  c.clearRect(0, 0, W, H);
  const g = c.createLinearGradient(0, 0, 0, 220);
  g.addColorStop(0, "rgba(0,0,0,.65)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, W, 220);
  statusBar(c, W, s.jam);
  c.fillStyle = "#fff";
  c.font = "800 38px Inter, sans-serif";
  c.fillText("Ibu", 34, 118);
  c.fillStyle = "#d6dae8";
  c.font = "700 24px 'JetBrains Mono', monospace";
  const d = Math.floor(s.detik);
  c.fillText(`12:${String(41 + (d % 19)).padStart(2, "0")}`, 34, 156);
  // kotak diri sendiri (kamu di sofa, lampu kuning)
  c.fillStyle = "#3a2f2a";
  rr(c, W - 170, 86, 140, 210, 18);
  c.fillStyle = "#e0b07f";
  c.beginPath();
  c.arc(W - 100, 172, 36, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#2d3b6c";
  c.beginPath();
  c.ellipse(W - 100, 290, 56, 70, 0, Math.PI, 0);
  c.fill();
  c.strokeStyle = "rgba(255,255,255,.6)";
  c.lineWidth = 3;
  c.beginPath();
  c.roundRect(W - 170, 86, 140, 210, 18);
  c.stroke();
  // tombol bawah
  const yb = H - 120;
  [["#2a2d3b", W / 2 - 150], ["#d8262f", W / 2], ["#2a2d3b", W / 2 + 150]].forEach(([col, x]) => {
    c.fillStyle = col;
    c.beginPath();
    c.arc(x, yb, 46, 0, Math.PI * 2);
    c.fill();
  });
  c.fillStyle = "#fff";
  c.fillRect(W / 2 - 22, yb - 6, 44, 12);
}
