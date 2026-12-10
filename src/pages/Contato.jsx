import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiClock, FiMail, FiMapPin, FiNavigation, FiPhone, FiSend } from 'react-icons/fi';
import { Revelar, TituloSecao } from '../components/Basicos.jsx';
import { HOTEL } from '../data/hotel.js';
import { linkWhatsApp } from '../lib/reserva.js';
import { validarContato } from '../lib/contato.js';
import { useTitulo } from '../lib/hooks.js';

const ASSUNTOS = ['Reserva', 'Eventos e casamentos', 'Pacotes de inverno', 'Dúvidas sobre a estadia', 'Outro assunto'];

export default function Contato() {
  useTitulo('Contato · Serra Aurora');
  const [form, setForm] = useState({ nome: '', telefone: '', email: '', assunto: ASSUNTOS[0], mensagem: '' });
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);
  const mudar = (campo) => (e) => setForm((f) => ({ ...f, [campo]: e.target.value }));

  const enviar = (e) => {
    e.preventDefault();
    const encontrados = validarContato(form);
    setErros(encontrados);
    if (Object.keys(encontrados).length) return;
    const texto = `Olá, sou ${form.nome.trim()}. Assunto: ${form.assunto}.\n\n${form.mensagem.trim()}\n\nTelefone: ${form.telefone}${form.email ? `\nE-mail: ${form.email}` : ''}`;
    window.open(linkWhatsApp(HOTEL.whatsapp, texto), '_blank', 'noopener');
    setEnviado(true);
  };

  return (
    <div className="pagina">
      <section className="cabecalho-pagina">
        <div className="container">
          <TituloSecao sobre="Contato" titulo="Fale com a" destaque="nossa recepção." texto="Respondemos pelo WhatsApp das 8h às 22h, todos os dias." />
        </div>
      </section>

      <section className="container contato">
        <Revelar>
          <form className="formulario" onSubmit={enviar} noValidate>
            <div className="campo-duplo">
              <Campo rotulo="Nome" erro={erros.nome}><input value={form.nome} onChange={mudar('nome')} autoComplete="name" /></Campo>
              <Campo rotulo="Telefone / WhatsApp" erro={erros.telefone}><input type="tel" value={form.telefone} onChange={mudar('telefone')} autoComplete="tel" placeholder="(11) 99999-9999" /></Campo>
            </div>
            <div className="campo-duplo">
              <Campo rotulo="E-mail (opcional)" erro={erros.email}><input type="email" value={form.email} onChange={mudar('email')} autoComplete="email" /></Campo>
              <Campo rotulo="Assunto">
                <select value={form.assunto} onChange={mudar('assunto')}>{ASSUNTOS.map((a) => <option key={a}>{a}</option>)}</select>
              </Campo>
            </div>
            <Campo rotulo="Mensagem" erro={erros.mensagem}>
              <textarea rows="5" value={form.mensagem} onChange={mudar('mensagem')} placeholder="Ex.: queremos comemorar 10 anos de casados no feriado de julho." />
            </Campo>
            <button type="submit" className="botao botao-primario"><FiSend /> Enviar pelo WhatsApp</button>
            {enviado && <p className="aviso-sucesso" role="status">Abrimos o WhatsApp com a sua mensagem. É só tocar em enviar.</p>}
          </form>
        </Revelar>

        <Revelar atraso={120} className="contato-lateral">
          <h2 className="subtitulo">Como chegar</h2>
          <ul className="lista-icones">
            <li><FiMapPin /> <span>{HOTEL.endereco}<br />{HOTEL.cidade}</span></li>
            <li><FiNavigation /> <span>A 180 km de São Paulo pela Rodovia Carvalho Pinto e SP-123</span></li>
            <li><FiPhone /> <span>{HOTEL.telefone}</span></li>
            <li><FiMail /> <span>{HOTEL.email}</span></li>
            <li><FiClock /> <span>Check-in {HOTEL.checkin} · Check-out {HOTEL.checkout}</span></li>
          </ul>
          <a className="botao botao-contorno" href={linkWhatsApp(HOTEL.whatsapp, 'Olá! Vim pelo site do Serra Aurora.')} target="_blank" rel="noreferrer">
            <FaWhatsapp /> Chamar no WhatsApp
          </a>
        </Revelar>
      </section>

      <section className="mapa">
        <iframe title="Mapa de localização do hotel" src={HOTEL.mapa} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </div>
  );
}

function Campo({ rotulo, erro, children }) {
  return (
    <label className={`campo ${erro ? 'com-erro' : ''}`}>
      <span>{rotulo}</span>
      {children}
      {erro && <small role="alert">{erro}</small>}
    </label>
  );
}
