const fs = require('fs');

function salvarDados(e) {
  // Coletando os dados dos campos de input
  const nome = document.getElementById('nome').value;
  const sobrenome = document.getElementById('sobrenome').value;
  const email = document.getElementById('email').value;
  const Telefone = document.getElementById('tel').value;
  // Criando um objeto com os dados
  const dados = {
      nome,
      sobrenome,
      email,
      Telefone
  };

  // Convertendo o objeto para JSON
  const jsonDados = JSON.stringify(dados, null, 4);
  console.log(jsonDados)

  // Criando um Blob com os dados em JSON
 // const blob = new Blob([jsonDados], { type: 'application/json' });
 fs.writeFileSync(`Arquivo.json`, JSON.stringify(jsonDados, null, 2))

  
}