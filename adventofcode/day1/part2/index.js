const fs = require('fs');


const veri = fs.readFileSync('input.txt', 'utf-8');

const satirlar = veri.trim().split('\n');

let dizi1 = [];
let dizi2 = [];
let sayac = 0;
let sonuc = 0;

satirlar.forEach(satir => {
  const [ilk, ikinci] = satir.trim().split(/\s+/);
  dizi1.push(ilk);
  dizi2.push(ikinci);
});

for (let i = 0; i < dizi1.length; i++) {
    for (let j = 0; j < dizi2.length; j++) {
        if (dizi1[i] === dizi2[j]) {
        sayac++;
        }
    }
    sonuc += (sayac*dizi1[i]);
    sayac = 0;
}

console.log(sonuc);