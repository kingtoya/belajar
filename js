document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Efek tombol klik
document.querySelectorAll("button, .btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.style.transform = "scale(0.9)";
    setTimeout(() => (btn.style.transform = "scale(1)"), 150);
  });
});

// Menampilkan ayat acak
const ayatList = [
  { teks: '"Aku sekali-kali tidak akan membiarkan engkau dan Aku sekali-kali tidak akan meninggalkan engkau."', sumber: "Ibrani 13:5" },
  { teks: '"Segala perkara dapat kutanggung di dalam Dia yang memberi kekuatan kepadaku."', sumber: "Filipi 4:13" },
  { teks: '"Janganlah kamu khawatir tentang apapun juga, tetapi nyatakanlah dalam segala hal keinginanmu kepada Allah."', sumber: "Filipi 4:6" },
  { teks: '"Janganlah kamu menjadi serupa dengan dunia ini, tetapi berubahlah oleh pembaharuan budimu."', sumber: "Roma 12:2" },
];

const randomAyat = ayatList[Math.floor(Math.random() * ayatList.length)];
document.querySelector(".quotes blockquote").innerHTML = `
  ${randomAyat.teks} <cite>— ${randomAyat.sumber}</cite>
`;

// Form submit
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Terima kasih! Data pendaftaran kamu sudah terkirim.");
  e.target.reset();
});