//console.log("buradayım") //nodejs kurulum denemesi ilk
const sqlite3 = require("sqlite3").verbose(); //sqlite3 paketini dahil ettim
const db = new sqlite3.Database( "./atikSuDb.sqlite", //db ye bağlanıyorum
  sqlite3.OPEN_READWRITE,
  (errorparam) => {
    if (errorparam) {
      return console.error(errorparam.message); ////hata yakalama
    }
    console.log("Connection başarılı"); //hata yok bağlantı başarıyla kuruldu
  }
);

// veritabanı urunler formu calisiyor mu, terminalde kontrol icin.
//const sec = `SELECT * FROM urunler`;
//db.all(sec, (hata, satir) => 
//    {
// if (satir) 
//    return console.error("HATA:", hata.message);
//else 
//  console.log("Ürünler Tablo Bilgileri aşağıda:");
//  console.log(satir);   
//});

//select 
const fs = require("fs"); //dosyaya yazmak için. nodejs ile hazır gelir.
const Urunler = `SELECT * FROM urunler`;

db.all(Urunler, (hata, satir) => 
  {
  if (hata) 
    return console.error("Ürünler tablosunu çekerken hata oluştu!:", hata.message); //hata yakalama

  console.log("Ürünler Tablo Bilgileri");
  console.log(satir);

  const icerik = "const urunler = " + JSON.stringify(satir, null, 2) + ";";  //ürünleri sayfaların okuyacağı js dosyasına yazıyorum

  fs.writeFile("./js/urunler.js", icerik, (hata) => {
    if (hata) return console.error("Ürünler içerik yazılamadı:", err.message); //hata yakalama
    console.log("Urunler.js dosyasına içerik yazıldı");
  });
});

//ölçü tablosu: ürünlerin ölçülerini de aynı şekilde çekiyorum
const Olculer = `SELECT * FROM olculer`;

db.all(Olculer, (hata, satir) => {
  if (hata) return console.error("Ölçüler tablosunu çekerken hata oluştu!:", hata.message); //hata yakalama

  const icerik = "const olculer = " + JSON.stringify(satir, null, 2) + ";";

  fs.writeFile("./js/olculer.js", icerik, (hata) => {
    if (hata) return console.error("Ölçüler içerik yazılamadı:", hata.message); //hata yakalama
    console.log("Olculer.js dosyasına içerik yazıldı");
  });
});
