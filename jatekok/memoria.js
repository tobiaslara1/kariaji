let memoria = document.getElementById("memoriza");
let memoriaAblak = document.getElementById("memoriaAblak");
let memoriaTabla = document.getElementById("memoriaTabla");
let memoriaBezar = document.getElementById("memoriaBezar");

let elsoKartya = null;
let masodikKartya = null;
let tiltva = false;
let parok = 0;
let memoriaTeljesitve = false;
let visszaforditas;

let kepek = [
    "kepek/agy.JPEG",
    "kepek/fejek.JPEG",
    "kepek/gepElott.JPEG",
    "kepek/hagyma.JPEG",
    "kepek/krem.JPEG",
    "kepek/noelagy.JPEG",
    "kepek/puszi.JPEG",
    "kepek/tesco.JPEG",
    "kepek/kemo.JPEG",
    "kepek/party.JPEG",
    "kepek/alvas.JPEG",
    "kepek/gaz.JPEG",
];

memoria.addEventListener("click", function () {
    if (!nehezTeljesitve) {
        alert("Először teljesítsd a nehéz kirakót! ❤️");
        return;
    }

    memoriaAblak.style.display = "flex";
    memoriaLetrehozas();
});

memoriaBezar.addEventListener("click", function () {
    memoriaAblak.style.display = "none";
    clearTimeout(visszaforditas);
});

function memoriaLetrehozas() {
    clearTimeout(visszaforditas);

    memoriaTabla.innerHTML = "";

    elsoKartya = null;
    masodikKartya = null;
    tiltva = false;
    parok = 0;

    document.getElementById("memoriaEredmeny").textContent = "";

    let kartyaKepek = kepek.concat(kepek);

    keveres(kartyaKepek);

    for (let i = 0; i < kartyaKepek.length; i++) {

        let kartya = document.createElement("button");

        kartya.classList.add("kartya");

        kartya.dataset.kep = kartyaKepek[i];

        kartya.textContent = "🎄";

        kartya.addEventListener("click", function () {
            felforditas(kartya);
        });

        memoriaTabla.appendChild(kartya);
    }
}

function felforditas(kartya) {
    if (tiltva ||
        kartya == elsoKartya ||
        kartya.classList.contains("megtalalt")) {
        return;
    }

    kartya.textContent = "";

    kartya.style.backgroundImage =
        `url("${kartya.dataset.kep}")`;

    kartya.classList.add("felforditott");

    if (elsoKartya == null) {
        elsoKartya = kartya;
    }
    else {
        masodikKartya = kartya;

        parEllenorzes();
    }
}

function parEllenorzes() {
    if (elsoKartya.dataset.kep == masodikKartya.dataset.kep) {

        elsoKartya.classList.add("megtalalt");
        masodikKartya.classList.add("megtalalt");

        parok++;

        elsoKartya = null;
        masodikKartya = null;

        if (parok == kepek.length) {
            memoriaTeljesitve = true;

            document.getElementById("memoriaEredmeny").textContent = "GG";
        }
    }
    else {
        tiltva = true;

        visszaforditas = setTimeout(function () {

            elsoKartya.style.backgroundImage = "";
            masodikKartya.style.backgroundImage = "";

            elsoKartya.textContent = "🎄";
            masodikKartya.textContent = "🎄";

            elsoKartya.classList.remove("felforditott");
            masodikKartya.classList.remove("felforditott");

            elsoKartya = null;
            masodikKartya = null;

            tiltva = false;

        }, 1000);
    }
}