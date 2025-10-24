import readline from "readline";
import fetch from "node-fetch"; 

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("=== CLIENT INTERAKTIF ===");
console.log("Pilihan bentuk: persegi | persegi panjang | segitiga | lingkaran");

rl.question("Masukkan bentuk: ", (bentuk) => {
  bentuk = bentuk.toLowerCase();

  const params = {};

  const tanyaDanKirim = async () => {
    const response = await fetch("http://localhost:3000/geometry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bentuk, params }),
    });

    const hasil = await response.json();
    console.log("\n Hasil:", hasil);
    rl.close();
  };

  switch (bentuk) {
    case "persegi":
      rl.question("Masukkan sisi: ", (sisi) => {
        params.sisi = parseFloat(sisi);
        tanyaDanKirim();
      });
      break;

    case "persegi panjang":
      rl.question("Masukkan panjang: ", (p) => {
        rl.question("Masukkan lebar: ", (l) => {
          params.panjang = parseFloat(p);
          params.lebar = parseFloat(l);
          tanyaDanKirim();
        });
      });
      break;

    case "segitiga":
      rl.question("Masukkan alas: ", (a) => {
        rl.question("Masukkan tinggi: ", (t) => {
          params.alas = parseFloat(a);
          params.tinggi = parseFloat(t);
          tanyaDanKirim();
        });
      });
      break;

    case "lingkaran":
      rl.question("Masukkan jari-jari: ", (r) => {
        params.jari_jari = parseFloat(r);
        tanyaDanKirim();
      });
      break;

    default:
      console.log("Bentuk tidak dikenali.");
      rl.close();
  }
});
