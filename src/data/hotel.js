import { FOTOS as F } from './fotos.js';

// Dados do hotel fictício. Troque aqui para adaptar a um cliente real.
export const HOTEL = {
  nome: 'Serra Aurora',
  tipo: 'Hotel Boutique',
  local: 'Campos do Jordão · SP',
  whatsapp: '+55 12 99999-0000', // número de exemplo
  telefone: '(12) 99999-0000',
  email: 'reservas@serraaurora.com.br',
  endereco: 'Estrada do Horto Florestal, km 4',
  cidade: 'Campos do Jordão - SP',
  checkin: '14h',
  checkout: '12h',
  mapa: 'https://www.google.com/maps?q=Horto+Florestal,+Campos+do+Jord%C3%A3o&output=embed',
  instagram: 'https://instagram.com',
};

export const EXPERIENCIAS = [
  { id: 'spa', titulo: 'Spa Aurora', texto: 'Massagens com óleos de ervas da serra, sauna seca e piscina aquecida coberta.', foto: F.spa, detalhe: 'Diariamente, 9h às 21h' },
  { id: 'gastronomia', titulo: 'Restaurante Lume', texto: 'Menu de estação com trutas, pinhão e cogumelos de produtores locais.', foto: F.prato, detalhe: 'Jantar de terça a domingo' },
  { id: 'adega', titulo: 'Adega e degustação', texto: 'Mais de 300 rótulos e degustações guiadas às sextas e sábados.', foto: F.adega, detalhe: 'Sex e sáb, 19h' },
  { id: 'trilhas', titulo: 'Trilhas guiadas', texto: 'Caminhadas pela mata de araucárias até mirantes e cachoeiras.', foto: F.trilha, detalhe: 'Saídas às 8h' },
  { id: 'piscina', titulo: 'Piscina com vista', texto: 'Borda infinita voltada para o vale, aquecida o ano todo.', foto: F.piscina, detalhe: 'Diariamente, 8h às 20h' },
  { id: 'cafe', titulo: 'Café da manhã', texto: 'Pães de fermentação natural, geleias da casa e frutas da estação.', foto: F.cafe, detalhe: 'Incluso em todas as diárias' },
];
