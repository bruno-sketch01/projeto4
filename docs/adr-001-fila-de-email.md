# ADR 001 — Fila de E-mails

## Contexto

O envio de e-mails era realizado diretamente pela API, aumentando o tempo de resposta e podendo causar falhas nos pedidos.

## Decisão

Utilizar uma fila Redis com `LPUSH` e `BRPOP`. A API publica os pedidos e um worker separado realiza o envio dos e-mails. A lista foi escolhida em vez de Pub/Sub porque mantém os pedidos na fila enquanto o worker estiver parado.

## Consequências

O processamento dos pedidos não precisa aguardar o envio dos e-mails. Entretanto, o sistema passa a depender do Redis e de um worker, aumentando a complexidade da infraestrutura.