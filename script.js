/*======================================
JHOW DEVELOPER
SCRIPT.JS
======================================*/

/*=========================
HEADER AO ROLAR
=========================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(0,0,0,.85)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";

    } else {

        header.style.background = "rgba(0,0,0,.55)";
        header.style.boxShadow = "none";

    }

});


/*=========================
ANIMAÇÃO AO ROLAR
=========================*/

const elementos = document.querySelectorAll(
".card, .projeto, .sobre p, .hero-text, .hero-image"
);

function revelar() {

    const topo = window.innerHeight * 0.85;

    elementos.forEach((item) => {

        const posicao = item.getBoundingClientRect().top;

        if (posicao < topo) {

            item.classList.add("mostrar");

        }

    });

}

window.addEventListener("scroll", revelar);

revelar();


/*=========================
EFEITO DIGITAÇÃO
=========================*/

const titulo = document.querySelector(".hero h1 span");

const texto = "Sites Profissionais";

let i = 0;

function escrever(){

    if(i < texto.length){

        titulo.textContent += texto.charAt(i);

        i++;

        setTimeout(escrever,80);

    }

}

if(titulo){

    titulo.textContent="";

    escrever();

}


/*=========================
BOTÃO VOLTAR AO TOPO
=========================*/

const botao = document.createElement("button");

botao.innerHTML = "↑";

botao.id = "topo";

document.body.appendChild(botao);

window.addEventListener("scroll",()=>{

if(window.scrollY > 400){

botao.classList.add("ativo");

}else{

botao.classList.remove("ativo");

}

});

botao.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


/*=========================
SCROLL SUAVE MENU
=========================*/

document.querySelectorAll("nav a").forEach(link=>{

link.addEventListener("click",(e)=>{

e.preventDefault();

const id=link.getAttribute("href");

document.querySelector(id).scrollIntoView({

behavior:"smooth"

});

/*=========================
MENU MÓVEL
=========================*/

const menuToggle = document.querySelector('.menu-toggle');
const navElement = document.querySelector('nav');

if(menuToggle && navElement){
    menuToggle.addEventListener('click', () => {
        navElement.classList.toggle('active');
    });

    // Fechar menu ao clicar em um item
    navElement.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => navElement.classList.remove('active'));
    });
}

});

});


/*=========================
EFEITO NOS CARDS
=========================*/

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const x=e.offsetX;
const y=e.offsetY;

card.style.background=
`radial-gradient(circle at ${x}px ${y}px,
rgba(30,144,255,.18),
#111 70%)`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="#111";

});

});

document.querySelectorAll(".projeto").forEach((projeto) => {
    projeto.addEventListener("click", (event) => {
        // Ignora cliques em elementos interativos dentro do card
        // (ex.: botão "ver-projeto", links etc.)
        const alvo = event.target;
        if (!alvo) return;

        const ignora = alvo.closest(".ver-projeto-btn, a, button, input, textarea, select");
        if (ignora) return;

        document.querySelectorAll(".projeto.ativo").forEach((activeProjeto) => {
            activeProjeto.classList.remove("ativo");
        });
        projeto.classList.add("ativo");
    });
});

document.querySelectorAll(".ver-projeto-btn").forEach(btn => {
    btn.addEventListener("click", (event) => {
        event.stopPropagation();
        const projeto = btn.closest(".projeto");
        const url = projeto?.dataset.href;
        if (url && url !== "#") {
            window.open(url, "_blank");
        }
    });
});


/*=========================
ANO AUTOMÁTICO
=========================*/

const footer = document.querySelector("footer p");

if(footer){

footer.innerHTML=`© ${new Date().getFullYear()} Todos os direitos reservados.`;

}

const contatoForm = document.getElementById("contato-form");

if (contatoForm) {
    contatoForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nome = contatoForm.querySelector("input[name='nome']").value.trim();
        const email = contatoForm.querySelector("input[name='email']").value.trim();
        const empresa = contatoForm.querySelector("input[name='empresa']").value.trim();
        const mensagem = contatoForm.querySelector("textarea[name='mensagem']").value.trim();

        const texto = [
            "Olá! Quero solicitar um orçamento.",
            nome ? `Nome: ${nome}` : "",
            email ? `E-mail: ${email}` : "",
            empresa ? `Empresa: ${empresa}` : "",
            mensagem ? `Projeto: ${mensagem}` : ""
        ].filter(Boolean).join("\n");
        const telefone = "551431989454";
        const url = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

        window.open(url, "_blank");
    });
}
