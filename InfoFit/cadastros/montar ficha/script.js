// Classe para salvar no localStorage
class Ficha {

    constructor(nome, treino, musculo, exercicio){

        this.nome = nome
        this.treino = treino
        this.musculo = musculo
        this.exercicio = exercicio
    }
    salvarLocalStorage(){

        let fichaTreino = {
            nome: this.nome,
            treino: this.treino,
            musculo: this.musculo,
            exercicio: this.exercicio
        }

        let fichas = []

        const storageFichas = localStorage.getItem("fichas")

        if(storageFichas != "" && storageFichas != null){
            fichas = JSON.parse(storageFichas)
        }
        
        fichas.push(fichaTreino)
        localStorage.setItem("fichas", JSON.stringify(fichas))
    }
}
// Acessando selects 
const selectsExercicios = document.querySelectorAll(".exercicios")
const classSelectMusculos = document.querySelectorAll(".classSelectMusculos")

// Acessando divs dos selects
const divSelectsMusculos = document.getElementById("selectsMusculos")
const divSelectsExercicios = document.getElementById("selectsExercicios")

// Acessando botoes
const btnAddMusculo = document.getElementById("btnAddMusculo")
const btnDeleteMusculo = document.getElementById("btnDeleteMusculo")
const btnAddExercicio = document.getElementById("btnAddExercicio")
const btnDeleteExercicio = document.getElementById("btnDeleteExercicio")

// Array para limitar a exclusao de selects 
const arraySelectsMusculos = ["limite"]
const arraySelectsExercicios = ["limite", "limite"]

// Array para bloquear uma opcao de ser selecionada multiplas vezes
let musculoSelecionados = []

// Acessando o localStorage
let exercicio = []
const storage = localStorage.getItem("exercicios")

if (storage != null) {
    exercicio = JSON.parse(storage)
}


// Funcao para validar o cadastro
function cadastrar(){

    const relatorio = document.getElementById("relatorio")
    const nomePessoa = document.getElementById("nomePessoa").value

    relatorio.style.color = ""
    document.getElementById("nomePessoa").style.border = ""

    const treinoA = document.getElementById("a")
    const treinoB = document.getElementById("b")
    const treinoC = document.getElementById("c")
    const treinoD = document.getElementById("d")
    const treinoE = document.getElementById("e")
    const treinoF = document.getElementById("f")

    let musculoPreenchido = true
    let exercicioPreenchido = true

    classSelectMusculos.forEach(select => {

        if(select.value === ""){

            musculoPreenchido = false
        }})

    selectsExercicios.forEach(select =>{ 

        if(select.value === ""){

            exercicioPreenchido = false
        }
    }) 

    if((nomePessoa === "" || (!treinoA.checked && !treinoB.checked && !treinoC.checked &&
        !treinoD.checked && !treinoE.checked && !treinoF.checked)) ||
        !musculoPreenchido || !exercicioPreenchido){

            relatorio.style.color = "red"
            relatorio.style.marginBottom = "30px"
            relatorio.innerHTML = "Preencha todos os campos."

            if(nomePessoa === ""){
                document.getElementById("nomePessoa").style.border = "2px solid red"

            }
        
    } else {

        relatorio.style.color = "rgb(23, 216, 23)"
        relatorio.style.marginBottom = "30px"
        relatorio.innerHTML = "Cadastro feito."
        
        let qualTreino

        if(treinoA.checked){
    
            qualTreino = treinoA.value
    
        } else if (treinoB.checked){
    
            qualTreino = treinoB.value
            
        } else if (treinoC.checked){
    
            qualTreino = treinoC.value
            
        } else if (treinoD.checked){
    
            qualTreino = treinoD.value
            
        } else if (treinoE.checked){
    
            qualTreino = treinoE.value
            
        } else if (treinoF.checked){
    
            qualTreino = treinoF.value
            
        }
    
        const selectsMusculos = document.querySelectorAll(".classSelectMusculos")
        const selectsExerciciosCadastrar = document.querySelectorAll(".exercicios")
    
        const musculosLS = Array.from(selectsMusculos).map(select => select.value)
        const exerciciosLS = Array.from(selectsExerciciosCadastrar).map(select => select.value)
    
        const novaFicha = new Ficha(nomePessoa, qualTreino, musculosLS, exerciciosLS)
        novaFicha.salvarLocalStorage()
    }

}

let contador = 1

// Funcao para adicionar mais selects de musculo
function addMusculo() {
    
    if (arraySelectsMusculos.length < 13) {
        
        contador++

        const novoSelectMusculo = document.createElement("select")

        novoSelectMusculo.innerHTML = `
            
            <option value="" disabled selected>Selecione um músculo</option>
            <option value="peitoral" ${musculoSelecionados.includes("peitoral") ? "disabled" : ""}>Peitoral</option>
            <option value="ombro" ${musculoSelecionados.includes("ombro") ? "disabled" : ""}>Ombro</option>
            <option value="triceps" ${musculoSelecionados.includes("triceps") ? "disabled" : ""}>Tríceps</option>
            <option value="biceps" ${musculoSelecionados.includes("biceps") ? "disabled" : ""}>Bíceps</option>
            <option value="antebraco" ${musculoSelecionados.includes("antebraco") ? "disabled" : ""}>Antebraço</option>
            <option value="abdomen" ${musculoSelecionados.includes("abdomen") ? "disabled" : ""}>Abdômen</option>
            <option value="trapezio" ${musculoSelecionados.includes("trapezio") ? "disabled" : ""}>Trapézio</option>
            <option value="costas" ${musculoSelecionados.includes("costas") ? "disabled" : ""}>Costas</option>
            <option value="dorsal" ${musculoSelecionados.includes("dorsal") ? "disabled" : ""}>Dorsal</option>
            <option value="quadriceps" ${musculoSelecionados.includes("quadriceps") ? "disabled" : ""}>Quadríceps</option>
            <option value="posterior" ${musculoSelecionados.includes("posterior") ? "disabled" : ""}>Posterior de coxa</option>
            <option value="gluteo" ${musculoSelecionados.includes("gluteo") ? "disabled" : ""}>Glúteo</option>
            <option value="panturrilha" ${musculoSelecionados.includes("panturrilha") ? "disabled" : ""}>Panturrilha</option>       
        
        `

        novoSelectMusculo.setAttribute("id", `musculo-${contador}`)
        novoSelectMusculo.setAttribute("class", "classSelectMusculos")
        novoSelectMusculo.setAttribute("onchange", "atualizarComSelectMusculo(this)")
        divSelectsMusculos.appendChild(novoSelectMusculo)

        arraySelectsMusculos.push(novoSelectMusculo)

        if (arraySelectsMusculos.length == 13) {

            btnAddMusculo.classList.add("piscarVermelho")
        }
        if (arraySelectsMusculos.length > 1) {

            btnDeleteMusculo.classList.remove("piscarVermelho")
        }

        btnAddMusculo.setAttribute("disabled", "true")
    }

}
// Funcao para remover os selects de musculo
function deletarMusculo() {     

    if (arraySelectsMusculos.length > 1) {
        const ultimoSelectMusculo = divSelectsMusculos.lastElementChild;

        divSelectsMusculos.removeChild(ultimoSelectMusculo);
        arraySelectsMusculos.pop();

        const valorRemovido = cacheSelectMusculo[ultimoSelectMusculo.id];

        if (valorRemovido) {

            musculoSelecionados = musculoSelecionados.filter(item => item !== valorRemovido);
            delete cacheSelectMusculo[ultimoSelectMusculo.id];
        }

        exibirExercicios();
    }

    if (arraySelectsMusculos.length == 1) {

        btnDeleteMusculo.classList.add("piscarVermelho")
    }

        btnAddMusculo.removeAttribute("disabled");
}

const cacheSelectMusculo = {}

// Funcao para bloquear uma opcao de ser selecionada multiplas vezes 
function atualizarComSelectMusculo(elemento) {

    if(cacheSelectMusculo[elemento.id]){

        musculoSelecionados = musculoSelecionados.filter(item => item != cacheSelectMusculo[elemento.id])
    }

    cacheSelectMusculo[elemento.id] = elemento.value

    btnAddMusculo.removeAttribute("disabled")

    musculoSelecionados.push(elemento.value)

    exibirExercicios()
}

function exibirExercicios() {
    
    const opcoesExercicios = document.querySelectorAll(".exercicios");

    const exercicioFiltrado = exercicio.filter(exercicio => musculoSelecionados.includes(exercicio.musculoAlvo));

    const valores = Object.values(cacheExercicios)

    opcoesExercicios.forEach(opcao => {

        opcao.setAttribute("onchange", "atualizarExercicios(this)")

        const valorSelecionado = opcao.value;

        opcao.innerHTML = `<option value="" disabled selected>Selecione o exercício</option>`;

        exercicioFiltrado.forEach(exercicio => {

            const escolha = document.createElement("option");

            if(valores.includes(exercicio.nome)){

                escolha.setAttribute("disabled", "true")
            }

            escolha.value = exercicio.nome; 
            escolha.innerHTML = exercicio.nome;
            opcao.appendChild(escolha);
        });

        if (valorSelecionado) {

            const opcaoRestaurar = [...opcao.options].find(opt => opt.value === valorSelecionado);

            if (opcaoRestaurar) {
                opcaoRestaurar.selected = true;
            }
        }
    });
}
const cacheExercicios = {}

exibirExercicios()

function atualizarExercicios(select){

    cacheExercicios[select.id] = select.value

    const opcoesExercicios = document.querySelectorAll(".exercicios");

    opcoesExercicios.forEach(selectExercicio =>{

        if(selectExercicio != select){

            for(option of selectExercicio.children){

                if(option.value == select.value){

                    option.setAttribute("disabled", "true")
                }
            }
        }
    }) 
}

// Funcao para adicionar mais selects de exercicio

let contadorExercicios = 4 

function addExercicio() {

    if(arraySelectsExercicios.length < 12){

        contador++

        const novoSelectExercicio = document.createElement("select")
        novoSelectExercicio.setAttribute("id", `exercicios${contadorExercicios}`)
        novoSelectExercicio.setAttribute("onchange", "atualizarExercicios(this)")
    
        novoSelectExercicio.innerHTML = `
    
                <option value="" disabled selected>Selecione o exercício</option>
    
        `
        novoSelectExercicio.setAttribute("class", "exercicios")
    
        const exercicioFiltrado = exercicio.filter(exercicio => musculoSelecionados.includes(exercicio.musculoAlvo));

        const valores = Object.values(cacheExercicios)

        exercicioFiltrado.forEach(exercicio =>{

            novoSelectExercicio.innerHTML += `<option value="${exercicio.nome}" ${valores.includes(exercicio.nome) ? "disabled" : ""}>${exercicio.nome}</option>`
        })

        divSelectsExercicios.appendChild(novoSelectExercicio)
    
        arraySelectsExercicios.push(novoSelectExercicio)
    
    
        if (arraySelectsExercicios.length > 1) {
    
            btnDeleteExercicio.classList.remove("piscarVermelho")
        }
        if(arraySelectsExercicios.length == 12){

            btnAddExercicio.classList.add("piscarVermelho")
        }

    }
}
// Funcao para remover os selects de exercicio
function deletarExercicio() {

    if (arraySelectsExercicios.length > 2) {

        const ultimoSelectExercicio = divSelectsExercicios.lastElementChild
        divSelectsExercicios.removeChild(ultimoSelectExercicio)
        arraySelectsExercicios.pop()
    }

    if (arraySelectsExercicios.length == 2) {

        btnDeleteExercicio.classList.add("piscarVermelho")
    }
    
}


