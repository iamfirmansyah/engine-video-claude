// Tekstur & filter SVG bersama. pasangDefs(ctx) sekali, lalu pakai filter="url(#id)" / fill="url(#id)".
import { h, kanvas, W, H } from "./core.js";

const DEFS = `
<filter id="goyah" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter>
<filter id="goyah-kuat" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="1"/><feDisplacementMap in="SourceGraphic" scale="10"/></filter>
<filter id="kapur" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.55" result="lubang"/>
  <feComposite in="SourceGraphic" in2="lubang" operator="in" result="b"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="1" seed="5" result="g"/>
  <feDisplacementMap in="b" in2="g" scale="3"/>
</filter>
<filter id="pensil" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed="2" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.25" result="m"/>
  <feComposite in="SourceGraphic" in2="m" operator="in" result="b"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="9" result="g"/>
  <feDisplacementMap in="b" in2="g" scale="4"/>
</filter>
<filter id="catair" x="-10%" y="-10%" width="120%" height="120%">
  <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="4" result="w"/>
  <feDisplacementMap in="SourceGraphic" in2="w" scale="18" result="d"/>
  <feGaussianBlur in="d" stdDeviation="1.6" result="bl"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="8" result="p"/>
  <feColorMatrix in="p" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 0.35" result="pa"/>
  <feComposite in="bl" in2="pa" operator="in" result="tex"/>
  <feMorphology in="bl" operator="erode" radius="2" result="er"/>
  <feComposite in="bl" in2="er" operator="out" result="tepi"/>
  <feColorMatrix in="tepi" type="matrix" values="0.6 0 0 0 0  0 0.6 0 0 0  0 0 0.6 0 0  0 0 0 0.55 0" result="tepiG"/>
  <feMerge><feMergeNode in="tex"/><feMergeNode in="tepiG"/></feMerge>
</filter>
<filter id="cukil" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="turbulence" baseFrequency="0.02 0.4" numOctaves="2" seed="6" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="6" result="d"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="1" seed="12" result="s"/>
  <feColorMatrix in="s" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.5" result="m"/>
  <feComposite in="d" in2="m" operator="in"/>
</filter>
<filter id="flanel" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="7" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d"/>
  <feDiffuseLighting in="n" surfaceScale="1.2" lighting-color="#fff" result="li"><feDistantLight azimuth="235" elevation="55"/></feDiffuseLighting>
  <feComposite in="li" in2="d" operator="in" result="lit"/>
  <feBlend in="d" in2="lit" mode="multiply"/>
</filter>
<filter id="robek" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="3" seed="11"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter>
<filter id="bayang" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity=".28"/></filter>
<filter id="bayang-keras" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="8" dy="10" stdDeviation="0" flood-color="#000" flood-opacity=".9"/></filter>
<filter id="nyala" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b1"/><feGaussianBlur stdDeviation="18" result="b2"/><feMerge><feMergeNode in="b2"/><feMergeNode in="b1"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="emboss" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/><feSpecularLighting in="b" surfaceScale="4" specularConstant=".8" specularExponent="18" lighting-color="#fff" result="s"><feDistantLight azimuth="225" elevation="40"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k2="1" k3=".7"/></filter>
<pattern id="titik" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="7" cy="7" r="3.4" fill="#1b1b1b" fill-opacity=".9"/></pattern>
<pattern id="titik-merah" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6" cy="6" r="3" fill="#e0453a"/></pattern>
<pattern id="titik-biru" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6" cy="6" r="2.6" fill="#5b8bd6"/></pattern>
<pattern id="arsir" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="9" stroke="#2a2a2a" stroke-width="1.6" stroke-opacity=".75"/></pattern>
<pattern id="arsir-silang" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V9M0 0H9" stroke="#2a2a2a" stroke-width="1.3" stroke-opacity=".7"/></pattern>
<pattern id="cukil-garis" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 5 Q2.5 3 5 5 T10 5" stroke="#f3ead2" stroke-width="2.2" fill="none"/></pattern>
<pattern id="grid-biru" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#9fc7ff" stroke-opacity=".18" stroke-width="1"/></pattern>
<pattern id="grid-kertas" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#000" stroke-opacity=".06" stroke-width="1"/></pattern>
<pattern id="kotak-meja" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#e9f3ec"/><rect width="30" height="30" fill="#bfe0cc" opacity=".7"/><rect x="30" y="30" width="30" height="30" fill="#bfe0cc" opacity=".7"/><rect x="0" y="30" width="30" height="30" fill="#d4e9dc" opacity=".6"/></pattern>
`;

export function pasangDefs(ctx) {
  if (ctx._defs) return ctx._defs;
  const s = h("svg", { width: 0, height: 0, style: "position:absolute" }, ctx.root);
  s.innerHTML = `<defs>${DEFS}</defs>`;
  ctx._defs = s;
  return s;
}
// Tambah defs kustom (gradien/pola milik kit).
export function defs(ctx, markup) {
  const s = pasangDefs(ctx);
  s.querySelector("defs").insertAdjacentHTML("beforeend", markup);
}
// Line boil: ganti seed filter tiap 1/fps detik (ciri animasi gambar tangan). id = id filter yang punya feTurbulence.
export function boil(ctx, id, fps = 8) {
  const turb = ctx._defs.querySelectorAll(`#${id} feTurbulence`);
  for (let t = 0, n = 0; t < ctx.total; t += 1 / fps, n++) turb.forEach((f, k) => ctx.tl.set(f, { attr: { seed: 1 + ((n * 7 + k * 3) % 23) } }, t));
}
// Butiran film/kertas di atas segalanya. bergerak=true -> butiran ganti tiap frame (film), false -> statis (kertas).
export function butir(ctx, { opacity = 0.12, z = 90, frek = 0.85, blend = "multiply", bergerak = false } = {}) {
  const L = ctx.lapis("butir", z, `pointer-events:none;mix-blend-mode:${blend};opacity:${opacity}`);
  const s = kanvas(L);
  s.innerHTML = `<filter id="bt"><feTurbulence type="fractalNoise" baseFrequency="${frek}" numOctaves="3" seed="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="${W}" height="${H}" filter="url(#bt)"/>`;
  if (bergerak) {
    const f = s.querySelector("feTurbulence");
    for (let t = 0, n = 0; t < ctx.total; t += 1 / 12, n++) ctx.tl.set(f, { attr: { seed: (n % 17) + 1 } }, t);
  }
  return L;
}
export function vinyet(ctx, { kuat = 0.45, warna = "0,0,0", z = 89 } = {}) {
  return ctx.lapis("vinyet", z, `pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(${warna},0) 52%,rgba(${warna},${kuat}) 100%)`);
}
// Latar kertas: warna dasar + serat halus + noda tepi.
export function kertas(ctx, { warna = "#efe6cf", z = 0, serat = 0.18, tepi = 0.22 } = {}) {
  const L = ctx.lapis("kertas", z, `background:${warna}`);
  const s = kanvas(L);
  s.innerHTML = `<filter id="srt"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.6" numOctaves="3" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .18  0 0 0 ${serat} 0"/></filter>
  <filter id="nd"><feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves="4" seed="9"/><feColorMatrix type="matrix" values="0 0 0 0 .45  0 0 0 0 .32  0 0 0 0 .15  0 0 0 ${tepi * 2} -${tepi * 0.6}"/></filter>
  <rect width="${W}" height="${H}" filter="url(#srt)"/><rect width="${W}" height="${H}" filter="url(#nd)"/>`;
  return L;
}
