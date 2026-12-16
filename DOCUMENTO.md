# Mini documento — Sistema de Controle de Estacionamento

## 1. Objetivo

O sistema foi desenvolvido para automatizar a entrada e a saída de veículos em um estacionamento privado. A aplicação transforma as regras do exercício acadêmico em um painel simples, no qual o usuário registra um veículo, acompanha as vagas e conclui o atendimento com pagamento.

## 2. Funcionamento

Na entrada, o usuário informa a placa e o tipo do veículo. O sistema verifica se existem vagas e se a placa ainda não está cadastrada. Quando a operação é aprovada, o horário é registrado e uma vaga passa a aparecer como ocupada.

Na saída, o usuário informa a placa e escolhe uma forma de pagamento. O sistema localiza o veículo, calcula o tempo estacionado e aplica a regra de cobrança. O valor é de **R$ 10,00 até 1 hora**, com acréscimo de **R$ 5,00 por hora adicional**.

O exemplo de pagamento recusado está disponível no próprio seletor de pagamento. Nesse caso, a saída não é liberada e o veículo continua registrado no estacionamento. Com um pagamento aprovado, a vaga é liberada, a saída entra no histórico e o valor é adicionado à arrecadação do turno.

## 3. Entradas, decisões e saídas

| Etapa | Entrada | Decisão ou processamento | Saída do sistema |
| --- | --- | --- | --- |
| Entrada | Placa e tipo do veículo | Verificar vaga e duplicidade | Entrada registrada ou mensagem de erro |
| Ocupação | Veículos registrados | Contar vagas ocupadas | Mapa e indicadores atualizados |
| Saída | Placa | Localizar veículo | Veículo encontrado ou não encontrado |
| Cobrança | Horário de entrada e saída | Calcular horas e valor | Total a pagar |
| Pagamento | Forma de pagamento | Aprovar ou recusar | Saída liberada ou pagamento não autorizado |

## 4. Tecnologias utilizadas

- HTML5 para a estrutura da tela.
- CSS3 para o layout responsivo e os estados visuais.
- JavaScript moderno para as regras, eventos e atualizações do painel.
- `localStorage` para manter os registros no navegador durante a demonstração.
- GitHub para armazenar e versionar o código-fonte.

## 5. Como executar

1. Abra o projeto no navegador pelo preview ou por um servidor local.
2. Na seção **Registrar veículo**, informe uma placa e selecione o tipo.
3. Para testar a saída, use a mesma placa no formulário **Finalizar atendimento**.
4. Escolha Pix, cartão ou dinheiro para liberar a saída.
5. Escolha **Simular pagamento recusado** para demonstrar o bloqueio do processo.

## 6. Conclusão

A aplicação atende aos requisitos do exercício ao reunir entrada de dados, verificações, decisões, cálculo automático, mensagens ao usuário e encerramento do processo. A interface também apresenta o estado do estacionamento em tempo real, o que facilita a demonstração em sala de aula.
