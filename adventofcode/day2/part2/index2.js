const fs = require('fs');

// Dosyayı oku
const veri = fs.readFileSync('input.txt', 'utf-8');
const satirlar = veri.trim().split('\n');

let tumSatirlar = satirlar.map(satir =>
  satir.trim().split(/\s+/).map(Number)
);

let sayac = 0;

// Artan dizi kontrolü
function artanMi(dizi) {
  for (let i = 0; i < dizi.length - 1; i++) {
    const fark = dizi[i + 1] - dizi[i];
    if (fark < 1 || fark > 3) return false;
  }
  return true;
}

// Azalan dizi kontrolü
function azalanMi(dizi) {
  for (let i = 0; i < dizi.length - 1; i++) {
    const fark = dizi[i + 1] - dizi[i];
    if (fark > -1 || fark < -3) return false;
  }
  return true;
}

// Her satır için kontrol
for (let i = 0; i < tumSatirlar.length; i++) {
  const satir = tumSatirlar[i];

  // Direkt güvenli mi?
  if (artanMi(satir) || azalanMi(satir)) {
    sayac++;
    continue;
  }

  // Problem Dampener: Bir eleman silerek kontrol
  let guvenliMi = false;
  for (let j = 0; j < satir.length; j++) {
    const yeniDizi = [...satir]; // kopya oluştur
    yeniDizi.splice(j, 1); // bir eleman çıkar

    if (artanMi(yeniDizi) || azalanMi(yeniDizi)) {
      guvenliMi = true;
      break;
    }
  }

  if (guvenliMi) {
    sayac++;
  }
}

console.log("Güvenli rapor sayısı:", sayac);
