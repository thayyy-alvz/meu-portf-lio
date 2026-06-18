//seleciona o formulário pelo id
const formulario = document.getElementById("formContato");


formulario.addEventListener("submit", function(event) {

    event.preventDefault();


    //pega os valores dos campos e remove espaços extras
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();


    //verifica se algum campo está vazio
    if (nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos!");
        return;
    }

 //recupera os contatos já salvos
const contatos = JSON.parse(localStorage.getItem("contatos")) || [];

//add o novo contato
contatos.push({
    nome,
    email,
    mensagem
});

localStorage.setItem("contatos", JSON.stringify(contatos));

//exibe mensagem de sucesso
alert("Mensagem enviada com sucesso!");


//limpa os campos
formulario.reset();
});