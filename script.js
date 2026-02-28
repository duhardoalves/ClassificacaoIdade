document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("form-imc");
    formulario.addEventListener("submit", calcularIdade);
    carregarUsuarios();
});

function calcularIdade(event) {
    event.preventDefault();

    const dadosUsuario = pegarValores();

    const idadeCalculada = calcular(
        dadosUsuario.dia,
        dadosUsuario.mes,
        dadosUsuario.ano,
    );

    const classificacao = classificarIdade(idadeCalculada);

    const usuarioFinal = organizarDados(
        dadosUsuario,
        idadeCalculada,
        classificacao
    );

    cadastrarUsuario(usuarioFinal);
    carregarUsuarios();

    document.getElementById("form-imc").reset();
}

function pegarValores() {
    const nome = document.getElementById("nome").value.trim();
    const dia = parseInt(document.getElementById("dia").value);
    const mes = parseInt(document.getElementById("mes").value);
    const ano = parseInt(document.getElementById("ano").value);

    return {
        nome: nome,
        dia: dia,
        mes: mes,
        ano: ano
    };
}

function calcular(dia, mes, ano) {
    const dataAtual = new Date();
    const dataNasc = new Date(ano, mes, dia);

    const diaAtual = dataAtual.getDate();
    const mesAtual = dataAtual.getMonth() + 1;
    const anoAtual = dataAtual.getFullYear();

    let idade;

    idade = anoAtual - ano;

    if (mesAtual < mes){
        idade = idade - 1;
        return idade;
    }
    else {
        if (mesAtual == mes && diaAtual < dia){
            idade = idade - 1;
            return idade;
        }
        else {
            return idade;
        }
    }


    
}

function classificarIdade(idade) {
    if (idade < 12) return "Criança";
    if (idade < 17) return "Adolescente";
    if (idade < 66) return "Adulto";
    
    return "Idoso";
}

function organizarDados(dadosUsuario, idade, classificacao) {
    const dataAtual = new Date().toLocaleString("pt-BR");

    return {
        ...dadosUsuario, 
        idade: idade,
        classificacao: classificacao,
        dataCadastro: dataAtual
    };
}

function cadastrarUsuario(usuario) {
    let lista = [];
    const dadosSalvos = localStorage.getItem("usuariosCadastrados");

    if (dadosSalvos) {
        lista = JSON.parse(dadosSalvos);
    }

    lista.push(usuario);

    localStorage.setItem(
        "usuariosCadastrados",
        JSON.stringify(lista)
    );
}

function carregarUsuarios() {
    const tabela = document.getElementById("corpo-tabela");
    const dadosSalvos = localStorage.getItem("usuariosCadastrados");

    let lista = dadosSalvos ? JSON.parse(dadosSalvos) : [];

    if (lista.length === 0) {
        tabela.innerHTML = `
            <tr class="linha-mensagem">
                <td colspan="6">Nenhum registro encontrado!</td>
            </tr>
        `;
        return;
    }

    montarTabela(lista);
}

function montarTabela(lista) {
    const tabela = document.getElementById("corpo-tabela");
    let linhas = "";

    lista.forEach(function (pessoa) {
        linhas += `
        <tr>
            <td data-cell="Nome">${pessoa.nome}</td>
            <td data-cell="Idade">${pessoa.idade}</td>
            <td data-cell="Classificação">${pessoa.classificacao}</td>
            <td data-cell="Data">${pessoa.dataCadastro}</td>
        </tr>
        `;
    });

    tabela.innerHTML = linhas;
}

function deletarRegistros() {
    if (confirm("Deseja realmente apagar todo histórico?")){
        localStorage.removeItem("usuariosCadastrados");
        carregarUsuarios();
    }

}