
// ============================================
// CONFIGURAÇÃO DO WHATSAPP
// ============================================

// IMPORTANTE:
// Troque o número abaixo pelo WhatsApp da confeitaria.
// Coloque 55 + DDD + número.
// Exemplo fictício: 5562999999999

const numeroWhatsApp = "5562999568811";

// Mensagem que aparecerá automaticamente no WhatsApp.
const mensagemWhatsApp =
    "Olá! Conheci a Delícias da Delly pelo site e gostaria de fazer um pedido.";


// ============================================
// CONFIGURAR BOTÕES DO WHATSAPP
// ============================================

function configurarWhatsApp() {

    const botoes = document.querySelectorAll(".whatsapp-link");

    botoes.forEach((botao) => {

        const link =
            `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagemWhatsApp)}`;

        botao.href = link;

        // Evita utilizar o número fictício por engano.
        if (numeroWhatsApp === "5562999999999") {

            botao.addEventListener("click", (evento) => {

                evento.preventDefault();

                alert(
                    "Configure primeiro o número verdadeiro do WhatsApp no arquivo script.js!"
                );

            });

        }

    });

}


// ============================================
// MENU PARA CELULARES
// ============================================

function configurarMenu() {

    const botaoMenu = document.getElementById("menuToggle");
    const menu = document.getElementById("mainNav");

    botaoMenu.addEventListener("click", () => {

        menu.classList.toggle("open");

    });

    // Fecha o menu depois de clicar em uma seção.

    const links = menu.querySelectorAll("a");

    links.forEach((link) => {

        link.addEventListener("click", () => {

            menu.classList.remove("open");

        });

    });

}


// ============================================
// ABAS DO CARDÁPIO (BOLOS / NATAL)
// ============================================

function configurarAbasCardapio() {

    const abas = document.querySelectorAll(".menu-tab");

    abas.forEach((aba) => {

        aba.addEventListener("click", () => {

            abas.forEach((outra) => {
                const ativa = outra === aba;
                outra.classList.toggle("active", ativa);
                outra.setAttribute("aria-selected", ativa);
                document.getElementById(`painel-${outra.dataset.tab}`).hidden = !ativa;
            });

        });

    });

}


// ============================================
// ATUALIZAR ANO DO RODAPÉ
// ============================================

function atualizarAno() {

    const elementoAno = document.getElementById("currentYear");

    elementoAno.textContent = new Date().getFullYear();

}


// ============================================
// INICIALIZAR O SITE
// ============================================

configurarWhatsApp();

configurarMenu();

configurarAbasCardapio();

atualizarAno();

