
const sorpresas = [
    { titulo: "Día 1 ❤️", mensaje: "Hoy comienza una aventura de 24 días. Quiero que cada uno te recuerde lo especial que eres para mí." },
    { titulo: "Día 2 💌", mensaje: "Si pudiera elegir nuevamente a alguien para compartir mis días, volvería a elegirte." },
    { titulo: "Día 3 🌹", mensaje: "No necesito un día perfecto, solo uno en el que pueda compartir un momento contigo." },
    { titulo: "Día 4 ✨", mensaje: "Tu sonrisa tiene esa capacidad de mejorar incluso mis días más complicados." },
    { titulo: "Día 5 🧸", mensaje: "Hoy tienes una misión: regalarte un momento bonito y recordar cuánto vales." },
    { titulo: "Día 6 ❤️", mensaje: "Me gustan nuestras conversaciones, nuestras bromas y hasta esos pequeños momentos de silencio." },
    { titulo: "Día 7 📸", mensaje: "Piensa en uno de nuestros recuerdos favoritos. Yo tengo varios guardados en mi corazón." },
    { titulo: "Día 8 💕", mensaje: "No somos perfectos, pero cada experiencia juntos tiene algo que la hace nuestra." },
    { titulo: "Día 9 🌙", mensaje: "Si hoy pudiera pedir un deseo, sería tener muchos más momentos bonitos a tu lado." },
    { titulo: "Día 10 🎁", mensaje: "Mi regalo de hoy es recordarte que tu presencia hace una diferencia enorme en mi vida." },
    { titulo: "Día 11 🥰", mensaje: "Hay personas que llegan y hacen que la vida se sienta diferente. Tú eres una de ellas." },
    { titulo: "Día 12 💌", mensaje: "Reto de hoy: dime tres cosas que te gustaría que hagamos juntos." },
    { titulo: "Día 13 🌷", mensaje: "Me encanta que podamos construir recuerdos que algún día contaremos con una sonrisa." },
    { titulo: "Día 14 ❤️", mensaje: "Gracias por los momentos compartidos, por tu compañía y por formar parte de mi historia." },
    { titulo: "Día 15 ⭐", mensaje: "Hoy quiero que recuerdes que eres una persona única y que mereces cosas bonitas." },
    { titulo: "Día 16 🎄", mensaje: "Imagina una Navidad juntos, con risas, abrazos y muchas historias por contar." },
    { titulo: "Día 17 💗", mensaje: "No siempre hacen falta grandes planes. A veces basta con estar juntos." },
    { titulo: "Día 18 📷", mensaje: "Busca una fotografía nuestra que te guste y cuéntame qué recuerdas de ese momento." },
    { titulo: "Día 19 🌹", mensaje: "Hay detalles pequeños que terminan significando muchísimo. Nunca subestimes los tuyos." },
    { titulo: "Día 20 💞", mensaje: "Reto: hoy nos debemos un abrazo largo, de esos que hacen olvidar el reloj." },
    { titulo: "Día 21 ✨", mensaje: "Ojalá nunca nos falten motivos para reír, aprender y seguir creando recuerdos." },
    { titulo: "Día 22 🎁", mensaje: "Si pudieras repetir un día de nuestra historia, ¿cuál elegirías?" },
    { titulo: "Día 23 🥹", mensaje: "Ya casi llegamos al final de este calendario, pero todavía quedan muchísimos recuerdos por crear." },
    { titulo: "Día 24 🎄❤️", mensaje: "Feliz Navidad. Mi deseo es que sigamos compartiendo momentos, creciendo y eligiéndonos cada día. Gracias por ser parte de mi vida." }
];


const calendario = document.getElementById("calendario");

function obtenerDiasDesbloqueados() {
    const hoy = new Date();

    const fechaHoy = Date.UTC(
        hoy.getFullYear(),
        hoy.getMonth(),
        hoy.getDate()
    );

    // El calendario comienza el 1 de diciembre de 2026
    const fechaInicio = Date.UTC(2026, 11, 1);

    const diferencia = Math.floor(
        (fechaHoy - fechaInicio) / 86400000
    );

    return Math.max(0, Math.min(24, diferencia + 1));
}

const diasDesbloqueados = obtenerDiasDesbloqueados();

if (calendario) {
    sorpresas.forEach((sorpresa, indice) => {
        const numeroDia = indice + 1;
        const desbloqueado = numeroDia <= diasDesbloqueados;

        const puerta = document.createElement("button");

        puerta.className = desbloqueado
            ? "dia"
            : "dia bloqueado";

        puerta.type = "button";
        puerta.disabled = !desbloqueado;

        puerta.innerHTML = `
            <span class="icono-dia">
                ${desbloqueado ? "🎁" : "🔒"}
            </span>

            <span class="numero">${numeroDia}</span>

            <small>
                ${desbloqueado ? "DESCUBIERTO" : "DICIEMBRE"}
            </small>
        `;

        if (desbloqueado) {
            puerta.addEventListener("click", () => {
                abrirSorpresa(indice);
            });
        }

        calendario.appendChild(puerta);
    });
}

function abrirSorpresa(indice) {
    const sorpresa = sorpresas[indice];

    document.getElementById("titulo-sorpresa").textContent =
        sorpresa.titulo;

    document.getElementById("mensaje-sorpresa").textContent =
        sorpresa.mensaje;

    document.getElementById("modal").classList.add("activo");
}

function cerrarSorpresa() {
    document.getElementById("modal").classList.remove("activo");
}

sorpresas.forEach((sorpresa, indice) => {
    const puerta = document.createElement("button");
    puerta.className = "dia";

    puerta.innerHTML = `
        <span class="icono-dia">🎁</span>
        <span class="numero">${indice + 1}</span>
        <small>DICIEMBRE</small>
    `;

    puerta.addEventListener("click", () => abrirSorpresa(indice));

    calendario.appendChild(puerta);
});

function abrirSorpresa(indice) {
    const sorpresa = sorpresas[indice];

    document.getElementById("titulo-sorpresa").textContent = sorpresa.titulo;
    document.getElementById("mensaje-sorpresa").textContent = sorpresa.mensaje;
    document.getElementById("modal").classList.add("activo");
}

function cerrarSorpresa() {
    document.getElementById("modal").classList.remove("activo");
}
