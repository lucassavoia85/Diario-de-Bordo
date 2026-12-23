const KEY_ENTRADAS = 'diario_entrada_bordo';
let entradas = [];

function salvarEntradas(lista) {
    localStorage.setItem(KEY_ENTRADAS, JSON.stringify(lista));
}

function carregarEntradas() {
    const dadosSalvos = localStorage.getItem(KEY_ENTRADAS);
    if (!dadosSalvos) return[];

    try {
        return JSON.parse(dadosSalvos);
    } catch {
        return [];
    }
}

const formEntrada = document.getElementById('form-entrada');
const listaEntradas = document.getElementById('lista-entradas');
const tituloEntradas = document.getElementById('titulo');
const dataEntradas = document.getElementById('data');
const descricaoEntradas = document.getElementById('descricao');
const vaziaEntradas = document.getElementById('estado-vazio');
const btnEntradas = document.getElementById('btn-instalar');

function renderizarEntradas() {
    listaEntradas.textContent = '';
    vaziaEntradas.hidden = entradas.length > 0;

    entradas.forEach((entrada) => {
        const li = document.createElement('li');

        const conteudo = document.createElement('div');
        const titulo = document.createElement('h3');
        const data = document.createElement('small');
        const descricao = document.createElement('p');

        titulo.textContent = entrada.titulo;
        data.textContent = entrada.data;
        descricao.textContent = entrada.descricao;

        conteudo.append(titulo, data, descricao);

        const botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'btn-remover';
        botao.textContent = 'Remover';
        botao.dataset.id = entrada.id;

        li.append(conteudo, botao);
        listaEntradas.append(li);
    });
}

formEntrada.addEventListener('submit', (event) => {
    event.preventDefault();
    const titulo = tituloEntradas.value.trim();
    const data = dataEntradas.value.trim();
    const descricao = descricaoEntradas.value.trim();

    if(!titulo || !data || !descricao) {
        return;
    }
    const novaEntrada = {
        id:crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        titulo,
        data,
        descricao
    };

    entradas.unshift(novaEntrada);
    salvarEntradas(entradas);
    renderizarEntradas();
    formEntrada.reset();
});

listaEntradas.addEventListener('click', (event) => {
    const botaoRemover = event.target.closest('.btn-remover');
    if (!botaoRemover) {
        return;
    }

    const idAlvo = botaoRemover.dataset.id;
    entradas = entradas.filter((entrada => String(entrada.id) !== idAlvo));

    salvarEntradas(entradas);
    renderizarEntradas();
});


let eventoInstalacao = null;

if ( btnEntradas ) {
    btnEntradas.hidden = true;
}
window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    eventoInstalacao = event;
    if (btnEntradas) {
        btnEntradas.hidden = false;
    }
    
});

if (btnEntradas) {
    btnEntradas.addEventListener('click', async () => {
        if (!eventoInstalacao) {
            return;
        }
        eventoInstalacao.prompt();
        await eventoInstalacao.userChoice;
        eventoInstalacao = null;
        btnEntradas.hidden = true;
    });
}

window.addEventListener('appinstalled', () => {
    eventoInstalacao = null;
    if (btnEntradas) {
        btnEntradas.hidden = true;
    }
    });

entradas = carregarEntradas();
renderizarEntradas();

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js').catch((erro) => {
            console.error('Erro ao registrar o Service Worker:', erro);
        });
    });
}