// Tokoh kartun flat bersendi (SVG string). Titik kaki di (0,0); tinggi ~520 (gaya "bulat") atau ~600 (gaya "kurus").
// Bagian ber-class untuk animasi (tanpa atribut transform; putar pakai svgOrigin dari SENDI):
//   .kepala .badan .lengan-k .lengan-n .kaki-k .kaki-n .mata .mulut
// o: {kulit, baju, celana, sepatu, rambut:"pendek|panjang|botak|jilbab|keriting", warnaRambut, topi:"peci|helm|caping",
//     warnaTopi, kacamata, kumis, garis, tebal, gaya:"bulat|kurus", eks:"senyum|kaget|marah|datar|tawa", mataBesar}
export const SENDI = {
  bulat: { bahuK: [-62, -300], bahuN: [62, -300], pinggulK: [-26, -170], pinggulN: [26, -170], leher: [0, -330] },
  kurus: { bahuK: [-40, -400], bahuN: [40, -400], pinggulK: [-16, -250], pinggulN: [16, -250], leher: [0, -430] },
};
export function tokoh(o = {}) {
  const g = o.gaya || "bulat", S = SENDI[g];
  const ln = o.garis || "#2A1E18", tb = o.tebal ?? 5, kulit = o.kulit || "#F2B48C", baju = o.baju || "#3E6FD8", celana = o.celana || "#2D3550", sepatu = o.sepatu || "#2A1E18";
  const st = `stroke="${ln}" stroke-width="${tb}" stroke-linejoin="round" stroke-linecap="round"`;
  const kurus = g === "kurus";
  const kr = kurus ? 52 : 92, ky = kurus ? -505 : -425;
  const kaki = (x, cls) => `<g class="${cls}"><path d="M${x - 17} ${S.pinggulK[1]} V-14 H${x + 17} V${S.pinggulK[1]}Z" fill="${celana}" ${st}/><path d="M${x - (x < 0 ? 40 : 20)} 0 q0 -24 22 -24 h36 q24 0 24 24z" fill="${sepatu}" ${st}/></g>`;
  const panjangL = kurus ? 150 : 110;
  const lengan = (b, cls, arah) => `<g class="${cls}"><path d="M${b[0]} ${b[1]} L${b[0] + arah * 18} ${b[1] + panjangL}" stroke="${ln}" stroke-width="${(kurus ? 26 : 34) + tb * 2}" stroke-linecap="round"/><path d="M${b[0]} ${b[1]} L${b[0] + arah * 18} ${b[1] + panjangL}" stroke="${baju}" stroke-width="${kurus ? 26 : 34}" stroke-linecap="round"/><circle cx="${b[0] + arah * 18}" cy="${b[1] + panjangL + 14}" r="${kurus ? 15 : 19}" fill="${kulit}" ${st}/></g>`;
  const badan = kurus
    ? `<path d="M-44 ${S.leher[1] + 20} Q-50 -330 -34 ${S.pinggulK[1] + 6} H34 Q50 -330 44 ${S.leher[1] + 20}Z" fill="${baju}" ${st}/>`
    : `<path d="M-66 -316 Q-74 -230 -60 -164 H60 Q74 -230 66 -316 Q0 -340 -66 -316Z" fill="${baju}" ${st}/>`;
  const wr = o.warnaRambut || (o.rambut === "jilbab" ? "#E27FA6" : "#2A1E18");
  const rambut = {
    pendek: `<path d="M${-kr} ${ky - 6} C${-kr} ${ky - kr * 1.25} ${kr} ${ky - kr * 1.25} ${kr} ${ky - 6} C${kr * 0.6} ${ky - kr * 0.55} ${-kr * 0.5} ${ky - kr * 0.75} ${-kr} ${ky - 6}Z" fill="${wr}" ${st}/>`,
    keriting: [...Array(7)].map((_, i) => { const a = Math.PI * (1.05 + (i * 0.9) / 6); return `<circle cx="${Math.cos(a) * kr * 0.9}" cy="${ky + Math.sin(a) * kr * 0.9}" r="${kr * 0.32}" fill="${wr}" ${st}/>`; }).join(""),
    botak: ``,
  };
  const belakang = {
    panjang: `<path d="M${-kr * 1.05} ${ky + kr * 1.1} C${-kr * 1.35} ${ky - kr * 1.25} ${kr * 1.35} ${ky - kr * 1.25} ${kr * 1.05} ${ky + kr * 1.1}Z" fill="${wr}" ${st}/>`,
    jilbab: `<path d="M0 ${ky - kr * 1.14} C${kr * 1.4} ${ky - kr * 1.1} ${kr * 1.4} ${ky + kr * 0.9} ${kr * 0.95} ${ky + kr * 1.6} L${-kr * 0.95} ${ky + kr * 1.6} C${-kr * 1.4} ${ky + kr * 0.9} ${-kr * 1.4} ${ky - kr * 1.1} 0 ${ky - kr * 1.14}Z" fill="${wr}" ${st}/>`,
  }[o.rambut] || "";
  const depan = o.rambut === "panjang" ? `<path d="M${-kr} ${ky - 4} C${-kr * 0.9} ${ky - kr * 1.15} ${kr * 0.9} ${ky - kr * 1.15} ${kr} ${ky - 4} C${kr * 0.5} ${ky - kr * 0.7} ${-kr * 0.3} ${ky - kr * 0.75} ${-kr} ${ky - 4}Z" fill="${wr}" ${st}/>` : o.rambut === "jilbab" ? `<path d="M${-kr * 0.9} ${ky - kr * 0.15} Q0 ${ky - kr * 1.1} ${kr * 0.9} ${ky - kr * 0.15} L${kr * 0.98} ${ky - kr * 0.5} Q0 ${ky - kr * 1.25} ${-kr * 0.98} ${ky - kr * 0.5}Z" fill="${wr}"/>` : rambut[o.rambut || "pendek"] ?? "";
  const mulut = {
    senyum: `<path d="M-18 ${ky + kr * 0.42} q18 16 36 0" fill="none" ${st}/>`,
    tawa: `<path d="M-26 ${ky + kr * 0.32} q26 40 52 0z" fill="#8E2A2A" ${st}/>`,
    kaget: `<ellipse cx="0" cy="${ky + kr * 0.46}" rx="12" ry="16" fill="#5A1E1E" ${st}/>`,
    marah: `<path d="M-20 ${ky + kr * 0.5} q20 -14 40 0" fill="none" ${st}/>`,
    datar: `<path d="M-16 ${ky + kr * 0.45} h32" fill="none" ${st}/>`,
  }[o.eks || "senyum"];
  const alis = o.eks === "marah" ? `<path d="M${-kr * 0.55} ${ky - kr * 0.38} l${kr * 0.35} ${kr * 0.14} M${kr * 0.55} ${ky - kr * 0.38} l${-kr * 0.35} ${kr * 0.14}" ${st} fill="none"/>` : o.eks === "kaget" ? `<path d="M${-kr * 0.55} ${ky - kr * 0.45} q${kr * 0.2} -14 ${kr * 0.4} 0 M${kr * 0.15} ${ky - kr * 0.45} q${kr * 0.2} -14 ${kr * 0.4} 0" ${st} fill="none"/>` : "";
  const mr = o.mataBesar ? kr * 0.17 : kr * 0.08;
  const mata = `<g class="mata">${o.mataBesar ? `<ellipse cx="${-kr * 0.33}" cy="${ky - kr * 0.05}" rx="${mr}" ry="${mr * 1.2}" fill="#fff" ${st}/><ellipse cx="${kr * 0.33}" cy="${ky - kr * 0.05}" rx="${mr}" ry="${mr * 1.2}" fill="#fff" ${st}/>` : ""}<circle cx="${-kr * 0.31}" cy="${ky - kr * 0.02}" r="${o.mataBesar ? mr * 0.5 : mr}" fill="${ln}"/><circle cx="${kr * 0.35}" cy="${ky - kr * 0.02}" r="${o.mataBesar ? mr * 0.5 : mr}" fill="${ln}"/></g>`;
  const topi = {
    peci: `<path d="M${-kr * 0.8} ${ky - kr * 0.55} L${-kr * 0.72} ${ky - kr * 1.12} Q0 ${ky - kr * 1.26} ${kr * 0.72} ${ky - kr * 1.12} L${kr * 0.8} ${ky - kr * 0.55} Q0 ${ky - kr * 0.7} ${-kr * 0.8} ${ky - kr * 0.55}Z" fill="#1E1E22" ${st}/>`,
    helm: `<path d="M${-kr * 1.1} ${ky - kr * 0.05} C${-kr * 1.12} ${ky - kr * 1.4} ${kr * 1.12} ${ky - kr * 1.4} ${kr * 1.1} ${ky - kr * 0.05}Z" fill="${o.warnaTopi || "#3E6FD8"}" ${st}/><path d="M${-kr * 0.4} ${ky - kr * 1.15} V${ky - kr * 0.1}" stroke="#ffffff88" stroke-width="10"/><path d="M${-kr * 0.95} ${ky - kr * 0.2} H${kr * 1.2}" ${st}/>`,
    caping: `<path d="M${-kr * 1.7} ${ky - kr * 0.45} L0 ${ky - kr * 1.45} L${kr * 1.7} ${ky - kr * 0.45}Z" fill="#D9B46A" ${st}/>`,
  }[o.topi] || "";
  const kaca = o.kacamata ? `<circle cx="${-kr * 0.33}" cy="${ky - kr * 0.02}" r="${kr * 0.24}" fill="#ffffff44" ${st}/><circle cx="${kr * 0.33}" cy="${ky - kr * 0.02}" r="${kr * 0.24}" fill="#ffffff44" ${st}/><path d="M${-kr * 0.09} ${ky - kr * 0.02} h${kr * 0.18}" ${st}/>` : "";
  const kumis = o.kumis ? `<path d="M-30 ${ky + kr * 0.3} q15 -16 30 -2 q15 -14 30 2 q-14 12 -30 4 q-16 8 -30 -4z" fill="${o.warnaRambut || "#2A1E18"}"/>` : "";
  const telinga = o.rambut === "jilbab" ? "" : `<circle cx="${-kr}" cy="${ky + 6}" r="${kr * 0.2}" fill="${kulit}" ${st}/><circle cx="${kr}" cy="${ky + 6}" r="${kr * 0.2}" fill="${kulit}" ${st}/>`;
  const pipi = `<ellipse cx="${-kr * 0.55}" cy="${ky + kr * 0.28}" rx="${kr * 0.14}" ry="${kr * 0.08}" fill="#E8706A" opacity=".35"/><ellipse cx="${kr * 0.55}" cy="${ky + kr * 0.28}" rx="${kr * 0.14}" ry="${kr * 0.08}" fill="#E8706A" opacity=".35"/>`;
  // shading: bayangan tanah, sisi kanan badan & kepala lebih gelap, kilap kiri-atas kepala (o.datar=true untuk mematikan)
  const sh = !o.datar;
  const bayangTanah = sh ? `<ellipse cx="0" cy="4" rx="${kurus ? 70 : 100}" ry="16" fill="#000" opacity=".16"/>` : "";
  const sisiBadan = sh ? (kurus ? `<path d="M12 ${S.leher[1] + 22} L44 ${S.leher[1] + 20} Q50 -330 34 ${S.pinggulK[1] + 6} H12Z" fill="#000" opacity=".12"/>` : `<path d="M22 -334 Q50 -326 66 -316 Q74 -230 60 -164 H22Z" fill="#000" opacity=".12"/>`) : "";
  const sisiKepala = sh ? `<path d="M${kr * 0.35} ${ky - kr * 0.94} A${kr} ${kr} 0 0 1 ${kr * 0.35} ${ky + kr * 0.94} A${kr * 0.72} ${kr} 0 0 0 ${kr * 0.35} ${ky - kr * 0.94}Z" fill="#000" opacity=".1"/><ellipse cx="${-kr * 0.4}" cy="${ky - kr * 0.45}" rx="${kr * 0.22}" ry="${kr * 0.13}" fill="#fff" opacity=".28" transform="rotate(-30 ${-kr * 0.4} ${ky - kr * 0.45})"/>` : "";
  return `<g class="tokoh">${bayangTanah}${kaki(S.pinggulK[0], "kaki-k")}${kaki(S.pinggulN[0], "kaki-n")}${lengan(S.bahuK, "lengan-k", -1)}<g class="badan">${badan}${sisiBadan}</g>${lengan(S.bahuN, "lengan-n", 1)}
  <g class="kepala">${belakang}<rect x="-14" y="${S.leher[1] - 20}" width="28" height="34" fill="${kulit}" ${st}/>${telinga}<circle cx="0" cy="${ky}" r="${kr}" fill="${kulit}" ${st}/>${sisiKepala}${depan}${pipi}${mata}${alis}${kaca}${kumis}<g class="mulut">${mulut}</g>${topi}</g></g>`;
}
const KY = { bulat: -425, kurus: -505 };
// Bicara: mulut bergetar + kepala angguk pelan. el = elemen yang berisi markup tokoh().
export function bicara(tl, el, t0, t1, g = "bulat") {
  const kep = el.querySelector(".kepala"), mul = el.querySelector(".mulut"), my = KY[g] + 40;
  for (let t = t0, n = 0; t < t1 - 0.15; t += 0.16, n++) {
    tl.to(mul, { scaleY: n % 2 ? 0.4 : 1.25, svgOrigin: `0 ${my}`, duration: 0.08 }, t);
    if (n % 4 === 0) tl.to(kep, { rotation: n % 8 ? -3 : 3, svgOrigin: `0 ${SENDI[g].leher[1]}`, duration: 0.3, ease: "sine.inOut" }, t);
  }
  tl.to(mul, { scaleY: 1, svgOrigin: `0 ${my}`, duration: 0.08 }, t1 - 0.12);
}
// Jalan di tempat (geser grup luar sendiri untuk pindah posisi).
export function jalan(tl, el, t0, t1, g = "bulat", { langkah = 0.32, sudut = 22 } = {}) {
  const S = SENDI[g];
  const ayun = (sel, o, balik) => { for (let t = t0, n = 0; t < t1; t += langkah, n++) tl.to(el.querySelector(sel), { rotation: ((n % 2) * 2 - 1) * sudut * (balik ? -1 : 1), svgOrigin: o.join(" "), duration: langkah, ease: "sine.inOut" }, t); };
  ayun(".kaki-k", S.pinggulK, false); ayun(".kaki-n", S.pinggulN, true); ayun(".lengan-k", S.bahuK, true); ayun(".lengan-n", S.bahuN, false);
  for (let t = t0, n = 0; t < t1; t += langkah / 2, n++) tl.to(el.querySelector(".tokoh"), { y: n % 2 ? 0 : -8, duration: langkah / 2, ease: "sine.inOut" }, t);
}
// Angkat lengan: sisi "k"|"n", sudut derajat ke luar (120 = melambai ke atas).
export function angkat(tl, el, sisi, t, sudut = 120, d = 0.3, g = "bulat") {
  const S = SENDI[g];
  tl.to(el.querySelector(sisi === "k" ? ".lengan-k" : ".lengan-n"), { rotation: sisi === "k" ? sudut : -sudut, svgOrigin: (sisi === "k" ? S.bahuK : S.bahuN).join(" "), duration: d, ease: "back.out(2)" }, t);
}
// Ganti ekspresi di waktu t: tokoh harus dibuat dua kali? Tidak: tumpuk 2 mulut & tukar opacity.
export function ekspresi(tl, el, t, eks, o = {}) {
  const g = o.gaya || "bulat";
  const tmp = document.createElementNS("http://www.w3.org/2000/svg", "g");
  tmp.innerHTML = tokoh({ ...o, eks });
  const baru = tmp.querySelector(".mulut");
  const lama = el.querySelector(".mulut");
  lama.parentNode.insertBefore(baru, lama.nextSibling);
  baru.classList.add("mulut-" + eks);
  baru.style.opacity = 0;
  tl.set(baru, { opacity: 1 }, t);
  tl.set(lama, { opacity: 0 }, t);
  return baru;
}
// Pose duduk (naik motor / kursi): kaki diputar ke depan. Letakkan titik kaki ~170 di bawah dudukan.
export function duduk(el, { arah = 1, sudut = 80, g = "bulat" } = {}) {
  const S = SENDI[g];
  window.gsap.set(el.querySelector(".kaki-k"), { rotation: -arah * sudut, svgOrigin: S.pinggulK.join(" ") });
  window.gsap.set(el.querySelector(".kaki-n"), { rotation: -arah * sudut, svgOrigin: S.pinggulN.join(" ") });
}
