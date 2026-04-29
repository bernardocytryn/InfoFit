class Exercicio {

    constructor(nome, musculoAlvo, enfase, gif, qualidade, tipo, pegada, membrosObj){

        this.nome = nome
        this.musculoAlvo = musculoAlvo
        this.enfase = enfase
        this.gif = gif
        this.qualidade = qualidade
        this.tipo = tipo
        this.pegada = pegada
        this.membrosObj = membrosObj
    }
    salvarLocalStorage(){

        let cadExercicio = {
            nome: this.nome,
            musculoAlvo: this.musculoAlvo,
            enfase: this.enfase,
            gif: this.gif,
            qualidade: this.qualidade,
            tipo: this.tipo,
            pegada: this.pegada,
            membro: this.membrosObj
        }
        
        let exercicios = []

        const storage = localStorage.getItem("exercicios")
        
        if(storage != "" && storage != null){
            exercicios = JSON.parse(storage)
        }
        
        // Adicionando e salvando objeto no localStorage  
        exercicios.push(cadExercicio)
        localStorage.setItem("exercicios", JSON.stringify(exercicios))
    }
}


// Pegando os elementos do HTML para manipulá-los
let relatorio = document.getElementById("relatorio")
let containerPai = document.getElementsByClassName("container-pai")[0]

// Função para o botão cadastrar
function cadastrar(){

    // Resetando as cores quando a função for chamada 
    relatorio.style.color = ""
    document.getElementById("exercicio").style.border = ""
    document.getElementById("musculo").style.border = ""
    document.getElementById("enfase").style.border = ""
    document.getElementById("gif").style.border = ""
    document.getElementById("qualidade").style.border = ""
    
    // Pegando elementos do HTML para manipulá-los
    const exercicio = document.getElementById("exercicio").value.trim()
    const musculo = document.getElementById("musculo").value
    const enfase = document.getElementById("enfase").value.trim().toLowerCase()
    const gif = document.getElementById("gif").value.trim()
    const qualidade = document.getElementById("qualidade").value
    const pesoLivre = document.getElementById("pesoLivre")
    const maquina = document.getElementById("maquina")
    const polia = document.getElementById("polia")
    const pronada = document.getElementById("pronada")
    const neutra = document.getElementById("neutra")
    const supinada = document.getElementById("supinada")
    const pegLivre = document.getElementById("pegLivre")
    const superior = document.getElementById("superior")
    const inferior = document.getElementById("inferior")
    
    // Verificando se os campos estão vazios
    if (((exercicio === "") || (musculo === "") ||(enfase === "") || (gif === "") || (qualidade === "")) ||
    ((!pesoLivre.checked) && (!maquina.checked) && (!polia.checked)) ||
    ((!pronada.checked) && (!neutra.checked) && (!supinada.checked) && (!pegLivre.checked)) ||
    ((!superior.checked) && (!inferior.checked))){
        
        document.getElementById("relatorio").style.color = "red"
        relatorio.innerHTML = "Preencha todos os campos."
        
    } else {
        document.getElementById("relatorio").style.color = "rgb(23, 216, 23)"
        relatorio.innerHTML = "Cadastro feito."
        
        // Cirando variável pai onde os elementos do preview serão exibidos
        let previewPai = document.createElement("div")
        previewPai.style.display = "flex"
        previewPai.style.justifyContent = "space-evenly"
        previewPai.style.padding = "10px"
        previewPai.style.border = "3px solid rgb(255,176,1)"
        previewPai.style.borderRadius = "20px"
        previewPai.style.marginBottom = "30px"
        
        // Criando variáveis para cada item do preview
        let previewTexto = document.createElement("div")
        previewTexto.style.display = "flex"
        previewTexto.style.flexDirection = "column"
        
        let previewTitle = document.createElement("h1")
        previewTitle.textContent = exercicio
        
        let previewMusculo = document.createElement("p")
        previewMusculo.textContent = `Músculo alvo: ${musculo}`
        
        let previewEnfase = document.createElement("p")
        previewEnfase.textContent = `Ênfase em: ${enfase}`
        
        let previewQualidade = document.createElement("p")
        previewQualidade.textContent = `Qualidade: ${qualidade}`
        
        
        // Verificando qual opção de qualidade foi selecionada para exibi-lá e aplicar cores dependendo da escolha
        if(qualidade === "ruim"){
            previewQualidade.style.color = "red"

        } else if(qualidade === "mediano"){
            previewQualidade.style.color = "orange"
            
        } else if(qualidade === "bom"){
            previewQualidade.style.color = "rgb(23, 216, 23)"
            
        } else if(qualidade === "muito bom"){
            previewQualidade.style.color = "rgb(1, 217, 255)"
            
        } else if(qualidade === "incrível"){
            previewQualidade.style.color = "rgb(255, 0, 242)"
            
        }
        
        // Criando gif para o preview do exercício
        let previewGif = document.createElement("img")
        previewGif.src = gif
        previewGif.alt = "GIF do exercício"
        previewGif.style.width = "300px"
        previewGif.style.height = "auto"
        
        // Alocando os elementos criados nos seus respectivos pais
        containerPai.appendChild(previewPai)
        previewPai.appendChild(previewTexto)
        previewTexto.appendChild(previewTitle)
        previewTexto.appendChild(previewMusculo)
        previewTexto.appendChild(previewEnfase)
        previewTexto.appendChild(previewQualidade)
        
        // Criando variáveis para o localStorage
        let tipoExer, pegada, membrosObj
        
        // Checando qual input radio foi selecionado para exibi-lo
        if(pesoLivre.checked){
            let previewLivre = document.createElement("p")
            previewLivre.textContent = `Tipo: ${pesoLivre.value}`
            previewTexto.appendChild(previewLivre)
            tipoExer = pesoLivre.value;
            
        } else if(maquina.checked){
            let previewMaquina = document.createElement("p")
            previewMaquina.textContent = `Tipo: ${maquina.value}`
            previewTexto.appendChild(previewMaquina)
            tipoExer = maquina.value;
            
        } else if(polia.checked){
            let previewPolia = document.createElement("p")
            previewPolia.textContent = `Tipo: ${polia.value}`
            previewTexto.appendChild(previewPolia)
            tipoExer = polia.value;
        }
        
        if(pronada.checked){
            let previewPronada = document.createElement("p")
            previewPronada.textContent = `Pegada: ${pronada.value}`
            previewTexto.appendChild(previewPronada)
            pegada = pronada.value
            
        } else if(neutra.checked){
            let previewNeutra = document.createElement("p")
            previewNeutra.textContent = `Pegada: ${neutra.value}`
            previewTexto.appendChild(previewNeutra)
            pegada = neutra.value
            
        } else if(supinada.checked){
            let previewSupinada = document.createElement("p")
            previewSupinada.textContent = `Pegada: ${supinada.value}`
            previewTexto.appendChild(previewSupinada)
            pegada = supinada.value
            
        } else if(pegLivre.checked){
            let previewPegLivre = document.createElement("p")
            previewPegLivre.textContent = `Pegada: ${pegLivre.value}`
            previewTexto.appendChild(previewPegLivre)
            pegada = pegLivre.value
            
        }

        if(superior.checked){

            membrosObj = superior.value

        } else if (inferior.checked){

            membrosObj = inferior.value
        }
        
        previewPai.appendChild(previewGif)
        
        // Salvando classe no localStorage
        const novoExercicio = new Exercicio(exercicio, musculo, enfase, gif, qualidade, tipoExer, pegada, membrosObj)
        novoExercicio.salvarLocalStorage()

        
    } // Bordas vermelhas caso o campo for inválido
    if ((exercicio === "")){
        document.getElementById("exercicio").style.border = "2px solid red"
        
    } 
    if((musculo === "")){
        document.getElementById("musculo").style.border = "2px solid red"
        
        }
        if(enfase === ""){
            document.getElementById("enfase").style.border = "2px solid red"

        }
        if(gif === ""){
            document.getElementById("gif").style.border = "2px solid red"

        }
        if(qualidade === ""){
            document.getElementById("qualidade").style.border = "2px solid red"

        }
    
}