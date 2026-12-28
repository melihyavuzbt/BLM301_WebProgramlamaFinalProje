const adres = new URLSearchParams(window.location.search); // adres satirindaki ürün numarasını alıyorum id kaç ise
const id = Number(adres.get("id"));

let urun = null;
for (let i = 0; i < urunler.length; i++) { // numarası eşleşen ürünü for ile arıyorum
  if (urunler[i].id === id) {
    urun = urunler[i];
  }
}

if (urun === null) {
  document.getElementById("urun-detay").innerHTML = "<p>Ürün bulunamadı.</p>"; //ürün yoksa ürün detay kısmına ürün bulunamadı hatasını yazıyorum
  document.getElementById("urun-olculer").innerHTML = ""; //urun olculeri de urun olmadığı için boştur
} else {
  document.getElementById("urun-ad").innerHTML = urun.urun_ad;
  document.getElementById("urun-aciklama").innerHTML = urun.urun_aciklama;
  document.getElementById("urun-gorsel").innerHTML = `<img src="${urun.urun_gorsel}" alt="${urun.urun_ad}">`;

  const ozellikler = [
    urun.urun_ozellik_1,
    urun.urun_ozellik_2,
    urun.urun_ozellik_3,
    urun.urun_ozellik_4,
    urun.urun_ozellik_5
  ];
  let maddeler = "";

  for (let i = 0; i < ozellikler.length; i++) {
    maddeler = maddeler + "<li>" + ozellikler[i] + "</li>";
  }
  document.getElementById("urun-ozellikler").innerHTML = maddeler;


  let baslik = ""; //olculeri tabloya yazacağım, ilk satir başlık olarak belirledim
  let satirlar = "";

  for (let i = 0; i < olculer.length; i++) {
    const olcu = olculer[i];

    if (olcu.urun_id === id) {
      const sutunlar = [olcu.sutun_1, olcu.sutun_2, olcu.sutun_3, olcu.sutun_4];
      let basliklar = "";
      let hucreler = "";

      
      for (let s = 0; s < sutunlar.length; s++) { // boş sutunlari atlıyoruz cunku her ürünün sütun sayısı farklı
        if (sutunlar[s] !== null && sutunlar[s] !== "") {
          basliklar = basliklar + "<th>" + sutunlar[s] + "</th>";
          hucreler = hucreler + "<td>" + sutunlar[s] + "</td>";
        }
      }
      if (baslik === "") {
        baslik = "<tr>" + basliklar + "</tr>";
      } else {
        satirlar = satirlar + "<tr>" + hucreler + "</tr>";
      }
    }
  }
  document.getElementById("tablo-baslik").innerHTML = baslik;
  document.getElementById("tablo-satirlar").innerHTML = satirlar;
}
