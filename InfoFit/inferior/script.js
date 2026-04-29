let exercicios = []

const storage = localStorage.getItem("exercicios")

if(storage != ""){
    exercicios = JSON.parse(storage)
}

const listaQuads = document.getElementById("quadriceps")
const listaPosterior = document.getElementById("posterior")
const listaGluteo = document.getElementById("gluteo")
const listaPanturrilha = document.getElementById("panturrilha")

const quadsTitle = document.getElementById("quadsTitle")
const posteriorTitle = document.getElementById("posteriorTitle")
const gluteoTitle = document.getElementById("gluteoTitle")
const panturrilhaTitle = document.getElementById("panturrilhaTitle")

const arrayQuads = []
const arrayPosterior = []
const arrayGluteo = []
const arrayPanturrilha = []

function exibirExercicios(musculoAlvo, lista) {
    const listaExercicios = lista;
    const exerciciosFiltrados = exercicios.filter(exercicio => exercicio.musculoAlvo === musculoAlvo);

    exerciciosFiltrados.forEach(exercicio => {
        const novaDiv = document.createElement('div');
        novaDiv.className = "exercicioCard";
        novaDiv.innerHTML = `
            
        <div class="textoDiv">

            <h1 class="tituloCard">${exercicio.nome}</h1>
            <p><strong>Músculo:</strong> ${exercicio.musculoAlvo}</p>
            <p><strong>Ênfase:</strong> ${exercicio.enfase}</p>
            <p><strong>Qualidade:</strong> ${exercicio.qualidade}</p>
            <p><strong>Tipo:</strong> ${exercicio.tipo}</p>
            <p><strong>Pegada:</strong> ${exercicio.pegada}</p>

        </div>

        <div class="gifDiv">

            <img src="${exercicio.gif}" width="250px">
        
        </div>
        `;
        
        listaExercicios.style.display = "flex"
        listaExercicios.style.flexDirection = "row"

        listaExercicios.appendChild(novaDiv);

        if(exercicio.musculoAlvo == "quadriceps"){

            arrayQuads.push(novaDiv)
            quadsTitle.innerHTML = `Quadríceps (${arrayQuads.length})`
        }
        
        if(exercicio.musculoAlvo == "posterior"){

            arrayPosterior.push(novaDiv)
            posteriorTitle.innerHTML = `Posterior de coxa (${arrayPosterior.length})`
        }

        if(exercicio.musculoAlvo == "gluteo"){

            arrayGluteo.push(novaDiv)
            gluteoTitle.innerHTML = `Glúteo (${arrayGluteo.length})`
        }
        
        if(exercicio.musculoAlvo == "panturrilha"){

            arrayPanturrilha.push(novaDiv)
            panturrilhaTitle.innerHTML = `Panturrilha (${arrayPanturrilha.length})`
        }
    });
}

exibirExercicios("quadriceps", listaQuads)
exibirExercicios("posterior", listaPosterior)
exibirExercicios("gluteo", listaGluteo)
exibirExercicios("panturrilha", listaPanturrilha)

const btnVoltar = document.getElementById("voltar")
const btnAvancar = document.getElementById("avancar")

function slideQuads(){

    btnAvancar.addEventListener("click", () =>{
        listaQuads.scrollLeft += 1140
    })
    btnVoltar.addEventListener("click", () =>{
        listaQuads.scrollLeft -= 1140
    })
}

const btnVoltar2 = document.getElementById("voltar2")
const btnAvancar2 = document.getElementById("avancar2")

function slidePosterior(){

    btnAvancar2.addEventListener("click", () =>{
        listaPosterior.scrollLeft += 1140
    })
    btnVoltar2.addEventListener("click", () =>{
        listaPosterior.scrollLeft -= 1140
    })
}

const btnVoltar3 = document.getElementById("voltar3")
const btnAvancar3 = document.getElementById("avancar3")

function slideGluteo(){

    btnAvancar3.addEventListener("click", () =>{
        listaGluteo.scrollLeft += 1140
    })
    btnVoltar3.addEventListener("click", () =>{
        listaGluteo.scrollLeft -= 1140
    })
}

const btnVoltar4 = document.getElementById("voltar4")
const btnAvancar4 = document.getElementById("avancar4")

function slidePanturrilha(){

    btnAvancar4.addEventListener("click", () =>{
        listaPanturrilha.scrollLeft += 1140
    })
    btnVoltar4.addEventListener("click", () =>{
        listaPanturrilha.scrollLeft -= 1140
    })
}
slideQuads()
slidePosterior()
slideGluteo()
slidePanturrilha()