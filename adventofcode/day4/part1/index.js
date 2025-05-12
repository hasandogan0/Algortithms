const fs = require('fs');

// Dosyayı oku ve 2D harf matrisi oluştur
const veri = fs.readFileSync('input.txt', 'utf-8');
const grid = veri.trim().split('\n').map(satir => satir.trim().split(''));

const hedef = 'XMAS';
const hedefUzunluk = hedef.length;
const satirSayisi = grid.length;
const sutunSayisi = grid[0].length;

let sayac = 0;

// 8 yön: [satır yönü, sütun yönü]
const yonler = [
  [0, 1],   // sağ
  [0, -1],  // sol
  [1, 0],   // aşağı
  [-1, 0],  // yukarı
  [1, 1],   // sağ-alt çapraz (↘)
  [-1, -1], // sol-üst çapraz (↖)
  [1, -1],  // sol-alt çapraz (↙)
  [-1, 1],  // sağ-üst çapraz (↗)
];

function kelimeVarMi(x, y, dx, dy) {
  let kelime = '';

  for (let i = 0; i < hedefUzunluk; i++) {
    const yeniX = x + i * dx;
    const yeniY = y + i * dy;

    // Sınır kontrolü
    if (
      yeniX < 0 || yeniX >= satirSayisi ||
      yeniY < 0 || yeniY >= sutunSayisi
    ) {
      return false;
    }

    kelime += grid[yeniX][yeniY];
  }

  return kelime === hedef;
}

// Tüm hücreleri ve yönleri kontrol et
for (let i = 0; i < satirSayisi; i++) {
  for (let j = 0; j < sutunSayisi; j++) {
    for (const [dx, dy] of yonler) {
      if (kelimeVarMi(i, j, dx, dy)) {
        sayac++;
      }
    }
  }
}

console.log("Tüm yönlerde XMAS sayısı:", sayac);
