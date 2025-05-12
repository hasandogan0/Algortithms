const fs = require('fs');

// Dosyayı okur
const veri = fs.readFileSync('input.txt', 'utf-8');

function extract3x3Matrices(inputMatrix) {
    const rows = inputMatrix.length;
    const cols = inputMatrix[0].length;
    let matrices = [];

    // 3x3'lük matrisleri çıkartıyoruz
    for (let i = 0; i <= rows - 3; i++) {
        for (let j = 0; j <= cols - 3; j++) {
            let matrix = [];
            for (let x = i; x < i + 3; x++) {
                let row = [];
                for (let y = j; y < j + 3; y++) {
                    row.push(inputMatrix[x][y]);
                }
                matrix.push(row);
            }
            matrices.push(matrix);
        }
    }
    
    return matrices;
}

function traverseDiagonals(matrices) {
    matrices.forEach(matrix => {
        console.log("Bir matrisin çapraz elemanları:");

        // Birinci çapraz (sol üstten sağ alta)
        let firstDiagonal = [];
        let secondDiagonal = [];

        for (let i = 0; i < 3; i++) {
            firstDiagonal.push(matrix[i][i]);
            if(firstDiagonal == "X"){
                
            } // matrix[0][0], matrix[1][1], matrix[2][2]
            secondDiagonal.push(matrix[i][2 - i]); // matrix[0][2], matrix[1][1], matrix[2][0]
        }



        console.log("Birinci çapraz: ", firstDiagonal);
        console.log("İkinci çapraz: ", secondDiagonal);
    });
}



let matrices = extract3x3Matrices(veri);
traverseDiagonals(matrices);

