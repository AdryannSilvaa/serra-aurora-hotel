import { useVisivel, useContador } from '../lib/hooks.js';

/** Link interno pela rota em hash. */
export function Link({ to, children, ...resto }) {
  return (
    <a href={`#${to}`} {...resto}>
      {children}
    </a>
  );
}

/** Revela o conteúdo com fade-up quando entra na tela. */
export function Revelar({ children, atraso = 0, como: Tag = 'div', className = '', ...resto }) {
  const [ref, visivel] = useVisivel();
  return (
    <Tag
      ref={ref}
      className={`revelar ${visivel ? 'visivel' : ''} ${className}`}
      style={{ transitionDelay: `${atraso}ms` }}
      {...resto}
    >
      {children}
    </Tag>
  );
}

export function TituloSecao({ sobre, titulo, destaque, texto, centro = false }) {
  return (
    <Revelar className={`titulo-secao ${centro ? 'centro' : ''}`}>
      {sobre && <span className="sobretitulo">{sobre}</span>}
      <h2>
        {titulo} {destaque && <em>{destaque}</em>}
      </h2>
      {texto && <p>{texto}</p>}
    </Revelar>
  );
}

export function Numero({ valor, sufixo = '', rotulo }) {
  const [ref, visivel] = useVisivel();
  const atual = useContador(valor, visivel);
  return (
    <div className="numero" ref={ref}>
      <strong>
        {atual.toLocaleString('pt-BR')}
        <span>{sufixo}</span>
      </strong>
      <small>{rotulo}</small>
    </div>
  );
}
