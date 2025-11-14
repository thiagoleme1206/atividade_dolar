async function carregarCotacao() {
    const url = 'https://economia.awesomeapi.com.br/json/last/USD-BRL';

    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();
        const cotacao = dados.USDBRL;

        document.getElementById('valor').textContent = cotacao.bid;
        document.getElementById('maximo').textContent = cotacao.high;
        document.getElementById('minimo').textContent = cotacao.low;
    } catch (erro) {
        alert("Erro ao carregar cotação.");
        console.error(erro);
    }
}

carregarCotacao();
