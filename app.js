let radio = document.getElementById("radio");
let lejatszo = document.getElementById("lejatszo");
let allapot = document.getElementById("allapot");

radio.addEventListener("click", function () {
    if (lejatszo.style.display == "block") {
        lejatszo.style.display = "none";
    }
    else {
        lejatszo.style.display = "block";
    }
});

window.onSpotifyIframeApiReady = function (IFrameAPI) {

    let elem = document.getElementById("spotify");

    let beallitasok = {
        width: "100%",
        height: 152,
        uri: "spotify:track:3wsRFqTbSbJzbWMnY1y9Nn"
    };

    IFrameAPI.createController(elem, beallitasok, function (zene) {

        let ujrainditas = false;

        zene.addListener("ready", function () {
            allapot.textContent = "Lejátszó betöltve";
        });

        zene.addListener("playback_update", function (esemeny) {

            let ido = esemeny.data.position;
            let hossz = esemeny.data.duration;
            let szunet = esemeny.data.isPaused;

            if (!szunet) {
                allapot.textContent = "Zene lejátszása";
            }

            if (ido < hossz / 2) {
                ujrainditas = false;
            }

            if (hossz > 0 && ido >= hossz - 500 && !ujrainditas) {
                ujrainditas = true;
                allapot.textContent = "Újraindítás...";
                zene.seek(0);
                zene.play();
            }
        });
    });
};

let script = document.createElement("script");
script.src = "https://open.spotify.com/embed/iframe-api/v1";
document.head.appendChild(script);

let inditas = document.getElementById("inditas");
let kezdokepernyo = document.getElementById("kezdokepernyo");
let szoba = document.getElementById("szoba");

inditas.addEventListener("click", function () {
    kezdokepernyo.style.display = "none";
    szoba.style.display = "block";
});