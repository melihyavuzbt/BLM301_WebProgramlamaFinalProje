class Urun { //urun olusuyor
  constructor(id, ad, ozet, gorsel) {
    this.id = id;
    this.ad = ad;
    this.ozet = ozet;
    this.gorsel = gorsel;
  }

    kart() { //urunun kartini artik html olarak verecek, bilgiler de dosyaddan gelecek
    return `
      <article class="col-12 col-xl-6 d-flex py-3">
        <figure class="urun-kart row border p-3 m-0">
          <img class="col-12 col-md-5 p-0 align-self-start" src="${this.gorsel}" alt="${this.ad}">
          <figcaption class="col-12 col-md-7 p-0 pt-3 pt-md-0 ps-md-3 d-flex flex-column">
            <h3>${this.ad}</h3>
            <p>${this.ozet}</p>
            <a class="btn btn-detay align-self-end" href="urun-detay.html?id=${this.id}">Detay</a>
          </figcaption>
        </figure>
      </article>`;
  }
}

function urunleriGoster(adet) { //adet = ürün adeti en fazla neyse ona kadar devam eder for döngüsü ile
  let kartlar = "";

  for (let i = 0; i < urunler.length && i < adet; i++) {
    const satir = urunler[i];
    const urun = new Urun(satir.id, satir.urun_ad, satir.urun_ozet, satir.urun_gorsel);
    kartlar = kartlar + urun.kart();
  }

  if (kartlar === "") {
    kartlar = "<p>Gösterilecek ürün yok.</p>"; //eğer hiç ürün yok ise ürün bulunamadı
  }

  document.getElementById("urun-listesi").innerHTML = kartlar;
}
