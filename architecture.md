# Arquitetura e direção visual

## Arquitetura

O projeto é uma aplicação web estática, sem servidor e sem banco de dados. O navegador mantém os veículos no pátio, o histórico e a arrecadação do turno em `localStorage`. A separação entre `src/parking.js` e `src/app.js` deixa as regras de negócio isoladas da atualização da interface.

A aplicação é servida com `python3 -m http.server` na porta 3000. O arquivo `public/manus-routes.json` registra a rota raiz para o preview e para a publicação.

## Direção visual: Painel Azul Institucional

- **Movimento:** painel administrativo contemporâneo, com referências de terminais operacionais e sinalização discreta.
- **Princípios:** leitura rápida, hierarquia objetiva, estados visuais claros e poucos elementos decorativos.
- **Filosofia de cor:** o azul marinho cria confiança e organiza a operação; o azul-claro marca informação; verde, âmbar e vermelho comunicam disponibilidade, atenção e bloqueio sem depender apenas de texto.
- **Layout:** barra lateral fixa para o contexto da operação e uma área principal que começa com o resumo do turno, passa pelos indicadores e termina nos fluxos de entrada e saída.
- **Elementos de assinatura:** marca com três barras, cartões com pequenos marcadores de etapa e mapa de vagas com estados disponíveis ou ocupados.
- **Interação:** cada ação retorna uma mensagem local e uma confirmação curta. A operação permanece visível depois de cada registro, sem troca de tela.
- **Animação:** transições curtas em foco, botões, barra de disponibilidade e vagas. Não há movimento contínuo que distraia do uso acadêmico.
- **Tipografia:** Inter para leitura e títulos; DM Mono para placas, etiquetas e dados operacionais.
- **Essência:** um painel acadêmico que transforma regras de estacionamento em uma operação visual fácil de demonstrar. Personalidade: direto, confiável e organizado.
- **Tom:** os textos são curtos e orientados à ação. Exemplos: “Registrar veículo” e “Pagamento aprovado. Saída liberada.”
- **Marca:** wordmark “Estaciona Fácil” acompanhado de um símbolo formado por três barras ascendentes, lembrando vagas e fluxo.
- **Cor proprietária:** azul institucional `#123B5D`.
