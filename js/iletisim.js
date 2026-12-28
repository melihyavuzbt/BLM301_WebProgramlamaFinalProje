
document.getElementById("gonder").addEventListener("click", function () { //göndere basınca formu kontrol etmeye geçer

// forma yazılan içerikleri alacagım
  const ad = document.getElementById("ad").value.trim(); //trim baştaki ve sonda yer alan boşlukları siler metni alır
  const eposta = document.getElementById("eposta").value.trim();
  const mesaj = document.getElementById("mesaj").value.trim();
  
  if (ad === "") { //hata kontrolü
    alert("Ad bölümünü boş bıraktınız! Lütfen adınızı yazın.");
    return;
  }

  if (eposta === "") { //hata kontrolü
    alert("E-Mail bölümünü boş bıraktınız! Lütfen mailinizi yazın.");
    return;
  }

  if (!eposta.includes("@") || !eposta.includes(".")) { //epostanın içermesi gereken karakterler
    alert("Geçersiz E-Mail Adresi Girdiniz! Lütfen doğru biçimde yazın.");
    return;
  }
  if (mesaj === "") {
    alert("Mesaj bölümünü boş bıraktınız! Lütfen mesaj yazın.");
    return;
  }
  
  alert("Değerli bilgilerin için teşekkür ederim, " + ad + "! Formu doldurdun!"); //hata yoksa alerti ver.
  document.getElementById("iletisim-formu").reset(); //sıfırla formu
});