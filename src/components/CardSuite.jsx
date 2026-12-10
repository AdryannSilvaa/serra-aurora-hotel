import { FiArrowRight, FiMaximize, FiUsers } from 'react-icons/fi';
import { Link, Revelar } from './Basicos.jsx';
import { urlFoto } from '../data/fotos.js';
import { RECURSOS, calcularReserva, escreverEstadia, formatarReal } from '../lib/reserva.js';

const rotuloRecurso = (id) => RECURSOS.find((r) => r.id === id)?.rotulo ?? id;

/** Card da suíte. Com datas escolhidas, mostra o total da estadia em vez da diária. */
export default function CardSuite({ suite, estadia, hoje, atraso = 0 }) {
  const s = suite;
  const calculo = estadia?.checkin && estadia?.checkout
    ? calcularReserva({ ...estadia, diaria: s.diaria, capacidade: s.capacidade, hoje })
    : null;
  const valido = calculo && !calculo.erros.length;
  const query = estadia ? escreverEstadia({ checkin: estadia.checkin, checkout: estadia.checkout, hospedes: estadia.hospedes }) : '';

  return (
    <Revelar atraso={atraso} className="card-suite">
      <Link to={`/suite/${s.slug}${query ? `?${query}` : ''}`}>
        <div className="card-foto">
          <img src={urlFoto(s.fotos[0], 900)} alt={s.nome} loading="lazy" />
          <span className="card-etiqueta">{s.area} m²</span>
        </div>
        <div className="card-corpo">
          <h3>{s.nome}</h3>
          <p>{s.resumo}</p>
          <ul className="card-recursos">
            <li><FiUsers /> até {s.capacidade}</li>
            <li><FiMaximize /> {s.cama}</li>
            {s.recursos.slice(0, 2).map((r) => <li key={r}>{rotuloRecurso(r)}</li>)}
          </ul>
          <div className="card-rodape">
            {valido ? (
              <span className="card-preco"><small>{calculo.noites} noites</small> {formatarReal(calculo.total)}</span>
            ) : (
              <span className="card-preco"><small>a partir de</small> {formatarReal(s.diaria)}<small>/noite</small></span>
            )}
            <span className="card-link">Ver suíte <FiArrowRight /></span>
          </div>
          {calculo && !valido && <small className="card-aviso">{calculo.erros[0]}</small>}
        </div>
      </Link>
    </Revelar>
  );
}

export { rotuloRecurso };
