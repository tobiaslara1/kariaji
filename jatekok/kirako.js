let konnyu = document.getElementById("elsokirako");
let nehez = document.getElementById("masodikkirako");
let kirakoAblak = document.getElementById("kirakoAblak");
let kirakoTabla = document.getElementById("kirakoTabla");
let kirakoCim = document.getElementById("kirakoCim");
let bezar = document.getElementById("bezar");
let kivalasztott = null;
let lepes = 0;
let maxLepes = 0;
let konnyuTeljesitve = false;
let nehezTeljesitve = false;
let konnyuMentes = null;
let nehezMentes = null;

konnyu.addEventListener("click", function () {
    kirakoAblak.style.display = "flex";
    kirakoCim.textContent = "Könnyű kirakó";

    document.getElementById("kirakoTartalom").classList.add("konnyu");

    maxLepes = 20;

    kirakoLetrehozas("kepek/vigyor.JPEG", 3, 4, "3 / 4");
});

nehez.addEventListener("click", function () {
    if (!konnyuTeljesitve) {
        alert("Először rakd ki az első képet! ❤️");
        return;
    }

    kirakoAblak.style.display = "flex";
    kirakoCim.textContent = "Nehéz kirakó";

    document.getElementById("kirakoTartalom").classList.remove("konnyu");

    maxLepes = 40;

    kirakoLetrehozas("kepek/fej.JPEG", 7, 5, "16 / 9");
});

bezar.addEventListener("click", function () {
    if (kivalasztott != null) {
        kivalasztott.classList.remove("kivalasztott");
        kivalasztott = null;
    }

    let mentes = {
        darabok: Array.from(kirakoTabla.children),
        lepes: lepes,
        eredmeny: document.getElementById("eredmeny").textContent
    };

    if (lepes >= maxLepes && !ellenorzes()) {
    mentes = null;
    }

    if (maxLepes == 20) {
        konnyuMentes = mentes;
    }
    else {
        nehezMentes = mentes;
    }

    kirakoAblak.style.display = "none";
});

function kirakoLetrehozas(kep, oszlop, sor, arany) {
    kirakoTabla.innerHTML = "";
    kivalasztott = null;
    lepes = 0;

    document.getElementById("lepesek").textContent =
        "Lépések száma: 0 / " + maxLepes;

    document.getElementById("eredmeny").textContent = "";

    kirakoTabla.style.gridTemplateColumns =
        `repeat(${oszlop}, 1fr)`;

    kirakoTabla.style.gridTemplateRows =
        `repeat(${sor}, 1fr)`;

    kirakoTabla.style.aspectRatio = arany;

    let mentes = maxLepes == 20 ? konnyuMentes : nehezMentes;

    if (mentes != null) {
        for (let i = 0; i < mentes.darabok.length; i++) {
            kirakoTabla.appendChild(mentes.darabok[i]);
        }

        lepes = mentes.lepes;

        document.getElementById("lepesek").textContent =
            "Lépések száma: " + lepes + " / " + maxLepes;

        document.getElementById("eredmeny").textContent =
            mentes.eredmeny;

        return;
    }

    let darabok = [];

    for (let i = 0; i < sor; i++) {
        for (let j = 0; j < oszlop; j++) {

            let darab = document.createElement("button");

            darab.classList.add("darab");

            darab.style.backgroundImage = `url("${kep}")`;

            darab.style.backgroundSize =
                `${oszlop * 100}% ${sor * 100}%`;

            darab.style.backgroundPosition =
                `${j * 100 / (oszlop - 1)}% ${i * 100 / (sor - 1)}%`;

            darab.dataset.hely = i * oszlop + j;

            darab.addEventListener("click", function () {
                csere(darab);
            });

            darabok.push(darab);
        }
    }

    keveres(darabok);

    if (darabok.every((darab, i) => Number(darab.dataset.hely) === i)) {
        darabok.reverse();
    }

    for (let i = 0; i < darabok.length; i++) {
        kirakoTabla.appendChild(darabok[i]);
    }
}

function keveres(tomb) {
    for (let i = tomb.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));

        let seged = tomb[i];
        tomb[i] = tomb[j];
        tomb[j] = seged;
    }
}

function csere(darab) {
    if (lepes >= maxLepes || ellenorzes()) {
        return;
    }

    if (kivalasztott == null) {
        kivalasztott = darab;
        darab.classList.add("kivalasztott");
    }
    else if (kivalasztott == darab) {
        darab.classList.remove("kivalasztott");
        kivalasztott = null;
    }
    else {
        let seged = kivalasztott.style.backgroundPosition;

        kivalasztott.style.backgroundPosition =
            darab.style.backgroundPosition;

        darab.style.backgroundPosition = seged;

        let segedHely = kivalasztott.dataset.hely;

        kivalasztott.dataset.hely = darab.dataset.hely;
        darab.dataset.hely = segedHely;

        kivalasztott.classList.remove("kivalasztott");
        kivalasztott = null;

        lepes++;

        document.getElementById("lepesek").textContent =
            "Lépések száma: " + lepes + " / " + maxLepes;

        if (ellenorzes()) {

            if (maxLepes == 20) {
                konnyuTeljesitve = true;

                document.getElementById("eredmeny").textContent =
                    "JIPIJÁJÉÉÉ! Sikerült! Mehetsz a következő ajándékhoz! ❤️";
            }
            else {
                nehezTeljesitve = true;

                document.getElementById("eredmeny").textContent =
                    "Ez is sikerült?! Büszke vagyok rád! ❤️";
            }
        }
        else if (lepes >= maxLepes) {
            document.getElementById("eredmeny").textContent =
                "Elfogytak a lépéseid! Próbáld újra! 🥺";
        }
    }
}

function ellenorzes() {
    let darabok = kirakoTabla.children;

    for (let i = 0; i < darabok.length; i++) {
        if (Number(darabok[i].dataset.hely) !== i) {
            return false;
        }
    }

    return true;
}