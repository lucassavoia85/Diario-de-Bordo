# Diário de Bordo (PWA)

Aplicação web progressiva (**PWA**) de registro de atividades diárias desenvolvida sem frameworks, utilizando apenas **HTML, CSS e JavaScript**, com persistência local via `localStorage`, suporte a uso offline e instalação na tela inicial.

## Funcionalidades

- **CRUD simples:** criar, listar e remover entradas com título, data e descrição.
- **Persistência local:** os dados ficam salvos no `localStorage` (`diario_entrada_bordo`), permanecendo após recarregar a página ou sem conexão.
- **Instalação como PWA:** configurado com `manifest.json` e evento `beforeinstallprompt` (botão **Instalar**).
- **Uso offline:** `service-worker.js` com cache dos arquivos estáticos (estratégia *cache-first*).
- **Interface responsiva:** adaptada para dispositivos móveis e desktop.

## Estrutura de Arquivos

```text
.
├── index.html
├── style.css
├── script.js
├── manifest.json
├── service-worker.js
└── assets/
    └── icons/
        ├── icon-192x192.png
        └── icon-512x512.png