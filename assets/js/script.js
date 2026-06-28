//MODO CLARO E MODO ESCURO

//Botão responsável pela mudança de tema
const themeButton = document.getElementById("theme-button");

//Evento responsável por alternar entre os temas claro/escuro
themeButton.addEventListener("click", changeTheme);

//Função responsável por alterar o tema da página.
function changeTheme() {
    //Adiciona ou remove o tema "dark-mode" do body
    document.body.classList.toggle("dark-mode");

    //Faz uma verificação para saber se o modo escuro esta ativo
    const darkModeEnabled = document.body.classList.contains("dark-mode");

    //Alterna o ícone na página conforme o tema ativo
    if(darkModeEnabled) {
        themeButton.textContent = "☀️";
    } else {
        themeButton.textContent = "🌙";
    }
}

//MANIPULAÇÃO DO MENU HAMBURGUER
//Botão para o menu hamburguer
const menuButton = document.getElementById("menu-button");

//Lista de navegação
const navigationMenu = document.getElementById("navigation-menu");

//Evento de click
menuButton.addEventListener("click", toggleMenu);

//Função responsável por esconder o menu
function toggleMenu() {
    navigationMenu.classList.toggle("show");
}

//VALIDAÇÃO DO FORMULÁRIO
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", validateForm);

function validateForm(event) {
    event.preventDefault(); //Vai impedir que o formulário seja de fato enviado.

    const name = document.getElementById("name").value.trim(); //Remove espaços extras.
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    //Faz a validação se os campos estão preenchidos
    if (name === "" || email === "" || message === "") {
        alert("Por favor, preencha todos os campos requisitados");
        return;
    }

    if (!validName(name)) {
        alert("Por favor, digite um nome válido !");
        return;
    }
    
    if (!validEmail(email)) {
        alert("Por favor, informe um e-mail válido !");
        return;
    }

    alert("Mensagem enviada com sucesso !");
    contactForm.reset(); //Apaga os campos ao enviar o formulário.


}

//FUNÇÕES AUXILIARES

//Função que irá checar a validação do e-mail
function validEmail(email) {
    //Uma regex para validação de caracteres.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

    return emailPattern.test(email);
}


//Função que irá checar a validação do nome
function validName(name) {
    //Regex para validação de caracteres para o nome
    const namePattern = /^[A-Za-zÀ-ÿ\s]+$/;
    return namePattern.test(name);
}
