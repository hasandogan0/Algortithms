const fs = require('fs');

// Dosyayı oku
const veri = fs.readFileSync('test.txt', 'utf-8');

// Satırları ayır
const satirlar = veri.trim().split('\n');

let tumSatirlar = [];
let sayac = 0;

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
  for (let j = 0; j < tumSatirlar[i].length - 1; j++) {
    const fark = tumSatirlar[i][j + 1] - tumSatirlar[i][j];
    
    // Artan dizi: Fark 1 ile 3 arasında olmalı
    if (fark < 1 || fark > 3) {
      artanDizi = false;
    }
  }

  // Azalan dizi kontrolü: Farkın -1 ile -3 arasında olmalı (negatif değer için)
  for (let j = 0; j < tumSatirlar[i].length - 1; j++) {
    const fark = tumSatirlar[i][j + 1] - tumSatirlar[i][j];
    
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

console.log(sayac);  // Sonuç: Geçerli satırların toplam sayısı




//! ilk olarak satırları kontrol etmemiz gerekiyor.
//! Her satırdaki elemanların arasında büyüklük kontrolü yapmalıyız
//! ve bu kontrolü yaparken de her elemanın bir öncekine göre 1 ile 3 arasında farkı olmalıdır.
//! Eğer bu şartları sağlıyorsa sayacı bir artırmalıyız.
//! Bunu yaparken de her satırdaki elemanları tek tek kontrol etmemiz gerekiyor.
//! Ama bunu yaparken de her satırdaki diziden çıkmamız gerekiyor yani dizi bitince sayaç artmalı ve alt satıra geçmeliyiz.

// tumSatirlar.forEach(element => {
//   for (let i = 0; i < element.length - 2; i++) {  // Son 2 eleman için döngüden çıkalım
//     const current = parseInt(element[i]);
//     const next = parseInt(element[i + 1]);
//     const nextNext = parseInt(element[i + 2]);

//     if (current > next && next > nextNext) { // Azalan sıralama kontrolü
//       if (current - next >= 1 && current - next <= 3) {
//         //console.log(current);
//         sayac++;
//       }
//     } else if (current < next && next < nextNext) { // Artan sıralama kontrolü
//       if (next - current >= 1 && next - current <= 3) {
//         //console.log(current);
//         sayac++;
//       }
//     }
//   }
// });

// console.log(sayac);
