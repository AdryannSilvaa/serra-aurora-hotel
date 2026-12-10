import { FiArrowRight, FiClock } from 'react-icons/fi';
import { Link, Revelar, TituloSecao } from '../components/Basicos.jsx';
import { EXPERIENCIAS } from '../data/hotel.js';
import { FOTOS, creditos, urlFoto } from '../data/fotos.js';
import { useTitulo } from '../lib/hooks.js';

export default function Experiencias() {
  useTitulo('Experiências · Serra Aurora');
  return (
    <div className="pagina pagina-imagem">
      <section className="cabecalho-imagem">
        <img src={urlFoto(FOTOS.amanhecer, 2200)} alt="" aria-hidden="true" />
        <div className="hero-veu" />
        <div className="container">
          <span className="sobretitulo">Experiências</span>
          <h1>Dias lentos, <em>memórias longas.</em></h1>
        </div>
      </section>

      <section className="secao">
        <div className="container experiencias">
          {EXPERIENCIAS.map((x, i) => (
            <Revelar key={x.id} className={`experiencia ${i % 2 ? 'invertida' : ''}`}>
              <div className="experiencia-foto">
                <img src={urlFoto(x.foto, 1200)} alt={x.titulo} loading="lazy" />
              </div>
              <div className="experiencia-texto">
                <span className="experiencia-numero">{String(i + 1).padStart(2, '0')}</span>
                <h2>{x.titulo}</h2>
                <p>{x.texto}</p>
                <span className="experiencia-detalhe"><FiClock /> {x.detalhe}</span>
              </div>
            </Revelar>
          ))}
        </div>
      </section>

      <section className="secao secao-tom">
        <div className="container galeria-mosaico-titulo">
          <TituloSecao centro sobre="Galeria" titulo="Instantes do" destaque="Serra Aurora." />
          <div className="galeria-fotos">
            {[FOTOS.lodge2, FOTOS.prato2, FOTOS.ofuro, FOTOS.piscinaInterna, FOTOS.casaSerra, FOTOS.banheiraVista].map((f, i) => (
              <Revelar key={f.id} atraso={(i % 3) * 100} className="galeria-foto">
                <img src={urlFoto(f, 800)} alt="" loading="lazy" />
              </Revelar>
            ))}
          </div>
          <Revelar className="centro-bloco">
            <Link to="/suites" className="botao botao-primario">Reservar sua estadia <FiArrowRight /></Link>
          </Revelar>
        </div>
      </section>

      <section className="secao creditos">
        <div className="container">
          <h2 className="subtitulo">Créditos das fotos</h2>
          <p>
            Projeto fictício de portfólio. Fotos do <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>, por: {creditos().join(', ')}.
          </p>
        </div>
      </section>
    </div>
  );
}
