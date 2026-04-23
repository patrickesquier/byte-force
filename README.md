# Kanbanzera — Byte Force

Este é um sistema de Kanban simples e elegante, construído com React sem a necessidade de processos de build complexos. O projeto utiliza o Babel diretamente no navegador para compilar os arquivos JSX.

## 🚀 Como Executar o Projeto

Como este projeto carrega arquivos JSX locais via scripts, abrir o arquivo `kanbanzera.html` diretamente no navegador (usando `file://`) pode causar erros de CORS em alguns navegadores modernos.

A maneira recomendada de executar o projeto é através de um servidor web local.

### Opção 1: Usando um Servidor Local (Recomendado)

Se você tiver o Node.js ou o Python instalado, você pode iniciar um servidor rapidamente:

#### Usando Node.js (npx):
No diretório raiz do projeto, execute:
```bash
npx serve .
```

#### Usando Python:
No diretório raiz do projeto, execute:
```bash
python3 -m http.server
```

Após iniciar o servidor, abra o endereço indicado (geralmente `http://localhost:3000` ou `http://localhost:8000`) e clique em `kanbanzera.html`.

### Opção 2: Extensões de Editor
Se você estiver usando o **VS Code**, pode usar a extensão **Live Server**:
1. Clique com o botão direito em `kanbanzera.html`.
2. Selecione **"Open with Live Server"**.

## 🛠️ Tecnologias Utilizadas

- **React 18**: Biblioteca principal para a interface.
- **Babel Standalone**: Compilação de JSX em tempo de execução no navegador.
- **Vanilla CSS**: Estilização moderna com variáveis (tokens).
- **Google Fonts**: Fontes Instrument Serif, Fraunces, Geist e JetBrains Mono.

## 📁 Estrutura de Pastas

- `kanbanzera.html`: Ponto de entrada do aplicativo.
- `src/`: Contém os componentes React (`.jsx`) e arquivos de estilo (`.css`).
  - `app.jsx`: Componente principal e inicialização.
  - `data.jsx`: Gerenciamento de estado e dados.
  - `tokens.css`: Variáveis de design (cores, espaçamentos).
  - `app.css`: Estilos globais do aplicativo.
