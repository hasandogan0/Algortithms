const fs = require('fs');

const veri = fs.readFileSync('input.txt', 'utf-8');

const regex = /mul\((\d{1,3}),(\d{1,3})\)/g;
let eslesme;
let toplam = 0;

while ((eslesme = regex.exec(veri)) !== null) {
  const x = parseInt(eslesme[1]);
  const y = parseInt(eslesme[2]);
  toplam += x * y;
}

console.log("Toplam:", toplam); 
