let negyedikAjandek = document.getElementById("autos");
let levelAblak = document.getElementById("levelAblak");
let levelBezar = document.getElementById("levelBezar");
let boritek = document.getElementById("boritek");
let level = document.getElementById("level");
let levelFelirat = document.getElementById("levelFelirat");

let nyitva = false;
let eltunes;
let megjelenes;

negyedikAjandek.addEventListener("click", function () {

    if (!konnyuTeljesitve ||
        !nehezTeljesitve ||
        !memoriaTeljesitve) {

        alert("Először teljesítsd az előző három játékot! ❤️");
        return;
    }

    levelAblak.style.display = "flex";

    boritek.style.display = "block";
    levelFelirat.style.display = "block";
    level.style.display = "none";

    boritek.classList.remove("nyitva");
    boritek.classList.remove("eltunik");

    nyitva = false;
});

boritek.addEventListener("click", function () {

    if (nyitva) {
        return;
    }

    nyitva = true;

    boritek.classList.add("nyitva");

    levelFelirat.style.display = "none";

    eltunes = setTimeout(function () {
        boritek.classList.add("eltunik");
    }, 800);

    megjelenes = setTimeout(function () {

        boritek.style.display = "none";

        level.style.display = "block";
        level.scrollTop = 0;

    }, 1400);
});

levelBezar.addEventListener("click", function () {

    clearTimeout(eltunes);
    clearTimeout(megjelenes);

    levelAblak.style.display = "none";
});