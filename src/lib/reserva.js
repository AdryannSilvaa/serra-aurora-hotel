// Regras de hospedagem: funções puras, testadas com `node --test`.

export const TAXA_SERVICO = 0.05; // 5% sobre as diárias
export const ACRESCIMO_FIM_DE_SEMANA = 0.2; // noites de sexta e sábado custam 20% a mais
export const MINIMO_NOITES = 2;
export const RECURSOS = [
  { id: 'lareira', rotulo: 'Lareira' },
  { id: 'banheira', rotulo: 'Banheira' },
  { id: 'vista', rotulo: 'Vista para o vale' },
  { id: 'ofuro', rotulo: 'Ofurô privativo' },
  { id: 'varanda', rotulo: 'Varanda' },
];

const DIA_MS = 86_400_000;

/** "2026-12-18" → Date em UTC (evita erro de fuso ao contar noites). */
export function lerData(texto) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto ?? '')) return null;
  const [a, m, d] = texto.split('-').map(Number);
  const data = new Date(Date.UTC(a, m - 1, d));
  return data.getUTCMonth() === m - 1 && data.getUTCDate() === d ? data : null;
}

export function dataIso(data) {
  return data.toISOString().slice(0, 10);
}

export function somarDias(texto, dias) {
  const d = lerData(texto);
  return d ? dataIso(new Date(d.getTime() + dias * DIA_MS)) : '';
}

/** Lista as noites (datas de entrada de cada pernoite) entre check-in e check-out. */
export function listarNoites(checkin, checkout) {
  const ini = lerData(checkin);
  const fim = lerData(checkout);
  if (!ini || !fim || fim <= ini) return [];
  const noites = [];
  for (let t = ini.getTime(); t < fim.getTime(); t += DIA_MS) noites.push(new Date(t));
  return noites;
}

/**
 * Calcula a reserva. Devolve { erros, noites, noitesFimDeSemana, subtotal, taxaServico, total }.
 * Noite de fim de semana = noite que começa na sexta (5) ou no sábado (6).
 */
export function calcularReserva({ diaria, checkin, checkout, hospedes, capacidade, hoje }) {
  const erros = [];
  const ini = lerData(checkin);
  const fim = lerData(checkout);
  const dataHoje = lerData(hoje);

  if (!ini || !fim) erros.push('Escolha as datas de entrada e saída.');
  else if (fim <= ini) erros.push('A saída precisa ser depois da entrada.');
  if (ini && dataHoje && ini < dataHoje) erros.push('A entrada não pode ser no passado.');
  if (!Number.isInteger(hospedes) || hospedes < 1) erros.push('Informe ao menos 1 hóspede.');
  else if (hospedes > capacidade) erros.push(`Esta acomodação recebe até ${capacidade} hóspedes.`);

  const lista = erros.length ? [] : listarNoites(checkin, checkout);
  if (!erros.length && lista.length < MINIMO_NOITES) erros.push(`Estadia mínima de ${MINIMO_NOITES} noites.`);

  const noitesFimDeSemana = lista.filter((d) => [5, 6].includes(d.getUTCDay())).length;
  const noites = lista.length;
  const subtotal = erros.length
    ? 0
    : Math.round(diaria * (noites - noitesFimDeSemana) + diaria * (1 + ACRESCIMO_FIM_DE_SEMANA) * noitesFimDeSemana);
  const taxaServico = Math.round(subtotal * TAXA_SERVICO);

  return {
    erros,
    noites: erros.length ? 0 : noites,
    noitesFimDeSemana: erros.length ? 0 : noitesFimDeSemana,
    subtotal,
    taxaServico,
    total: subtotal + taxaServico,
  };
}

export function filtrarSuites(suites, { hospedes = 0, recurso = '', ordem = 'destaque' } = {}) {
  const lista = suites.filter((s) => (!hospedes || s.capacidade >= hospedes) && (!recurso || s.recursos.includes(recurso)));
  const comparar = {
    'preco-asc': (a, b) => a.diaria - b.diaria,
    'preco-desc': (a, b) => b.diaria - a.diaria,
    'area-desc': (a, b) => b.area - a.area,
    destaque: (a, b) => a.ordem - b.ordem,
  };
  return [...lista].sort(comparar[ordem] ?? comparar.destaque);
}

export const formatarReal = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

export function formatarData(texto) {
  const d = lerData(texto);
  return d ? d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', timeZone: 'UTC' }).replace('.', '') : '';
}

export function linkWhatsApp(numero, mensagem) {
  return `https://wa.me/${String(numero).replace(/\D/g, '')}?text=${encodeURIComponent(mensagem)}`;
}

export function mensagemReserva(suite, { checkin, checkout, hospedes }, calculo) {
  return (
    `Olá! Gostaria de reservar a ${suite.nome} de ${formatarData(checkin)} a ${formatarData(checkout)} ` +
    `(${calculo.noites} noites) para ${hospedes} ${hospedes === 1 ? 'hóspede' : 'hóspedes'}. ` +
    `Valor estimado: ${formatarReal(calculo.total)}. Há disponibilidade?`
  );
}

/** Lê ?checkin=&checkout=&hospedes= da rota. */
export function lerEstadia(query) {
  const p = new URLSearchParams(query);
  const hospedes = Number.parseInt(p.get('hospedes') ?? '', 10);
  return {
    checkin: p.get('checkin') ?? '',
    checkout: p.get('checkout') ?? '',
    hospedes: Number.isInteger(hospedes) && hospedes > 0 ? hospedes : 2,
    recurso: p.get('recurso') ?? '',
    ordem: p.get('ordem') ?? 'destaque',
  };
}

export function escreverEstadia(estadia) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(estadia)) {
    if (v && !(k === 'ordem' && v === 'destaque')) p.set(k, String(v));
  }
  return p.toString();
}
