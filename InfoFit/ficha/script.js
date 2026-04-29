let fichas = []

const storage = localStorage.getItem("fichas")

if(storage){
    fichas = JSON.parse(storage)
}

const listaTreinoA = document.getElementById("listaTreinoA")
const listaTreinoB = document.getElementById("listaTreinoB")
const listaTreinoC = document.getElementById("listaTreinoC")
const listaTreinoD = document.getElementById("listaTreinoD")
const listaTreinoE = document.getElementById("listaTreinoE")
const listaTreinoF = document.getElementById("listaTreinoF")

const arrayTreinoA = []
const arrayTreinoB = []
const arrayTreinoC = []
const arrayTreinoD = []
const arrayTreinoE = []
const arrayTreinoF = []

function exibirFicha(treinoNome, lista){

    const listaParametro = lista
    
    fichas.forEach(ficha =>{
    
        if(ficha.treino === treinoNome){
            
            const listaMusculos = ficha.musculo.map(musculos => `${musculos}`).join(", ")
            const exerciciosDoCard1 = ficha.exercicio.slice(0, 7).map(exercicios => `<p>${exercicios}</p>`).join("")
            const exerciciosDoCard2 = ficha.exercicio.slice(7).map(exercicios => `<p>${exercicios}</p>`).join("")
            
            const novaFicha = document.createElement("div")

            novaFicha.className = "novaFicha"
            novaFicha.innerHTML = ` 
            
            <div class="noCentro">
                <p><strong>Nome:</strong> ${ficha.nome} ‎ ‎ ‎ ‎ ‎ <strong>Treino:</strong> ${ficha.treino}</p>  
                <p><strong>Músculos:</strong> ${listaMusculos}</p>  
                <p><strong>Exercícios: </strong><p> 
            </div>


            <div class="exerciciosContainer">

                <div class="caixasExercicios">
                    <p>${exerciciosDoCard1}</p>  
                </div>

            </div>
            
            `
            if(exerciciosDoCard2){

                novaFicha.innerHTML = `
                
            <div class="noCentro">
                <p><strong>Nome:</strong> ${ficha.nome} <strong>Treino:</strong> ${ficha.treino}</p>  
                <p><strong>Músculos:</strong> ${listaMusculos}</p>  
            </div>
                
            <p><strong>‎ ‎ ‎ ‎ ‎ Exercícios: </strong><p> 

            <div class="exerciciosContainer">

                <div class="caixasExercicios">
                    <p>${exerciciosDoCard1}</p>  
                </div>

                <div class="caixasExercicios">
                  <p>${exerciciosDoCard2}</p>  
                </div>

            </div>

                `
            }
            listaParametro.appendChild(novaFicha)
    
            switch(treinoNome){
        
                case "A": 
                    arrayTreinoA.push(novaFicha)
                    break
        
                case "B": 
                    arrayTreinoB.push(novaFicha)
                    break
        
                case "C": 
                    arrayTreinoC.push(novaFicha)
                    break
        
                case "D": 
                    arrayTreinoD.push(novaFicha)
                    break
        
                case "E": 
                    arrayTreinoE.push(novaFicha)
                    break
        
                case "F": 
                    arrayTreinoF.push(novaFicha)
                    break
            }
        }
    })
 }
exibirFicha("A", listaTreinoA)
exibirFicha("B", listaTreinoB)
exibirFicha("C", listaTreinoC)
exibirFicha("D", listaTreinoD)
exibirFicha("E", listaTreinoE)
exibirFicha("F", listaTreinoF)

const btnVoltar = document.getElementById("voltar")
const btnAvancar = document.getElementById("avancar")

function slideTreinoA(){
    
    const listaTreinoA = document.getElementById("listaTreinoA")

    btnAvancar.addEventListener("click", () =>{
        listaTreinoA.scrollLeft += 1160
    })
    btnVoltar.addEventListener("click", () =>{
        listaTreinoA.scrollLeft -= 1160
    })
}

const btnVoltar2 = document.getElementById("voltar2")
const btnAvancar2 = document.getElementById("avancar2")

function slideTreinoB(){

    const listaTreinoB = document.getElementById("listaTreinoB")

    btnAvancar2.addEventListener("click", () =>{
        listaTreinoB.scrollLeft += 1160
    })
    btnVoltar2.addEventListener("click", () =>{
        listaTreinoB.scrollLeft -= 1160
    })
}

const btnVoltar3 = document.getElementById("voltar3")
const btnAvancar3 = document.getElementById("avancar3")

function slideTreinoC(){

    const listaTreinoC = document.getElementById("listaTreinoC")

    btnAvancar3.addEventListener("click", () =>{
        listaTreinoC.scrollLeft += 1160
    })
    btnVoltar3.addEventListener("click", () =>{
        listaTreinoC.scrollLeft -= 1160
    })
}

const btnVoltar4 = document.getElementById("voltar4")
const btnAvancar4 = document.getElementById("avancar4")

function slideTreinoD(){

    const listaTreinoD = document.getElementById("listaTreinoD")

    btnAvancar4.addEventListener("click", () =>{
        listaTreinoD.scrollLeft += 1160
    })
    btnVoltar4.addEventListener("click", () =>{
        listaTreinoD.scrollLeft -= 1160
    })
}

const btnVoltar5 = document.getElementById("voltar5")
const btnAvancar5 = document.getElementById("avancar5")

function slideTreinoE(){

    const listaTreinoE = document.getElementById("listaTreinoE")

    btnAvancar5.addEventListener("click", () =>{
        listaTreinoE.scrollLeft += 1160
    })
    btnVoltar5.addEventListener("click", () =>{
        listaTreinoE.scrollLeft -= 1160
    })
}

const btnVoltar6 = document.getElementById("voltar6")
const btnAvancar6 = document.getElementById("avancar6")

function slideTreinoF(){

    const listaTreinoF = document.getElementById("listaTreinoF")

    btnAvancar6.addEventListener("click", () =>{
        listaTreinoF.scrollLeft += 1160
    })
    btnVoltar6.addEventListener("click", () =>{
        listaTreinoF.scrollLeft -= 1160
    })
}

slideTreinoA()
slideTreinoB()
slideTreinoC()
slideTreinoD()
slideTreinoE()
slideTreinoF()