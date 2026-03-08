// Simpan data di variabel
let jumlahWisatawan = 0;
const batasMaksimal = 500;

// Fungsi untuk tambah pengunjung
function tambahData() {
    const input = document.getElementById('visitorInput');
    const angka = parseInt(input.value);

    // Validasi input
    if (isNaN(angka) || angka <= 0) {
        alert("Mohon masukkan angka yang benar ya!");
        return;
    }

    // Cek kuota
    if (jumlahWisatawan + angka > batasMaksimal) {
        alert("Peringatan: Jumlah pengunjung melebihi kapasitas!");
    }

    // Update data
    jumlahWisatawan += angka;
    updateTampilan();
    input.value = ""; // Kosongkan kolom input
}

// Fungsi untuk reset
function hapusData() {
    if (confirm("Ingin mereset data hari ini?")) {
        jumlahWisatawan = 0;
        updateTampilan();
    }
}

// Fungsi untuk update teks di layar
function updateTampilan() {
    document.getElementById('counter').innerText = jumlahWisatawan;
    document.getElementById('quota').innerText = batasMaksimal - jumlahWisatawan;
}