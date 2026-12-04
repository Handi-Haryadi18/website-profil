// Tandai bahwa JavaScript aktif, supaya CSS boleh menyembunyikan menu di HP
document.documentElement.classList.add("js");

// ===== Toggle menu mobile =====
const tombolMenu = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

function aturMenu(terbuka) {
    nav.classList.toggle("is-open", terbuka);
    tombolMenu.setAttribute("aria-expanded", String(terbuka));
    tombolMenu.textContent = terbuka ? "Tutup" : "Menu";
}

tombolMenu.addEventListener("click", () => {
    const sedangTerbuka = tombolMenu.getAttribute("aria-expanded") === "true";
    aturMenu(!sedangTerbuka);
});

// Tutup menu setelah salah satu link diklik
nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) aturMenu(false);
});

// ===== Validasi form kontak (lokal, tidak mengirim data) =====
const form = document.querySelector("#form-kontak");
const statusForm = document.querySelector("#status-form");

const MIN_NAMA = 2;
const MIN_PESAN = 10;
const MAKS_PESAN = 500;
const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Setiap fungsi mengembalikan pesan error, atau "" jika valid
const aturan = {
    nama(nilai) {
        if (!nilai) return "Nama wajib diisi.";
        if (nilai.length < MIN_NAMA) return `Nama minimal ${MIN_NAMA} karakter.`;
        return "";
    },
    email(nilai) {
        if (!nilai) return "Email wajib diisi.";
        if (!POLA_EMAIL.test(nilai)) return "Format email belum benar, contoh: nama@example.com.";
        return "";
    },
    pesan(nilai) {
        if (!nilai) return "Pesan wajib diisi.";
        if (nilai.length < MIN_PESAN) return `Pesan minimal ${MIN_PESAN} karakter.`;
        if (nilai.length > MAKS_PESAN) return `Pesan maksimal ${MAKS_PESAN} karakter.`;
        return "";
    },
};

// Pesan selalu ditulis dengan textContent agar input pengguna tidak dijalankan sebagai HTML
function tampilkanError(input, pesan) {
    const elemenError = document.querySelector(`#error-${input.name}`);
    elemenError.textContent = pesan;
    if (pesan) {
        input.setAttribute("aria-invalid", "true");
    } else {
        input.removeAttribute("aria-invalid");
    }
}

function validasiInput(input) {
    const pesan = aturan[input.name](input.value.trim());
    tampilkanError(input, pesan);
    return pesan === "";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    statusForm.textContent = "";

    const inputs = [form.elements.nama, form.elements.email, form.elements.pesan];
    const tidakValid = inputs.filter((input) => !validasiInput(input));

    if (tidakValid.length > 0) {
        tidakValid[0].focus();
        return;
    }

    statusForm.textContent = "Terima kasih! Pesan valid (latihan lokal, tidak dikirim).";
    form.reset();
});

// Hapus pesan error saat pengguna mulai memperbaiki isian
form.addEventListener("input", (event) => {
    if (event.target.getAttribute("aria-invalid") === "true") {
        validasiInput(event.target);
    }
});
