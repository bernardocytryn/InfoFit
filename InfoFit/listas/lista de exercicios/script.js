let exercicios = []

const storage = localStorage.getItem("exercicios")

if(storage != ""){
    exercicios = JSON.parse(storage)
}

const tabela = document.querySelector("tbody")

function exibirTabela() {

    tabela.innerHTML = '';

    exercicios.forEach((exercicio, index) => {

        const novaDiv = document.createElement('tr');

        index = exercicios.indexOf(exercicio)
        novaDiv.className = "exercicioTabela";
        novaDiv.innerHTML = `

            <td>${index + 1}</td>
            <td>${exercicio.nome}</td>
            <td>${exercicio.musculoAlvo}</td>
            <td>${exercicio.enfase}</td>
            <td>${exercicio.qualidade}</td>
            <td>${exercicio.tipo}</td>
            <td>${exercicio.pegada}</td>
            <td>${exercicio.membro}</td>
            <td><button id="btn" onclick="deletar(${index})">X</button></td>
        `;

        tabela.appendChild(novaDiv);
    });
}

function deletar(index){

    exercicios.splice(index, 1)
    localStorage.setItem("exercicios", JSON.stringify(exercicios))
    exibirTabela()
}

exibirTabela()