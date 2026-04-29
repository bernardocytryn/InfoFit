if (localStorage.getItem("exercicios") == undefined) {
  localStorage.setItem(
    "exercicios",
    `[{"nome":"Supino reto com halteres","musculoAlvo":"peitoral","enfase":"porção média","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/DB_BP.gif","qualidade":"incrivel","tipo":"peso livre","pegada":"pronada","membro":"superior"},{"nome":"Supino reto com barra","musculoAlvo":"peitoral","enfase":"porção média","gif":"https://burnfit.io/wp-content/uploads/BB_BP-1.gif","qualidade":"muito bom","tipo":"peso livre","pegada":"pronada","membro":"superior"},{"nome":"Supino inclinado com halteres","musculoAlvo":"peitoral","enfase":"porção superior","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/DB_INC_BP.gif","qualidade":"incrivel","tipo":"peso livre","pegada":"pronada","membro":"superior"},{"nome":"Crucifixo com halteres","musculoAlvo":"peitoral","enfase":"porção média","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/DB_FLY.gif","qualidade":"bom","tipo":"peso livre","pegada":"neutra","membro":"superior"},{"nome":"Elevação lateral com halteres","musculoAlvo":"ombro","enfase":"deltoide lateral","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/DB_LAT_RAISE-1.gif","qualidade":"muito bom","tipo":"peso livre","pegada":"pronada","membro":"superior"},{"nome":"Elevação lateral na polia","musculoAlvo":"ombro","enfase":"deltoide lateral","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/CABLE_LAT_RAISE.gif","qualidade":"incrivel","tipo":"polia","pegada":"pronada","membro":"superior"},{"nome":"Tríceps francês na polia","musculoAlvo":"triceps","enfase":"cabeça longa","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/CABLE_OHT_EXT.gif","qualidade":"incrivel","tipo":"polia","pegada":"neutra","membro":"superior"},{"nome":"Tríceps mergulho no banco","musculoAlvo":"triceps","enfase":"cabeça medial","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/BENCH_DIPS.gif","qualidade":"mediano","tipo":"peso livre","pegada":"livre","membro":"superior"},{"nome":"Rosca direta no scott","musculoAlvo":"biceps","enfase":"bíceps braquais","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/BB_PREA_CURL.gif","qualidade":"muito bom","tipo":"peso livre","pegada":"supinada","membro":"superior"},{"nome":"Rosca direta no banco 45º","musculoAlvo":"biceps","enfase":"cabeça longa","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/INC_DB_CURL.gif","qualidade":"incrivel","tipo":"peso livre","pegada":"supinada","membro":"superior"},{"nome":"Rosca de punho com halteres","musculoAlvo":"antebraco","enfase":"flexores de punho","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/DB_WRIST_CURL.gif","qualidade":"muito bom","tipo":"peso livre","pegada":"supinada","membro":"superior"},{"nome":"Rosca inversa com barra","musculoAlvo":"antebraco","enfase":"radiobraquial","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/REV_BB_CURL.gif","qualidade":"muito bom","tipo":"peso livre","pegada":"pronada","membro":"superior"},{"nome":"Encolhimento de ombros na máquina","musculoAlvo":"trapezio","enfase":"romboides","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/SHRUG_MC.gif","qualidade":"incrivel","tipo":"maquina","pegada":"neutra","membro":"superior"},{"nome":"Encolhimento de ombros com barra","musculoAlvo":"trapezio","enfase":"romboides","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/BB_SHRUG.gif","qualidade":"muito bom","tipo":"peso livre","pegada":"pronada","membro":"superior"},{"nome":"Crunches","musculoAlvo":"abdomen","enfase":"reto abdominal","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/CRUNCH.gif","qualidade":"muito bom","tipo":"peso livre","pegada":"livre","membro":"superior"},{"nome":"Crunches na máquina","musculoAlvo":"abdomen","enfase":"reto abdominal","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/ABS_CRUNCH_MC-1.gif","qualidade":"incrivel","tipo":"maquina","pegada":"neutra","membro":"superior"},{"nome":"Remada curvada com barra","musculoAlvo":"costas","enfase":"trapézio transverso","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/PAUSE_BB_ROW.gif","qualidade":"bom","tipo":"peso livre","pegada":"pronada","membro":"superior"},{"nome":"Remada na máquina","musculoAlvo":"costas","enfase":"trapézio transverso","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/MC_LOW.gif","qualidade":"incrivel","tipo":"maquina","pegada":"pronada","membro":"superior"},{"nome":"Puxada aberta no pulley","musculoAlvo":"dorsal","enfase":"latíssimo do dorso","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/LAT_PULL_DOWN.gif","qualidade":"incrivel","tipo":"maquina","pegada":"pronada","membro":"superior"},{"nome":"Barra fixa","musculoAlvo":"dorsal","enfase":"latíssimo do dorso","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/PULL_UP.gif","qualidade":"incrivel","tipo":"maquina","pegada":"pronada","membro":"superior"},{"nome":"Cadeira extensora","musculoAlvo":"quadriceps","enfase":"vasto medial","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/LGE_EXT-1.gif","qualidade":"incrivel","tipo":"maquina","pegada":"livre","membro":"inferior"},{"nome":"Leg press horizontal","musculoAlvo":"quadriceps","enfase":"vasto lateral","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/HZ_LEG_PRESS.gif","qualidade":"muito bom","tipo":"maquina","pegada":"livre","membro":"inferior"},{"nome":"Cadeira flexora","musculoAlvo":"posterior","enfase":"bíceps femoral","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/SEAT_LEG_CURL-1.gif","qualidade":"incrivel","tipo":"maquina","pegada":"livre","membro":"inferior"},{"nome":"Mesa flexora","musculoAlvo":"posterior","enfase":"bíceps femoral","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/LEG_CURL.gif","qualidade":"muito bom","tipo":"maquina","pegada":"livre","membro":"inferior"},{"nome":"Elevação pélvica","musculoAlvo":"gluteo","enfase":"glúteo máximo","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/WEI_HIP_THRUST.gif","qualidade":"incrivel","tipo":"maquina","pegada":"livre","membro":"inferior"},{"nome":"Agachamento búlgaro com halteres","musculoAlvo":"gluteo","enfase":"glúteo máximo","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/DB_SPLIT_SQT.gif","qualidade":"bom","tipo":"peso livre","pegada":"neutra","membro":"inferior"},{"nome":"Levantamento de panturrilhas","musculoAlvo":"panturrilha","enfase":"gastrocnêmio","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/BB_STD_CALF_RAISE.gif","qualidade":"incrivel","tipo":"maquina","pegada":"livre","membro":"inferior"},{"nome":"Levantamento de panturrilhas sentado","musculoAlvo":"panturrilha","enfase":"sóleo","gif":"https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/SEAT_CALF_RAISE.gif","qualidade":"incrivel","tipo":"maquina","pegada":"livre","membro":"inferior"}]`,
  );
}

let exercicios = [];

const storage = localStorage.getItem("exercicios");

if (storage != "") {
  exercicios = JSON.parse(storage);
}
const listaMelhoresSup = document.getElementById("melhoresSup");
const listaMelhoresInf = document.getElementById("melhoresInf");

function exerciciosIncriveis(listaMelhores, area) {
  const exerciciosFiltrados = exercicios.filter(
    (exercicio) =>
      exercicio.qualidade == "incrivel" && exercicio.membro == area,
  );

  exerciciosFiltrados.forEach((exercicio) => {
    const novaDiv = document.createElement("div");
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

    listaMelhores.style.display = "flex";
    listaMelhores.style.flexDirection = "row";

    listaMelhores.appendChild(novaDiv);
  });
}

const btnVoltar = document.getElementById("voltar");
const btnAvancar = document.getElementById("avancar");

function slideMelhoresSup() {
  btnAvancar.addEventListener("click", () => {
    listaMelhoresSup.scrollLeft += 1140;
  });
  btnVoltar.addEventListener("click", () => {
    listaMelhoresSup.scrollLeft -= 1140;
  });
}
const btnVoltar2 = document.getElementById("voltar2");
const btnAvancar2 = document.getElementById("avancar2");

function slideMelhoresInf() {
  btnAvancar2.addEventListener("click", () => {
    listaMelhoresInf.scrollLeft += 1140;
  });
  btnVoltar2.addEventListener("click", () => {
    listaMelhoresInf.scrollLeft -= 1140;
  });
}

slideMelhoresSup();
slideMelhoresInf();
exerciciosIncriveis(listaMelhoresSup, "superior");
exerciciosIncriveis(listaMelhoresInf, "inferior");
