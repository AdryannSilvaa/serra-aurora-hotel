import { FOTOS as F } from './fotos.js';

// Acomodações fictícias. Diárias ilustrativas, com café da manhã incluso.
export const SUITES = [
  {
    slug: 'suite-mirante', ordem: 1, nome: 'Suíte Mirante', resumo: 'Janelas do chão ao teto voltadas para o vale.',
    area: 42, capacidade: 2, cama: 'King', diaria: 1290, recursos: ['vista', 'banheira', 'varanda'],
    fotos: [F.mirante, F.banheiraVista, F.cafe],
    descricao:
      'Acordar com o vale coberto de neblina é o ritual desta suíte. A banheira fica em frente à janela panorâmica e a varanda tem espreguiçadeiras para o fim de tarde.',
    comodidades: ['Cama king com enxoval de algodão egípcio', 'Banheira de imersão com vista', 'Varanda privativa', 'Café da manhã no quarto', 'Roupões e amenities artesanais', 'Wi-Fi e smart TV'],
  },
  {
    slug: 'suite-lareira', ordem: 2, nome: 'Suíte Lareira', resumo: 'Lareira a lenha e poltronas de couro para noites frias.',
    area: 38, capacidade: 2, cama: 'Queen', diaria: 1090, recursos: ['lareira'],
    fotos: [F.lareira, F.lareira2, F.classica2],
    descricao:
      'Pensada para o inverno da serra: lareira acesa no fim da tarde pela nossa equipe, mantas de lã e uma pequena biblioteca com vinhos da casa.',
    comodidades: ['Lareira a lenha com acendimento diário', 'Cama queen com aquecedor', 'Seleção de vinhos e chocolates', 'Café da manhã incluso', 'Ducha com aquecimento a gás', 'Wi-Fi'],
  },
  {
    slug: 'chale-do-bosque', ordem: 3, nome: 'Chalé do Bosque', resumo: 'Chalé isolado entre araucárias, com ofurô ao ar livre.',
    area: 65, capacidade: 4, cama: 'King + sofá-cama', diaria: 1890, recursos: ['lareira', 'ofuro', 'varanda'],
    fotos: [F.chale, F.chaleInterior, F.ofuroBosque],
    descricao:
      'O chalé mais reservado da propriedade, a cinco minutos a pé da sede. Sala com lareira, deck com ofurô aquecido e silêncio absoluto entre as araucárias.',
    comodidades: ['Ofurô aquecido no deck', 'Lareira e sala de estar', 'Cozinha compacta equipada', 'Até 4 hóspedes', 'Transfer de carrinho até a sede', 'Café da manhã servido no chalé'],
  },
  {
    slug: 'suite-classica', ordem: 4, nome: 'Suíte Clássica', resumo: 'Conforto essencial com o charme da casa principal.',
    area: 30, capacidade: 2, cama: 'Queen', diaria: 790, recursos: ['varanda'],
    fotos: [F.classica, F.classica2],
    descricao:
      'Na casa principal, perto do restaurante e do spa. Ideal para quem passa o dia explorando a serra e quer uma base aconchegante para voltar.',
    comodidades: ['Cama queen', 'Varanda com vista para o jardim', 'Café da manhã incluso', 'Acesso ao spa e à piscina', 'Wi-Fi e smart TV'],
  },
  {
    slug: 'suite-familia', ordem: 5, nome: 'Suíte Família', resumo: 'Dois ambientes para até quatro pessoas.',
    area: 55, capacidade: 4, cama: 'King + 2 solteiro', diaria: 1390, recursos: ['vista', 'varanda'],
    fotos: [F.familia, F.familia2],
    descricao:
      'Quarto do casal e ambiente separado para as crianças, com varanda voltada para o vale. Fica no térreo, perto da piscina e do playground.',
    comodidades: ['Dois ambientes', 'Até 4 hóspedes', 'Varanda com vista', 'Kit infantil e berço sob pedido', 'Café da manhã incluso', 'Wi-Fi e smart TV'],
  },
  {
    slug: 'master-spa', ordem: 6, nome: 'Master Spa', resumo: 'Nossa maior suíte, com sala de banho e lareira.',
    area: 70, capacidade: 2, cama: 'King', diaria: 2390, recursos: ['lareira', 'banheira', 'vista', 'varanda'],
    fotos: [F.master, F.masterBanheira, F.spa],
    descricao:
      'Sala de banho com banheira de pedra, lareira na sala de estar e varanda panorâmica. Inclui um ritual de massagem para o casal por estadia.',
    comodidades: ['Banheira de pedra', 'Lareira na sala de estar', 'Massagem para o casal inclusa', 'Varanda panorâmica', 'Minibar cortesia', 'Check-out estendido até 15h'],
  },
];

export const buscarSuite = (slug) => SUITES.find((s) => s.slug === slug);
