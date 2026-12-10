import { FiInstagram, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from './Basicos.jsx';
import { Logo } from './Navbar.jsx';
import { HOTEL } from '../data/hotel.js';
import { linkWhatsApp } from '../lib/reserva.js';

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="container rodape-grade">
        <div>
          <Logo />
          <p className="rodape-texto">
            Dezoito suítes entre araucárias, a 1.700 metros de altitude. Silêncio, lareira acesa e café da manhã sem pressa.
          </p>
          <div className="rodape-redes">
            <a href={HOTEL.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a>
            <a href={linkWhatsApp(HOTEL.whatsapp, 'Olá! Vim pelo site do Serra Aurora.')} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link to="/suites">Suítes e chalés</Link></li>
            <li><Link to="/experiencias">Experiências</Link></li>
            <li><Link to="/contato">Como chegar</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contato</h4>
          <ul className="lista-icones">
            <li><FiMapPin /> <span>{HOTEL.endereco}<br />{HOTEL.cidade}</span></li>
            <li><FiPhone /> <span>{HOTEL.telefone}</span></li>
            <li><FiMail /> <span>{HOTEL.email}</span></li>
          </ul>
        </div>
        <div>
          <h4>Hospedagem</h4>
          <ul>
            <li>Check-in a partir das {HOTEL.checkin}</li>
            <li>Check-out até as {HOTEL.checkout}</li>
            <li>Café da manhã incluso</li>
            <li>Estadia mínima de 2 noites</li>
          </ul>
        </div>
      </div>
      <div className="container rodape-base">
        <span>© {new Date().getFullYear()} {HOTEL.nome} {HOTEL.tipo}. Projeto fictício de portfólio.</span>
        <span>Fotos: Unsplash · <Link to="/experiencias">créditos</Link></span>
      </div>
    </footer>
  );
}
