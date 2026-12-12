# Kart Cup 2026 — Layout do site

> **Nota:** documento reconstruído a partir de `00_inputs/IMPLEMENTATION_PLAN.md`, porque o
> original (`3.md`) não estava disponível. A numeração de secções (3A–3E) segue as referências
> desse plano.

## 1. Visão geral

Página única (one-page), estática, em português europeu (pt-PT). O estilo é desportivo e
inspirado em telemetria, em modo escuro, profissional e sem exageros.

## 2. Identidade visual

- Fundo `#0d1117`; superfícies ligeiramente mais claras; texto principal claro e texto
  secundário atenuado.
- Cores de destaque: amarelo de corrida, azul e verde, tiradas do logótipo da Trillian:
  azul `#0f4174`, amarelo `#e9be00`, verde `#19833c`, anel `#82b07a`.
- Cada piloto tem uma cor própria (avatar com iniciais, ou fotografia circular com anel nessa cor),
  que nunca é o único indicador de
  significado.
- Motivos de corrida subtis: divisória em xadrez e linhas de velocidade, desativados quando o
  utilizador prefere movimento reduzido.
- Tipografia: uma fonte condensada para títulos e uma fonte com algarismos tabulares para tempos
  e pontos.

## 3. Estrutura da página

### Barra de navegação (fixa no topo)

- À esquerda, "Kart Cup 2026" com ícone de troféu.
- Âncoras: **Classificação**, **Patrocinador**, **Resultados**, **Calendário**, **Pilotos**,
  **Regulamento**.
- Em mobile, as âncoras ficam num menu acessível que abre e fecha.
- A secção visível no ecrã fica destacada na navegação.

### Banner do próximo GP (primeira secção)

- Número do GP, circuito, localização, tipo e data (ou mês, ou "Data a anunciar").
- "Grelha de partida (invertida)": classificação geral invertida (o líder sai em último), a
  partir do GP2; oculta antes do primeiro GP.
- Botão "Ver no calendário".

### 3A. Hero / Patrocinador (removido)

- Já não existe hero: a seguir ao banner do próximo GP vem logo a Classificação Geral. O
  patrocinador aparece na secção própria, a seguir à classificação.
- Quando não há próximo GP (fim da temporada), o título "Classificação Geral" passa a ser o `h1`.

### 3B. Classificação Geral

- Cabeçalho com ícone de bandeira xadrez, título "Classificação Geral" e indicação "N Pilotos" (calculado a partir de `src/data/pilots.json`; hoje 7).
- Em ecrãs ≥ 768px, tabela com as colunas Pos, Piloto (avatar colorido + nome), Pontos Totais, Pts média (tempo
  médio), Pts volta (melhor volta) e GP1 a GP7.
- Cada célula de GP mostra os pontos desse GP e a decomposição "média + volta" (ex.: "10 + 2"):
  - "—" para GP ainda não realizado;
  - "F" (falta) com estilo distinto;
  - marcador "VR" quando o piloto fez a volta mais rápida do GP.
- O líder tem o badge "Líder" e o total em amarelo. Antes do primeiro GP aparece
  "A temporada ainda não começou".
- Nota de rodapé com as duas tabelas de pontos (hoje tempo médio 14/12/10/8/6/4/2 + melhor volta 7/6/5/4/3/2/1).
- Em mobile (< 768px), em vez da tabela, uma lista compacta: posição, avatar, nome, total e
  "média X · volta Y". Tocar num piloto expande os pontos por GP (mesma decomposição, VR e falta);
  os GP por realizar aparecem resumidos numa linha. Sem deslocamento horizontal.
- Painel recolhível "Critérios de desempate".

### Patrocinador

- Bloco compacto (`#patrocinador`), logo a seguir à Classificação Geral, com o logótipo da
  Trillian, uma descrição curta e os botões **"Obter no Google Play"** (verde) e
  **"Visitar Website"** (secundário).

### 3C. Calendário

- Grelha de 7 cartões, um por GP: número do GP, badge Indoor/Outdoor (cor e ícone distintos),
  circuito, localização, estado (Próximo GP / Agendado / Concluído) e data, se existir.
- Nos GP concluídos, o cartão expande para mostrar o pódio, os tempos médios, as melhores voltas,
  os pontos (média + volta), o autor da VR e a ligação para a folha de tempos, se existir.

### 3D. Pilotos

- Um cartão por piloto (hoje 7): avatar circular (iniciais na cor do piloto ou fotografia), nome,
  número (#1–#N) e estatísticas
  (pontos, vitórias, VR, faltas).
- Grelha de 2 colunas em mobile/tablet e de 3 colunas em ecrãs grandes.

### 3E. Regulamento

- Caixa de resumo com a tabela de pontos por posição: tempo médio 2×N…2 e melhor volta N…1 com
  N pilotos (hoje 14/12/10/8/6/4/2 e 7/6/5/4/3/2/1); falta = 0.
- Acordeão com o regulamento completo: formato, grelha de partida, faltas, desempates, conduta e transparência (ver
  `docs/rules.md`).

### Rodapé

- Copyright, ligações rápidas, logótipo pequeno da Trillian e o texto "Com o apoio técnico da
  Trillian Driving Coach", com ligação para o website da app.

## 4. Ligações do patrocinador

- Website da app: https://emidiofaria.github.io/Trillian-website/
- Play Store: https://play.google.com/store/apps/details?id=io.github.emidiofaria.trillian
