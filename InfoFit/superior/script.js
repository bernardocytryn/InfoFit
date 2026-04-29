let exercicios = []

const storage = localStorage.getItem("exercicios")

if(storage != ""){
    exercicios = JSON.parse(storage)
}

const listaPeitoral = document.getElementById("peitoral")
const listaOmbro = document.getElementById("ombro")
const listaTriceps = document.getElementById("triceps")
const listaBiceps = document.getElementById("biceps")
const listaAntebraco = document.getElementById("antebraco")
const listaAbs = document.getElementById("abdomen")
const listaTrapezio = document.getElementById("trapezio")
const listaCostas = document.getElementById("costas")
const listaDorsal= document.getElementById("dorsal")

const peitoralTitle = document.getElementById("peitoralTitle")
const ombroTitle = document.getElementById("ombroTitle")
const tricepsTitle = document.getElementById("tricepsTitle")
const bicepsTitle = document.getElementById("bicepsTitle")
const antebracoTitle = document.getElementById("antebracoTitle")
const abdomenTitle = document.getElementById("abdomenTitle")
const trapezioTitle = document.getElementById("trapezioTitle")
const costasTitle = document.getElementById("costasTitle")
const dorsalTitle = document.getElementById("dorsalTitle")

const arrayPeitoral = []
const arrayOmbro = []
const arrayTriceps = []
const arrayBiceps = []
const arrayAntebraco = []
const arrayAbs = []
const arrayTrapezio = []
const arrayCostas = []
const arrayDorsal = []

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

        if(exercicio.musculoAlvo == "peitoral"){

            arrayPeitoral.push(novaDiv)
            peitoralTitle.innerHTML = `Peitoral (${arrayPeitoral.length})`
        }        

        if(exercicio.musculoAlvo == "ombro"){

            arrayOmbro.push(novaDiv)
            ombroTitle.innerHTML = `Ombro (${arrayOmbro.length})`
        }  

        if(exercicio.musculoAlvo == "triceps"){

            arrayTriceps.push(novaDiv)
            tricepsTitle.innerHTML = `Tríceps (${arrayTriceps.length})`
        } 

        if(exercicio.musculoAlvo == "biceps"){

            arrayBiceps.push(novaDiv)
            bicepsTitle.innerHTML = `Bíceps (${arrayBiceps.length})`
        }  

        if(exercicio.musculoAlvo == "antebraco"){

            arrayAntebraco.push(novaDiv)
            antebracoTitle.innerHTML = `Antebraço (${arrayAntebraco.length})`
        } 
        
        if(exercicio.musculoAlvo == "abdomen"){

            arrayAbs.push(novaDiv)
            abdomenTitle.innerHTML = `Abdômen (${arrayAbs.length})`
        } 
        
        if(exercicio.musculoAlvo == "trapezio"){

            arrayTrapezio.push(novaDiv)
            trapezioTitle.innerHTML = `Trapézio (${arrayTrapezio.length})`
        } 
        
        if(exercicio.musculoAlvo == "costas"){

            arrayCostas.push(novaDiv)
            costasTitle.innerHTML = `Costas (${arrayCostas.length})`
        } 
        
        if(exercicio.musculoAlvo == "dorsal"){

            arrayDorsal.push(novaDiv)
            dorsalTitle.innerHTML = `Dorsal (${arrayDorsal.length})`
        } 
    })
}
exibirExercicios("peitoral", listaPeitoral);
exibirExercicios("ombro", listaOmbro);
exibirExercicios("triceps", listaTriceps);
exibirExercicios("biceps", listaBiceps);
exibirExercicios("antebraco", listaAntebraco);
exibirExercicios("abdomen", listaAbs);
exibirExercicios("trapezio", listaTrapezio);
exibirExercicios("costas", listaCostas);
exibirExercicios("dorsal", listaDorsal);


const btnVoltar = document.getElementById("voltar")
const btnAvancar = document.getElementById("avancar")

function slidePeitoral(){

    btnAvancar.addEventListener("click", () =>{
        listaPeitoral.scrollLeft += 1140
    })
    btnVoltar.addEventListener("click", () =>{
        listaPeitoral.scrollLeft -= 1140
    })
}

const btnVoltar2 = document.getElementById("voltar2")
const btnAvancar2 = document.getElementById("avancar2")

function slideOmbro(){

    btnAvancar2.addEventListener("click", () =>{
        listaOmbro.scrollLeft += 1140
    })
    btnVoltar2.addEventListener("click", () =>{
        listaOmbro.scrollLeft -= 1140
    })
}

const btnVoltar3 = document.getElementById("voltar3")
const btnAvancar3 = document.getElementById("avancar3")

function slideTriceps(){

    btnAvancar3.addEventListener("click", () =>{
        listaTriceps.scrollLeft += 1140
    })
    btnVoltar3.addEventListener("click", () =>{
        listaTriceps.scrollLeft -= 1140
    })
}

const btnVoltar4 = document.getElementById("voltar4")
const btnAvancar4 = document.getElementById("avancar4")

function slideBiceps(){

    btnAvancar4.addEventListener("click", () =>{
        listaBiceps.scrollLeft += 1140
    })
    btnVoltar4.addEventListener("click", () =>{
        listaBiceps.scrollLeft -= 1140
    })
}

const btnVoltar5 = document.getElementById("voltar5")
const btnAvancar5 = document.getElementById("avancar5")

function slideAntebraco(){

    btnAvancar5.addEventListener("click", () =>{
        listaAntebraco.scrollLeft += 1140
    })
    btnVoltar5.addEventListener("click", () =>{
        listaAntebraco.scrollLeft -= 1140
    })
}

const btnVoltar6 = document.getElementById("voltar6")
const btnAvancar6 = document.getElementById("avancar6")

function slideAbdomen(){

    btnAvancar6.addEventListener("click", () =>{
        listaAbs.scrollLeft += 1140
    })
    btnVoltar6.addEventListener("click", () =>{
        listaAbs.scrollLeft -= 1140
    })
}

const btnVoltar7 = document.getElementById("voltar7")
const btnAvancar7 = document.getElementById("avancar7")

function slideTrapezio(){

    btnAvancar7.addEventListener("click", () =>{
        listaTrapezio.scrollLeft += 1140
    })
    btnVoltar7.addEventListener("click", () =>{
        listaTrapezio.scrollLeft -= 1140
    })
}

const btnVoltar8 = document.getElementById("voltar8")
const btnAvancar8 = document.getElementById("avancar8")

function slideCostas(){

    btnAvancar8.addEventListener("click", () =>{
        listaCostas.scrollLeft += 1140
    })
    btnVoltar8.addEventListener("click", () =>{
        listaCostas.scrollLeft -= 1140
    })
}

const btnVoltar9 = document.getElementById("voltar9")
const btnAvancar9 = document.getElementById("avancar9")

function slideDorsal(){

    btnAvancar9.addEventListener("click", () =>{
        listaDorsal.scrollLeft += 1140
    })
    btnVoltar9.addEventListener("click", () =>{
        listaDorsal.scrollLeft -= 1140
    })
}
slidePeitoral()
slideOmbro()
slideTriceps()
slideBiceps()
slideAntebraco()
slideAbdomen()
slideTrapezio()
slideCostas()
slideDorsal()


