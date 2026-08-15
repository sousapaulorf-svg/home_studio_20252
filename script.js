/**
 * HOMESTUDIO - SCRIPT DE INTERATIVIDADE & INTEGRAÇÕES
 * Modalidades: Mat Pilates | GAP | Treinos Funcionais | Treino Pós-Lesão | TAF
 * Instagram: @home_studio_2025
 */

// Configuração do HomeStudio (Fácil de atualizar caso necessário)
const STUDIO_CONFIG = {
    nome: "HomeStudio",
    instagram: "@home_studio_2025",
    instagramUrl: "https://www.instagram.com/home_studio_2025/?hl=pt-br",
    // Número do WhatsApp (DDI + DDD + Telefone). Exemplo: 5511999999999
    // Pode ser alterado facilmente para o número oficial do studio
    whatsappPhone: "5521966150124"
};

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileNav();
    initBookingFormLivePreview();
    updateFooterYear();
});

/* --- Header Scroll Effect --- */
function initHeaderScroll() {
    const header = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* --- Mobile Navigation --- */
function initMobileNav() {
    const toggleBtn = document.getElementById('mobile-toggle');
    const nav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (toggleBtn && nav) {
        toggleBtn.addEventListener('click', () => {
            nav.classList.toggle('open');
            const isOpen = nav.classList.contains('open');
            toggleBtn.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                toggleBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }
}

/* --- FAQ Accordion --- */
function toggleFaq(button) {
    const faqItem = button.parentElement;
    const answer = button.nextElementSibling;
    const isActive = faqItem.classList.contains('active');

    // Fechar outros itens abertos
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        const ans = item.querySelector('.faq-answer');
        if (ans) ans.style.maxHeight = null;
    });

    // Alternar o atual
    if (!isActive) {
        faqItem.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
    }
}

/* --- Seleção Rápida de Modalidade --- */
function selecionarModalidade(modalidadeNome) {
    const modalitySelect = document.getElementById('client-modality');
    const bookingSection = document.getElementById('agendamento');

    if (modalitySelect) {
        // Encontrar a opção correspondente
        for (let i = 0; i < modalitySelect.options.length; i++) {
            if (modalitySelect.options[i].text.includes(modalidadeNome) || modalitySelect.options[i].value.includes(modalidadeNome)) {
                modalitySelect.selectedIndex = i;
                break;
            }
        }
        atualizarPreviewMensagem();
    }

    if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
}

/* --- Pré-visualização Dinâmica da Mensagem de WhatsApp --- */
function initBookingFormLivePreview() {
    const nameInput = document.getElementById('client-name');
    const modalitySelect = document.getElementById('client-modality');
    const shiftSelect = document.getElementById('client-shift');
    const goalSelect = document.getElementById('client-goal');
    const notesInput = document.getElementById('client-notes');

    const inputs = [nameInput, modalitySelect, shiftSelect, goalSelect, notesInput];
    inputs.forEach(input => {
        if (input) {
            input.addEventListener('input', atualizarPreviewMensagem);
            input.addEventListener('change', atualizarPreviewMensagem);
        }
    });

    atualizarPreviewMensagem();
}

function gerarTextoMensagem() {
    const nome = document.getElementById('client-name')?.value.trim() || '[Seu Nome]';
    const modalidade = document.getElementById('client-modality')?.value || 'Mat Pilates / Funcional';
    const turno = document.getElementById('client-shift')?.value || 'Manhã';
    const meta = document.getElementById('client-goal')?.value || 'Saúde & Movimento';
    const observacoes = document.getElementById('client-notes')?.value.trim();

    let texto = `Olá, equipe do HomeStudio! 👋\n\n`;
    texto += `Gostaria de agendar uma aula experimental!\n`;
    texto += `👤 *Nome:* ${nome}\n`;
    texto += `🏋️ *Modalidade de Interesse:* ${modalidade}\n`;
    texto += `🎯 *Objetivo:* ${meta}\n`;
    texto += `⏰ *Turno Preferido:* ${turno}\n`;
    
    if (observacoes) {
        texto += `📝 *Observação/Restrição:* ${observacoes}\n`;
    }
    
    texto += `\nVi através do site e perfil do Instagram (@home_studio_2025). Como podemos confirmar o horário?`;
    return texto;
}

function atualizarPreviewMensagem() {
    const previewEl = document.getElementById('preview-text');
    if (previewEl) {
        const texto = gerarTextoMensagem();
        previewEl.innerText = texto;
    }
}

/* --- Envio para o WhatsApp --- */
function enviarAgendamentoWhatsApp() {
    const textoMensagem = gerarTextoMensagem();
    const encodedText = encodeURIComponent(textoMensagem);
    
    // Abre a API do WhatsApp
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${STUDIO_CONFIG.whatsappPhone}&text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
}

/* --- Calculadora de IMC & Recomendador de Modalidade --- */
function calcularIMC() {
    const peso = parseFloat(document.getElementById('calc-peso')?.value);
    const alturaCm = parseFloat(document.getElementById('calc-altura')?.value);
    const objetivo = document.getElementById('calc-objetivo-principal')?.value;

    if (!peso || !alturaCm || !objetivo) {
        alert('Por favor, preencha todos os campos da calculadora.');
        return;
    }

    const alturaMetros = alturaCm / 100;
    const imc = (peso / (alturaMetros * alturaMetros)).toFixed(1);

    let classificacao = '';
    let corClassificacao = '#10b981';

    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
        corClassificacao = '#f59e0b';
    } else if (imc >= 18.5 && imc < 25) {
        classificacao = 'Peso ideal / Saudável';
        corClassificacao = '#10b981';
    } else if (imc >= 25 && imc < 30) {
        classificacao = 'Sobrepeso leve';
        corClassificacao = '#f59e0b';
    } else {
        classificacao = 'Obesidade / Requer Atenção';
        corClassificacao = '#ef4444';
    }

    // Definir recomendação de modalidade de acordo com o objetivo selecionado
    let modalidadeRec = 'Mat Pilates & Treinos Funcionais';
    let detalheRec = 'Foco em equilíbrio muscular, estabilidade do core e evolução gradual.';

    if (objetivo.includes('TAF')) {
        modalidadeRec = 'Preparatório TAF Específico';
        detalheRec = 'Treinamento focado em barra fixa, corrida de resistência e abdominais cronometrados para aprovação no edital.';
    } else if (objetivo.includes('Lesão') || objetivo.includes('Postura')) {
        modalidadeRec = 'Mat Pilates & Treino Pós-Lesão';
        detalheRec = 'Fortalecimento seguro e biomecânica precisa para alívio de dores nas costas/articulações e descompressão.';
    } else if (objetivo.includes('Definição') || objetivo.includes('Tonificação')) {
        modalidadeRec = 'GAP + Treinos Funcionais';
        detalheRec = 'Alta ativação para pernas, glúteos e abdômen, acelerando o tônus e a firmeza muscular.';
    } else if (objetivo.includes('Emagrecimento') || objetivo.includes('Condicionamento')) {
        modalidadeRec = 'Treinos Funcionais + GAP';
        detalheRec = 'Estímulo metabólico integrado para ganho de resistência cardiorrespiratória e queima calórica.';
    }

    // Atualizar UI dos Resultados
    const placeholder = document.getElementById('result-placeholder');
    const resultCard = document.getElementById('result-card');
    const imcValor = document.getElementById('imc-valor');
    const imcClassif = document.getElementById('imc-classificacao');
    const recMod = document.getElementById('rec-modalidade');
    const recDet = document.getElementById('rec-detalhe');

    if (placeholder && resultCard) {
        placeholder.style.display = 'none';
        resultCard.classList.remove('hidden');

        imcValor.innerText = imc;
        imcClassif.innerText = classificacao;
        imcClassif.style.backgroundColor = corClassificacao;
        recMod.innerText = modalidadeRec;
        recDet.innerText = detalheRec;

        // Salvar última recomendação para preencher o formulário caso o usuário clique
        resultCard.dataset.modalidadeRec = modalidadeRec;
    }
}

function aplicarRecomendacao() {
    const resultCard = document.getElementById('result-card');
    const modalidade = resultCard?.dataset?.modalidadeRec || 'Mat Pilates';
    selecionarModalidade(modalidade);
}

/* --- Atualizar Ano do Rodapé --- */
function updateFooterYear() {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.innerText = new Date().getFullYear();
    }
}
