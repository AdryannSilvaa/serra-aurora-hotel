import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  calcularReserva, listarNoites, lerData, somarDias, filtrarSuites, formatarReal, formatarData,
  linkWhatsApp, mensagemReserva, lerEstadia, escreverEstadia,
} from '../src/lib/reserva.js';
import { lerHash, casarRota } from '../src/lib/rotas.js';
import { SUITES, buscarSuite } from '../src/data/suites.js';
import { creditos, urlFoto } from '../src/data/fotos.js';
import { validarContato } from '../src/lib/contato.js';

const base = { diaria: 1000, hospedes: 2, capacidade: 2, hoje: '2026-12-10' };

test('datas inválidas são rejeitadas', () => {
  assert.equal(lerData('2026-02-30'), null);
  assert.equal(lerData('18/12/2026'), null);
  assert.equal(lerData(''), null);
  assert.ok(lerData('2028-02-29'));
});

test('conta as noites entre entrada e saída', () => {
  assert.equal(listarNoites('2026-12-18', '2026-12-21').length, 3);
  assert.equal(listarNoites('2026-12-21', '2026-12-18').length, 0);
  assert.equal(somarDias('2026-12-31', 1), '2027-01-01');
});

test('noites de sexta e sábado têm acréscimo de 20%', () => {
  // sex 18 → seg 21: sexta, sábado, domingo
  const r = calcularReserva({ ...base, checkin: '2026-12-18', checkout: '2026-12-21' });
  assert.deepEqual(r.erros, []);
  assert.equal(r.noites, 3);
  assert.equal(r.noitesFimDeSemana, 2);
  assert.equal(r.subtotal, 3400);
  assert.equal(r.taxaServico, 170);
  assert.equal(r.total, 3570);
});

test('dias de semana sem acréscimo', () => {
  const r = calcularReserva({ ...base, checkin: '2026-12-14', checkout: '2026-12-16' });
  assert.equal(r.noitesFimDeSemana, 0);
  assert.equal(r.total, 2100);
});

test('regras: mínimo de noites, capacidade, datas e passado', () => {
  assert.match(calcularReserva({ ...base, checkin: '2026-12-14', checkout: '2026-12-15' }).erros[0], /mínima de 2 noites/);
  assert.match(calcularReserva({ ...base, hospedes: 3, checkin: '2026-12-14', checkout: '2026-12-16' }).erros[0], /até 2 hóspedes/);
  assert.match(calcularReserva({ ...base, checkin: '2026-12-16', checkout: '2026-12-14' }).erros[0], /depois da entrada/);
  assert.match(calcularReserva({ ...base, checkin: '2026-12-01', checkout: '2026-12-04' }).erros[0], /passado/);
  assert.match(calcularReserva({ ...base, checkin: '', checkout: '' }).erros[0], /Escolha as datas/);
  const r = calcularReserva({ ...base, checkin: '2026-12-14', checkout: '2026-12-15' });
  assert.equal(r.total, 0);
});

test('filtra suítes por hóspedes e recurso e ordena', () => {
  assert.ok(filtrarSuites(SUITES, { hospedes: 4 }).every((s) => s.capacidade >= 4));
  assert.ok(filtrarSuites(SUITES, { recurso: 'lareira' }).every((s) => s.recursos.includes('lareira')));
  const porPreco = filtrarSuites(SUITES, { ordem: 'preco-asc' }).map((s) => s.diaria);
  assert.deepEqual(porPreco, [...porPreco].sort((a, b) => a - b));
  assert.equal(filtrarSuites(SUITES, { hospedes: 9 }).length, 0);
  assert.equal(filtrarSuites(SUITES).length, SUITES.length);
});

test('formatação e WhatsApp', () => {
  assert.equal(formatarReal(3570).replace(/\s/g, ' '), 'R$ 3.570');
  assert.equal(formatarData('2026-12-18'), '18 de dez');
  assert.equal(linkWhatsApp('+55 12 99999-0000', 'Olá'), 'https://wa.me/5512999990000?text=Ol%C3%A1');
  const suite = buscarSuite('suite-mirante');
  const estadia = { checkin: '2026-12-18', checkout: '2026-12-21', hospedes: 2 };
  const msg = mensagemReserva(suite, estadia, calcularReserva({ ...estadia, diaria: suite.diaria, capacidade: suite.capacidade, hoje: '2026-12-10' }));
  assert.match(msg, /Suíte Mirante de 18 de dez a 21 de dez \(3 noites\) para 2 hóspedes/);
});

test('estadia vai e volta da URL', () => {
  const e = { checkin: '2026-12-18', checkout: '2026-12-21', hospedes: 3, recurso: 'lareira', ordem: 'destaque' };
  const q = escreverEstadia(e);
  assert.equal(q, 'checkin=2026-12-18&checkout=2026-12-21&hospedes=3&recurso=lareira');
  assert.deepEqual(lerEstadia(q), e);
  assert.equal(lerEstadia('hospedes=abc').hospedes, 2);
});

test('rotas por hash', () => {
  assert.deepEqual(lerHash('#/suites?hospedes=2'), { caminho: '/suites', query: 'hospedes=2' });
  assert.deepEqual(casarRota('/suite/:slug', '/suite/master-spa'), { slug: 'master-spa' });
});

test('dados das suítes são consistentes', () => {
  const slugs = new Set(SUITES.map((s) => s.slug));
  assert.equal(slugs.size, SUITES.length);
  for (const s of SUITES) {
    assert.ok(s.fotos.length >= 2 && s.fotos.every((f) => f?.id && f?.autor), s.slug);
    assert.ok(s.diaria > 0 && s.capacidade >= 1 && s.area > 0, s.slug);
    assert.ok(s.comodidades.length >= 4, s.slug);
  }
  assert.equal(buscarSuite('nao-existe'), undefined);
});

test('fotos e créditos', () => {
  assert.match(urlFoto({ id: 'x' }, 500), /photo-x\?auto=format&fit=crop&w=500&q=80$/);
  assert.ok(creditos().length > 15);
});

test('validação do formulário de contato', () => {
  assert.deepEqual(validarContato({ nome: 'Ana Souza', telefone: '(12) 98888-7777', email: '', mensagem: 'Queremos ir em julho.' }), {});
  assert.equal(Object.keys(validarContato({ nome: '', telefone: '1', email: 'a@', mensagem: '' })).length, 4);
});
