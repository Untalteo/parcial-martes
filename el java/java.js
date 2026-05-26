const buscador = document.getElementById("searchInput");

const tarjetas = document.querySelectorAll(".card");

const mensaje = document.getElementById("mensaje");

const botonTema = document.getElementById("themeBtn");


// FILTRO DINÁMICO

buscador.addEventListener("input", () => {

    const texto = buscador.value.toLowerCase();

    let resultados = 0;

    tarjetas.forEach(card => {

        const titulo = card.querySelector("h2")
        .textContent
        .toLowerCase();

        const descripcion = card.querySelector("p")
        .textContent
        .toLowerCase();

        if(
            titulo.includes(texto) ||
            descripcion.includes(texto)
        ){

            card.style.display = "block";

            resultados++;

        }else{

            card.style.display = "none";

        }

    });

    if(resultados === 0){

        mensaje.classList.remove("hidden");

    }else{

        mensaje.classList.add("hidden");

    }

});


// MODO OSCURO

botonTema.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        botonTema.textContent = "☀️ Modo Claro";

    }else{

        botonTema.textContent = "🌙 Modo Oscuro";

    }

});