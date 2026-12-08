# Mesa de Casa

Sistema de pedidos em três aplicações React independentes. O cliente consulta os pratos, adiciona porções e acompanha quantidades e total em reais. A seleção dura enquanto a página estiver aberta.

## Rodar no Windows, Linux ou macOS

Com Node.js 22 ou 24 e npm, abra um terminal na pasta que contém este README e o package-lock.json. Execute:

```sh
npm ci
npm run dev
```

Acesse **http://localhost:3000**. Na primeira abertura, aguarde a compilação dos três projetos. Para encerrar, pressione Ctrl+C.

| Aplicação | Porta | Responsabilidade | Comando individual na raiz |
|---|---:|---|---|
| Container | 3000 | Compõe a tela usando React.lazy e Suspense | npm run dev -w container |
| Cardápio | 3001 | Expõe Cardapio, lista pratos e emite a seleção | npm run dev -w cardapio |
| Pedido | 3002 | Expõe Pedido, agrupa porções e calcula o total | npm run dev -w pedido |

Para rodar individualmente, abra um terminal por comando. Para usar o container integrado, mantenha os dois micros ativos. Para compilar cada aplicação, use `npm run build -w cardapio`, `npm run build -w pedido` e `npm run build -w container`. Depois, em três terminais, troque `dev` por `start` nos comandos da tabela.

## Arquitetura

Cada diretório em `apps/` tem package.json, pages/ e next.config.js próprios. Os componentes expostos ficam em components/ nos remotos. A configuração em shared/config.cjs usa NextFederationPlugin com Webpack 5 local. Os scripts definem NEXT_PRIVATE_LOCAL_WEBPACK via cross-env para funcionar no PowerShell. O lockfile fixa a árvore instalada. O projeto usa Next 14 e Pages Router.

No navegador, o container busca o remoteEntry.js de cada micro em /_next/static/chunks/. Importa cardapio/Cardapio e pedido/Pedido após a montagem. Uma fronteira Suspense cobre ambos, de modo que a seleção só aparece quando as duas partes estão carregadas. CARDAPIO_URL e PEDIDO_URL permitem configurar origens alternativas antes de compilar ou iniciar o desenvolvimento.

## Comunicação e teste

O clique no Cardápio dispara um CustomEvent chamado mesa:adicionar-prato em window. O campo detail contém id, name, description e cents (preço unitário inteiro em centavos). O Pedido assina esse evento, valida os campos utilizados e atualiza seu próprio estado. Ao desmontar, remove o listener. O container não calcula preços nem armazena o pedido. O nome do evento e a formatação monetária ficam em shared/contract.js.

1. Em localhost:3001, adicione um prato e confira a confirmação abaixo da lista.
2. Em localhost:3002, confira o estado vazio. Para simular o Cardápio isoladamente, execute no console do navegador:
   ```js
   window.dispatchEvent(new CustomEvent('mesa:adicionar-prato', {
     detail: { id: 'teste', name: 'Prato de teste', cents: 1000 }
   }))
   ```
   O Pedido deve mostrar uma unidade e R$ 10,00. Eventos de window ficam restritos à aba atual.
3. Em localhost:3000, adicione dois risotos e uma moqueca. Confira duas linhas e total de R$ 122,00.
4. Reduza a largura para 390 px. O pedido passa para baixo do cardápio e os botões continuam acessíveis.

## Publicar o exercício no GitHub

Extraia o pacote em uma pasta própria e abra o terminal nessa pasta. Se você usa GitHub CLI e já fez login com `gh auth login`, os comandos abaixo criam um repositório público novo com o projeto:

```powershell
git init -b main
git add .
git commit -m "Implementa sistema de pedidos com Module Federation"
gh repo create pedidos-microfrontends --public --source=. --remote=origin --push
```

Use a URL que o GitHub devolver para entregar a atividade. Se preferir GitHub Desktop, importe o diretório como repositório local e use **Publish repository**, desmarcando a opção de repositório privado.
