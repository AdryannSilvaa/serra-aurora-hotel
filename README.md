# Serra Aurora · site de hotel boutique

[![deploy](https://github.com/AdryannSilvaa/serra-aurora-hotel/actions/workflows/deploy.yml/badge.svg)](https://github.com/AdryannSilvaa/serra-aurora-hotel/actions/workflows/deploy.yml)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green)

**[Ver o site no ar →](https://adryannsilvaa.github.io/serra-aurora-hotel/)**

Site de um hotel boutique **fictício** em Campos do Jordão, feito em React.
Visual claro em creme, verde floresta e latão, com tipografia Cormorant Garamond + Manrope e animações suaves.

![Página inicial](docs/home.png)

## Páginas

| Página | O que tem |
|---|---|
| **Início** | Hero em tela cheia com **barra de reserva** (datas e hóspedes), apresentação com números animados, suítes em destaque, "um dia no hotel", mosaico de experiências e chamada de inverno |
| **Suítes** | Filtro por recurso (lareira, banheira, vista, ofurô, varanda) e por capacidade, ordenação. Com datas escolhidas, cada card mostra o **total da estadia** |
| **Suíte** | Galeria, comodidades e **simulador de reserva**: noites de sexta e sábado com +20%, taxa de serviço, estadia mínima e capacidade. Envia o pedido pelo WhatsApp com a mensagem pronta |
| **Experiências** | Spa, restaurante, adega, trilhas, piscina e café, em layout alternado, com galeria e créditos das fotos |
| **Contato** | Formulário com validação que envia pelo WhatsApp, como chegar e mapa |

Datas, hóspedes e filtros ficam na URL (`#/suites?checkin=2027-01-15&checkout=2027-01-17&hospedes=2`), então o link pode ser compartilhado.

## Regras de reserva (`src/lib/reserva.js`)

- Noites contadas em UTC, para não errar por causa de fuso ou horário de verão
- Noite de fim de semana = a que começa na sexta ou no sábado, com acréscimo de 20%
- Taxa de serviço de 5% sobre as diárias
- Estadia mínima de 2 noites, entrada não pode ser no passado, respeita a capacidade da suíte
- Coberto por testes em `tests/reserva.test.js`

## Tecnologias

React 19, Vite, CSS puro (variáveis, grid, animações), react-icons, roteamento por hash escrito à mão,
animações com `IntersectionObserver`, testes com `node --test` e deploy no GitHub Pages pelo GitHub Actions.

Este é o segundo site da mesma base do [Aurum Imports](https://github.com/AdryannSilvaa/aurum-imports): o roteador, os hooks e
os componentes de animação são os mesmos. Muda o nicho, a identidade visual e as regras de negócio.

## Rodando

```bash
npm install
npm run dev      # http://localhost:5173
npm test
npm run build
```

Para adaptar a um hotel real: `src/data/hotel.js` (contato, horários, mapa), `src/data/suites.js` (acomodações e diárias)
e as variáveis no topo de `src/styles.css`.

## Créditos

Fotos do [Unsplash](https://unsplash.com) (licença gratuita); os autores estão na página Experiências e em `src/data/fotos.js`.
Hotel, preços e contatos são fictícios.

## Licença

[MIT](LICENSE)
