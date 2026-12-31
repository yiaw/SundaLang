// Tes dokumentasi — jalan: node --test tes/*.test.js
// Unggal kata konci jeung fungsi bawaan anu dipaké ku contoh/*.snd jeung
// bahasa.snd kudu aya dina README.md (ditulis ku backtick), sangkan
// conto jeung dokumentasi teu papisah. Tes ieu ukur maca téks, teu
// ngajalankeun interpreter.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const akar = path.join(__dirname, "..");

// Kata konci + fungsi bawaan SundaLang (loma jeung alias lila).
const KATA_KUNCI = [
  "aya", "tempo", "tinggalikeun", "tulis", "mun", "lamun", "lain",
  "salila", "keur", "dina", "jieun", "gawe", "balik", "eureun", "berenti",
  "lanjut", "lajeng", "mimiti", "mimitian", "beres", "rengse",
  "bener", "salah", "euweuh", "kosong", "teu", "henteu", "jeung", "atawa",
  "nanya", "tanya", "pake", "urang", "maneh",
  "panjang", "tulisan", "wilangan", "angka", "desimal", "daptar", "acak",
];

// String jeung komentar lain kode: kecap konci di jerona teu diitung.
function tanpaStringDanKomentar(kode) {
  return kode
    .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""')
    .replace(/#.*$/gm, "");
}

test("kata konci anu dipaké conto kabéh aya dina README", () => {
  const readme = fs.readFileSync(path.join(akar, "README.md"), "utf8");
  const berkas = [
    path.join(akar, "bahasa.snd"),
    ...fs.readdirSync(path.join(akar, "contoh"))
      .filter((ngaran) => ngaran.endsWith(".snd"))
      .map((ngaran) => path.join(akar, "contoh", ngaran)),
  ];

  const dipakai = new Set();
  for (const hiji of berkas) {
    const kode = tanpaStringDanKomentar(fs.readFileSync(hiji, "utf8"));
    for (const kata of kode.match(/[A-Za-z_][A-Za-z0-9_]*/g) || []) {
      if (KATA_KUNCI.includes(kata)) dipakai.add(kata);
    }
  }
  assert.ok(dipakai.size > 0, "teu aya kata konci kapanggih dina conto");

  const belum = [...dipakai]
    .filter((kata) => !readme.includes("`" + kata + "`"))
    .sort();
  assert.deepEqual(
    belum,
    [],
    `kata konci dipaké conto tapi teu aya dina README: ${belum.join(", ")}`
  );
});
