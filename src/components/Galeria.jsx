import { useEffect, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { urlFoto } from '../data/fotos.js';

/** Galeria com foto principal, setas, miniaturas e navegação pelo teclado. */
export default function Galeria({ fotos, titulo }) {
  const [indice, setIndice] = useState(0);
  const total = fotos.length;
  const ir = (passo) => setIndice((i) => (i + passo + total) % total);

  useEffect(() => setIndice(0), [fotos]);

  const aoTeclar = (e) => {
    if (e.key === 'ArrowLeft') ir(-1);
    if (e.key === 'ArrowRight') ir(1);
  };

  return (
    <div className="galeria" onKeyDown={aoTeclar} tabIndex={0} aria-roledescription="carrossel" aria-label={`Fotos do ${titulo}`}>
      <div className="galeria-principal">
        {fotos.map((foto, i) => (
          <img
            key={foto.id}
            src={urlFoto(foto, 1600)}
            alt={`${titulo}, foto ${i + 1} de ${total}`}
            className={i === indice ? 'ativa' : ''}
            aria-hidden={i !== indice}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        ))}
        {total > 1 && (
          <>
            <button type="button" className="galeria-seta esquerda" onClick={() => ir(-1)} aria-label="Foto anterior"><FiChevronLeft /></button>
            <button type="button" className="galeria-seta direita" onClick={() => ir(1)} aria-label="Próxima foto"><FiChevronRight /></button>
            <span className="galeria-contador">{indice + 1} / {total}</span>
          </>
        )}
      </div>
      {total > 1 && (
        <div className="galeria-miniaturas">
          {fotos.map((foto, i) => (
            <button
              type="button"
              key={foto.id}
              className={i === indice ? 'ativa' : ''}
              onClick={() => setIndice(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-current={i === indice}
            >
              <img src={urlFoto(foto, 240)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
