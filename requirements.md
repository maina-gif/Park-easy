# Requisitos do sistema

## Contexto

A atividade implementa o Exercício 4 do enunciado “Sistema de Controle de Estacionamento”. O objetivo é demonstrar entradas e saídas de dados, decisões, cálculos, processamentos automáticos, mensagens do sistema e encerramento do processo.

## Requisitos funcionais

1. O sistema deve permitir informar a placa e o tipo do veículo.
2. O sistema deve verificar a disponibilidade de vagas antes de registrar uma entrada.
3. Quando não houver vaga, deve informar “Estacionamento lotado.” e bloquear o registro.
4. O sistema deve registrar o horário de entrada e apresentar o mapa de ocupação.
5. O sistema deve localizar o veículo pela placa para iniciar a saída.
6. O sistema deve calcular o tempo estacionado e o valor total.
7. A cobrança deve ser de R$ 10,00 até 1 hora e R$ 5,00 por hora adicional.
8. O sistema deve permitir escolher Pix, cartão ou dinheiro.
9. Quando o pagamento for recusado, deve informar “Pagamento não autorizado.” e manter o veículo no pátio.
10. Quando o pagamento for aprovado, deve liberar a saída, liberar a vaga, registrar a arrecadação e mostrar “Saída liberada.”.
11. Os dados da sessão devem permanecer disponíveis após atualizar a página, usando o armazenamento local do navegador.

## Critérios de aceitação

- Registrar um veículo válido reduz as vagas disponíveis e adiciona uma entrada ao histórico.
- Registrar a mesma placa novamente exibe uma mensagem de erro sem criar duplicidade.
- Tentar sair com placa inexistente exibe uma mensagem de veículo não encontrado.
- Selecionar a opção de pagamento recusado mantém o veículo no mapa.
- Finalizar uma saída aprovada remove o veículo, calcula o preço e soma o valor ao turno.
- A interface é responsiva e pode ser usada em telas menores.
