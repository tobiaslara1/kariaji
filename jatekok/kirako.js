let konnyu = document.getElementById("elsokirako");
let nehez = document.getElementById("masodikkirako");
let kirakoAblak = document.getElementById("kirakoAblak");
let kirakoTabla = document.getElementById("kirakoTabla");
let kirakoCim = document.getElementById("kirakoCim");
let bezar = document.getElementById("bezar");
let kivalasztott = null;
let lepes = 0;

konnyu.addEventListener("click", function () {
    kirakoAblak.style.display = "flex";
    kirakoCim.textContent = "Könnyű kirakó";
});

nehez.addEventListener("click", function () {
    kirakoAblak.style.display = "flex";
    kirakoCim.textContent = "Nehéz kirakó";
});

bezar.addEventListener("click", function () {
    kirakoAblak.style.display = "none";
});

function kirakoLetrehozas(kep, oszlop, sor, arany) {
    kirakoTabla.innerHTML = "";
    let kivalasztott = null;
    let lepes = 0;
    document.getElementById("lepesek").textContent = "Lépések száma: 0";
    kirakoTabla.style.gridTemplateColumns = `repeat(${oszlop}, 1fr)`;
    kirakoTabla.style.gridTemplateRows = `repeat(${sor}, 1fr)`;
    kirakoTabla.style.aspectRatio = arany;
    let darabok = [];
    for (let i = 0; i < sor; i++) {
        for (let j = 0; j < oszlop; j++) {

            let darab = document.createElement("button");

            darab.classList.add("darab");

            darab.style.backgroundImage = `url("${kep}")`;

            darab.style.backgroundSize = `${oszlop * 100}% ${sor * 100}%`;

            darab.style.backgroundPosition = `${j * 100 / (oszlop - 1)}% ${i * 100 / (sor - 1)}%`;

            darab.dataset.hely = i * oszlop + j;
            darab.addEventListener("click", function () {csere(darab);});
            darabok.push(darab);
        }
    }
    keveres(darabok);

    for (let i = 0; i < darabok.length; i++) {
        kirakoTabla.appendChild(darabok[i]);
}
}

konnyu.addEventListener("click", function () {
    kirakoAblak.style.display = "flex";
    kirakoCim.textContent = "Könnyű kirakó";
    document.getElementById("kirakoTartalom").classList.add("konnyu");
    kirakoLetrehozas("kepek/party.jpeg", 3, 4, "3 / 4");
});

nehez.addEventListener("click", function () {
    kirakoAblak.style.display = "flex";
    kirakoCim.textContent = "Nehéz kirakó";
    document.getElementById("kirakoTartalom").classList.remove("konnyu");
    kirakoLetrehozas("kepek/fej.jpeg", 7, 5, "16 / 9");
});

function keveres(tomb) {
    for (let i = tomb.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));

        let seged = tomb[i];
        tomb[i] = tomb[j];
        tomb[j] = seged;
    }
}

function csere(darab) {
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

        kivalasztott.style.backgroundPosition = darab.style.backgroundPosition;
        darab.style.backgroundPosition = seged;

        let segedHely = kivalasztott.dataset.hely;

        kivalasztott.dataset.hely = darab.dataset.hely;
        darab.dataset.hely = segedHely;

        kivalasztott.classList.remove("kivalasztott");
        kivalasztott = null;

        lepes++;
        document.getElementById("lepesek").textContent =
            "Lépések száma: " + lepes;
    }
}