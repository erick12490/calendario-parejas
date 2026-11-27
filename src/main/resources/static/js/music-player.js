
const musica = document.getElementById("musica-fondo");
const botonMusica = document.getElementById("boton-musica");

if (musica && botonMusica) {
    const claveTiempo = "musicaTiempo";
    const claveActiva = "musicaActiva";

    musica.volume = 0.35;

    const tiempoGuardado = sessionStorage.getItem(claveTiempo);

    if (tiempoGuardado) {
        musica.addEventListener("loadedmetadata", () => {
            musica.currentTime = Number(tiempoGuardado);
        }, { once: true });
    }

    async function reproducir() {
        try {
            await musica.play();
            sessionStorage.setItem(claveActiva, "true");
            botonMusica.textContent = "⏸ Pausar música";
        } catch (error) {
            botonMusica.textContent = "🎵 Activar música";
        }
    }

    botonMusica.addEventListener("click", () => {
        if (musica.paused) {
            reproducir();
        } else {
            musica.pause();
            sessionStorage.setItem(claveActiva, "false");
            botonMusica.textContent = "🎵 Activar música";
        }
    });

    musica.addEventListener("timeupdate", () => {
        sessionStorage.setItem(claveTiempo, musica.currentTime);
    });

    window.addEventListener("pagehide", () => {
        sessionStorage.setItem(claveTiempo, musica.currentTime);
    });

    if (sessionStorage.getItem(claveActiva) === "true") {
        reproducir();
    }
}
