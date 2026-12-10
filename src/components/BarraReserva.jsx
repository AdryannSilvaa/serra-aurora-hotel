import { useState } from 'react';
import { FiCalendar, FiSearch, FiUsers } from 'react-icons/fi';
import { escreverEstadia, somarDias } from '../lib/reserva.js';
import { navegar } from '../lib/hooks.js';

/** Data local de hoje em AAAA-MM-DD (o input date usa o fuso do visitante). */
export function hojeLocal() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function BarraReserva({ inicial = {}, compacta = false }) {
  const hoje = hojeLocal();
  const [checkin, setCheckin] = useState(inicial.checkin || somarDias(hoje, 7));
  const [checkout, setCheckout] = useState(inicial.checkout || somarDias(hoje, 9));
  const [hospedes, setHospedes] = useState(inicial.hospedes || 2);

  const mudarEntrada = (valor) => {
    setCheckin(valor);
    // Mantém a saída sempre ao menos duas noites depois da entrada.
    if (!checkout || checkout <= somarDias(valor, 1)) setCheckout(somarDias(valor, 2));
  };

  const buscar = (e) => {
    e.preventDefault();
    navegar(`/suites?${escreverEstadia({ checkin, checkout, hospedes })}`);
  };

  return (
    <form className={`barra-reserva ${compacta ? 'compacta' : ''}`} onSubmit={buscar} aria-label="Consultar disponibilidade">
      <label>
        <span><FiCalendar /> Entrada</span>
        <input type="date" value={checkin} min={hoje} onChange={(e) => mudarEntrada(e.target.value)} required />
      </label>
      <label>
        <span><FiCalendar /> Saída</span>
        <input type="date" value={checkout} min={somarDias(checkin || hoje, 1)} onChange={(e) => setCheckout(e.target.value)} required />
      </label>
      <label>
        <span><FiUsers /> Hóspedes</span>
        <select value={hospedes} onChange={(e) => setHospedes(Number(e.target.value))}>
          {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'adulto' : 'adultos'}</option>)}
        </select>
      </label>
      <button type="submit" className="botao botao-primario"><FiSearch /> Ver suítes</button>
    </form>
  );
}
