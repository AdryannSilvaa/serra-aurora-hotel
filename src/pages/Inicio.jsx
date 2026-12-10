import { FiArrowRight, FiChevronDown, FiCoffee, FiFeather, FiMoon, FiSun } from 'react-icons/fi';
import BarraReserva from '../components/BarraReserva.jsx';
import CardSuite from '../components/CardSuite.jsx';
import { Link, Numero, Revelar, TituloSecao } from '../components/Basicos.jsx';
import { SUITES } from '../data/suites.js';
import { EXPERIENCIAS, HOTEL } from '../data/hotel.js';
import { FOTOS, urlFoto } from '../data/fotos.js';
import { useTitulo } from '../lib/hooks.js';

const MOMENTOS = [
  { icone: FiSun, hora: '7h', titulo: 'Neblina no vale', texto: 'O sol nasce atrás da Mantiqueira, visto da sua varanda.' },
  { icone: FiCoffee, hora: '9h', titulo: 'Café sem pressa', texto: 'Pães de fermentação natural e geleias feitas na casa.' },
  { icone: FiFeather, hora: '15h', titulo: 'Spa e trilhas', texto: 'Massagem com ervas da serra ou caminhada entre araucárias.' },
  { icone: FiMoon, hora: '20h', titulo: 'Lareira e vinho', texto: 'Jantar de estação no Lume e uma taça perto do fogo.' },
];

export default function Inicio() {
  useTitulo('Serra Aurora · Hotel boutique em Campos do Jordão');
  const destaques = SUITES.slice(0, 3);

  return (
    <>
      <section className="hero">
        <img className="hero-fundo" src={urlFoto(FOTOS.hero, 2200)} alt="" aria-hidden="true" fetchpriority="high" />
        <div className="hero-veu" />
        <div className="container hero-conteudo">
          <span className="sobretitulo entrar" style={{ animationDelay: '150ms' }}>{HOTEL.tipo} · {HOTEL.local}</span>
          <h1 className="entrar" style={{ animationDelay: '300ms' }}>
            Onde a serra <em>desacelera o tempo.</em>
          </h1>
          <p className="entrar" style={{ animationDelay: '450ms' }}>
            Dezoito suítes entre araucárias, lareira acesa ao entardecer e vista para o vale da Mantiqueira.
          </p>
        </div>
        <div className="container hero-barra entrar" style={{ animationDelay: '650ms' }}>
          <BarraReserva />
        </div>
        <a href="#apresentacao" className="hero-rolar" aria-label="Continuar" onClick={(e) => { e.preventDefault(); document.getElementById('apresentacao')?.scrollIntoView({ behavior: 'smooth' }); }}>
          <FiChevronDown />
        </a>
      </section>

      <section className="secao" id="apresentacao">
        <div className="container apresentacao">
          <TituloSecao
            sobre="Bem-vindo"
            titulo="Um refúgio pequeno,"
            destaque="pensado em cada detalhe."
            texto="O Serra Aurora nasceu de uma antiga casa de veraneio de 1958, restaurada com madeira de demolição e pedra da região. Mantivemos poucas suítes para que cada hóspede seja chamado pelo nome."
          />
          <Revelar className="apresentacao-fotos">
            <img src={urlFoto(FOTOS.lodge, 900)} alt="Casa principal do hotel entre as árvores" loading="lazy" />
            <img src={urlFoto(FOTOS.lareira2, 700)} alt="Sala com lareira acesa" loading="lazy" />
          </Revelar>
          <div className="numeros">
            <Numero valor={18} rotulo="suítes e chalés" />
            <Numero valor={1700} sufixo=" m" rotulo="de altitude" />
            <Numero valor={12} sufixo=" ha" rotulo="de mata nativa" />
          </div>
        </div>
      </section>

      <section className="secao secao-tom">
        <div className="container">
          <div className="secao-topo">
            <TituloSecao sobre="Acomodações" titulo="Suítes com" destaque="vista e lareira." />
            <Revelar><Link to="/suites" className="link-seta">Ver todas as suítes <FiArrowRight /></Link></Revelar>
          </div>
          <div className="grade-suites">
            {destaques.map((s, i) => <CardSuite key={s.slug} suite={s} atraso={i * 120} />)}
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container">
          <TituloSecao centro sobre="Um dia no Serra Aurora" titulo="Do amanhecer" destaque="à lareira." />
          <ol className="momentos">
            {MOMENTOS.map((m, i) => (
              <Revelar key={m.hora} como="li" atraso={i * 120} className="momento">
                <m.icone />
                <span className="momento-hora">{m.hora}</span>
                <h3>{m.titulo}</h3>
                <p>{m.texto}</p>
              </Revelar>
            ))}
          </ol>
        </div>
      </section>

      <section className="secao secao-escura">
        <div className="container">
          <div className="secao-topo">
            <TituloSecao sobre="Experiências" titulo="Para viver" destaque="sem pressa." />
            <Revelar><Link to="/experiencias" className="link-seta">Todas as experiências <FiArrowRight /></Link></Revelar>
          </div>
          <div className="mosaico">
            {EXPERIENCIAS.slice(0, 5).map((x, i) => (
              <Revelar key={x.id} atraso={i * 90} className={`mosaico-item item-${i + 1}`}>
                <Link to="/experiencias">
                  <img src={urlFoto(x.foto, i === 0 ? 1200 : 700)} alt={x.titulo} loading="lazy" />
                  <span className="mosaico-legenda"><strong>{x.titulo}</strong><small>{x.detalhe}</small></span>
                </Link>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <img src={urlFoto(FOTOS.neblina, 2000)} alt="" aria-hidden="true" loading="lazy" />
        <div className="cta-veu" />
        <Revelar className="container cta-conteudo">
          <span className="sobretitulo">Pacotes de inverno</span>
          <h2>Julho na serra pede reserva com antecedência.</h2>
          <p>Estadias de 3 noites ou mais ganham um jantar harmonizado no Restaurante Lume.</p>
          <Link to="/suites" className="botao botao-claro">Consultar datas <FiArrowRight /></Link>
        </Revelar>
      </section>
    </>
  );
}
