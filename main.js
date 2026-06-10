// User input tebakan
let percobaan = 0;
let inputUser = parseInt(prompt('Masukkan tebakan angka max 5 percobaan'));

// Komputer memilih angka acak
let inputKomputer = Math.floor(Math.random() * inputUser) + 1;

// Menampilkan tebakan
console.log(inputKomputer);

// validasi & max 5
while (true) {
    
    percobaan++
    if (inputUser !== inputKomputer && inputUser < inputKomputer && percobaan < 5) {
        inputUser = parseInt(prompt(`Tebakan anda terlalu kecil ${inputUser} dengan banyak percobaan adalah ${percobaan}`));
    }else if(inputUser !== inputKomputer && inputUser > inputKomputer && percobaan < 5) {
       inputUser = parseInt(prompt(`Tebakan anda terlalu besar ${inputUser} dengan banyak percobaan adalah ${percobaan}`));
    }else if (inputUser !== inputKomputer && percobaan === 5){
        alert('Anda gagal percobaan sudah 5 kali');
        break;
    }else {
        alert(`Tebakan anda benar "${inputUser}" dengan banyak percobaan adalah ${percobaan}`);
        break;
    }
}


// Menampilkan percobaan berapa kali