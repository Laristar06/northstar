# 05 — Design system e identidade visual

> Decisões D25–D28 e D44 (etapa 6 concluída). Prévia aprovada: [Northstar — Prévia visual](https://claude.ai/artifact/QJRAZHCEztkT7PUJhffzTT).

## 1. Conceito
Uma estrela-guia num céu noturno profundo, com um visual **sofisticado, tecnológico, minimalista e premium**. O céu faz parte da identidade, mas **a usabilidade vem primeiro**: nenhum elemento decorativo compete com os números.

## 2. Tema (D25)
O MVP tem **só tema escuro**, com **tokens semânticos** desde o início (nada de cor fixa nos componentes), para que um tema claro possa ser adicionado no futuro.

## 3. Tokens de cor

### Base (profundidade)
| Token | Valor | Uso |
|---|---|---|
| `bg` | `#080F20` Midnight | Fundo da aplicação |
| `surface` | `#111D35` Navy | Cards, painéis |
| `surface-raised` | `#24334D` Blue Slate | Bordas, divisórias, trilhos de barras, elevação |
| `nav-bg` | `#0C152A` | Barra de navegação inferior |
| `brand` | `#C0C7D2` Silver | Marca, ✦, destaques |
| `text` | `#E8ECF2` | Texto principal |
| `text-muted` | `#8B96A8` | Texto secundário, rótulos |
| `border-strong` ✅ D44 | `#64748E` | Borda de campos de formulário e controles (contraste ≥ 3:1 exigido pela WCAG 1.4.11) |

### Semânticos: a cor como sinal (D26)
| Token | Valor | Uso |
|---|---|---|
| `value-neutral` | `#C0C7D2` | Despesas comuns (sempre com "−") |
| `positive` | `#6FD4B4` | Receitas, sobras, progresso |
| `warning` | `#E8B86A` | Atenção: perto do limite, vence em breve, aguardando |
| `critical` | `#EF8A80` | Problema: atraso, estouro, saldo negativo |
| `interactive` | `#8AB4FF` | Botões, links, foco |
| `estimate` | `text-muted` + "~" | Valores previstos |

**Regras:**
- **A cor nunca aparece sozinha:** sempre há um sinal (+ − ~), ícone ou texto junto.
- **Despesa não é vermelha.** O vermelho (coral) significa só problema.
- **Contraste WCAG AA** — medido em 2026-11-25 (ver §3.1).
- **Gráficos** ✅ D47 *(validada com a skill de visualização e aprovada na prévia)*:
  - **Uma série** (barras de categoria, projeção): azul `interactive` `#8AB4FF`, sem legenda; estimativas tracejadas.
  - **Duas séries** (ex.: Contas × Caixinha): `series-1` `#5B97E3` e `series-2` `#7C54BE`, com legenda e rótulo direto. Validador (fundo `#111D35`): faixa de luminosidade, croma, daltonismo (ΔE 13,0), visão normal (ΔE 17,0) e contraste ≥ 3:1 — **todos passam**. Mais de duas séries: agrupar em "Outros" ou dividir em gráficos menores.
  - **Sequencial** (intensidade): `#C4D8FF → #8AB4FF → #5B84C6 → #3F64A0` (passa no teste ordinal).
  - Prata e azuis pastel da marca **não servem como séries** (pouca saturação: reprovam no teste de croma). Verde, âmbar e coral ficam **só para significado**.

### 3.1 Resultado do teste de contraste (WCAG 2.2)

Mínimos: texto normal **4,5:1** · texto grande e elementos gráficos **3:1**.

| Cor | sobre `bg` | sobre `surface` | sobre `surface-raised` | sobre `nav-bg` |
|---|---|---|---|---|
| `text` | 16,11 ✅ | 14,16 ✅ | 10,70 ✅ | 15,32 ✅ |
| `text-muted` | 6,39 ✅ | 5,62 ✅ | **4,24 ⚠️** | 6,08 ✅ |
| `brand` / `value-neutral` | 11,22 ✅ | 9,87 ✅ | 7,45 ✅ | 10,67 ✅ |
| `positive` | 10,69 ✅ | 9,39 ✅ | 7,10 ✅ | 10,16 ✅ |
| `warning` | 10,46 ✅ | 9,19 ✅ | 6,94 ✅ | 9,94 ✅ |
| `critical` | 7,84 ✅ | 6,89 ✅ | 5,20 ✅ | 7,45 ✅ |
| `interactive` | 9,14 ✅ | 8,04 ✅ | 6,07 ✅ | 8,69 ✅ |
| Gráfico `#5B7DB8` | 4,61 ✅ | 4,05 ✅ | 3,06 ✅ | 4,38 ✅ |
| Gráfico `#3A5A8C` | **2,75 ❌** | **2,41 ❌** | 1,82 ❌ | 2,61 ❌ |
| Borda `surface-raised` | 1,51 | 1,32 | — | 1,43 |

**Consequências ✅ D44:**
1. `text-muted` **não** é usado em texto pequeno sobre `surface-raised` (chips, trilhos). Ali, usar `text`.
2. `#3A5A8C` **sai da paleta de gráficos**; a paleta final é fechada na etapa 7 com a skill de visualização de dados.
3. A borda `surface-raised` é **só decorativa** (cards). Campos de formulário e controles usam o novo token `border-strong` `#64748E` (3,54 sobre `surface`, 4,03 sobre `bg`).
4. Barras de progresso: a informação está no preenchimento (cores de sinal ≥ 6,9 sobre o trilho), então o trilho pode continuar `surface-raised`.

## 4. Tipografia (D27) ✅
| Papel | Fonte | Observações |
|---|---|---|
| Display: número principal e títulos de seção | **Instrument Serif** | Nunca em listas, tabelas ou valores pequenos |
| Interface, corpo e valores | **Inter** | `font-variant-numeric: tabular-nums` em todo valor monetário |

Escala ✅ D44: número principal de 64 px (celular) / 72 px (computador) · títulos de seção de 24 px · corpo de 14–15 px · rótulos de 12–13 px.

## 5. Elementos celestes (D28) ✅
| Elemento | Onde | Onde nunca |
|---|---|---|
| Campo de estrelas (pontos prateados estáticos, opacidade de 0,3–0,6) | **Topo e laterais em toda a tela**, com densidade aumentada após a prévia | Atrás de números e textos, dentro de cards |
| Estrela de quatro pontas ✦ | Logo, favicon, botão de lançamento, carregamento, marcador do "agora" na projeção | Como decoração repetida |
| Constelação | Telas vazias, login, conclusão do fechamento do ciclo | Telas de trabalho |
| Linhas de mapa celeste | Só atrás do gráfico de projeção | Outros gráficos |
| Brilho (glow) | Foco de teclado, ✦ de lançamento, número principal | Bordas de cards e botões comuns |
| Animação | ✦ no carregamento, transições abaixo de 200 ms, um brilho ao fechar o ciclo | Estrelas piscando, parallax, movimento contínuo |

- Com `prefers-reduced-motion`, todas as animações decorativas são desligadas.
- **Teste do borrão:** com a tela desfocada, os números continuam sendo o que mais se destaca.

**Forma da ✦ (SVG, viewBox 24):** `M12 0C12.8 7.2 16.8 11.2 24 12C16.8 12.8 12.8 16.8 12 24C11.2 16.8 7.2 12.8 0 12C7.2 11.2 11.2 7.2 12 0Z`

## 6. Componentes e espaçamento ✅ D44
- **Raio:** cards de 16 px, botões de 12 px, chips de 999 px.
- **Espaçamento:** escala de 4 px (4, 8, 12, 16, 20, 24, 32, 48).
- **Cards:** `surface` com borda de 1 px `surface-raised`, sem sombra.
- **Alvos de toque** de no mínimo 44 px. Foco visível com `interactive`.
- **Ícones:** traço fino (1,6 px), estilo linear minimalista.
- **Barras de progresso:** trilho `surface-raised`, preenchimento com a cor de sinal.
