const fs = require('fs');


const veri = fs.readFileSync('input.txt', 'utf-8');

const satirlar = veri.trim().split('\n');

let dizi1 = [];
let dizi2 = [];

satirlar.forEach(satir => {
  const [ilk, ikinci] = satir.trim().split(/\s+/);
  dizi1.push(ilk);
  dizi2.push(ikinci);
});

let dizileft = dizi1.sort();
let diziright = dizi2.sort();

let result
let resultabs
let sonuc = 0

for (let i = 0; i < dizileft.length; i++) { 
    resultabs = Math.abs(dizileft[i] - diziright[i]);
    sonuc += resultabs;
}
console.log(sonuc);