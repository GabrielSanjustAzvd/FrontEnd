const form = document.querySelector('form');
const successMessage = document.getElementById('success-message');


form.addEventListener('submit', function(event) {
    event.preventDefault();  

   
    const nome = document.getElementById('nome').value;
    const sobrenome = document.getElementById('sobrenome').value;
    const email = document.getElementById('email').value;
    const telefone = document.getElementById('tel').value;

    
    if (nome && sobrenome && email && telefone) {
        
        successMessage.style.display = 'block';
        successMessage.innerHTML = `<strong>Obrigado por se inscrever, ${nome}!</strong>`;

        
        form.reset();
    } else {
        
        alert("Por favor, preencha todos os campos.");
    }
});

