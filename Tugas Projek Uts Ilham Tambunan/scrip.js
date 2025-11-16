document.addEventListener("DOMContentLoaded", function () {
  const namaMahasiswaEl = document.querySelector(".welcome-text h1");
  const kelasMahasiswaEl = document.querySelector(".welcome-text h2");

  const btnMahasiswa = document.getElementById("btnMahasiswa");
  const btnKelas = document.getElementById("btnKelas");

  if (!namaMahasiswaEl || !kelasMahasiswaEl) {
    console.error("Elemen welcome-text tidak ditemukan.");
    return;
  }
  if (!btnMahasiswa || !btnKelas) {
    console.error("ID tombol tidak ditemukan.");
    return;
  }

  btnMahasiswa.addEventListener("click", function (e) {
    e.preventDefault();
    namaMahasiswaEl.textContent = "Selamat Datang, Ilham Tambunan";
  });

  btnKelas.addEventListener("click", function (e) {
    e.preventDefault();
    kelasMahasiswaEl.textContent = "Kelas SI-3H";
  });
});