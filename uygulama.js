
let ilanlar = JSON.parse(localStorage.getItem("evhayIlanlar"));
if (ilanlar === null) {
    ilanlar = [];
}


const ilanKaydetDugmesi = document.querySelector("#ilanKaydet");

if (ilanKaydetDugmesi !== null) {
    ilanKaydetDugmesi.addEventListener("click", function () {
        const ad = document.querySelector("#ilanAd").value;
        const soyad = document.querySelector("#ilanSoyad").value;
        const telefon = document.querySelector("#ilanTel").value;
        const cins = document.querySelector("#ilanCins").value;
        const neden = document.querySelector("#ilanNeden").value;
        const uyum = document.querySelector("#ilanUyum").value;
        const esyalar = document.querySelector("#ilanEsya").value;
        const mesaj = document.querySelector("#ilanSonuc");


        if (ad === "" || soyad === "" || telefon === "" || cins === "") {
            mesaj.textContent = "Lütfen ad, soyad, telefon ve hayvan cinsini eksiksiz doldurun!";
            return;
        }


        const yeniIlan = {
            sahip: ad + " " + soyad,
            telefon: telefon,
            cins: cins,
            neden: neden,
            uyum: uyum,
            esyalar: esyalar
        };

        ilanlar.push(yeniIlan);
        localStorage.setItem("evhayIlanlar", JSON.stringify(ilanlar));

        mesaj.textContent = "İlanınız başarıyla kaydedildi! Ana sayfada listeleniyor.";
        document.querySelector("#ilan_formu").reset();
    });
}


const ilanListesiAlani = document.querySelector("#ilanListesi");

if (ilanListesiAlani !== null) {
    if (ilanlar.length === 0) {
        ilanListesiAlani.textContent = "Henüz yayınlanmış bir ilan bulunmuyor.";
    } else {
        for (let i = 0; i < ilanlar.length; i++) {
            const ilan = ilanlar[i];
            const kart = document.createElement("div");
            kart.classList.add("ilan_karti");

            kart.innerHTML =
                "<h5>" + ilan.cins + " - Sahiplendirme İlanı</h5>" +
                "<p><strong>İlan Sahibi:</strong> " + ilan.sahip + " (" + ilan.telefon + ")</p>" +
                "<p><strong>Sahiplendirme Nedeni:</strong> " + ilan.neden + "</p>" +
                "<p><strong>Uyum Durumu:</strong> " + ilan.uyum + "</p>" +
                "<p><strong>Yanında Verilecek Eşyalar:</strong> " + ilan.esyalar + "</p>";

            ilanListesiAlani.appendChild(kart);
        }
    }
}


const basvuruKaydetDugmesi = document.querySelector("#basvuruKaydet");

if (basvuruKaydetDugmesi !== null) {
    basvuruKaydetDugmesi.addEventListener("click", function () {
        const secilenCins = document.querySelector("#basvuruCins").value;
        const basvuruMesaj = document.querySelector("#basvuruSonuc");
        const uygunIlanlarAlani = document.querySelector("#uygunIlanlar");

        basvuruMesaj.textContent = "Başvurunuz alındı! Aşağıdaki ilanları inceleyebilirsiniz:";
        uygunIlanlarAlani.innerHTML = "";

        if (ilanlar.length === 0) {
            uygunIlanlarAlani.textContent = "Şu anda sistemde kayıtlı ilan bulunmuyor.";
            return;
        }

        let bulunanSayisi = 0;

        for (let i = 0; i < ilanlar.length; i++) {
            const ilan = ilanlar[i];


            if (secilenCins === "" || ilan.cins === secilenCins) {
                bulunanSayisi = bulunanSayisi + 1;

                const kart = document.createElement("div");
                kart.classList.add("ilan_karti");

                kart.innerHTML =
                    "<h5>" + ilan.cins + " - Sahiplendirme İlanı</h5>" +
                    "<p><strong>İlan Sahibi:</strong> " + ilan.sahip + " (" + ilan.telefon + ")</p>" +
                    "<p><strong>Sahiplendirme Nedeni:</strong> " + ilan.neden + "</p>" +
                    "<p><strong>Uyum Durumu:</strong> " + ilan.uyum + "</p>" +
                    "<p><strong>Yanında Verilecek Eşyalar:</strong> " + ilan.esyalar + "</p>";

                uygunIlanlarAlani.appendChild(kart);
            }
        }

        if (bulunanSayisi === 0) {
            uygunIlanlarAlani.textContent = "Seçtiğiniz (" + secilenCins + ") cinsinde henüz ilan bulunmuyor.";
        }
    });
}

