import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowLeft, FiCheck, FiMaximize, FiUsers, FiInfo } from 'react-icons/fi';
import Galeria from '../components/Galeria.jsx';
import CardSuite, { rotuloRecurso } from '../components/CardSuite.jsx';
import { hojeLocal } from '../components/BarraReserva.jsx';
import { Link, Revelar, TituloSecao } from '../components/Basicos.jsx';
import { SUITES, buscarSuite } from '../data/suites.js';
import { HOTEL } from '../data/hotel.js';
import {
  ACRESCIMO_FIM_DE_SEMANA, TAXA_SERVICO, calcularReserva, formatarReal, lerEstadia, linkWhatsApp, mensagemReserva, somarDias,
} from '../lib/reserva.js';
import { useTitulo } from '../lib/hooks.js';
import NaoEncontrado from './NaoEncontrado.jsx';

function Reserva({ suite, inicial }) {
  const hoje = hojeLocal();
  const [checkin, setCheckin] = useState(inicial.checkin || somarDias(hoje, 7));
  const [checkout, setCheckout] = useState(inicial.checkout || somarDias(hoje, 9));
  const [hospedes, setHospedes] = useState(Math.min(inicial.hospedes || 2, suite.capacidade));

  const estadia = { checkin, checkout, hospedes };
  const c = calcularReserva({ ...estadia, diaria: suite.diaria, capacidade: suite.capacidade, hoje });
  const ok = c.erros.length === 0;
  const noitesSemana = c.noites - c.noitesFimDeSemana;

  return (
    <div className="reserva">
      <div className="reserva-topo">
        <span><strong>{formatarReal(suite.diaria)}</strong> / noite</span>
        <small>café da manhã incluso</small>
      </div>

      <div className="reserva-campos">
        <label>
          <span>Entrada</span>
          <input type="date" value={checkin} min={hoje} onChange={(e) => {
            setCheckin(e.target.value);
            if (checkout <= somarDias(e.target.value, 1)) setCheckout(somarDias(e.target.value, 2));
          }} />
        </label>
        <label>
          <span>Saída</span>
          <input type="date" value={checkout} min={somarDias(checkin, 1)} onChange={(e) => setCheckout(e.target.value)} />
        </label>
        <label className="reserva-hospedes">
          <span>Hóspedes</span>
          <select value={hospedes} onChange={(e) => setHospedes(Number(e.target.value))}>
            {Array.from({ length: suite.capacidade }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {n === 1 ? 'adulto' : 'adultos'}</option>)}
          </select>
        </label>
      </div>

      {ok ? (
        <dl className="reserva-conta">
          {noitesSemana > 0 && (
            <div><dt>{formatarReal(suite.diaria)} × {noitesSemana} {noitesSemana === 1 ? 'noite' : 'noites'}</dt><dd>{formatarReal(suite.diaria * noitesSemana)}</dd></div>
          )}
          {c.noitesFimDeSemana > 0 && (
            <div>
              <dt>Fim de semana (+{ACRESCIMO_FIM_DE_SEMANA * 100}%) × {c.noitesFimDeSemana}</dt>
              <dd>{formatarReal(c.subtotal - suite.diaria * noitesSemana)}</dd>
            </div>
          )}
          <div><dt>Taxa de serviço ({TAXA_SERVICO * 100}%)</dt><dd>{formatarReal(c.taxaServico)}</dd></div>
          <div className="reserva-total"><dt>Total · {c.noites} noites</dt><dd>{formatarReal(c.total)}</dd></div>
        </dl>
      ) : (
        <p className="reserva-erro" role="alert"><FiInfo /> {c.erros[0]}</p>
      )}

      <a
        className={`botao botao-primario botao-largo ${ok ? '' : 'desativado'}`}
        href={ok ? linkWhatsApp(HOTEL.whatsapp, mensagemReserva(suite, estadia, c)) : undefined}
        aria-disabled={!ok}
        target="_blank"
        rel="noreferrer"
      >
        <FaWhatsapp /> Solicitar reserva
      </a>
      <small className="reserva-nota">Você só paga após a confirmação da disponibilidade.</small>
    </div>
  );
}

export default function Suite({ slug, query }) {
  const suite = buscarSuite(slug);
  useTitulo(suite ? `${suite.nome} · Serra Aurora` : 'Suíte não encontrada · Serra Aurora');
  if (!suite) return <NaoEncontrado />;

  const s = suite;
  const outras = SUITES.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <div className="pagina">
      <div className="container detalhe">
        <Link to="/suites" className="voltar"><FiArrowLeft /> Todas as suítes</Link>
        <Revelar className="detalhe-cabecalho">
          <span className="sobretitulo">{s.area} m² · até {s.capacidade} hóspedes</span>
          <h1>{s.nome}</h1>
          <p>{s.resumo}</p>
        </Revelar>

        <div className="detalhe-grade">
          <div>
            <Revelar><Galeria fotos={s.fotos} titulo={s.nome} /></Revelar>
            <Revelar className="detalhe-texto">
              <p className="detalhe-descricao">{s.descricao}</p>
              <ul className="selos">
                <li><FiMaximize /> {s.area} m²</li>
                <li><FiUsers /> até {s.capacidade} hóspedes</li>
                <li>Cama {s.cama}</li>
                {s.recursos.map((r) => <li key={r}>{rotuloRecurso(r)}</li>)}
              </ul>
              <h2 className="subtitulo">O que a suíte oferece</h2>
              <ul className="comodidades">
                {s.comodidades.map((c) => <li key={c}><FiCheck /> {c}</li>)}
              </ul>
            </Revelar>
          </div>
          <Revelar atraso={120} className="detalhe-lateral">
            <Reserva suite={s} inicial={lerEstadia(query)} />
          </Revelar>
        </div>
      </div>

      <section className="secao secao-tom">
        <div className="container">
          <TituloSecao sobre="Outras acomodações" titulo="Talvez você" destaque="também goste." />
          <div className="grade-suites">
            {outras.map((o, i) => <CardSuite key={o.slug} suite={o} atraso={i * 110} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
