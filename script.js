console.log("Informe cargado correctamente 🚀");

const btnDark = document.getElementById("toggleDark");

// Guardar preferencia en localStorage
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

// Activar modo oscuro
btnDark.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        btnDark.textContent = "Modo Claro ☀️";
    } else {
        localStorage.setItem("theme", "light");
        btnDark.textContent = "Modo Oscuro 🌙";
    }
});

// Suavizar el scroll (por si añades menú luego)
document.documentElement.style.scrollBehavior = "smooth";


/* ---- Partículas animadas ---- */
tsParticles.load("particles", {
    background: {
        color: "transparent"
    },
    particles: {
        number: { value: 100 },
        color: { value: "#1748a5ff" },
        shape: { type: "triangle" },
        opacity: { value: 0.6 },
        size: { value: { min: 1, max: 6 } },
        move: {
            enable: true,
            speed: 1.2,
            direction: "none",
            random: true,
            straight: false,
            outModes: { default: "out" }
        },
        links: {
            enable: true,
            color: "#a0c4ff",
            distance: 120,
            opacity: 0.5,
            width: 1
        }
    },
    interactivity: {
        events: {
            onHover: { enable: true, mode: "grab" }
        },
        modes: {
            grab: { distance: 100 }
        }
    }
});
