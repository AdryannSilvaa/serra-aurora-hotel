import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Link } from './Basicos.jsx';
import { useRolou } from '../lib/hooks.js';

const ITENS = [
  { to: '/', rotulo: 'Início' },
  { to: '/suites', rotulo: 'Suítes' },
  { to: '/experiencias', rotulo: 'Experiências' },
  { to: '/contato', rotulo: 'Contato' },
];

export function Logo() {
  return (
    <span className="logo" aria-label="Serra Aurora Hotel Boutique">
      <svg viewBox="0 0 40 24" aria-hidden="true" className="logo-marca">
        <path d="M1 23 L13 7 L20 15 L27 4 L39 23" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="31" cy="8" r="2.4" fill="currentColor" />
      </svg>
      <span className="logo-texto">
        <span className="logo-a">Serra Aurora</span>
        <span className="logo-b">Hotel Boutique</span>
      </span>
    </span>
  );
}

export default function Navbar({ caminho, sobreImagem }) {
  const rolou = useRolou();
  const [aberto, setAberto] = useState(false);

  useEffect(() => setAberto(false), [caminho]);
  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : '';
  }, [aberto]);

  const ativo = (to) => (to === '/' ? caminho === '/' : caminho.startsWith(to) || (to === '/suites' && caminho.startsWith('/suite/')));
  const clara = sobreImagem && !rolou && !aberto;

  return (
    <header className={`navbar ${clara ? 'clara' : 'solida'} ${rolou ? 'rolou' : ''}`}>
      <div className="container navbar-conteudo">
        <Link to="/" className="navbar-logo"><Logo /></Link>

        <nav className={`navbar-links ${aberto ? 'aberto' : ''}`} aria-label="Principal">
          {ITENS.map((item) => (
            <Link key={item.to} to={item.to} className={ativo(item.to) ? 'ativo' : ''} aria-current={ativo(item.to) ? 'page' : undefined}>
              {item.rotulo}
            </Link>
          ))}
          <Link to="/suites" className="botao botao-primario botao-pequeno navbar-cta">Reservar</Link>
        </nav>

        <button type="button" className="navbar-menu" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={aberto} onClick={() => setAberto((a) => !a)}>
          {aberto ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}
