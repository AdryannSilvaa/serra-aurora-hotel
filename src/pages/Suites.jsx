import { useMemo } from 'react';
import { FiX } from 'react-icons/fi';
import BarraReserva, { hojeLocal } from '../components/BarraReserva.jsx';
import CardSuite from '../components/CardSuite.jsx';
import { TituloSecao } from '../components/Basicos.jsx';
import { SUITES } from '../data/suites.js';
import { RECURSOS, escreverEstadia, filtrarSuites, formatarData, lerEstadia } from '../lib/reserva.js';
import { useTitulo } from '../lib/hooks.js';

const ORDENS = [
  { id: 'destaque', rotulo: 'Recomendadas' },
  { id: 'preco-asc', rotulo: 'Menor diária' },
  { id: 'preco-desc', rotulo: 'Maior diária' },
  { id: 'area-desc', rotulo: 'Mais espaçosas' },
];

export default function Suites({ query }) {
  useTitulo('Suítes e chalés · Serra Aurora');
  const estadia = lerEstadia(query);
  const hoje = hojeLocal();
  const lista = useMemo(() => filtrarSuites(SUITES, estadia), [query]); // eslint-disable-line react-hooks/exhaustive-deps

  const atualizar = (mudanca) => {
    const q = escreverEstadia({ ...estadia, ...mudanca });
    history.replaceState(null, '', `#/suites${q ? `?${q}` : ''}`);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };

  const temDatas = estadia.checkin && estadia.checkout;

  return (
    <div className="pagina">
      <section className="cabecalho-pagina">
        <div className="container">
          <TituloSecao
            sobre="Suítes e chalés"
            titulo="Escolha o seu"
            destaque="canto na serra."
            texto="Todas as diárias incluem café da manhã, acesso ao spa e à piscina aquecida."
          />
          <BarraReserva key={query} inicial={estadia} compacta />
        </div>
      </section>

      <section className="container suites">
        <div className="filtros-suites">
          <div className="filtro-chips" role="group" aria-label="Filtrar por recurso">
            <button type="button" className={!estadia.recurso ? 'ativo' : ''} aria-pressed={!estadia.recurso} onClick={() => atualizar({ recurso: '' })}>Todas</button>
            {RECURSOS.map((r) => (
              <button key={r.id} type="button" className={estadia.recurso === r.id ? 'ativo' : ''} aria-pressed={estadia.recurso === r.id} onClick={() => atualizar({ recurso: estadia.recurso === r.id ? '' : r.id })}>
                {r.rotulo}
              </button>
            ))}
          </div>
          <label className="filtro-ordem">
            <span>Ordenar</span>
            <select value={estadia.ordem} onChange={(e) => atualizar({ ordem: e.target.value })}>
              {ORDENS.map((o) => <option key={o.id} value={o.id}>{o.rotulo}</option>)}
            </select>
          </label>
        </div>

        <p className="suites-resumo" aria-live="polite">
          {lista.length} {lista.length === 1 ? 'acomodação' : 'acomodações'} para {estadia.hospedes} {estadia.hospedes === 1 ? 'hóspede' : 'hóspedes'}
          {temDatas && <> · {formatarData(estadia.checkin)} a {formatarData(estadia.checkout)}</>}
        </p>

        {lista.length ? (
          <div className="grade-suites">
            {lista.map((s, i) => <CardSuite key={s.slug} suite={s} estadia={temDatas ? estadia : null} hoje={hoje} atraso={(i % 3) * 110} />)}
          </div>
        ) : (
          <div className="vazio">
            <h3>Nenhuma acomodação com esses filtros.</h3>
            <p>Para grupos maiores, fale com a recepção: reservamos suítes vizinhas.</p>
            <button type="button" className="botao botao-contorno" onClick={() => atualizar({ recurso: '', hospedes: 2 })}><FiX /> Limpar filtros</button>
          </div>
        )}
      </section>
    </div>
  );
}
