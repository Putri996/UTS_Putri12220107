// ===============================
// AMBIL ELEMENT NAMA & KELAS
// ===============================
const nama = document.getElementById("nama");
const kelas = document.getElementById("kelas");

// ===============================
// CARD / SECTION YANG BISA DI-HIGHLIGHT
// ===============================
const statistikCard = document.querySelector(".chart-card");
const progresCard = document.querySelectorAll(".card")[1];
const aktivitasCard = document.querySelectorAll(".card")[2];
const lampiranSection = document.querySelector(".lampiran-section");

// ===============================
// SIDEBAR MENU
// ===============================
const menuMahasiswa = document.querySelector(".menu-item:nth-child(2)");
const menuKelas = document.querySelector(".menu-item:nth-child(3)");
const menuAktifitas = document.querySelector(".menu-item:nth-child(4)");
const menuStatistik = document.querySelector(".menu-item:nth-child(5)");
const menuDokumen = document.querySelector(".menu-item:nth-child(6)");


// ======================================================
// 1. KLIK “MAHASISWA” → GANTI NAMA SAJA
// ======================================================
menuMahasiswa.addEventListener("click", () => {
    nama.textContent = "Putri Andika Ijtihadiah";
});


// ======================================================
// 2. KLIK “KELAS” → GANTI KELAS SAJA
// ======================================================
menuKelas.addEventListener("click", () => {
    kelas.textContent = "SI-3F";
});


// ======================================================
// FUNGSI: HIGHLIGHT TETAP AKTIF SAMPAI KLIK MENU LAIN
// ======================================================
function setActive(section) {
    // hapus highlight semua
    statistikCard.classList.remove("active-section");
    progresCard.classList.remove("active-section");
    aktivitasCard.classList.remove("active-section");
    lampiranSection.classList.remove("active-section");

    // kasih highlight ke yang dipilih
    section.classList.add("active-section");
}


// ======================================================
// 3. MENU–MENU YANG MENGHIGHLIGHT CARD
// ======================================================
menuAktifitas.addEventListener("click", () => {
    setActive(aktivitasCard);
});

menuStatistik.addEventListener("click", () => {
    setActive(statistikCard);
});

menuDokumen.addEventListener("click", () => {
    setActive(lampiranSection);
});
