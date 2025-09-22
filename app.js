// Array para armazenar a lista de amigos.
let amigos = [];

/**
 * Adiciona um novo amigo à lista, validando entradas.
 */
function adicionarAmigo() {
    const amigoInput = document.getElementById('amigo');
    const listaAmigosUl = document.getElementById('listaAmigos');
    const nome = amigoInput.value.trim();

    if (nome === '') {
        alert("Por favor, digite um nome antes de adicionar.");
        return;
    }

    if (amigos.includes(nome)) {
        alert("Este nome já foi adicionado. Por favor, insira um nome diferente.");
        amigoInput.value = '';
        return;
    }

    amigos.push(nome);

    // A palavra 'document' estava com um erro de digitação e foi corrigida aqui.
    let itemLista = document.createElement('li');
    
    itemLista.textContent = nome;
    listaAmigosUl.appendChild(itemLista);
    
    amigoInput.value = '';
    amigoInput.focus();
}

/**
 * Realiza o sorteio do amigo secreto.
 */
function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Adicione pelo menos 2 amigos para poder sortear!");
        return;
    }

    const indiceSorteado = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceSorteado];

    const resultadoUl = document.getElementById('resultado');
    resultadoUl.innerHTML = `<li>O amigo secreto sorteado é: <strong>${amigoSorteado}</strong>!</li>`;
}

/**
 * Reinicia o sorteio, limpando a lista de amigos e o resultado.
 */
function reiniciarSorteio() {
    amigos = [];
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
}