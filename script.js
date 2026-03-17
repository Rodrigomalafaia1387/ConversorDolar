async function converter() {

    const reais = document.getElementById("valorReais").value;
    const campoDescricao = document.getElementById("resultado");


    const chave = "815612016a8ee9af0ef3c87b";
    const url = `https://v6.exchangerate-api.com/v6/815612016a8ee9af0ef3c87b/latest/BRL`;

    try {

        const resposta = await fetch(url);
        const dados = await resposta.json();

        if (dados.result === "success") {

           
            const cotacao = dados.conversion_rates.USD;
            const total = reais * cotacao;

            campoDescricao.innerHTML = "Em Dólares: $ " + total.toFixed(2);

        } else {

            
            campoDescricao.innerHTML = "Erro: Chave inválida!";
        }

    } catch (erro) {

        
        campoDescricao.innerHTML = "Erro: Sem conexão!";
    }
}