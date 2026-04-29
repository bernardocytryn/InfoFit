let fichas = []

const storage = localStorage.getItem("fichas")

if(storage != ""){
    fichas = JSON.parse(storage)
}

const tabela = document.querySelector("tbody") 

function exibirTabela() {

    tabela.innerHTML = '';
        
        fichas.forEach((ficha, index) => {
            
            const todosExercicios = ficha.exercicio.map(exercicios => `<p>${exercicios}</p>`).join("")
            const todosMusculos = ficha.musculo.map(musculos => `${musculos}`).join(", ")
            
            const novaDiv = document.createElement('tr');
    
            index = fichas.indexOf(ficha)
            novaDiv.className = "fichaTabela";
            novaDiv.innerHTML = `
    
                <td>${index + 1}</td>
                <td>${ficha.nome}</td>
                <td>${ficha.treino}</td>
                <td>${todosMusculos}</td>
                <td>${todosExercicios}</td>
                <td><button id="btn" onclick="deletar(${index})">X</button></td>
            `;
    
            tabela.appendChild(novaDiv);
        });
}

function deletar(index){

    fichas.splice(index, 1)
    localStorage.setItem("fichas", JSON.stringify(fichas))
    exibirTabela()
}

exibirTabela()

