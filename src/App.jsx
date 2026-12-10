import { useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import Navbar from './components/Navbar.jsx';
import Rodape from './components/Rodape.jsx';
import Inicio from './pages/Inicio.jsx';
import Suites from './pages/Suites.jsx';
import Suite from './pages/Suite.jsx';
import Experiencias from './pages/Experiencias.jsx';
import Contato from './pages/Contato.jsx';
import NaoEncontrado from './pages/NaoEncontrado.jsx';
import { useRota } from './lib/hooks.js';
import { casarRota } from './lib/rotas.js';
import { linkWhatsApp } from './lib/reserva.js';
import { HOTEL } from './data/hotel.js';

const ROTAS = [
  { padrao: '/', pagina: () => <Inicio />, sobreImagem: true },
  { padrao: '/suites', pagina: (_, q) => <Suites query={q} /> },
  { padrao: '/suite/:slug', pagina: (p, q) => <Suite slug={p.slug} query={q} /> },
  { padrao: '/experiencias', pagina: () => <Experiencias />, sobreImagem: true },
  { padrao: '/contato', pagina: () => <Contato /> },
];

export default function App() {
  const { caminho, query } = useRota();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [caminho]);

  let conteudo = <NaoEncontrado />;
  let sobreImagem = false;
  for (const rota of ROTAS) {
    const params = casarRota(rota.padrao, caminho);
    if (params) {
      conteudo = rota.pagina(params, query);
      sobreImagem = Boolean(rota.sobreImagem);
      break;
    }
  }

  return (
    <>
      <a className="pular" href="#conteudo" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus(); }}>
        Pular para o conteúdo
      </a>
      <Navbar caminho={caminho} sobreImagem={sobreImagem} />
      <main id="conteudo" tabIndex={-1} key={caminho} className="transicao">
        {conteudo}
      </main>
      <Rodape />
      <a className="whatsapp-flutuante" href={linkWhatsApp(HOTEL.whatsapp, 'Olá! Vim pelo site do Serra Aurora.')} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp">
        <FaWhatsapp />
      </a>
    </>
  );
}
