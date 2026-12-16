# Estaciona Fácil

Sistema acadêmico de controle de estacionamento desenvolvido a partir do Exercício 4 do enunciado `SistemasdoDia-a-Dia2.pdf`.

## O que está implementado

- Registro de entrada com placa e tipo de veículo.
- Controle visual de 20 vagas.
- Bloqueio quando o estacionamento está lotado.
- Localização por placa para a saída.
- Cálculo de R$ 10,00 até 1 hora e R$ 5,00 por hora adicional.
- Pagamento aprovado ou simulação de pagamento recusado.
- Histórico de movimentações e arrecadação do turno.
- Persistência local no navegador.

## Execução local

```bash
python3 -m http.server 3000 --bind 0.0.0.0
```

Depois, abra `http://localhost:3000`.

## Documentação

Consulte [`DOCUMENTO.md`](./DOCUMENTO.md) para entender o objetivo, o fluxo, as regras e os critérios da atividade.
