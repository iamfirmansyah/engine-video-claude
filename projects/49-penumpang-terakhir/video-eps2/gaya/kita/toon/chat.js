// Phone screen (canvas): chat with Mama, or the PENGHUNI BLOK C group with Pak Darto's voice message.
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

// s: { mode: 'mama'|'group', msgs: [{me, text, red, time}], typing, online, play (0..1 voice progress) }
export function drawChat(c, s) {
  const W = c.canvas.width,
    H = c.canvas.height;
  c.fillStyle = "#0e0f16";
  c.fillRect(0, 0, W, H);
  // status bar + header
  c.fillStyle = "#c9cbd6";
  c.font = "700 26px 'JetBrains Mono', monospace";
  c.fillText(s.clock ?? "23.52", 30, 46);
  c.fillStyle = "#1a1c27";
  c.fillRect(0, 70, W, 110);
  const group = s.mode === "group";
  c.fillStyle = group ? "#59607a" : "#e7b623";
  c.beginPath();
  c.arc(70, 125, 34, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#14141a";
  c.font = "900 36px Nunito, sans-serif";
  c.textAlign = "center";
  c.fillText(group ? "C" : "M", 70, 138);
  c.textAlign = "left";
  c.fillStyle = "#f1f2f7";
  c.font = "800 32px Nunito, sans-serif";
  c.fillText(group ? "PENGHUNI BLOK C" : "Mama", 122, 118);
  c.font = "700 22px 'JetBrains Mono', monospace";
  c.fillStyle = s.online ? "#4fe08b" : "#8a8ea3";
  c.fillText(group ? "38 anggota" : s.typing ? "sedang mengetik…" : s.online ? "● online" : "terakhir dilihat 23.43", 122, 152);

  // messages, newest at the bottom
  c.font = "700 27px Nunito, sans-serif";
  let y = H - 120;
  const items = [...s.msgs].reverse();
  if (s.typing) {
    c.fillStyle = "#2a2d3b";
    rr(c, 26, y - 62, 120, 58, 26);
    c.fillStyle = "#c9cbd6";
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.arc(60 + i * 26, y - 33, 7 + 3 * Math.max(0, Math.sin((s.tt ?? 0) * 9 - i)), 0, Math.PI * 2);
      c.fill();
    }
    y -= 80;
  }
  for (const m of items) {
    if (m.voice) {
      const bw = W - 120,
        bh = 110;
      c.fillStyle = "#2a2d3b";
      rr(c, 26, y - bh, bw, bh, 24);
      c.fillStyle = "#e7b623";
      c.font = "800 22px Nunito, sans-serif";
      c.fillText("Pak Darto (Pengelola)", 46, y - bh + 32);
      c.fillStyle = "#f1f2f7";
      c.beginPath();
      c.moveTo(52, y - 58);
      c.lineTo(52, y - 26);
      c.lineTo(78, y - 42);
      c.closePath();
      c.fill();
      for (let i = 0; i < 26; i++) {
        const hh = 8 + Math.abs(Math.sin(i * 1.7) * 26);
        c.fillStyle = i / 26 < (s.play ?? 0) ? "#e7b623" : "#6b6f84";
        c.fillRect(100 + i * 12, y - 42 - hh / 2, 7, hh);
      }
      c.fillStyle = "#9a9db0";
      c.font = "700 20px 'JetBrains Mono', monospace";
      c.fillText("0:15", bw - 40, y - 18);
      y -= bh + 22;
      continue;
    }
    c.font = m.red ? "900 30px Nunito, sans-serif" : "700 27px Nunito, sans-serif";
    const lines = wrap(c, m.text, W - 190);
    const bh = 26 + lines.length * 36 + 22;
    const bw = Math.max(...lines.map((l) => c.measureText(l).width)) + 44;
    const x = m.me ? W - 26 - bw : 26;
    c.fillStyle = m.red ? "#d8262f" : m.me ? "#e7b623" : "#2a2d3b";
    rr(c, x, y - bh, bw, bh, 24);
    c.fillStyle = m.me ? "#14141a" : "#f6f6fa";
    lines.forEach((l, i) => c.fillText(l, x + 22, y - bh + 50 + i * 36));
    c.fillStyle = "#7d8196";
    c.font = "700 18px 'JetBrains Mono', monospace";
    if (m.time) c.fillText(m.time, m.me ? x - 70 : x + bw + 10, y - 10);
    y -= bh + 18;
    if (y < 220) break;
  }
  // input bar
  c.fillStyle = "#1a1c27";
  c.fillRect(0, H - 92, W, 92);
  c.fillStyle = "#2a2d3b";
  rr(c, 22, H - 74, W - 120, 56, 28);
}
