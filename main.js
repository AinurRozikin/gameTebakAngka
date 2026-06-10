// user memasukkan nilai
const userInput = parseInt(prompt('masukkan angka yang ingin anda tebak'));
// komputer memasukkan nilai
let tebakanKomputer = Math.floor(Math.random() * userInput) + 1;
// user menebak
console.log(`${tebakanKomputer}`);
let tebakanUser = parseInt(prompt('masukkan tebakan angka'));
let jumlahTebakan = 1;

// hasil tebakan benar atau salah
while (tebakanUser !== tebakanKomputer) {
    jumlahTebakan++
    if (tebakanUser >= tebakanKomputer){
        tebakanUser = parseInt(prompt('tebakan anda terlalu besar'));
    }else{
        tebakanUser = parseInt(prompt('tebakan anda terlalu kecil'));
    }
    
}

alert(`Selamat tebakan anda benar dengan ${jumlahTebakan} percobaan`);