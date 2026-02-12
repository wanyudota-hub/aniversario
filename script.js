const pages = document.querySelectorAll(".page");
const book = document.getElementById("book");

let current = 0;

function nextPage() {
    if (current < pages.length - 1) {

        // Volteamos la página actual
        pages[current].classList.add("flipped");

        // Ajustamos el z-index de la página actual
        pages[current].style.zIndex = current;

        // Incrementamos el índice de la página
        current++;

        // Subimos el z-index de la nueva página
        pages[current].style.zIndex = pages.length + current;

        if (current === 1) {
            book.classList.add("opened");

            // Reproducir música cuando se abre la portada
            const musica = document.getElementById('miCancion');
            musica.play().catch(() => {
                console.log("El navegador requiere interacción del usuario para reproducir audio.");
            });
        }
    }
}

function prevPage() {
    if (current > 0) {

        // Ajustamos el z-index de la página actual antes de ir a la anterior
        pages[current].style.zIndex = current;

        current--;

        // Volteamos la página anterior
        pages[current].classList.remove("flipped");

        // Ajustamos el z-index de la página anterior
        pages[current].style.zIndex = pages.length - current;

        if (current === 0) {
            book.classList.remove("opened");
        }
    }
}
/* ===== EFECTO FINAL TEXTO ===== */

const celebrate = document.getElementById("celebrate");

if (celebrate) {

    celebrate.addEventListener("click", () => {

        /* CORAZONES */
        for (let i = 0; i < 40; i++) {

            let heart = document.createElement("div");
            heart.innerHTML = "💖";
            heart.style.position = "fixed";
            heart.style.left = Math.random() * window.innerWidth + "px";
            heart.style.top = window.innerHeight + "px";
            heart.style.fontSize = (Math.random() * 25 + 20) + "px";
            heart.style.zIndex = "9999";
            heart.style.transition = "all 4s linear";

            document.body.appendChild(heart);

            setTimeout(() => {
                heart.style.transform = `translateY(-${window.innerHeight + 200}px)`;
                heart.style.opacity = 0;
            }, 50);

            setTimeout(() => heart.remove(), 4000);
        }


        /* FUEGOS ARTIFICIALES */
        for (let i = 0; i < 6; i++) {

            let cx = Math.random() * window.innerWidth;
            let cy = Math.random() * window.innerHeight / 2;

            for (let j = 0; j < 25; j++) {

                let p = document.createElement("div");

                p.style.position = "fixed";
                p.style.left = cx + "px";
                p.style.top = cy + "px";
                p.style.width = "6px";
                p.style.height = "6px";
                p.style.borderRadius = "50%";
                p.style.background = `hsl(${Math.random() * 360},100%,60%)`;
                p.style.zIndex = "9999";
                p.style.transition = "all 1s ease-out";

                document.body.appendChild(p);

                let angle = Math.random() * Math.PI * 2;
                let dist = Math.random() * 160;

                setTimeout(() => {
                    p.style.transform = `translate(${Math.cos(angle) * dist}px,
                                                 ${Math.sin(angle) * dist}px)`;
                    p.style.opacity = 0;
                }, 50);

                setTimeout(() => p.remove(), 1000);
            }
        }

    });
}