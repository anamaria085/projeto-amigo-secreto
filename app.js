let listaDeAmigos = [];


function adicionarAmigo() {
    //Selecionando o campo input
    let nomeDoAmigo = document.querySelector('input').value.toLowerCase().trim();
    //comparando para ver se o input está vazio ou não
    if (nomeDoAmigo === '') {

    alert ('campo nome não pode estar vazio.');
    }
    if(listaDeAmigos.includes(nomeDoAmigo)){
        alert("Participante já está na lista!");
    
    } else {
    listaDeAmigos.push(nomeDoAmigo);
    console.log(listaDeAmigos);
    limparCampo();
    atualizaEExibeListaDeParticipantes();
}
}

    
    function limparCampo() {
    let nomeDoAmigo = document.querySelector('input');
    nomeDoAmigo.value = '';
        
 }
    function atualizaEExibeListaDeParticipantes() {
            let listaAmigos = document.getElementById('listaAmigos');
            listaAmigos.innerHTML = ''; // limpa a lista antes de mostrar novamente

            listaDeAmigos.forEach(amigo => {
                let li = document.createElement('li');
                li.textContent = amigo;
                listaAmigos.appendChild(li);
            });
        }

        function sortearAmigo() {
    // Verifica se há amigos na lista
         if (listaDeAmigos.length === 0) {
        alert('A lista de amigos está vazia!');
        return;
    }

    // Gera índice aleatório
    let indiceSorteado = Math.floor(Math.random() * listaDeAmigos.length);

    // Pega o nome correspondente ao índice
    let amigoSorteado = listaDeAmigos[indiceSorteado];

    // Exibe o resultado na tela
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `Amigo sorteado: <strong>${amigoSorteado}</strong>`;
}








































