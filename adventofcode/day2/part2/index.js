const fs = require('fs');

// Dosyayı oku
const veri = fs.readFileSync('test.txt', 'utf-8');

// Satırları ayır
const satirlar = veri.trim().split('\n');

let tumSatirlar = [];
let sayac = 0;
let counter = 0;
let dizi = [];



// Her satırdaki elemanları ayır
satirlar.forEach(satir => {
  const elemanlar = satir.trim().split(/\s+/).map(Number); // Sayıları sayıya çevir
  tumSatirlar.push(elemanlar);
});


// Artan ve azalan dizileri kontrol et
for (let i = 0; i < tumSatirlar.length; i++) {
  let artanDizi = true;
  let azalanDizi = true;

  // Artan dizi kontrolü: Farkın 1 ile 3 arasında olmalı
  for (let j = 0; j < dizi.length - 1; j++) {
    const fark = dizi[j + 1] - dizi[j];

    // Artan dizi: Fark 1 ile 3 arasında olmalı
    if (fark < 1 || fark > 3) {
      artanDizi = false;
    }
  }

  // Azalan dizi kontrolü: Farkın -1 ile -3 arasında olmalı (negatif değer için)
  for (let j = 0; j < dizi.length - 1; j++) {
    const fark = dizi[j + 1] - dizi[j];

    // Azalan dizi: Fark 1 ile 3 arasında olmalı, ama negatif olmalı
    if (fark > -1 || fark < -3) {
      azalanDizi = false;
    }
  }

  // Eğer artan veya azalan bir dizi varsa sayaç artar
  if (artanDizi || azalanDizi) {
    sayac++;
  }
}
//console.log(sayac);



for (let i = 0; i < tumSatirlar.length; i++) {
  for (let j = 0; j < tumSatirlar[i].length; j++) {
    let memNumber = tumSatirlar[i][j];

    // İndexe göre eleman çıkart ve şartı kontrol et
    dizi = tumSatirlar[i].splice(j, 1);
    // Artan ve azalan dizileri kontrol et
    for (let i = 0; i < tumSatirlar.length; i++) {
      let artanDizi = true;
      let azalanDizi = true;

      // Artan dizi kontrolü: Farkın 1 ile 3 arasında olmalı
      for (let j = 0; j < dizi.length - 1; j++) {
        const fark = dizi[j + 1] - dizi[j];

        // Artan dizi: Fark 1 ile 3 arasında olmalı
        if (fark < 1 || fark > 3) {
          artanDizi = false;
        }
      }

      // Azalan dizi kontrolü: Farkın -1 ile -3 arasında olmalı (negatif değer için)
      for (let j = 0; j < dizi.length - 1; j++) {
        const fark = dizi[j + 1] - dizi[j];

        // Azalan dizi: Fark 1 ile 3 arasında olmalı, ama negatif olmalı
        if (fark > -1 || fark < -3) {
          azalanDizi = false;
        }
      }

      // Eğer artan veya azalan bir dizi varsa sayaç artar
      if (artanDizi || azalanDizi) {
        counter++;
      }
    }

    dizi = tumSatirlar[i].splice(j - 1, memNumber);
    console.log(dizi);
  }

}












// // Artan ve azalan dizileri kontrol et
// for (let i = 0; i < tumSatirlar.length; i++) {
//   let artanDizi = true;
//   let azalanDizi = true;

//   // Artan dizi kontrolü: Farkın 1 ile 3 arasında olmalı
//   for (let j = 0; j < dizi.length - 1; j++) {
//     const fark = dizi[j + 1] - dizi[j];

//     // Artan dizi: Fark 1 ile 3 arasında olmalı
//     if (fark < 1 || fark > 3) {
//       artanDizi = false;
//     }
//   }

//   // Azalan dizi kontrolü: Farkın -1 ile -3 arasında olmalı (negatif değer için)
//   for (let j = 0; j < dizi.length - 1; j++) {
//     const fark = dizi[j + 1] - dizi[j];

//     // Azalan dizi: Fark 1 ile 3 arasında olmalı, ama negatif olmalı
//     if (fark > -1 || fark < -3) {
//       azalanDizi = false;
//     }
//   }

//   // Eğer artan veya azalan bir dizi varsa sayaç artar
//   if (artanDizi || azalanDizi) {
//     sayac++;
//   }
// }
// console.log(sayac);



