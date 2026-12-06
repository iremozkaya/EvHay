
let ilanlar = JSON.parse(localStorage.getItem("evhayIlanlar"));
if (ilanlar === null) {
    ilanlar = [];
}


const ilanKaydetDugmesi = document.querySelector("#ilanKaydet");

/* ILAN KAYDETME*/

if (ilanKaydetDugmesi !== null) {
    ilanKaydetDugmesi.addEventListener("click", function () {
        const ad = document.querySelector("#ilanAd").value;
        const soyad = document.querySelector("#ilanSoyad").value;
        const telefon = document.querySelector("#ilanTel").value;
        const cins = document.querySelector("#ilanCins").value;
        const neden = document.querySelector("#ilanNeden").value;
        const uyum = document.querySelector("#ilanUyum").value;
        const esyalar = document.querySelector("#ilanEsya").value;
        const seciliHastalik = document.querySelector('input[name="hastalik"]:checked');
        const hastalikAciklama = document.querySelector("#ilanHastalik").value;
        const mesaj = document.querySelector("#ilanSonuc");


        if (ad === "" || soyad === "" || telefon === "" || cins === "") {
            mesaj.textContent = "Lütfen ad, soyad, telefon ve hayvan cinsini eksiksiz doldurun!";
            return;
        }


        let hastalikDurumu = "Belirtilmedi";
        if (seciliHastalik !== null) {
            hastalikDurumu = seciliHastalik.value;
            if (hastalikAciklama !== "") {
                hastalikDurumu += " (" + hastalikAciklama + ")";
            }
        }

        const yeniIlan = {
            sahip: ad + " " + soyad,
            telefon: telefon,
            cins: cins,
            neden: neden,
            hastalik: hastalikDurumu,
            uyum: uyum,
            esyalar: esyalar
        };

        ilanlar.push(yeniIlan);
        localStorage.setItem("evhayIlanlar", JSON.stringify(ilanlar));

        mesaj.textContent = "İlanınız başarıyla kaydedildi! Ana sayfada listeleniyor.";
        document.querySelector("#ilan_formu").reset();
    });
}

/*ILAN LİSTELEME*/

const ilanListesiAlani = document.querySelector("#ilanListesi");

if (ilanListesiAlani !== null) {
    if (ilanlar.length === 0) {
        ilanListesiAlani.textContent = "Henüz yayınlanmış bir ilan bulunmuyor.";
    } else {
        for (let i = 0; i < ilanlar.length; i++) {
            const ilan = ilanlar[i];
            const kart = document.createElement("div");
            kart.classList.add("kartlar");

            kart.innerHTML =
                "<h5>" + ilan.cins + " - Sahiplendirme İlanı</h5>" +
                "<p><strong>İlan Sahibi:</strong> " + ilan.sahip + " (" + ilan.telefon + ")</p>" +
                "<p><strong>Sahiplendirme Nedeni:</strong> " + ilan.neden + "</p>" +
                "<p><strong>Sağlık Durumu:</strong> " + (ilan.hastalik || "Belirtilmedi") + "</p>" +
                "<p><strong>Uyum Durumu:</strong> " + ilan.uyum + "</p>" +
                "<p><strong>Yanında Verilecek Eşyalar:</strong> " + ilan.esyalar + "</p>";

            const silButonu = document.createElement("button");
            silButonu.textContent = "İlanı Sil";

            silButonu.addEventListener("click", function () {
                if (confirm("Bu ilanı silmek istediğinize emin misiniz?")) {
                    ilanlar.splice(i, 1);
                    localStorage.setItem("evhayIlanlar", JSON.stringify(ilanlar));
                    location.reload();
                }
            });

            kart.appendChild(silButonu);


            ilanListesiAlani.appendChild(kart);
        }
    }
}

/*BASVURU ALINMASI*/

const basvuruKaydetDugmesi = document.querySelector("#basvuruKaydet");

if (basvuruKaydetDugmesi !== null) {
    basvuruKaydetDugmesi.addEventListener("click", function () {
        const ad = document.querySelector("#basvuruAd").value;
        const soyad = document.querySelector("#basvuruSoyad").value;
        const secilenCins = document.querySelector("#basvuruCins").value;
        const seciliCocuk = document.querySelector('input[name="cocuk"]:checked');
        const seciliHayvan = document.querySelector('input[name="hayvan"]:checked');

        const basvuruMesaj = document.querySelector("#basvuruSonuc");
        const uygunIlanlarAlani = document.querySelector("#uygunIlanlar");

        if (ad === "" || soyad === "") {
            basvuruMesaj.textContent = "Lütfen adınızı ve soyadınızı giriniz.";
            return;
        }

        const cocukVarMi = seciliCocuk ? seciliCocuk.value : "hayir";
        const hayvanVarMi = seciliHayvan ? seciliHayvan.value : "hayir";

        basvuruMesaj.textContent = "Başvurunuz alındı! Aşağıdaki ilanları inceleyebilirsiniz:";
        uygunIlanlarAlani.innerHTML = "";

        if (ilanlar.length === 0) {
            uygunIlanlarAlani.textContent = "Şu anda sistemde kayıtlı ilan bulunmuyor.";
            return;
        }

        let bulunanSayisi = 0;

        for (let i = 0; i < ilanlar.length; i++) {
            const ilan = ilanlar[i];

            const uyumMetni = (ilan.uyum || "").toLowerCase();

            const uyumsuzMu = (cocukVarMi === "evet" || hayvanVarMi === "evet") &&
                (uyumMetni.includes("hayır") || uyumMetni.includes("anlaşamaz"));

            if ((secilenCins === "" || ilan.cins === secilenCins) && !uyumsuzMu) {
                bulunanSayisi = bulunanSayisi + 1;

                const basvurular = JSON.parse(localStorage.getItem("evhayBasvurular")) || [];
                basvurular.push({
                    ad: ad,
                    soyad: soyad,
                    secilenCins: secilenCins,
                    cocukVarMi: cocukVarMi,
                    hayvanVarMi: hayvanVarMi
                });
                localStorage.setItem("evhayBasvurular", JSON.stringify(basvurular));

                /*FILTRELI ILAN LISTELEME*/

                const kart = document.createElement("div");
                kart.classList.add("kartlar");

                kart.innerHTML =
                    "<h5>" + ilan.cins + " - Sahiplendirme İlanı</h5>" +
                    "<p><strong>İlan Sahibi:</strong> " + ilan.sahip + " (" + ilan.telefon + ")</p>" +
                    "<p><strong>Sahiplendirme Nedeni:</strong> " + ilan.neden + "</p>" +
                    "<p><strong>Sağlık Durumu:</strong> " + (ilan.hastalik || "Belirtilmedi") + "</p>" +
                    "<p><strong>Uyum Durumu:</strong> " + ilan.uyum + "</p>" +
                    "<p><strong>Yanında Verilecek Eşyalar:</strong> " + ilan.esyalar + "</p>";

                uygunIlanlarAlani.appendChild(kart);
            }
        }

        if (bulunanSayisi === 0) {
            uygunIlanlarAlani.textContent = "Kriterlerinize uygun aktif ilan bulunmuyor.";
        }
    });
}

