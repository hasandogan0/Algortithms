const fs = require('fs');

const veri = fs.readFileSync('input.txt', 'utf-8');

const regex = /(do\(\)|don't\(\)|mul\((\d{1,3}),(\d{1,3})\))/g;

let toplam = 0;
let enabled = true;

let eslesme;
while ((eslesme = regex.exec(veri)) !== null) {
  const komut = eslesme[1];

  if (komut === "do()") {
    enabled = true;
  } else if (komut === "don't()") {
    enabled = false;
  } else if (komut.startsWith("mul(")) {
    // Grup eşleşmeleri doluysa işle
    const sayilar = /mul\((\d{1,3}),(\d{1,3})\)/.exec(komut);
    if (sayilar && enabled) {
      const x = parseInt(sayilar[1]);
      const y = parseInt(sayilar[2]);
      toplam += x * y;
    }
  }
}

console.log("Toplam:", toplam);
