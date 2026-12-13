const supabaseUrl = "https://vggduivihczmgfbccakc.supabase.co";
const supabaseKey = "sb_publishable_Z6FfauKevm1TXDHnOM9NTA_6pCoYvIH";
const db = supabase.createClient(supabaseUrl, supabaseKey);


function uyumMetni(deger) {
    if (deger === "evet") return "Uyumlu ✅";
    if (deger === "hayir") return "Uyumlu değil ❌";
    return "Bilinmiyor ❔";
}

const ilanKaydetDugmesi = document.querySelector("#ilanKaydet");

/* ILAN KAYDETME*/

if (ilanKaydetDugmesi !== null) {
    ilanKaydetDugmesi.addEventListener("click", async function () {
        const ad = document.querySelector("#ilanAd").value;
        const soyad = document.querySelector("#ilanSoyad").value;
        const telefon = document.querySelector("#ilanTel").value;
        const email = document.querySelector("#ilanEmail").value;
        const cins = document.querySelector("#ilanCins").value;
        const neden = document.querySelector("#ilanNeden").value;
        const seciliCocukUyum = document.querySelector('input[name="cocukUyum"]:checked');
        const seciliHayvanUyum = document.querySelector('input[name="hayvanUyum"]:checked');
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
            email: email,
            cins: cins,
            neden: neden,
            hastalik: hastalikDurumu,
            cocukUyumu: seciliCocukUyum ? seciliCocukUyum.value : "bilinmiyor",
            hayvanUyumu: seciliHayvanUyum ? seciliHayvanUyum.value : "bilinmiyor",
            esyalar: esyalar
        };

        const { error } = await db.from("ilanlar").insert([yeniIlan]);
        if (error) {
            mesaj.textContent = "Kayıt sırasında hata oluştu: " + error.message;
            return;
        }
        mesaj.textContent = "İlanınız başarıyla kaydedildi! Ana sayfada listeleniyor.";
        document.querySelector("#ilan_formu").reset();


    });
}

/*ILAN LİSTELEME*/

const ilanListesiAlani = document.querySelector("#ilanListesi");

async function ilanlariYukle() {
    const { data: ilanlar, error } = await db.from("ilanlar").select("*");

    if (error) {
        ilanListesiAlani.textContent = "Hata: " + error.message;
        return;
    }

    if (ilanlar.length === 0) {
        ilanListesiAlani.textContent = "Henüz yayınlanmış bir ilan bulunmuyor.";
        return;
    }

    ilanListesiAlani.innerHTML = "";

    for (let i = 0; i < ilanlar.length; i++) {
        const ilan = ilanlar[i];
        const kart = document.createElement("div");
        kart.classList.add("kartlar");

        kart.innerHTML =
            "<h5>" + ilan.cins + " - Sahiplendirme İlanı</h5>" +
            "<p><strong>İlan Sahibi:</strong> " + ilan.sahip + " (" + ilan.telefon + ")</p>" +
            "<p><strong>Sahiplendirme Nedeni:</strong> " + ilan.neden + "</p>" +
            "<p><strong>Sağlık Durumu:</strong> " + (ilan.hastalik || "Belirtilmedi") + "</p>" +
            "<p><strong>Çocuklarla Uyum:</strong> " + uyumMetni(ilan.cocukUyumu) + "</p>" +
            "<p><strong>Diğer Hayvanlarla Uyum:</strong> " + uyumMetni(ilan.hayvanUyumu) + "</p>" +
            "<p><strong>Yanında Verilecek Eşyalar:</strong> " + ilan.esyalar + "</p>";

        const silButonu = document.createElement("button");
        silButonu.textContent = "İlanı Sil";

        silButonu.addEventListener("click", async function () {
            if (confirm("Bu ilanı silmek istediğinize emin misiniz?")) {
                await db.from("ilanlar").delete().eq("id", ilan.id);
                location.reload();
            }
        });

        kart.appendChild(silButonu);
        ilanListesiAlani.appendChild(kart);
    }
}

if (ilanListesiAlani !== null) {
    ilanlariYukle();
}
/*BASVURU ALINMASI*/

const basvuruKaydetDugmesi = document.querySelector("#basvuruKaydet");

if (basvuruKaydetDugmesi !== null) {
    basvuruKaydetDugmesi.addEventListener("click", async function () {
        const ad = document.querySelector("#basvuruAd").value;
        const soyad = document.querySelector("#basvuruSoyad").value;
        const email = document.querySelector("#basvuruEmail").value;
        const telefon = document.querySelector("#basvuruTel").value;
        const secilenCins = document.querySelector("#basvuruCins").value;
        const seciliCocuk = document.querySelector('input[name="cocuk"]:checked');
        const seciliHayvan = document.querySelector('input[name="hayvan"]:checked');

        const basvuruMesaj = document.querySelector("#basvuruSonuc");
        const uygunIlanlarAlani = document.querySelector("#uygunIlanlar");

        if (ad === "" || soyad === "" || telefon === "") {
            basvuruMesaj.textContent = "Lütfen ad, soyad ve telefon alanlarını doldurunuz.";
            return;
        }

        const cocukVarMi = seciliCocuk ? seciliCocuk.value : "hayir";
        const hayvanVarMi = seciliHayvan ? seciliHayvan.value : "hayir";

        await db.from("basvurular").insert([{
            ad: ad,
            soyad: soyad,
            email: email,
            telefon: telefon,
            secilenCins: secilenCins,
            cocukVarMi: cocukVarMi,
            hayvanVarMi: hayvanVarMi
        }]);

        const { data: ilanlar } = await db.from("ilanlar").select("*");

        basvuruMesaj.textContent = "Başvurunuz alındı! Aşağıdaki ilanları inceleyebilirsiniz:";
        uygunIlanlarAlani.innerHTML = "";

        if (ilanlar.length === 0) {
            uygunIlanlarAlani.textContent = "Şu anda sistemde kayıtlı ilan bulunmuyor.";
            return;
        }

        let bulunanSayisi = 0;

        for (let i = 0; i < ilanlar.length; i++) {
            const ilan = ilanlar[i];

            const cocukSorunu = cocukVarMi === "evet" && ilan.cocukUyumu === "hayir";
            const hayvanSorunu = hayvanVarMi === "evet" && ilan.hayvanUyumu === "hayir";
            const uyumsuzMu = cocukSorunu || hayvanSorunu;

            if ((secilenCins === "" || ilan.cins === secilenCins) && !uyumsuzMu) {
                bulunanSayisi = bulunanSayisi + 1;



                /*FILTRELI ILAN LISTELEME*/

                const kart = document.createElement("div");
                kart.classList.add("kartlar");

                kart.innerHTML =
                    "<h5>" + ilan.cins + " - Sahiplendirme İlanı</h5>" +
                    "<p><strong>İlan Sahibi:</strong> " + ilan.sahip + " (" + ilan.telefon + ")</p>" +
                    "<p><strong>Sahiplendirme Nedeni:</strong> " + ilan.neden + "</p>" +
                    "<p><strong>Sağlık Durumu:</strong> " + (ilan.hastalik || "Belirtilmedi") + "</p>" +
                    "<p><strong>Çocuklarla Uyum:</strong> " + uyumMetni(ilan.cocukUyumu) + "</p>" +
                    "<p><strong>Diğer Hayvanlarla Uyum:</strong> " + uyumMetni(ilan.hayvanUyumu) + "</p>" +
                    "<p><strong>Yanında Verilecek Eşyalar:</strong> " + ilan.esyalar + "</p>";

                uygunIlanlarAlani.appendChild(kart);
            }
        }

        if (bulunanSayisi === 0) {
            uygunIlanlarAlani.textContent = "Kriterlerinize uygun aktif ilan bulunmuyor.";
        }
    });
}

