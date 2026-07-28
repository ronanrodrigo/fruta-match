# fruta.match

Protótipo estático para validar uma ideia de descoberta de frutas: uma fruta por vez, interação inspirada no Tinder e registro rápido de nota de 1 a 3.

## Rodar localmente

Abra `index.html` no navegador ou sirva a pasta com qualquer servidor estático:

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000`.

## Funcionalidades

* Busca frutas em `https://www.fruityvice.com/api/fruit/all`.
* Usa uma lista local de 30 frutas quando a API não responde ou quando o ambiente bloqueia a requisição.
* Arraste para a esquerda para pular e para a direita para marcar que já provou.
* Ao marcar como provada, escolha: 1 — não gostei; 2 — foi ok; 3 — gostei.
* Salva o histórico no `localStorage` do navegador.
* Mostra progresso, resumo e histórico em um drawer lateral.
* Interface responsiva, sem dependências de build.

## Referências de construção

A estrutura privilegia um fluxo simples, conteúdo em primeiro plano, feedback imediato e uma interface visual de baixa distração. A ideia foi inspirada pela consulta às notas públicas do autor em [ronanrodrigo.dev/notes](https://ronanrodrigo.dev/notes/tags/), especialmente os princípios de interfaces web leves, automação progressiva e separação entre dados e apresentação.

## Deploy

O projeto pode ser publicado diretamente no GitHub Pages como site estático. A API da Fruityvice é acessada no cliente; o fallback local mantém o protótipo utilizável mesmo sem ela.
