// Lista de perguntas e seleção da família //

const avoredecisao =
{
    questão_1:
    {
        pergunta: "O foco principal da jogabilidade é o controle direto de um personagem ou avatar individual em tempo real?",
        familia: null,
        Sim: "questão_2",
        Não: "questão_3"
    },
    questão_2:
    {
        pergunta: "A mecânica central depende primariamente de reflexos rápidos e combate físico/armado direto?",
        familia: null,
        Sim: "questão_4",
        Não: "questão_5"
    },
    questão_3:
    {
        pergunta: "O objetivo principal do jogo envolve gerenciar recursos, construir sistemas ou comandar unidades/peças?",
        familia: null,
        Sim: "questão_6",
        Não: "questão_7"
    },
    questão_4:
    {
        pergunta: "O combate é focado no uso de armas de fogo ou projéteis à distância?",
        familia: "Família: Ação & Combate",
        Sim: "questão_8",
        Não: "questão_9"
    },
    questão_5:
    {
        pergunta: "O jogo possui sistemas densos de progressão numérica de atributos, níveis e equipamentos (estilo RPG)?",
        familia: "Família: RPG & Narrativa",
        Sim: "questão_10",
        Não: "questão_11"
    },
    questão_6:
    {
        pergunta: "O jogo foca em simulação contínua ou administração em larga escala (como cidades, hospitais ou fábricas)?",
        familia: "Família: Estratégia & Gestão",
        Sim: "questão_12",
        Não: "questão_13"
    },
    questão_7:
    {
        pergunta: "O jogo simula competições atléticas ou pilotagem de veículos com física em movimento?",
        familia: "Família: Esportes, Veículos & Puzzle",
        Sim: "questão_14",
        Não: "questão_15"
    },
    questão_8:
    {
        pergunta: "O jogo é jogado na perspectiva de primeira ou terceira pessoa mirando ativamente em alvos?",
        familia: "Família: Ação & Combate",
        Sim: { resultado: "Gênero 1: Tiro (FPS / TPS)", familia: "Família: Ação & Combate" },
        Não: { resultado: "Gênero 2: Shoot 'em up / Bullet Hell", familia: "Família: Ação & Combate" }
    },
    questão_9:
    {
        pergunta: "O jogo se passa em uma arena ou ringue fechado de duelo 1v1?",
        familia: "Família: Ação & Combate",
        Sim: { resultado: "Gênero 3: Luta / Fighting Game", familia: "Família: Ação & Combate" },
        Não: { resultado: "Gênero 4: Hack & Slash / Ação Frenética", familia: "Família: Ação & Combate" }
    },
    questão_10:
    {
        pergunta: "O combate ocorre em tempo real, exigindo esquivas e golpes ativos?",
        familia: "Família: RPG & Narrativa",
        Sim: { resultado: "Gênero 5: Action RPG / Soulslike", familia: "Família: RPG & Narrativa" },
        Não: { resultado: "Gênero 6: RPG por Turnos / Tático", familia: "Família: RPG & Narrativa" }
    },
    questão_11:
    {
        pergunta: "O foco principal é o medo, recursos escassos e fuga de ameaças?",
        familia: "Família: RPG & Narrativa",
        Sim: { resultado: "Gênero 7: Survival Horror / Terror", familia: "Família: RPG & Narrativa" },
        Não: { resultado: "Gênero 8: Aventura Narrativa / Point & Click", familia: "Família: RPG & Narrativa" }
    },
    questão_12:
    {
        pergunta: "O objetivo principal é projetar e gerenciar a infraestrutura de um local ou negócio (City Builder / Tycoon)?",
        familia: "Família: Estratégia & Gestão",
        Sim: { resultado: "Gênero 9: Construção e Gestão / Tycoon", familia: "Família: Estratégia & Gestão" },
        Não: { resultado: "Gênero 10: Simulação de Vida / Profissão", familia: "Família: Estratégia & Gestão" }
    },
    questão_13:
    {
        pergunta: "O jogo é baseado em cartas ou montagem de baralho (deckbuilding)?",
        familia: "Família: Estratégia & Gestão",
        Sim: { resultado: "Gênero 11: Card Game / Roguelike de Cartas", familia: "Família: Estratégia & Gestão" },
        Não: { resultado: "Gênero 12: Estratégia Militar / 4X / RTS", familia: "Família: Estratégia & Gestão" }
    },
    questão_14:
    {
        pergunta: "O foco é conduzir carros, motos ou veículos em pistas e circuitos de alta velocidade?",
        familia: "Família: Esportes, Veículos & Puzzle",
        Sim: { resultado: "Gênero 13: Corrida / Condução", familia: "Família: Esportes, Veículos & Puzzle" },
        Não: { resultado: "Gênero 14: Esportes Tradicionais", familia: "Família: Esportes, Veículos & Puzzle" }
    },
    questão_15:
    {
        pergunta: "A mecânica principal exige acompanhar o tempo de uma trilha sonora musical?",
        familia: "Família: Esportes, Veículos & Puzzle",
        Sim: { resultado: "Gênero 15: Ritmo / Música", familia: "Família: Esportes, Veículos & Puzzle" },
        Não: { resultado: "Gênero 16: Quebra-cabeça / Puzzle Puro", familia: "Família: Esportes, Veículos & Puzzle" }
    }
};

// Listagem dos principais botões *Verificar de substituir os nomes caso seja preciso* //

const modal = document.getElementById("modalQuestionario");
const botaoIniciar = document.getElementById("botaoIniciar");
const botaofechar = document.getElementById("botaofechar");
const botaosim = document.getElementById("botaosim");
const botaonao = document.getElementById("botaonao");
const botaovoltar = document.getElementById("botaovoltar");
const botaorefazer = document.getElementById("botaorefazer");
const botaoconcluir = document.getElementById("botaoconcluir");

// Listagem dos campos *Verificar de substituir os nomes caso seja preciso* //

const areaperguntas = document.getElementById("areaperguntas");
const arearesultado = document.getElementById("arearesultado");
const textopergunta = document.getElementById("textopergunta");
const badgefamilia = document.getElementById("badgefamilia");
const progressotexto = document.getElementById("progressotexto");
const barrapreenchimento = document.getElementById("barrapreenchimento");
const textoresultado = document.getElementById("textoresultado");
const familiafinal = document.getElementById("familiafinal");
const imagemresultado = document.getElementById("imagemresultado");

// *Adicionar as imagens necessarias* //

let noAtual = "questão_1";
let historico = [];

// Função de categorização //

function renderizar_perguntas()
{
    const dados = avoredecisao[noAtual];
    if (!dados)
    {
        return;
    }

    const etapa_atual = historico.length + 1;

    arearesultado.classList.add("oculto");
    areaperguntas.classList.remove("oculto");

    progressotexto.textContent = `Etapa ${etapa_atual} de 4`;
    barrapreenchimento.style.width = `${(etapa_atual / 5) * 100}%`;
    textopergunta.textContent = dados.pergunta;

    if (dados.familia)
    {
        badgefamilia.textContent = dados.familia;
        badgefamilia.classList.remove("oculto");
    }
    else
    {
        badgefamilia.classList.add("oculto");
    }

    botaovoltar.classList.toggle("oculto", historico.length === 0);
}

// Função de visualização do resultado //

function mostrar_resultado(dadosfinais)
{
    areaperguntas.classList.add("oculto");
    arearesultado.classList.remove("oculto");

    progressotexto.textContent = "Classificação Concluída!";
    barrapreenchimento.style.width = "100%";
    familiafinal.textContent = dadosfinais.familia;
    textoresultado.textContent = dadosfinais.resultado;

    // Como ainda não sei quais serão as imagens, vou deixar esse ramo para não travar o funcionamento //

    if (dadosfinais.imagem)
    {
        imagemresultado.src = dadosfinais.imagem;
        imagemresultado.classList.remove("oculto");
    }
    else
    {
        imagemresultado.removeAttribute("src");
        imagemresultado.classList.add("oculto");
    }
}

// Função para responder as perguntas //

function responder(escolha)
{
    const atual = avoredecisao[noAtual];
    if (!atual || !(escolha in atual))
    {
        return;
    }

    const proximodestino = atual[escolha];
    historico.push(noAtual);

    if (typeof proximodestino === "string")
    {
        noAtual = proximodestino;
        renderizar_perguntas();
    }
    else
    {
        mostrar_resultado(proximodestino);
    }
}

// Função de reinicialização //

function reinicar_questionario()
{
    noAtual = "questão_1";
    historico = [];
    renderizar_perguntas();
}

// Cronologia dos acontecimentos //

// Botão de inicialização //

botaoIniciar?.addEventListener("click", () =>
{
    reinicar_questionario();
    modal?.showModal();
});

// Atribuir ação aos botões: //

// Botão Sim //

botaosim?.addEventListener("click", () => responder("Sim"));

// Botão Não //

botaonao?.addEventListener("click", () => responder("Não"));

// Botão Voltar //

botaovoltar?.addEventListener("click", () =>
{
    if (historico.length > 0)
    {
        noAtual = historico.pop();
        renderizar_perguntas();
    }
});

// Botão Refazer //

botaorefazer?.addEventListener("click", reinicar_questionario);

// Botão Fechar //

botaofechar?.addEventListener("click", () => modal?.close());

// Botão Concluir //

botaoconcluir?.addEventListener("click", () => modal?.close());

modal?.addEventListener("click", (e) =>
{
    if (e.target === modal)
    {
        modal.close();
    }
});